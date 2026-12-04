(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const ED="modulepreload",SD=function(e,t){return new URL(e,t).href},k3={},mx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=SD(f,o),f in k3)return;k3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":ED,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Zu=[];function PD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function TD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function cr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&TD(i.target)?!1:e(i),priority:n};return Zu.push(s),Zu.sort((i,a)=>a.priority-i.priority),()=>{const i=Zu.indexOf(s);i>=0&&Zu.splice(i,1)}}let L3=!1;function DD(){L3||(L3=!0,document.addEventListener("keydown",e=>{for(const t of Zu)if(!(t.section!==null&&!PD(t.section))&&t.handler(e)===!0)return},!0))}function Ho(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Xp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let El=null,l1=null;const nf=new Map;function gx(e){El=e,nf.clear(),l1=e===null?null:Ho(Xp(`${e}:depart`))}function E3(){return El!==null}function Vi(e){if(El===null)return;const t=nf.get(e)??0;nf.set(e,t+1),l1=Ho(Xp(`${El}:${e}:${t}`))}function u1(e){if(El===null)return Math.random;const t=nf.get(e)??0;return nf.set(e,t+1),Ho(Xp(`${El}:${e}:${t}`))}function Ie(){return l1?l1():Math.random()}const i8="zephyr:",a8=new Map;function fu(e){try{return localStorage.getItem(i8+e)}catch{return a8.get(e)??null}}function du(e,t){try{localStorage.setItem(i8+e,t)}catch{a8.set(e,t)}}function w0(e){const t=fu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function f2(e,t){const n=Math.max(0,Math.floor(t));return n<=w0(e)?!1:(du(`best:${e}`,String(n)),!0)}function c8(e){const t=fu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function BD(){return c8("reussis")}function RD(e){du("reussis",JSON.stringify(e))}function FD(){return fu("reussis")!==null}function $D(){return c8("bandes")}function ID(e){const t=fu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function qD(e,t){du(`vus:${e}`,JSON.stringify(t))}function _D(){const e=fu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function OD(e){du("carnet",JSON.stringify(e))}function UD(){const e=fu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function S3(e){du("jour",JSON.stringify(e))}function ND(e){du("modeTube",e)}const Sl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function ed(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const QD=.2,Ot=3;function l8(e,t){const n=Math.max(0,Ot-Math.max(0,Math.floor(t)));return Math.round(e*n/Ot)}const Ji=Ot;function ac(e,t=Ji){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function cc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ys(e){return e.length>=Ji}function hu(e){return ys(e)&&e.every(t=>t)}const fe={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Pu=null;const xg=new Set;function d2(e,t=null){if(fe.active)for(const n of xg)n({signal:e,cible:t})}const Nc=new Map;function P3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Sl.includes(n)||o-t<1||Nc.set(n,ed(o-t))}FD()?P3(BD(),0):P3($D(),1);function T3(){RD(Object.fromEntries(Nc))}let h2=!1;const H={get active(){return fe.active},get injecting(){return fe.injecting},get level(){return fe.level},meilleur(e){return Nc.get(e)??0},jour(e){h2=e},get duJour(){return h2},get game(){return fe.game},get erreurs(){return fe.erreurs},get ecoule(){return fe.ecoule},get miseGardee(){return fe.outcome!==null&&!fe.ecoule&&fe.erreurs<Ot},get outcome(){return fe.outcome},begin(e,t=1){fe.active=!0,fe.game=e,fe.outcome=null,fe.level=t,fe.chronoBas=!1,fe.erreurs=0,fe.ecoule=!1},setInjecting(e){fe.injecting=e},report(e){fe.outcome=e,fe.active&&Pu?.verdict(e),d2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&fe.active&&!fe.ecoule&&fe.outcome===null&&(fe.erreurs=Math.min(Ot,fe.erreurs+Math.max(1,Math.floor(n))),Pu?.entame(fe.erreurs)),d2(e,t)},ecouter(e){return xg.add(e),()=>xg.delete(e)},end(){const e=fe.outcome===!0;return e&&fe.erreurs===0&&fe.game&&!h2&&fe.level>(Nc.get(fe.game)??0)&&(Nc.set(fe.game,fe.level),T3()),fe.active=!1,fe.injecting=!1,fe.outcome=null,fe.game=null,fe.level=1,fe.erreurs=0,fe.ecoule=!1,e},oublierReussis(){Nc.clear(),T3()},setPresenter(e){Pu=e},showDiamonds(e){fe.active&&Pu?.diamonds(e)},showTime(e){if(!fe.active)return;Pu?.time(e),e<=0&&(fe.ecoule=!0);const t=e<=QD;t!==fe.chronoBas&&(fe.chronoBas=t,d2(t?"chrono-bas":"chrono-repris"))}},u8=["pixele","carte"],jD=5,vg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Mg=()=>Array.from({length:jD},vg),Vr=new Map,Qc=new Map,ca={pixele:[],carte:[]};let cs=null,ii={n:0,nuls:0},Zi=null;function zn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function D3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function GD(e){if(!Array.isArray(e))return vg();const t=zn(e[0]);if(t===0)return vg();const n=zn(e[2]),o=n>0?D3(e[3]):0;return{joues:t,gagnes:Math.min(t,zn(e[1])),n,somme:o,meilleur:n>0?Math.min(D3(e[4]),o/n):0}}function zD(){const e=_D(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Sl.includes(i)||!Array.isArray(a))continue;const c=zn(a[0]);c!==0&&Vr.set(i,{ramassees:c,gagnees:Math.min(c,zn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Sl.includes(i)||!Array.isArray(a))continue;const c=Mg().map((l,f)=>GD(a[f]));c.some(l=>l.joues>0)&&Qc.set(i,c)}const o=e.vol;Array.isArray(o)&&(cs={duree:zn(o[0]),score:zn(o[1]),distance:zn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=zn(r[0]);ii={n:i,nuls:Math.min(i,zn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of u8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");ca[i]=[...new Set(c)].slice(-600)}}zD();function bc(){OD({reliques:Object.fromEntries([...Vr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Qc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...cs?{vol:[cs.duree,cs.score,cs.distance]}:{},...ii.n>0?{vols:[ii.n,ii.nuls]}:{},reconnus:ca})}const wt={ramasser(e,t=1){const n=Vr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Vr.set(e,n);let o=null;if(!H.duJour){const r=Qc.get(e)??Mg();Qc.set(e,r),o=r[ed(t)-1]??null,o&&o.joues++}Zi={jeu:e,cumul:o},bc()},clore(e){const t=Zi;if(Zi=null,!t||!e)return;const n=Vr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),bc()},mesurer(e,t){const n=Zi?.jeu===e?Zi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,bc())},reconnaitre(e,t){Zi?.jeu!==e||ca[e].includes(t)||(ca[e]=[...ca[e],t].slice(-600),bc())},compte(e){return Vr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Qc.get(e)??Mg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Vr.get(e)?.ramassees??0)>0},noterVol(e){cs={duree:zn(e.duree),score:zn(e.score),distance:zn(e.distance)},ii.n++,cs.score===0&&ii.nuls++,bc()},get vols(){return{...ii}},get dernierVol(){return cs},get ramassees(){let e=0;for(const t of Vr.values())e+=t.ramassees;return e},reconnus(e){return ca[e]},oublier(){Vr.clear(),Qc.clear(),cs=null,ii={n:0,nuls:0};for(const e of u8)ca[e]=[];Zi=null,bc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function tr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function oo(e,t=document){return Array.from(t.querySelectorAll(e))}function Na(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function yx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ie(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function B3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function VD(e){return Xp(`zephyr:${e}`)}function R3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function p2(e){const t=UD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:R3(t.meilleur),essais:R3(t.essais)}}let Gr=null;const bi={get actif(){return Gr!==null},armer(e=new Date){Gr=B3(e)},quitter(){Gr=null},commencer(){if(Gr===null)return null;const e=p2(Gr);return S3({...e,essais:e.essais+1}),VD(Gr)},finir(e){if(Gr===null)return!1;const t=p2(Gr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(S3({...t,meilleur:n}),!0)},resultat(e=new Date){return p2(Gr??B3(e))}},JD=.5;function WD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*JD));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function HD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function f1(e,t,n,o=Ie){const r=ID(e),s=WD(t,n,E3()?F3(e):r,o);return E3()&&F3(e).push(n(s)),qD(e,HD(r,n(s))),s}const wg=new Map;function F3(e){let t=wg.get(e);return t||wg.set(e,t=[]),t}function YD(){wg.clear()}const XD=520,KD=460;function bx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||XD,d=e.clientHeight||KD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let f8=null;function fae(e){f8=e}function d8(){return f8}const ro=60,jc=1e3/ro,$3=5,ZD=600,I3=.01,eB=1e-6;function tB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function nB(e){const t=tB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=jc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<I3*i)return jc/i;const a=r/jc,c=Math.round(a);return c>=2&&Math.abs(a-c)<I3*c?jc*c:r}function Wi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=ZD;)s-=r.shift();const h=nB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/jc+eB);g>$3?(g=$3,o=0):o=Math.max(0,o-g*jc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function oB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const Ag=new Set;let q3=!1;function _3(){for(const e of Ag)e()}function xx(e){return Ag.add(e),rB(),()=>Ag.delete(e)}function rB(){q3||(q3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&_3()}),window.addEventListener("blur",_3))}const De=7,Dt=4,ye=36,cn=0,xi=3,h8=.7,of={largeur:655,hauteur:323,min:.85,max:1.5},ya={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},vx={reaction:12,allure:.8},Cg={garde:40},tt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},d1={attente:300,descente:800,lecture:700},st={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},p8=58,Mx=460,ln={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},O3={pas:30,devant:40},U3=.35,sB=1.6,iB=6,kh=70,aB=55,cB=1.4,zd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},m8=6,yn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Ht={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},ea={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},kg=5,lB=1500,uB=2400,fB=1e3,dB=1300,hB=1.2,pB=.82,mB=1200,g8=1200,gB=60,yB=60,bB=8,xB=80,dn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},y8=26,h1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],b8={devant:.55,teinte:.87},We={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},mt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},x8="500",vB=46,MB=.78,v8="0.022em",W="#16160F",Ze="#FBFBF9",wB="#0F6435",wx="#962F11",AB="#006467",Fi="#9468BF",$i="#12649A",pu="#008A8E",Qa="#44A766",ja="#BB8D0C",Kp=1.9,Or={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},kr={...Or,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},mu="#AF484D",vi={large:.9,encre:.25,opacite:.6},Zp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},N3=14.4,CB=240,kB=2700,Lg={jusqua:25,ecart:.15,voisins:2},LB=25,an={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},yr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},p1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Xn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ai={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},m2={bouffees:3,ecart:6},Xe={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ut={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Ax=22,Wn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},et="#9A9A90",Cx=360,A0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},EB=1800,SB=2700,jt={dur:Cx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ke={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ct={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Zn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},PB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},TB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Rt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},vn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Gt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Ft={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},gn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},fs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},de={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},pt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},M8={a:360,garde:40},kt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},Q3={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:Q3,cadre:{debut:Q3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Pl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},bs={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},DB={irregulier:.45,lent:1.6},Qe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},C0={bouchee:.35,pouls:.012,poulsMax:1.2},Ro={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Rr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Lh={braise:.25,fil:3,grainMin:1.5,grainMax:6},it={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Rr.reforme*Rr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},nn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},BB=42,wo={evenements:3,pentes:.4,douceur:11,droit:BB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},ho={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ur={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:70,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},xs={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},w8={fondu:.4,etiquette:{vient:.25,part:.6,roule:{de:.4,duree:.5}}},Ao={avant:2.2,etoilesAvant:4,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:9,max:320,allume:.2,entre:.75,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,halo:1.6,vif:.55,calme:.4,joints:{etale:2.2,pres:3}},carte:{pose:1.3,etoiles:{pas:14,arrivee:.9,vol:1.2,volMin:.45,vif:.85,r:1},trait:{de:.95,en:.35},fond:{de:.75,en:.55},eclat:{de:1.06,haut:1.2,en:2.6,halo:12,rais:14,force:.55}}}},re={prime:240,parait:1.3,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},$e={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function td(e,t=Ie){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Wt(e){return td(e.slice())}function RB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Ie()*e.length|0]}function Fo(e,t){return e+(Ie()*(t-e+1)|0)}function eo(e,t){return e+Ie()*(t-e)}const FB=Math.PI*2,A8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],m1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function C8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function k8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return C8();const o=m1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function L8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function $B(e){const t=m1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=m1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=A8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function kx(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function em(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=A8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function Eg(e,t,n,o=0){L8(k8(t,n),e,e),o%60===0&&$B(e)}function IB(e,t,n){const o=new Float64Array(9);return L8(k8(t,-n),e,o),o}function j3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const g2=(()=>{const e=nn.couture.forme,t=1-e,n=[];for(let o=0;o<nn.points;o++){const r=o/nn.points*FB;n.push(m1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function qB(e){return e<.25?0:e<.55?1:2}function _B(e,t){const n=[[],[],[]],o=g2.length;let r=j3(e,g2[o-1]);for(let s=0;s<o;s++){const i=j3(e,g2[s]);i[2]>0&&r[2]>0&&n[qB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function se(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const k0=Ao,Ea=k0.depart.etoiles,tm=1/60,E8=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function S8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function OB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function P8(e){return OB(e,e.pas*tm).s-q.profondeur}function Lx(e,t=!1){if(e<0)return{verre:1};const n=e*tm,{verre:o,efface:r}=k0.depart;if(t)return{verre:1-E8((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function T8(e){return Math.round(e.fin*997)+31*e.iVrai}function L0(e,t){const n=se(12,e,21,t);let o=0;for(let r=0;r<q.paroi.lignes.n;r++){if(r===e)continue;const s=se(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(Ea.allume/2,Ea.allume+Ea.entre*(o+(se(12,e,22,t)-.5)*.6))}function UB(e,t,n,o,r=!1){return r?Lx(t,!0).verre:e<0?1:1-E8((e*tm-L0(n,o))/Ea.defait)}const D8=Math.max(k0.depart.efface.de+k0.depart.efface.en,k0.depart.verre);function NB(e,t){return Ea.allume+Ea.joints.etale*se(12,e,24,t)}function B8(e,t,n,o,r,s=!1){return s||e<0?"la":n>t?"jamais":e*tm>=NB(n,r)||o<Ea.joints.pres?"parti":"la"}const G3=1,z3=5;function Xr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const QB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],jB=(e,t)=>(e%t+t)%t;function GB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[jB(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&QB.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,b=M=>f+(h-f)*M;for(let M=0;M<G3;M++){const x=(M+.25+.5*Xr(e,c,g,M))/G3,A=.06+.05*Xr(e,c,g,M+7),w=.12+.2*Xr(e,c,g,M+3),C=y(x)+(c+.5-y(x))*w*2,E=b(x)+(.5-b(x))*w*2;s.push(y(x-A),b(x-A),C,E,y(x+A),b(x+A))}for(let M=0;M<z3;M++){const x=(M+Xr(e,c,g+30,M))/z3,A=y(x),w=b(x),C=c+.5-A,E=.5-w,k=Math.hypot(C,E)||1,P=(Xr(e,c,g+40,M)-.5)*1.1,T=Math.cos(P),S=Math.sin(P),F=(C*T-E*S)/k,$=(C*S+E*T)/k,R=.06+.12*Xr(e,c,g+50,M);i.push(A,w,A+F*R,w+$*R);for(const I of[.4,.7]){const B=A+F*R*I,O=w+$*R*I;for(const U of[-.7,.7]){const J=Math.cos(U),j=Math.sin(U);i.push(B,O,B+(F*J-$*j)*R*.35,O+(F*j+$*J)*R*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Ex=Math.PI/2,Sx=Math.PI/4,R8=e=>wo.douceur*Math.abs(e)/Ex;function zB(e){return e.k==="g"?R8(e.a):e.a>0?ho.bosseLong:ho.plongeLong}function F8(e){return(e.a>0?ho.bosse+ho.fond:-8)*Math.PI/180}const Vd=12;function $8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*re.droit/wo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=R8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=re.relief,a=(t?i.long:zB(s))/Vd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:F8(s);for(let l=0;l<Vd;l++){const f=c*(Math.sin(Math.PI*(l+1)/Vd)-Math.sin(Math.PI*l/Vd));n.push({len:a,dth:0,dps:f/a})}}}return n}function VB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of $8(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Px(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return VB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function I8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const JB=()=>[Sx,Ex];function q8(e){const t=JB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function _8(e){const t={k:"p",a:e()<ho.bosses?1:-1};return t.a=F8(t),t}const O8=e=>e()<wo.pentes?_8(e):q8(e);function WB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function V3(e,t,n){const o=t?.evenements??wo.evenements,r=i=>t&&i>0?t.droit:wo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(O8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=_8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=q8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!I8(Px(s,.5,!0)))return s}return WB(s),s}const Sg=e=>e.k==="g"?`g${Math.round(e.a/Sx)}`:e.a>0?"m":"d";function J3(e){return e.v.map(Sg).join(",")}const Tu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Eh=(e,t)=>e[Math.floor(t()*e.length)];function y2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function W3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const H3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function HB(e,t,n){switch(e){case"miroir":{const o=Tu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Sg(t.v[s])!==Sg(t.v[s+1]));if(!o.length)return null;const r=Eh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(y2(t,Math.floor(n()*t.v.length)),t);case"plus":return W3(t,Math.floor(n()*(t.v.length+1)),O8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Tu(t,"g");if(!o.length)return null;const r=t.v[Eh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Sx:Ex),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Tu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Tu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())y2(t,r);return t}case"deplacee":{const o=Tu(t,"p");if(!o.length||t.v.length<2)return null;const r=Eh(o,n),s=t.v[r];y2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return W3(t,i,s),t}}}const YB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function XB(e,t){const n=new Set([J3(e)]),o=[],r=td([...H3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Eh(H3,t),a=HB(i,YB(e),t);if(!a)continue;const c=J3(a);n.has(c)||I8(Px(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Jd=.05;function KB(e){const t=$8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Jd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Jd<=a+f;i++){const p=Math.max(0,i*Jd-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:Jd,longueur:n}}function U8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Pg(e,t){return U8(e.caps,e.ds,t)}function g1(e,t){return U8(e.pentes,e.ds,t)}const N8=Math.PI/180,b2=.05;function ZB(e,t){return g1(e,t)-ho.fond*N8}function eR(e,t){const n=q.vitesse,o=ho.allureFond*n,r=ho.gravite*Math.sin(ho.fond*N8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ho.plancher*n,a=ho.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function tR(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/b2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+eR(a,ZB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*b2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:b2,pas:l}}function Tl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,y1=Math.PI*2,ds=(e,t)=>(e%t+t)%t,nm=(e,t,n)=>Math.max(t,Math.min(n,e));function nR(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function Y3(e,t=!1,n=0,o=null){const r=o?V3(e,wo.retenir,o):V3(e),s=XB(r,e).map(h=>h.chemin),i=td([r,...s],e),a=KB(r),c=q.entree+a.longueur,l=tR(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=Tl(l,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:C8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(Q8(d)),nd(d),d}function Lr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function xc(e,t,n){const o=Lr(e,t);return!!o&&o.trous[ds(Math.floor(n),q.cases)]===1}function Q8(e){return ds(-Math.PI/2+e.roulis-e.tour,y1)/(y1/q.cases)}function j8(e){return(e.avance+q.profondeur)/q.longueur}function G8(e){return e.avance+q.profondeur-q.entree}function oR(e,t){const n=q.densite,o=aR(n),r=iR(n),s=uR(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=X3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:X3(e,l)*f});const d=sR(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const rR=.7;function sR(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function iR(e){return(.08+.22*e)*q.epars}function aR(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function cR(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||lR(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ds(i-t+r,o)-r,c=ds(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function X3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ds(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function lR(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function uR(e){return nm(Math.round(1.6-1.2*(e-.5)),0,3)}function fR(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-wo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Tl(e.allure,r-q.profondeur),i=nR(s);e.motifs.length||oR(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=q.immobile-q.prevenance&&cR(e,l.c);const f=a.motif.type==="epars"?i*rR:i;if(e.sure+=nm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ds(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ds(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ds(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function z8(e,t){const n=Lr(e,t);n&&(n.givre=GB(t,n.trous,Lr(e,t-1)?.trous??null,Lr(e,t+1)?.trous??null))}function nd(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(fR(e,e.suivante)),e.suivante++,z8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function dR(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),om(t,e.avance)}function Tx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function om(e,t){t>e.avance&&(e.avance=t,nd(e))}function hR(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const br=1-q.boule,pR=Math.round(Rr.duree/_),mR=e=>{const t=nm(e,0,1);return t*t*(3-2*t)};function gR(e,t){const n=-Math.PI/2+t*_;e.elan={x:br*Math.cos(n),y:br*Math.sin(n),vx:t*br*Math.sin(n),vy:-t*br*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Tg(e){const t=Rr,n=mR((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-br-e.y)*n}}function yR(e,t){const n=Rr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<br)return;const r=e.x/o,s=e.y/o;e.x=r*br,e.y=s*br;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const bR=.03;function xR(e,t){const n=Tg(t),o=Math.max(1,Math.round(_/Rr.pas));for(let i=0;i<o;i++)yR(t,_/o);t.pas++;const r=Tg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ds(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,y1)-Math.PI,s>br-bR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=em(e.vitesse,-i,e.roulis)}t.pas>=pR&&(e.elan=null,e.roulis=0)}function vR(e){if(!e.elan)return br;const t=Tg(e.elan);return Math.hypot(t.x,t.y)}function V8(e){return e.elan?e.elan.w:em(e.vitesse,e.vitesseTour,e.roulis)}function MR(e,t){t.pas++,e.avance=Math.max(e.avance,P8(t)),nd(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,Eg(e.balle,em(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie++,e.eclat<0?J8(e):e.eclat++}function J8(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+q.loin)/q.longueur)}function wR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Ao.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=Tl(e.allure,n)*_;Tx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),om(e,n),e.vitesse=Tl(e.allure,e.avance)}function AR(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Ao.avant,e.avance+q.profondeur);e.arret??=S8(t,Tl(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,P8(e.arret)),nd(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(Ao.etoilesAvant/_))}const K3=Math.ceil(q.grace*q.vitesse*ho.plafond*_/q.longueur)+2;function CR(e,t){for(let n=t-1;n<=t+K3;n++)Lr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+K3+1;n++)z8(e,n)}function kR(e,t){const n=nm(t,-1,1);if(e.age++,e.arret){MR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?xs.arret:xs.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Tl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,nd(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+q.profondeur+e.vitesse*Ao.etoilesAvant>=e.fin-Ao.avant&&J8(e),!e.elan&&e.avance+q.profondeur>=e.fin-Ao.avant){e.arret=S8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*y1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(Eg(e.balle,r.w,_,e.age),xR(e,r)):(e.roulis+=(hR(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),Eg(e.balle,em(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=j8(e),c=Math.floor(a),l=a-c,f=Q8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(xc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(CR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!xc(e,c,d))return;const m=q.tolerance;h<m&&!xc(e,c,d-1)||h>1-m&&!xc(e,c,d+1)||l<m&&!xc(e,c-1,d)||l>1-m&&!xc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Dx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:b1(Oe.fils.bleue),rouge:b1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function b1(e){return Math.round(e*ne.montee/_)}const x1=b1(1)-1;function W8(e){return Math.min(x1,b1(e))}function LR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(W8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function ER(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:W8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function H8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const SR=["tn","dl","sv"];function Bx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function v1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-M8.garde*ro}function Rx(e){return Bx(e)||v1(e)}function PR(e,t){const n=SR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function TR(e,t=!1){const[n,o]=t?[zd.premierMin,zd.premierMax]:[zd.ecartMin,zd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function od(e,t,n=Ie){Vi("evenement");const o=PR(t,n),r=TR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const rd="(hover: none) and (pointer: coarse)";let x2=null;function gu(){return x2===null&&(x2=typeof matchMedia=="function"&&matchMedia(rd).matches),x2}function Dg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(of.max,Math.max(of.min,n)):1}function Y8(e){return gu()?h8*Dg(e,of.largeur):1}function DR(e,t){return gu()?h8*Dg(e,of.largeur)*Dg(t,of.hauteur):1}function BR(){return gu()?dB:fB}function RR(e){return gu()?1+2*e/xi:1}const mo=3,Fx=4,u=X8();function X8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:mo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:mB,motesRejetees:[],ondes:[],braise:null,braiseTimer:lB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:M8.a*ro,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Dx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return od(e,null),e}function rm(){u.birdX=u.width/3,u.birdY=u.height*.5}function FR(){const{width:e,height:t}=u;Object.assign(u,X8()),u.width=e,u.height=t,rm(),u.currentSpeed=u.targetSpeed=2.4*Y8(e)}function V(e,t,n){return e<t?t:e>n?n:e}function M1(e,t,n,o,r,s,i){const a=V(e,o,o+s),c=V(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Bg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function $x(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Ix(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function K8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Sa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Ds(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,cn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-cn]}),s}function sd(e,t){return Ds(e,t).map(n=>n.rect)}function Z8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const eC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function rf(){return u.flightFrames/ro}function tC(e){return u.flightFrames>=eC[e]*ro}const w1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},dae=Math.max(...Object.values(eC),...w1.paliers.map(e=>e.a+w1.montee))*ro;function $R(e){let t=1;for(const n of w1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/w1.montee);t+=(n.vitesse-t)*o}return t}const To=e=>e*Math.PI/180,Rg=[[To(-60),0,To(60)],[0,To(120),To(240)],[To(90),To(180),To(270)],[0,To(75),To(165)],[0,To(100),To(195)]],IR=Math.PI*(3-Math.sqrt(5)),qR=7,Z3=4;function A1(e){const t=u.fuseTurn++,n=Rg[t%Rg.length],o=t%qR*IR,r=tC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%Z3===Z3-1}}function Fg(e){return e.dirs??Rg[0]}function _R(e,t){const n=t-e;return Math.abs(n)<A0.seuil?t:e+n*(n<0?A0.entree:A0.sortie)}function e5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const OR=1.4;function UR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-OR*Math.max(-1,Math.min(1,n)),ouv:Math.min(e5(e%197),e5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function NR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const sm=.4;function t5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function QR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(kg-2));return ai.premier+(ai.plafond-ai.premier)*t}function n5(e,t,n){const o=QR(n),r=o>=e?ai.montee:ai.retour;return(e+(o-e)*(r<=0?1:t5(t/r)))*(1-t5((t-ai.tenue)/ai.effacement))}function jR(){return u.mult!==u.traineeMult?(u.traineeDe=n5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,n5(u.traineeDe,u.traineeAge,u.traineeMult)}const nC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),GR=nC(et),zR=nC(Fi);function VR(e){return e<=0?et:`rgb(${qx(e).join(",")})`}function qx(e){const t=Math.max(0,Math.min(1,e));return GR.map((n,o)=>Math.round(n+((zR[o]??n)-n)*t))}function oC(e,t){return`rgba(${qx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function rC(e,t){return e*(1+(ai.encre/sm-1)*Math.max(0,Math.min(1,t)))}function JR(e=0){return[-11,.75*e]}const WR={haut:[-3,-10],bas:[-3,10]};function im(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function HR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function id(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function YR(e){e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const sC=800,XR=1.3,KR=8,ZR=46,iC=54,aC=36;function o5(e){const t=V(e,0,1);return t*t*(3-2*t)}function v2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function eF(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ee.dur-u.bouT-ee.ondeImplo,t=o5(e/ee.vitIn),n=o5((u.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function _x(e,t){u.bouChocs.push({an:e,t:0,f:V(t,0,1)}),u.bouChocs.length>KR&&u.bouChocs.shift()}function tF(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=v2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=v2(e,i+l),h=v2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function E0(e,t,n,o,r,s,i){u.bouParts.length>=sC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function sf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);E0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;E0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;E0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function r5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;E0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function nF(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);E0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function cC(){return ee.dur-u.bouT}function lC(){const e=cC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return V(.5+.5*t,0,1)}function Ox(){const e=cC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*V(.5+.5*t,0,1)}function oF(){if(u.bouOnde>=0&&u.bouOnde<ee.ondeImplo)return;const e=lC(),t=V((u.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*XR*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Ox(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=sC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function rF(){const e=u.currentSpeed*u.slowMul,t=Ox();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function Ux(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:iC})}}function sF(){return u.bouTroph.filter(e=>!e.lache)}function Nx(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=iC}}function iF(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function aF(){const e=eF();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(nF(),oF()),rF(),iF();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<ZR);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ee.ondeImplo+ee.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>aC&&(u.bouPop=-1)}function cF(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const lF=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Dl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Mi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Qx=e=>Math.max(0,Math.min(1,e)),C1=(e,t)=>(e%t+t)%t,k1=[228,233,246],uF=[174,185,224],fF=[185,166,204],vs=375,dF=[.05,.15],$g={retard:30,duree:300},Ga={alea:Ho(Ft.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function hF(e){return Mi((e-.3)/.6)}function ad(){return Ga.presence*Ft.charge}function pF(e,t){return e<0?0:e<t.monte?Mi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Sh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*pF(e.age-o.d,o));return n}function am(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function s5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),am(e)}function mF(e,t){const n=vs*.27,o=vs*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function gF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:vs*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=mF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Ft.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return am(s)}function yF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:vs*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return am(o)}function bF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Ft.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return am({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:vs*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function xF(e,t,n,o=!1){const r=Ga;r.presence=hF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<$g.retard+$g.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),l=i(),f=i();if(!o&&c<Ft.lointains/3600*s){const d=yF(i,t,n);r.eclairs.push(a?s5(d):d)}if(!o&&r.calme>Ft.ecart&&l<Ft.eclairs/3600*s*s*1.6){const d=gF(i,t,f<Ft.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(s5(d));else{r.eclairs.push(d);const h=Math.round(Ft.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(bF(i,d,t))}}}function vF(){let e=0;for(const t of Ga.traits){const n=(t-$g.retard)/60;n>0&&(e+=.6*Mi(n/.8)*(1-Mi((n-1.5)/3.5)))}return Ft.pluie*(.8*Ga.presence+Math.min(1,e))}function MF(){return Ga.eclairs.length>0}function wF(e,t){const n=[];if(e<=0)return n;for(const o of Ga.eclairs){const r=Sh(o)*Ft.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Mi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function AF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const jx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function CF(e){return 1-jx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Gc=3;function kF(e,t,n){const o=Ho(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(vs/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Qx(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=C1(h,r),x=C1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function M2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([kF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Qx((l/i-.5)*2.4+.5)}}function LF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=vs*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Mi(a)*Math.min(1,.45+.75*r),l=1-Mi((i-o)/120),f=Mi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function EF(e){return{corps:M2(e.graine,e.periode,260,5),detail:M2(e.graine+7,e.periode,70,4),bord:M2(e.graine+13,e.periode,340,3)}}let Wd=null,i5=!1;function SF(){if(Wd||i5)return Wd;const e=[];for(const t of jx){const n=Math.ceil(vs*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Gc),r=Math.ceil(n/Gc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return i5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=EF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=LF(t,f,h*Gc,d*Gc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Wd=e,Wd}let vc=null;function uC(e,t){if(vc&&vc.W===e&&vc.H===t)return vc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Gc),a.height=Math.ceil(t/Gc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(vc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},vc)}function fC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function dC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let a5=[];function PF(e,t,n){const o=Dl(n),r=a5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),pC(i,t.width,t.height,n),a5[e]={cle:o,toile:s},s):null}let c5=null,Du=null,Hd=0;const TF=.5/255;function Ig(e,t,n,o,r,s){if(!o.length)return;const i=uC(t,n);if(i){if(c5!==o){c5=o,Du=null,Hd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?fF:uF;Hd=Math.min(1,Hd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Du=fC(Du,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Dl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Du&&Hd*s>=TF&&dC(e,i.c,t,n,Du,s)}}function DF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),hC(e,t,n,o,r,s,i,a)}function hC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-C1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function pC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Dl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function BF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=SF(),l=uC(t,n);if(!c||!l)return;const f=n/vs,d=-(1-Ga.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=fC(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),jx.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=PF(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-C1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,hC(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),DF(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),pC(C,l.b.width,l.b.height,k1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&dC(e,l.d,t,n,h)}function RF(e){const t=Sh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Sh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Sh(e,n=>!!n.premier)+3*t),avance:e.age<0?Qx((e.age+5)/5):1}}const mC=[[9,.05],[4,.13],[1.5,.9]];function gC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of mC)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Dl(r,0)),d.addColorStop(1,Dl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let l5=new WeakMap;function u5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=mC[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),gC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function yC(e,t,n,o,r,s,i){const a=Math.min(1,Ft.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=RF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?lF(k1,r,.25):k1;if(e.save(),e.translate(f.x-(s-f.defile0)*dF[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;gC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${Dl(y)}|${b}|${g}`;let x=l5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:u5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:u5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},l5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const L1={actif:!1};function bC(){return L1.actif&&u.lives<=1}const Bu=.17,w2=.43,Us=.83,S0=e=>Math.max(0,Math.min(1,e)),vt=e=>{const t=S0(e);return t*t*(3-2*t)},f5=e=>{const t=S0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function FF(e){const t=vt(e/Bu),n=S0((e-Bu)/(Us-Bu)),o=.8*vt((e-Bu)/(w2-Bu))+.2*vt((e-Us)/((1-Us)*.7)),r=1-vt((e-Us)/((1-Us)*.6)),s=S0((e-w2)/(Us-w2)),i=S0((e-Us)/(1-Us)),c=-.3*t*(1-f5(n*3))+3*Math.PI*f5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Gx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function $F(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*vt(r);e.save(),e.strokeStyle=et,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=yr,$o=26,Jt=$o,ls=G.detache+G.elan,zc=G.hisse+G.coups*G.coup,Ii=zc+G.pose,xC=Ii+G.formation,nr=xC+G.tient,vC=nr+G.retrait,cl=vC,la=cl+G.fane,ci={mue:Ii,mueFin:xC,lache:nr,retraitFin:vC,vol:nr+G.reprise,feuille:la,fin:la+G.feuille},IF=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function qF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function MC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-vt((n-.5)/.5),u:n}}const _F=e=>vt((e-Ii)/G.efface);function OF(e){return e<nr||e>=ci.vol?0:-3*Math.sin(Math.PI*(e-nr)/G.reprise)}function d5(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:V(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Jt),qy:new Float32Array(Jt),qxAvant:new Float32Array(Jt),qyAvant:new Float32Array(Jt),nee:!1,chute:null,glisse:0}}function wC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function UF(e,t,n,o){const{poids:r,bas0:s,haut:i}=wC(e.e,o),a=r/G.raideur,c=C=>{const E=IF[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=zc){const C=t>=cl?i+G.descend*vt((t-cl)/G.fane):i;return{x:n/3,y:C,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=vt(f/.2),b=m+g*A,M=d.x,x=G.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-vt(C/.3);const E=vt(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=G.raideur*1.5}else b=y+(h.y+p(l+1)-y)*vt((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function NF(e,t,n,o){const{L:r,poids:s}=wC(e.e,n),i=t>=G.accroche&&t<nr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Ii){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function QF(e,t){return e<G.arret?t*vt((e-ls)/(G.arret-ls)):e<nr?t-7:Math.max(.01,(t-7)*(1-vt((e-nr)/G.retrait)))}function jF(e,t,n,o,r,s){if(t<G.accroche||t>=nr)return null;if(t<Ii){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*vt((t-Ii)/G.formation)]}function GF(e,t,n,o,r,s){if(t<ls)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=QF(t,f)/(Jt-1),h=jF(e,t,n,o,r,s);for(let p=1;p<Jt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Jt-7;g<Jt;g++){const y=(g-(Jt-8))/7;i[g]=be(i,g)+V((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+V((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Jt-1]=h[0],a[Jt-1]=h[1];else for(let p=1;p<Jt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Jt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Jt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*x,a[m+1]=be(a,m+1)-y*w*x}if(!(t<nr))for(let p=1;p<Jt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function h5(e,t,n){const o=V((t-ls)/(G.arret-ls),0,1),r=n-G.tenue*e.e;return qF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function AC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=be(e.qx,Jt-1),e.by=be(e.qy,Jt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ls){const g=vt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=h5(e,o,n),[b,M]=h5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=V(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*vt((o-ls)/(G.arret-ls))}else if(o<la){const g=UF(e,o,t,n);r=g.ecrase,s=g.effort,NF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=MC(o-la,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<nr,l=c?V((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=vt((o-cl)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=cl&&o<la&&(e.largeur=G.largeur*(1-.12*f));const d=V((o-G.hisse)/(zc-G.hisse),0,1)*G.coute;if(o<cl?e.terni=d:o<la?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<la){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(V(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=zc?vt((o-zc)/(Ii-zc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;GF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ls&&e.y>=G.largeur*.75&&(e.relais=o)}function zF(e,t,n){return e.t<Ii?[e.vuX,e.vuY]:[t/3,n/2+OF(e.t)]}const gt=yr;function qg(e,t,n){return Math.max(t,Math.min(n,e))}function _g(e){const t=qg(e,0,1);return t*t*(3-2*t)}function p5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const VF=gt.dessous-gt.detache-gt.elan;function A2(e,t,n,o){const r=qg((e-gt.elan)/VF,0,1),s=r*r,i=[0,-6*gt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=p5(i,a,c,l,s),[h,p]=p5(i,a,c,l,Math.max(0,s-.03)),m=qg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+gt.gonfle+(o-1-gt.gonfle)*_g(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function JF(e,t,n,o){if(e<gt.elan){const m=_g(e/gt.elan),g=1+gt.gonfle*m;return{dx:0,dy:-6*gt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=gt.flanche-gt.detache;if(e<r)return A2(e,t,n,o);const s=A2(r,t,n,o),i=A2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=gt.tombeDernier-gt.detache,l=Math.min(e,c)-r,f=_g(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+gt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=MC(e-c,gt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function WF(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/gt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function HF(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=d5(u.width-30,-20,gt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+gt.sous-c,bas:i.bottom,porte:gt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=d5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Ic=null;function YF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function CC(e){return e.dernier?JF(e.age,e.cx,e.cy,e.porte):WF(e)}function kC(){const e=u.sauveur,t=e?CC(e):null;if(!e||!t){Ic?.remove(),Ic=null;return}Ic??=YF(),Ic.style.height=`${e.bas}px`;const n=Ic.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function XF(){const e=u.sauveur;e&&(e.age++,CC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||AC(t,u.width,u.height),t.t>ci.feuille&&(t.glisse+=p1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=ci.fin&&(u.porteur=null)),(Ic||u.sauveur)&&kC()}function KF(){u.sauveur=null,u.porteur=null,kC()}const af=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],m5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function ZF(e){let t=m5[0]?.parts??{};for(const n of m5)e>=n.a&&(t=n.parts);return t}function e$(e,t){const n=af.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of af){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function g5(e,t){const n=af.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of af){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const C2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",y5=e=>e==="porte"||e==="serie";function cm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function LC(e){return Math.max(0,e-Dt)/2}function t$(e,t){return Math.max(0,e)*xi*vx.allure+LC(t)}function n$(e,t){return Math.max(0,e-LC(t))/(xi*vx.allure)}function o$(e){return e==="haut"?"bas":"haut"}function Og(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function r$(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<tt.apres||n)return!1;u.dernierFendu=!0;const o=Ie()<.5?"haut":"bas",r=t===1?eo(tt.distMin,tt.distMax):eo(tt.foncerMin,tt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function s$(e,t){if(e.x-t.dist<=u.birdX+Dt+tt.gardeFonce)return!1;const n=e.x-t.dist-tt.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function i$(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-tt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=n$(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Dt-c*cm())}return r}function b5(e,t){return t.sens===-1&&!s$(e,t)&&(t.sens=1,t.dist=eo(tt.distMin,tt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,i$(e,t)),t.dist>=tt.reculMin)}function a$(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Og(t.t/tt.recul))*t.dist}function x5(e){return e.x>u.birdX+Dt+tt.garde}function v5(){return!u.injecting&&u.tnPhase==="none"}function c$(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<tt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:tt.eclatVie})}}function l$(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=o$(t.cote),t.etat="fini",c$(e,t.cote)}function u$(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?tt.declicFonce:tt.declic;if(t.x+o/2>u.width*r)continue;v5()&&x5(t)&&b5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<tt.presage)continue;v5()&&x5(t)&&b5(t,n)?l$(t,n,e):n.etat="fini"}else{const o=Og(n.t/tt.recul);n.t=Math.min(tt.recul,n.t+u.slowMul),t.x+=(Og(n.t/tt.recul)-o)*n.dist*(n.sens??1),n.t>=tt.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const Ug=["dot","square","diamond","bar"];function EC(e,t){const n=Ug[Ie()*Ug.length|0];if(n==="bar"){const o=eo(22,50),r=eo(8,16);return Ie()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function f$(e=!1){const t=8+Math.min(8,u.progress*.015)+Ie()*12,n=22,o=EC(n+Ie()*(u.height-2*n),t);p$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function d$(e,t){const{width:n,height:o}=u,r=cm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-Dt)continue;const y=a$(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Dt))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-Dt))/r:0,l=a-Math.max(vx.reaction,c),f=s?s.cy??o/2:u.birdY,d=t$(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=V(f,t,o-t);return[m,m]}function Ng(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function SC(e){return!e.dead&&!e.bouncy&&Ug.includes(e.t)}function h$(e,t,n){const o=Cg.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function p$(e,t){const[n,o,r,s]=Sa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!h$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Dt,g+y/2+i+Dt])}const c=rf()<Lg.jusqua?m$():[];if(!a.length&&!c.length)return;const l=u.height,f=Lg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=Ng(d,t,l-t,[...a,...h])??Ng(d,t,l-t,a);p!==null&&(e.y=p)}function m$(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<Lg.voisins;t--){const n=u.obs[t];!n||!SC(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function Qg(e,t){const[n,o]=d$(e,t),r=Ie(),s=u.width,i=u.obs.filter(l=>{if(!SC(l))return!1;const[f,,d]=Sa(l);return d>s-Cg.garde&&f<s+ye+Cg.garde}),a=i.map(l=>{const[,f,,d]=Sa(l);return[f-e-Dt,d+e+Dt]}),c=Ng(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Sa(l);if(d<=c-e-Dt||f>=c+e+Dt)continue;const h=c-e-Dt-d,p=c+e+Dt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function g$(e=null){const t=V(u.currentGap+(Ie()-.5)*20,60,180),o=Qg(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=r$(r,e);return u.obs.push(r),s}function y$(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=eo(50,100),m=h/2+20,g=f===null?Qg(h/2,m+o):V(f+(Ie()<.5?-1:1)*eo(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=CB,u.serieCD=kB;return}let r=130-Math.min(70,u.progress*.05)-Ie()*55;r=V(r,40,130);const i=r/2+20,a=Qg(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const PC=2;function TC(){const e=V(DC(40),50,110),t=Math.max(40,e-60);return eo(t,e)}function DC(e){return(u.width-(u.birdX+e))/cm()-PC}function M5(e,t){return Math.max(1,Math.min(eo(45,90),BC(e,t)))}function BC(e,t){const n=cm()+Math.max(0,-t);return(e-(u.birdX+40))/n-PC}function RC(e){const t=Math.max(1,BC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function FC(e,t){const n=e+Ie()*(u.height-2*e);return t?t.hauteur(n,e):n}function Ph(e="simple",t){const{dirs:o}=A1("bomb");u.obs.push({t:"bomb",x:u.width,y:FC(22,t),life:0,fuse:t?t.meche():TC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Th(e="simple",t){const{dirs:o}=A1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:FC(30,t),life:0,fuse:t?t.meche():TC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function w5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+Ie()*(u.height-44),s:e?N3*an.taille:N3,...e?{rare:!0,battu:0}:{}})}function b$(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const k2=.02,x$=.03*an.part;function v$(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=rf()+LB),rf()<u.coeurApres}function M$(){Vi("decor");const e=Ie(),t=v$();if(e<k2)return u.lives<mo&&!t?w5():u.lives===mo&&e<x$&&tC("coeurRare")?w5(!0):k5(C5(e/k2));k5(C5($C(e,k2,1)))}function $C(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const A5=3;function C5(e){const t=ZF(rf()),n=g5(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return C2(n)&&u.mursDus.length<A5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=y5(n)&&!r(n)?n:null,l}const s=l=>C2(l)&&u.couloirCD>0||y5(l)&&u.porteCD>0||r(l);if(!s(n))return n;C2(n)?u.mursDus.length<A5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of af)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=e$(n,t);return g5($C(e,a,c),i)}function k5(e){switch(e){case"flottant":case"retour":return f$(e==="retour");case"porte":case"serie":return y$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=g$(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Ph("simple");case"gigogne":return Ph("gigogne");case"muette":return Ph("muette");case"carree":return Th("simple");case"carreeGigogne":return Th("gigogne");case"carreeMuette":return Th("muette")}}function w$(e){const{tn:t}=u;if(!t)return;Vi("afflux");const n=26,o=n+Ie()*(u.height-2*n),r=EC(o,e*eo(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Ie()<.5?-1:1)*eo(.42,.84),c=Math.atan2(i,s)+a,l=eo(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function jg(e){return e.trem!==void 0}function zx(e,t=Or){const n=jg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function IC(e,t=Or){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Dh(e,t=ja,n=Or){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(et.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function qC(e,t=Or,n=ja){for(const o of zx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const A$=Math.max(Or.terniT,kr.terniT);function C$(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<A$&&t.terni++}const k$=[1,1.5,2];let lm=1;function hae(){return lm}function pae(e){k$.includes(e)&&(lm=e)}function _C(e){return e*lm}function L$(e){return e/Math.sqrt(lm)}let OC=Qe.echos;function E$(){return OC}function mae(e){OC=e}const S$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Gg={...S$};function UC(){return Gg}function gae(e){Gg={...Gg,...e}}const NC=4,ll=512,lo=96,QC=1.5,L5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],P$=7,T$=9.4,jC=.9,GC=1.6,E5=Math.PI*2,um=DB;function D$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function B$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const R$=1+um.irregulier*(jC+GC),S5=new Map;function F$(e){let t=S5.get(e);if(t)return t;t=new Float32Array(ll*lo);const n=L5.map(([s,i],a)=>({m:s,a:i,p:se(7,e,a,0)*E5,w:(se(7,e,a,1)-.5)*T$})),o=L5.reduce((s,[,i])=>s+i,0),r=Array.from({length:P$},(s,i)=>({th:se(7,e,10+i,0)*E5,l:.12+se(7,e,10+i,1)*.25,u0:se(7,e,10+i,2),ul:.25+se(7,e,10+i,3)*.4}));for(let s=0;s<ll;s++){const i=B$(s/ll*4);for(let a=0;a<lo;a++){const c=a/(lo-1)*QC;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*lo+a]=1+um.irregulier*(jC*l/o+GC*f)}}return S5.set(e,t),t}function $$(e,t,n,o){const r=F$(e),s=D$(t,n)/4*ll,i=Math.min(lo-1.001,Math.max(0,o/QC*(lo-1))),a=Math.floor(s)%ll,c=(a+1)%ll,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*lo+l]+(r[c*lo+l]-r[a*lo+l])*f,p=r[a*lo+l+1]+(r[c*lo+l+1]-r[a*lo+l+1])*f;return h+(p-h)*d}function I$(e,t,n,o){return Math.min(1,zC(e,t,n,o))**(1/um.lent)}function zC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/($$(o,e,t,r/n)*n)}function q$(e,t){return Math.min(1,Math.max(0,e)/(R$*t))**(1/um.lent)}const _$=32,cf=4,Je=Math.round(Qe.de/_),O$=Math.round(Qe.fin/_)-Je,li=(()=>{const e=Qe.accelere,t=Math.max(_,e.fin-Je*_),n=O$*_,o=Math.LN2/e.doublement,r=c=>Qe.elan.part*-Math.expm1(-c/Qe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*_);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function VC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=li.length-1;for(;o-n>1;){const i=n+o>>1;li[i]<=t?n=i:o=i}const r=li[n],s=li[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function U$(e){const t=e-Je;if(t<=0)return 0;const n=li.length-1;if(t>=n)return 1;const o=Math.floor(t);return li[o]+(li[o+1]-li[o])*(t-o)}function JC(e){return Je+Math.round(VC(e))}function N$(e){return Je+Math.floor(VC(e)-1e-6)}function Er(){return JC(1)}const WC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function HC(e){return Qe.pas*e/375}function YC(e,t,n,o,r){const s=e>0&&e<n?(se(cf,e,t,0)-.5)*Qe.bouge*r:0,i=t>0&&t<o?(se(cf,e,t,1)-.5)*Qe.bouge*r:0;return[e*r+s,t*r+i]}function Q$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Ru=new Map;function Vx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Ru.get(o);if(r!==void 0)return r;let s=Q$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,zC(l-n.x,f-n.y,s,NC))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Ru.size>=4&&Ru.delete(Ru.keys().next().value),Ru.set(o,s),s}function P5(e,t,n){const o=Math.min(1,e/Qe.elan.part),r=Qe.proche*e+(1-Qe.proche)*o*se(cf,t,n,2);return JC(r)}function Jx(e){return kt.point.coeur*e/ne.ecranRef}function T5(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return I$(g*M,y*M,i,NC)}function*XC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Qe.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=T5(e,t,l,f,c,n,o,r);if(d>=Qe.morceaux){const h=P5(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,P5(T5(e,t,h,p,1,n,o,r),h,p),1)}}}function j$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Fu=new Map,G$=4;function z$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Fu.get(o);if(r)return r;const s=HC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Vx(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=YC(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);j$(XC({ny:a,sx:l,sy:f},i,n,c,Jx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Fu.size>=G$&&Fu.delete(Fu.keys().next().value),Fu.set(o,h),h}function V$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function J$(e,t,n,o,r,s=!1){const i=z$(n,o,r),a=V$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*W$(e,t,n,o,r,s=2e3){const i=HC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[T,S]=YC(k,P,a,c,i);f[k*(c+1)+P]=T,d[k*(c+1)+P]=S}}const p=Je,m=Er()-p,g=Vx(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*XC({ny:c,sx:f,sy:d},a,n,g,Jx(t),(k,P,T,S)=>{y[k*c+P]=T,b[k*c+P]=S},Math.max(1,Math.floor(s/(Qe.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),T=k-P*c,S=P*(c+1)+T,F=(P+1)*(c+1)+T,$=(f[S]+f[F]+f[F+1]+f[S+1])/4;(d[S]+d[F]+d[F+1]+d[S+1])/4;const R=y[k];if(b[k]){const I=b[k]===1?x*Qe.envolFin:x;M[k]=se(cf,P,T,3)<I?1:0}T===c-1&&Math.abs($-e/2)<_$+i&&(A=Math.max(A,R))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function KC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function H$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function Y$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Je+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function X$(e,t){const n=Math.floor(t/e.ny);return Math.floor(se(cf,n,t-n*e.ny,4)*4294967296)}function K$(e){if(e<Je)return 0;const t=Math.max(Qe.lisere.min/_,Qe.lisere.part*(Er()-Je));return WC((e-Je)/t)}function ZC(e){return e<Je?0:WC((e-Je)/(Qe.zephyr/_))}function Z$(e,t){return t>=e.basFini}function eI(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;KC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const ul=(e,t,n)=>Math.max(t,Math.min(n,e)),$u=(e,t,n)=>e+(t-e)*n,E1=e=>{const t=ul(e,0,1);return t*t*(3-2*t)},Bs=Math.round(ne.montee/_),ek=Math.round((ne.montee+ne.effondrement)/_);function tI(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const D5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),nI=Math.round(Qe.de/_)*_/ne.montee,tk=1.3;function nk(e,t){const o=tk*(1-t)/((1-nI)*ne.montee)*za/Math.max(1e-6,e);return ul((o-D5)/(1-D5),0,1)}function ok(e,t){return t*e+(1-t)*tI(e)}function oI(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;ok(s,t)<e?n=s:o=s}return(n+o)/2}const za=ne.effondrement+ne.entree;function rI(){const e=ne.seuil,t=ne.ecranRef,n=cd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+za,i=nk(o,kt.point.coeur/ne.rMontee),a=Math.min(ne.montee+oI(r,i)*za,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const Pt=rI(),Nr=Math.round((ne.montee+za)/_)+Pt.ajout;function At(e){const t=e*_;if(t<=Pt.a)return e;const n=t-Pt.a;if(n>=Pt.horloge)return e-Pt.ajout;const o=Pt.duree/Pt.horloge,r=Math.PI*n/Pt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Pt.a+Pt.duree*i/Math.PI)/_}const Mc={milieu:Pt.milieu,b:Pt.a+Pt.duree};function sI(e){const t=At(e)*_-Pt.a;return t>0&&t<Pt.duree?Math.sin(Math.PI*t/Pt.duree)**2:0}const lc=Math.round((Pt.a+Pt.horloge/2)/_);function rk(e){const t=At(e)*_;return 1-E1((t-(Pt.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const zg=Math.round(Qe.de/_);function sk(e){return E1((At(e)*_-ne.montee)/za)}function iI(e){const t=At(e)*_;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function or(e){const t=At(e)*_;return{montee:ul(t/ne.montee,0,1),effondrement:ul((t-ne.montee)/ne.effondrement,0,1),entree:ul((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function cd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function aI(e,t,n){const o=or(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=cd(t,n),a=or(zg).montee;let c=e>=zg?$u(kt.point.coeur*r,s,((o-a)/(1-a))**tk):0;const l=ul((At(e)*_-ne.montee)/za,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*ok(l,nk(g,kt.point.coeur/ne.rMontee)))}const f=E1(U$(e))**2,d=$u(t.x+t.w*ne.x,t.x+t.w/2,f),h=$u(t.y+t.h*ne.y,t.y+t.h/2,f),p=Er()*_,m=E1((At(e)*_-p)/Math.max(_,ne.montee+za-p));return{x:$u(d,n.x,m),y:$u(h,n.y,m),r:c}}const Vg=Oe.cadre,cI=(e,t,n)=>Math.max(t,Math.min(n,e)),Yd=(e,t,n)=>e+(t-e)*n,fl=Je,ik=Nr-Math.round(Vg.avance/_),ak=Nr-1,lI=1.5;function uI(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=cI(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Yd(d,p,y/g),y0:Yd(h,m,y/g),x1:Yd(d,p,(y+1)/g),y1:Yd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function fI(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function dI(e,t,n,o){return e.map((r,s)=>{const i=fI(r);return{...r,tb:Math.min(ak,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:se(5,s,0,1)<Math.min(1,Vg.envol*_C(Vg.densite))}})}function hI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(ak,Math.max(i.tb,n))}})}function pI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Hi=(e,t,n)=>Math.max(t,Math.min(n,e)),mI=(e,t,n)=>e+(t-e)*n,Xt=e=>{const t=Hi(e,0,1);return t*t*(3-2*t)};function gI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const yI=gI(.2,.7,.3,1),wi=xe.monts,Gn=xe.zephyr,Jg=wi.traversee+wi.descente,Wx=[0,1,2,3].map(e=>wi.debut+e*wi.ecart),Wg=Gn.naissanceDebut,Hg=Wg+Gn.naissanceDuree,Yg=Hg+Gn.voyage,ck=Yg+Gn.deroule,yu=ck+Gn.plane,bI=xe.ciel.debut+xe.ciel.duree,xr=Math.max(Wx[3]+Jg+wi.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,yu+.3,bI+xe.page.lavage+xe.page.retardVrai),xI=Hi(xe.reserve.extinction,yu,xr-.3),lk={main:yu},vI=Math.round(xr*60);function S1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Hi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Xt(i);return{y:r+(s-r)*a,e:a}}function MI(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(S1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;S1(i,t).y<e?o=i:r=i}return r}function Hx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const P1=Math.PI*2,wI=P1*Hx(5,1,2,3),AI=P1*Hx(5,4,5,6);function CI(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(P1*e/(60*t)+wI)+2/3*Math.sin(P1*e/(220*t)+AI))}function uk(e){return Xt((e-xe.ciel.debut)/xe.ciel.duree)}function fk(e){return 1-uk(e)}function kI(e,t,n,o,r){const s=Wx[e];if(t<s)return null;const i=(t-s-Jg)/wi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Hi((t-s)/Jg,0,1),l=a*wi.traversee/wi.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Xt(i),seche:!0}}function LI(e,t){return Hi((t-Wx[e])/.5,0,1)}function B5(e,t,n,o){const r=MI(t,n)+(o?xe.page.retardVrai:0);return Hi((e-r)/xe.page.lavage,0,1)}function Xg(e){return 1-Xt((e-.15)/.4)}const EI=10.5;function SI(e){if(e>=xr)return null;const t=xI,n=1-Xt((e-t)/(.6*(xr-t))),o=1-Xt((e-(t+.3*(xr-t)))/(.7*(xr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function PI(e,t,n,o,r=1){if(e<Wg)return null;const s=Gn.naissanceRayon/EI,i=SI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Gn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Hg){const p=Xt((e-Wg)/Gn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Xt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Gn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Yg){const p=Xt((e-Hg)/Gn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:mI(s,1,p),peur:Gn.peur*(1-p),regard:f(g,y)}}if(e<ck){const p=(e-Yg)/Gn.deroule,m=Xt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Gn.souffle*r*Math.sin(Math.PI*Hi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<yu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function TI(e,t,n){const o=Xt((e-.6)/.4);if(o<=0)return null;const r=1-Xt((e-(xr-.3))/.3),s=xe.reserve,i=e<yu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=xr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function DI(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:yI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function dk(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:Xt((e-n.debut)/n.fondu)}function BI(e){return Hi((e-yu)/xe.stick,0,1)}function RI(e){return e<xe.rampe?0:Xt((e-xe.rampe)/(xr-xe.rampe))}function FI(e){return 1-Xt((e-(xr-xe.pluie))/xe.pluie)}function Rs(e=u){return e.gcPhase!=="none"}function ba(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function $I(e=u){return e.gcPhase==="montee"&&e.gcT>=zg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Fr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function lr(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Kg(e=u){return e.gcPhase==="retour"&&lr(e)>=lk.main}const L2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function lf(e){const t=or(e),n=_e.zephyr,o=Math.max(L2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,L2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*L2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function II(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return RI(lr(e));case"effondrement":return 1-or(e.gcT).effondrement;default:return 0}}function Ms(e=u){return e.gcPhase==="retour"?uk(lr(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-sk(e.gcT)}function qI(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=fl+Oe.relais;case"retour":return dk(lr(e),t)<1;default:return!0}}function Bl(e,t=u){return ba(t)||Rs(t)&&t.gcPremier.coupe[e]}function _I(e,t=u){const n=t.gcPremier.depart[e];if(!Rs(t)||n<0)return null;const o=(t.gcT-n)*_/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Rl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ze.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function fm(){return Math.min(u.width,u.height)}function Yt(){return fm()*ln.coeur/Mx}function OI(){return fm()*.174}function Yx(){return fm()*ln.portee/Mx}function R5(){return fm()*ln.rupture/Mx}function UI(){return u.currentSpeed*(ln.vit/2.4)}function Fl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=V((e-t.x)/OI(),0,1);return n+(1-n)*o}function ws(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function NI(e,t,n){K8(e,t,n)}function hk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Zg(e,t){const n=e.w??ye,o=sd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(hk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function As(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function F5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Fl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),As(x)}function QI(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(F5(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(F5(e,n,(c+l)/2,e.w??ye,l-c,-1))}function dm(){const{braise:e}=u;e&&(kr.tremble>0?e.trem=0:pk())}function pk(){const{braise:e}=u;if(!e)return;const t=kr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(As({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(As({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}qC(e,t,Fi),u.braise=null}function jI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(As({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function uc(){const{relic:e}=u;e&&(Or.tremble>0?e.trem=0:mk())}function mk(){const{relic:e}=u;if(!e)return;const t=Or,n=e.s*.6-Kp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(As({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(As({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}qC(e),u.relic=null}function GI(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Rx(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,uc(),dm())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/kh),s=e+Yt()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=ln.fond*r*u.slowMul;u.birdX=Math.min(e-De,u.birdX+a/l*f),u.birdY=V(u.birdY+c/l*f,cn+De,t-cn-De);const d=Math.min(1,u.tnWarn/kh);u.tnScroll=1-(1-U3)*(1-(1-d)*(1-d)),u.tnWarn>=kh&&(u.tn={x:e+Yt()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=UI()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=V(o,-.5,ln.chase)*u.slowMul,n.y=V(n.y,Yt(),t-Yt()),n.ring+=.05*u.slowMul,n.x<-Yt()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/aB)),u.tnScroll=1-(1-U3)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",od(u,"tn"))}function zI(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Yx()),c=Math.max(0,ln.force-ln.fond),l=(ln.fond+c*Math.pow(a,ln.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=V(u.birdX,De,n-De),u.birdY=V(u.birdY,cn+De,o-cn-De),i<Yt()?u.invulnTimer>0||L1.actif?(u.birdX=V(u.birdX-r/i*(Yt()+6),De,n-De),u.birdY=V(u.birdY-s/i*(Yt()+6),cn+De,o-cn-De),!1):(e(),!0):!1}function $5(e,t,n){K8(e,t,n)}function VI(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Fr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Sa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Fr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of sd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?($5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&RC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):($5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Sa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function JI(){const{tn:e}=u;if(!e)return;const t=Yx()*1.1,n=Yt(),o=[];for(const r of u.obs){if(r.dead||ws(r))continue;const s=e.x-$x(r),i=e.y-Ix(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){I5(r)&&(Zg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*ln.frag*.06*u.slowMul,(a<R5()||r.fat>=1||I5(r))&&(Zg(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){jI(r,o),r.dead=!0;continue}}}else NI(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<R5()){QI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function I5(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+O3.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=O3.pas)}function WI(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(w$(Yt()),u.tnAffluxT=iB):u.tnAffluxT=0}const Xd=()=>{},fc={onDeath:Xd,onLaunch:Xd,onRelicCaptured:Xd,onStake:Xd};function gk(e){Object.assign(fc,e)}const yk={relics:!1};function P0(e){return`Niveau ${e}`}const bk=[1,1.5,2,2.5,3];function uf(e){return bk[e-1]??1}function $l(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const HI=120,xk=HI+350,YI=600,XI=1e3,KI=xk+YI+XI,Kd=new WeakMap;function ZI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function eq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Kd.set(e,(Kd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=P0(t),o.append(r),o.setAttribute("aria-label",n?`${P0(t)} réussi`:P0(t)),!(e instanceof HTMLElement))return;const s=e,i=Kd.get(s)??0,a=()=>Kd.get(s)===i&&s.isConnected;ZI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},xk)})}function tq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Fs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function dc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&eq(o,H.active?H.level:null,t)}let ey=-1,T1=-1,ff=-1,ty=null,Vc=mo;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let go=null;const Va=()=>D("taw")?.querySelector(".g-head h2")??null;function Sr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){ie(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function nq(){ey=-1,T1=-1,ff=-1,ty=null,Vc=mo,Kx()}function hm(){const e=Math.floor(u.score);e!==ey&&(ey=e,Sr("tawScore",e));const t=Math.floor(u.souffle);t!==T1&&(T1=t,Sr("tawSouffle",t));const n=u.avale.rougit>0;n!==ty&&(ty=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==ff&&(ff=o,qi())}function qi(){const e=Math.max(0,u.lives);e>mo&&(Vc=Fx),Fs("tawLives",e,Vc,Vc-mo),Xx(),Vc>mo&&e<=mo&&iq()}function Xx(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function vk(){const e=Va();if(!e)return[];if(go===null){go=e.textContent??"",e.setAttribute("aria-label",go),ie(e);for(const t of go){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function ny(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),Xx();return;case"lettre":{Se.lettres.add(e.rang),vk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&Sr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,Va()?.classList.add("parti");return}}function Mk(){return[...go??Va()?.textContent??""].length}function oq(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function rq(){return Se.coeurs}function ld(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function ud(e){if(e.sorte==="lettre"){const t=Va();if(!t||e.rang<0)return null;if(go!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function sq(e,t=!0){if(!Se.coeurs.delete(e)||(ff=Math.max(0,u.lives),qi(),!t))return;const n=ld(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function q5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function wk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function Kx(){if(!wk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&Xx(),go!==null){const n=Va();n&&(n.textContent=go,n.removeAttribute("aria-label")),go=null}for(const n of t){const o=D(n);o&&Sr(n,o.textContent??"")}for(const n of Se.cases)q5(D(n));Se.cases.clear(),Se.nom&&q5(Va()),Se.nom=!1}const E2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let S2=!1;function Ak(e){if(e===null){if(!S2)return;S2=!1;for(const s of E2)D(s)?.style.removeProperty("opacity");const r=Va();r&&go!==null&&!wk()&&(r.textContent=go,r.removeAttribute("aria-label"),go=null);return}S2=!0;const t=vk(),n=t.length+E2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),E2.forEach((r,s)=>o(D(r),t.length+s))}function iq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Vc=mo,qi()},{once:!0}))}function aq(){ff=Math.max(0,u.lives),qi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>mo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function e0(e){T1=e,Sr("tawSouffle",e)}function cq(){const e=D("tawSouffle");e&&(Na(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function fd(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Na(t,"bump"))}function Ck(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||ba(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Bl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Bl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const lq=60;function uq(){const e=ad(),t=GE(Gl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:Ty(t,zE),gris:Ty(t,uG),nuit:t.nuit,teinte:VE(t.nuit)}}let df=1;function $s(){return df}function Zx(e,t=1){const n=e.canvas;df>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-df)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let _5=-1;function fq(e=document.documentElement){const t=uq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*lq),r=t.nuit>0;if(o===_5&&r===e.classList.contains("nuit"))return;if(_5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);df=1;return}const s=Gl(Q.heure,{trou:0,defi:Q.etats.defi},0,ad()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),df=Number((t.teinte*100).toFixed(1))/100}const D1=new Map;function ev(e,t=$s()){const n=Math.min(1,b8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=D1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,D1.set(o,r)),r}function pm(e,t=$s()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function bn(e,t=$s()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=D1.get(n);return o||(o=`#${pm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,D1.set(n,o)),o}function tv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Bl("bleue")}function nv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Bl("rouge")}function B1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function Zd(e,t){return e+Math.random()*(t-e)}function dq(e){if(e<0||e>=ct.duree)return 0;if(e<ct.montee)return e/ct.montee;const t=(e-ct.montee)/(ct.duree-ct.montee);return 1-t*t*(3-2*t)}function hq(e){const t=Math.round(Zd(ct.vieMin,ct.vieMax)),n=Zd(ct.elanMin,ct.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:Zd(-.15,.15),vie:t,vieMax:t,r:Zd(ct.rMin,ct.rMax),cote:e}}function dl(e){if(e<0)return 0;const t=Math.min(1,e/ct.course);return(1-Math.cos(Math.PI*t))/2}function O5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ct.course&&(r=-1,o=0)):o>=0&&(o++,n=dq(o),o>=ct.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ct.tombe)),{presence:n,t:o,pret:t,c:r}}function U5(e,t){if(!(t<0||t>=ct.emission))for(let n=0;n<ct.debit;n++)u.nueeGrains.push(hq(e))}function pq(){const e=gu(),t=O5({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(tv()||B1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=O5({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(nv()||B1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,U5("bleue",u.nueeBleueT),U5("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ct.frein,s.vy=Math.max(-.35,Math.min(ct.erranceMax,s.vy+(Math.random()-.5)*ct.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const N5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],mq={bleue:N5($i),rouge:N5(pu)};function ua(e,t=1){const[n,o,r]=pm(mq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const oy=Ke.coudeTrait,Iu=oy*.9;function P2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function Q5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ja(e,t+(n-t)*i/s,o));return r}function gq(e,t,n){const o=ov(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(P2(e,Q5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ua(t.cote),oy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));P2(e,Q5(t,t.sBas,i,o),ua(t.cote),oy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Jc(t,i,n),l=Jc(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Ja(t,t.sBas,o):[a.x,a.y],h=l?Ja(t,t.sHaut,o):[f.x,f.y];let p=ua(t.cote),m=Iu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ua(t.cote,1-.75*Math.min(1,g)),m=Iu+(.5-Iu)*Math.min(1,g)}else{const g=Tk(t,i,n);g>0&&(p=ua(t.cote,1-.5*g),m=Iu+(.6-Iu)*g)}P2(e,[d,h],p,m)}}function yq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)gq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ua(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ua(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function at(e,t){return e+Math.random()*(t-e)}const nt={w:Ke.ref,bord:0,r:Ke.coudeR,cote:Ke.coudeCote,rb:Ke.coinBas,bas:Ke.basLong};function bq(e){Object.assign(nt,e)}function dd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function kk(e=nt){const t=dd(e);return t.total>0?t.droit/t.total:1}function xq(e=nt){const t=dd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function vq(e,t=nt){const n=dd(t),o=n.droit+n.arc+n.cote*Ke.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Pa(e,t,n=nt){const o=dd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function Mq(e,t){return Pa(e,dl(t)).x/nt.w}function wq(e,t){return Pa(e,dl(t)).y}function mm(e){u.filetGrains.length<Ke.max&&u.filetGrains.push(e)}function Aq(e,t){const n=Mq(e,t),o=wq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ke.traineeDebit;s++){const i=Math.round(at(22,46));mm({cote:e,u:n,y:o+at(-1,1),vx:r*at(0,.35),vy:at(-.25,.45),vie:i,vieMax:i,r:at(.6,1.5)})}}function Cq(e){const t=Pa(e,1),n=t.x/nt.w,o=e==="bleue"?1:-1;for(let r=0;r<Ke.bris;r++){const s=Math.round(at(20,40));mm({cote:e,u:n,y:t.y,vx:o*at(.2,1.4),vy:at(-.8,1.4),vie:s,vieMax:s,r:at(.8,1.8)})}}function kq(e){if(Eq(e),Math.random()>Ke.fumee)return;const t=Math.round(at(50,95)),n=at(.01,.49);mm({cote:e,u:e==="bleue"?n:1-n,y:at(-1,1),vx:at(-.12,.12),vy:at(-.22,.22),vie:t,vieMax:t,r:at(.6,1.7)})}function Lq(e,t){const n=nt.bord+t;return{u:(e==="bleue"?n:nt.w-n)/nt.w,y:nt.r+Math.random()*nt.cote}}function Eq(e){if(nt.cote<=0||Math.random()>Ke.fumeeCote)return;const t=Math.random()<.5,n=Lq(e,t?-at(1,3):at(1,4)),o=Math.round(at(50,95)),r=e==="bleue"?1:-1;mm({cote:e,u:n.u,y:n.y,vx:r*(t?-at(.02,.1):at(.05,.3)),vy:at(-.15,.15),vie:o,vieMax:o,r:at(.6,1.7),pale:t?1:Ke.dedans})}function Sq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,dl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ke.coudeTombe),r.a===0&&(r.e=0))}function Pq(e){if(u.injecting)return null;const t=_I(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function Tq(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Sq(n,o,r,Pq(n)),e)continue;o>0&&Aq(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&Cq(n),r&&o<0&&kq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ke.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const j5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Dq={bleue:j5($i),rouge:j5(pu)};function xa(e,t){const[n,o,r]=pm(Dq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let G5=null,Lk=0,es=null,R1=!1;function Bq(){if(!es)return null;const e=es.y0-es.oy;return{yF:e,r:nt.r,haut:e+nt.r,bas:e+nt.r+nt.cote,xG:nt.bord-es.ox,xD:nt.w-nt.bord-es.ox}}let eh=null;function Rq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;Lk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(es={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return bq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ke.basLong,(t/2-m-f)/2))}),d}function Fq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Rq(e,t,n);if(e!==G5&&(G5=e,eh=e.getContext("2d"),R1=!1),!eh)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,R1=!1),eh.setTransform(r,0,0,r,0,0),{c:eh,w:t,h:n,y0:o}}function z5(e,t,n,o){const r=Pa(t,dl(n)),s=r.x,i=o+r.y,a=dl(n),c=dl(Math.max(0,n-Ke.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Pa(t,c+(a-c)*y/l),M=Pa(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=xa(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=$r();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,xa(t,1)),h.addColorStop(.45,xa(t,.55)),h.addColorStop(1,xa(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function F1(e){const t=u.coudes[e];return t.a>0&&t.e>kk()}function $q(){return!F1("bleue")&&!F1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function V5(e,t,n){const o=u.coudes[t],r=kk();if(!F1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=xq(),c=dd(nt),l=(c.droit+c.arc+c.cote*Ke.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let P=0;P<=E;P++){const T=Pa(t,A+(w-A)*P/E);k.push({x:T.x,y:n+T.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=$r(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ke.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=xa(t,s),e.lineWidth=Ke.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-vq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=Ke.coudeGomme,d(E),e.stroke(),e.strokeStyle=xa(t,s*C),e.lineWidth=Ke.coudeTrait,d(E),e.stroke()}}function J5(e,t){if(!e)return;const n=F1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(nt.bord+nt.r-Lk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function W5(){const e=Fq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");J5(s,"bleue"),J5(i,"rouge");const a=$q()||ba();if(!(a&&!R1)&&(t.clearRect(0,0,n,o),R1=!a,!a)){V5(t,"bleue",r),V5(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ke.grainAlpha*(c.pale??1);t.fillStyle=xa(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&z5(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&z5(t,"rouge",u.nueeRougeC,r),es&&yq(t,es.ox,es.oy),Zx(t)}}function Iq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function ry(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=hd(M,x,A,w,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function gm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function sy(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function hf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function hd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function T2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const qq=[];function Ek(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:qq}function T0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function _q(e,t,n){const o=e/2,r=t/2;let s=t*Ht.hauteur/2,i=s*Ht.rapport;i>e*Ht.largeur/2&&(i=e*Ht.largeur/2,s=i/Ht.rapport);const a=[];for(let p=2;p<=Ht.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Ht.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Oq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Uq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function H5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const Y5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Nq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function Qq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Ht.desordre)*t,i+(y+.5+(n()-.5)*Ht.desordre)*t])}const d=Ht.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,P],T)=>{C[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(T)});const E=[];return f.map((k,P)=>{let T=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const F=Math.floor(k[0]/d),$=Math.floor(k[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const O=F+I-y,U=$+B-b;if(O<0||U<0||O>=A||U>=w)continue;const J=C[U*A+O];for(const j of J){const Y=f[j];j!==P&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&E.push(j)}}E.sort((I,B)=>I-B);let R=H5(T,k);for(const I of E){const B=f[I];if(T.length<3||Math.hypot(B[0]-k[0],B[1]-k[1])<1e-6)continue;const O=B[0]-k[0],U=B[1]-k[1];O*O+U*U>4*R*(1+1e-9)+1e-6||([T,S]=Uq(T,S,k,B,I),R=H5(T,k))}return{x:k[0],y:k[1],poly:T,nb:S}})};let p=h();for(let y=0;y<Ht.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Nq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(Y5(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(Y5(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function jq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Sk(e,t){return Math.max(Ht.passage*e,2*t+1+2*Ht.ploieMin)}const Pk=e=>e/2-1,th=3;function X5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function Gq(e,t,n,o,r,s,i,a=Ht.voronoi){const c=_q(e,t,r),l=o==="voronoi"?Qq(c,n*a,r):Oq(c,e,t,n),f=l.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=Sk(o==="voronoi"?n*a:n,s),h=(z,N)=>{const K=l[z],Z=K.nb[N];return Z>=0&&!!f[Z]&&jq(K,N)>=d},p=(z,N)=>{const K=l[z].nb[N];return K<0||!f[K]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((z,N)=>{if(!f[N]||m[N]>=0)return;const K=g.length;let Z=0;m[N]=K;for(const ae=[N];ae.length;Z++){const he=ae.pop();l[he].nb.forEach((Me,Ue)=>{h(he,Ue)&&m[Me]<0&&(m[Me]=K,ae.push(Me))})}g.push(Z)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((z,N)=>{if(!f[N]||m[N]!==y)return;const K=z.poly.length,Z=ae=>{const[he,Me]=z.poly[ae],[Ue,Lt]=z.poly[(ae+1)%K];return p(N,ae)&&Me-Lt>=Math.abs(Ue-he)&&Me>Lt};for(let ae=0;ae<K;ae++){if(!Z(ae)||Z((ae-1+K)%K))continue;let he=ae;for(;Z((he+1)%K)&&(he+1)%K!==ae;)he=(he+1)%K;const Me=z.poly[ae],Ue=z.poly[(he+1)%K],Lt=Me[1]-Ue[1],ke=Pk(n);if(ke<i+2||Lt<2*ke+2||Math.abs(Ue[0]-Me[0])>.6*Lt)continue;const pe=Math.min(Math.max(z.y,Ue[1]+ke+1),Me[1]-ke-1),Le=(Me[0]+Ue[0])/2+Math.abs(pe-t/2)*3;if(Le>=A)continue;const je=fr=>[Me[0]+(Ue[0]-Me[0])*(Me[1]-fr)/Lt,fr],Cn=je(pe-ke),Zt=je(pe+ke),Qr=Math.max(Cn[0],Zt[0])+ke+1;S(z.poly,Qr,Cn[1],Zt[1])&&T(N,ae,he,Math.min(Cn[0],Zt[0])-.5,pe-ke-th,pe+ke+th)&&(A=Le,b=N,M=ae,x=he,w=[Cn,Zt],C=Qr)}}),b<0)return null;{const z=l[b],N=z.poly.length;if(x!==M){const K=[];for(let he=0;he<N;he++)(M<=x?he>M&&he<=x:he>M||he<=x)||K.push(he);const Z=K.map(he=>z.poly[he]),ae=K.map(he=>he===M?-1:z.nb[he]);M=K.indexOf(M),z.poly=Z,z.nb=ae}}const E=new Uint8Array(l.length);E[b]=1;for(const z=[b];z.length;){const N=z.pop();l[N].nb.forEach((Z,ae)=>{h(N,ae)&&!E[Z]&&(E[Z]=1,z.push(Z))})}l.forEach((z,N)=>{E[N]||(f[N]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((z,N)=>{f[N]&&(k[N]=P.length,P.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function T(z,N,K,Z,ae,he){for(let Me=0;Me<l.length;Me++){if(!f[Me]||m[Me]!==y)continue;const Ue=l[Me],Lt=Ue.poly.length;for(let ke=0;ke<Lt;ke++)if(!h(Me,ke)&&!(Me===z&&(N<=K?ke>=N&&ke<=K:ke>=N||ke<=K))&&X5(Ue.poly[ke],Ue.poly[(ke+1)%Lt],Z,ae,he))return!1}return!0}function S(z,N,K,Z){return[K+s,(K+Z)/2,Z-s].every(ae=>hf(z,N,ae)&&Vq(z,N,ae)>=s)}const F=[];l.forEach((z,N)=>{if(!f[N])return;const K=k[N];P[K].nb=z.nb.map((Z,ae)=>h(N,ae)?k[Z]:(Z>=0&&f[Z]&&Z>N&&F.push({base:[z.poly[ae],z.poly[(ae+1)%z.poly.length]],cases:[K,k[Z]]}),-1))});const $=[],R=l[b],I=R.poly[M],B=R.poly[(M+1)%R.poly.length];l.forEach((z,N)=>{f[N]&&z.poly.forEach((K,Z)=>{!p(N,Z)||N===b&&Z===M||$.push({a:K,b:z.poly[(Z+1)%z.poly.length],i:k[N],pris:!1})})});const O=(z,N)=>Math.abs(z[0]-N[0])<.01&&Math.abs(z[1]-N[1])<.01,U=[I,B];let J=B,j=[B[0]-I[0],B[1]-I[1]];for(let z=0;z<=$.length&&!O(J,I);z++){let N=null,K=1/0;for(const Z of $){if(Z.pris||!O(Z.a,J))continue;const ae=[Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]],he=Math.atan2(j[0]*ae[1]-j[1]*ae[0],j[0]*ae[0]+j[1]*ae[1]);he<K&&(K=he,N=Z)}if(!N)return null;N.pris=!0,U.push(N.b),J=N.b,j=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(J,I))return null;U[U.length-1]=I;for(const z of $)z.pris||F.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:X}=ry(U,w),ve=[Y,X].map(z=>{const[N,K,Z]=z,ae=Math.hypot(K[0]-N[0],K[1]-N[1])<Ht.recolle,[he,Me]=ae?[K,Z]:[N,K];return Me&&Me[0]-he[0]<-.5*Math.abs(Me[1]-he[1])?null:he});if(!ve[0]||!ve[1]||(w=[ve[0],ve[1]],!S(R.poly,C,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-th,K=w[1][1]+th;for(let Z=1;Z<U.length;Z++)if(X5(U[Z-1],U[Z],z,N,K))return null}return{cases:P,cote:n,entree:k[b],contour:Jq(U,r),bouche:w,xEntree:C,fixes:F,grille:null,creusage:{suite:Ht.suite,porte:Ht.porte}}}function zq(e,t,n,o,r,s){const i=n,a=Pk(n);if(a<r+2)return null;const c=Sk(n,o),l=Math.min(t*ea.hauteur/2,e*ea.largeur/2),f=Math.max(2,Math.floor(l/i-ea.coeur)),d=B=>(ea.coeur+B-1)*i,h=[1,ea.premier];for(let B=2;B<=f;B++){const O=h[B-1],U=2*Math.PI*(d(B)+i/2)/O,J=2*d(B)*Math.sin(Math.PI/(2*O));h.push(U>ea.dedouble*i&&J>=c?O*2:O)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,O)=>{const U=h[B];return p[B]+(O%U+U)%U},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=B=>A+(B%m+m)%m*x,C=(B,O)=>{const U=w(O);return[b+B*Math.cos(U),M+B*Math.sin(U)]},E=(B,O)=>[b+B*Math.cos(O),M+B*Math.sin(O)],k=(B,O,U)=>{const J=Math.max(2,Math.ceil((U-O)*x*B/4)),j=w(O),Y=[C(B,O)];for(let X=1;X<J;X++)Y.push(E(B,j+(U-O)*x*X/J));return Y.push(C(B,U)),Y},P=d(f+1),T=Math.asin(a/P),S=E(P,Math.PI-T),F=E(P,Math.PI+T),$=()=>{const B=Math.max(1,Math.ceil((x/2-T)*P/4)),O=w(0),U=w(1),J=[C(P,0)];for(let j=1;j<B;j++)J.push(E(P,O+(Math.PI-T-O)*j/B));J.push(S,F);for(let j=1;j<B;j++)J.push(E(P,Math.PI+T+(U-Math.PI-T)*j/B));return J.push(C(P,1)),J},R=[];{const B=d(1),O=y(1),U=Array.from({length:ea.premier},(J,j)=>k(B,j*O,(j+1)*O));R.push({x:b,y:M,poly:U.map(J=>J[0]),nb:U.map((J,j)=>g(1,j)),arcs:U,fin:U.flatMap(J=>J.slice(0,-1))})}for(let B=1;B<=f;B++){const O=h[B],U=y(B),J=d(B),j=d(B+1);for(let Y=0;Y<O;Y++){const X=Y*U,ve=X+U,z=[],N=[],K=[];if(B===f){const Ue=B===f&&Y===0?$():k(j,X,ve);z.push(Ue[0]),N.push(-1),K.push(Ue)}else{const Ue=h[B+1]/O,Lt=y(B+1);for(let ke=0;ke<Ue;ke++){const pe=k(j,X+ke*Lt,X+(ke+1)*Lt);z.push(pe[0]),N.push(g(B+1,Y*Ue+ke)),K.push(pe)}}z.push(C(j,ve)),N.push(g(B,Y+1)),K.push(null),z.push(C(J,ve)),N.push(B===1?0:g(B-1,Math.floor(Y*h[B-1]/O))),K.push(k(J,X,ve).reverse()),z.push(C(J,X)),N.push(g(B,Y-1)),K.push(null);const Z=[];z.forEach((Ue,Lt)=>{const ke=K[Lt];ke?Z.push(...ke.slice(0,-1)):Z.push(Ue)});const ae=w(X)+U*x/2,[he,Me]=E((J+j)/2,ae);R.push({x:he,y:Me,poly:z,nb:N,arcs:K,fin:Z})}}const I=[];for(let B=0;B<m;B++){const O=R[g(f,B)].arcs?.[0];I.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:R,cote:n,entree:g(f,0),contour:I,bouche:[F,S],xEntree:Math.max(F[0],S[0])+a+1,fixes:[],grille:null}}function Vq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=hd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function Jq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Wq(){const e=Bq();if(e)return e;const t=u.width,n=u.height,o=Ke.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ve,xD:t+Ve}}let $1=0;const iy=(e,t,n)=>e+(t-e)*n,Hq=(e,t,n)=>{const o=V((n-e)/(t-e),0,1);return o*o*(3-2*o)},Mt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Il=e=>e.cote==="bleue"?-1:1;function Yq(e){const t=V(e,0,1);return V(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Xq(e){let t=ql(e);const n=iv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=av(t,n),o++;return Math.max(1,o)}function ov(e){if(e.cote==="bleue")return e.bord0+u.dlXG+Ve;const t=u.dlLab,n=u.width+Ve;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Ja(e,t,n){if(t<e.arc){const o=-Math.PI/2+Il(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Jc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Kq(e,t){return Hq(e.necrose,e.cede,t)}function Tk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:Kq(e,n)*(1-t/Ee.jonction*.6)}function Zq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=u.dlFilD,l=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Ee.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ja(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=V(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(Mt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function e_(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=Xq(e),u.dlRetrait={bleue:!1,rouge:!1},$1=u.dlS,te())return;const t=Wq();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(Zq(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function t_(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function ym(e){u.dlGrains.length<Ee.grains&&u.dlGrains.push(e)}function K5(e,t,n){ym({k:"fibre",cote:e.cote,x:t-Il(e),y:n,vx:-Il(e)*Mt(15,65)/60,vy:Mt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Dk(e,t,n,o,r){const s=Math.round(Mt(30,42));ym({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:Mt(.6,1.3)})}function ay(e,t,n,o){ym({k:"cendre",cote:e.cote,x:t,y:n,vx:Mt(o?-30:-18,o?30:18)/60,vy:(Mt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:Mt(.45,1)})}function n_(e,t,n,o){const r=Math.round(Mt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;ym({k:"cendre",cote:e.cote,x:t,y:n,vx:Mt(-6,6)/60,vy:(Mt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:Mt(.5,1.1),tient:r,suit:o})}function cy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Bk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Il(e):-Il(e);s.px=s.x-a*Ee.fouet*i*n}}function Bk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+Mt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function o_(e,t,n){const o=u.height,r=u.dlS,s=ov(e),i=t.xPente-gd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*V(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=V((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:iy(pd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:iy(md(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,V(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,V(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&Bk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,cy(e,n))}function r_(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(Mt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(Mt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+iy(Ee.defaitMin,Ee.defaitMax,V(i,0,1))*Mt(.85,1)}}function s_(e,t){const n=u.dlS,o=u.dlXG,r=u.width+Ve,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-gd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[pd,md]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function i_(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function a_(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=$1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+Ve;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&hf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of s_(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(i_([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?n_(e,y+Mt(-1.2,1.2),b+Mt(-1.2,1.2),a):ay(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=Mt(10,50)/60;Dk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function c_(e,t,n){const o=e.pts.length-1,r=Il(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Jc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Ee.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Ee.tordY*Math.sin(9.1*l+C)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*Tk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Jc(e,h,t)?[p.x,p.y]=Ja(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Jc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Jc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function l_(e,t,n){const o=ov(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Yq(t/Math.max(1,Ee.decolle*u.dlFilD)),e.sHaut>=e.long&&cy(e,t)):n?o_(e,n,t):cy(e,t),e.lache<0)){const[s,i]=Ja(e,e.sHaut,o);if(e.sHaut>0&&K5(e,s,i),e.sBas<e.long){const[a,c]=Ja(e,e.sBas,o);K5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&r_(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(c_(e,t,o),e.cote==="rouge"&&n&&a_(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Ee.jonction));Dk(e,s.x,s.y,Mt(-18,18)/60,Mt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&ay(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)ay(e,c,l,!0)}}function u_(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function f_(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)l_(r,e,t);u.dlFils=u.dlFils.filter(r=>!u_(r,e));const n=u.dlS-$1;$1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const bm=6,Rk=Math.PI/6,Z5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Bh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function e4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function t4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Fk(e,t,n,o,r){const s=e4(e,t,n),i=e4(e,t,o),a=t4(e,t,n),c=t4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function rv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const d_=Math.PI/9;function I1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=rv(e[a-n],e[a],e[a+n]),s>d_))break}return r}function n4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=rv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Bh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(I1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(I1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...Fk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function o4(e,t,n=bm){const o=Bh(e),r=Bh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,I1(a,c,-1,l),I1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Bh(a),h=Fk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const r4=()=>!1;function h_(e,t=bm,n=!1,o=Rk,r=r4,s=r4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!Z5(c,a))&&i.push(a)}if(n){for(;i.length>2&&Z5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return n4([d,...h,d],t,o,r,s)}return i.length<3?i:n4(i,t,o,r,s)}const p_=.12,s4=.14;function i4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function $k(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function m_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function g_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=m_($k(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-s4,Math.min(s4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*p_}}}const Ve=.75,rr=e=>{const t=V(e,0,1);return t*t*(3-2*t)};function Wa(){return oe.boule+.75}function y_(e){return Math.max(0,(e-2*Wa()-1)/2)}function b_(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ve,xPente:Math.min(l-n,Math.max(n,e*oe.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function a4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=T0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ve,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const x_=["rectangle","grille","voronoi","rond"];function v_(e,t=Ie){const n=x_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*M_(e,t,n,o,r){if(o==="rond"){const i=zq(e,t,n,Wa(),De,r);if(i)return{plan:a4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Gq(e,t,n,o,r,Wa(),De);if(a)return{plan:a4(e,t,a),forme:a};yield}const s=b_(e,t,n);return{plan:s,forme:Iq(s)}}let Ik=null;function yae(e){Ik=e}function pd(e,t,n){return n>=e.xBouche?null:qk(e,n,t/2-e.demi,e.milieu-e.g)}function md(e,t,n){return n>=e.xBouche?null:qk(e,n,t/2+e.demi,e.milieu+e.g)}function gd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function qk(e,t,n,o){const r=gd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const hl=e=>1<<e;function sv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function c4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of sv(e,s))e.ouvert[s]&hl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ha(e,t){const n=e.cases[t];return[n.x,n.y]}function w_(e,t){return sv(e,t).filter(([,n])=>e.ouvert[t]&hl(n)).length}function A_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],T=sv(e,P).filter(([$])=>!l[$]);if(!T.length){f.splice(k,1);continue}const[S,F]=T[Math.floor(t()*T.length)];c[P]=c[P]|hl(F),c[S]=c[S]|hl(s[S].nb.indexOf(P)),l[S]=1,f.push(S)}const d=c4({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&w_({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=c4({cases:s,ouvert:c},p),g=sy(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=T0(g),A={x0:y,y0:b,x1:M,y1:x},w=ry(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((T,S)=>{if(!(c[P]&hl(S)))return;const F=k.poly[(S+1)%k.poly.length];C=Math.min(C,Math.hypot(F[0]-T[0],F[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:y_(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:T2(s.map(k=>T0(k.fin??k.poly)),A,e.cote,0),seauxMurs:T2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=E_(E,e.fixes,t),E.joints=C_(E.murs,g),e.grille||(E.contour=L_(e.contour,E.joints),E.enroule=ry(sy(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=T2(E.murs.map(k=>T0(k.base)),A,e.cote,2*Wa()+E.ploie),E}function C_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=hd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function k_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function _k(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function L_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function E_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=Ha(e,e.entree),[d,h]=Ha(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,P]=E[0],[T,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(T-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&hl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Ya(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const T=Math.pow(Math.sin(Math.PI*P),1.3),S=Math.sin(Math.PI*P+o*.03+t*6);return r*n*T*(.8*x+.2*S)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const T=P/s,S=A(T);w.push([i+f*T+p*S,a+d*T+m*S])}return w}const C=[0];for(let P=1;P<e.length;P++){const[T,S]=e[P-1],[F,$]=e[P];C.push(C[P-1]+Math.hypot(F-T,$-S))}const E=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const T=P/s,S=T*E;for(;k<e.length-1&&C[k]<S;)k++;const[F,$]=e[k-1],[R,I]=e[k],B=Math.hypot(R-F,I-$)||1,O=P===s?1:(S-C[k-1])/B,U=A(T);w.push([F+(R-F)*O-(I-$)/B*U,$+(I-$)*O+(R-F)/B*U])}return w}function yd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(V((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function Ok(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=V(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function l4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=Ok(e,t,s,i,a,c);l&&o(l)}}function Uk(e){return Math.ceil(gm(e)/4)}function S_(e,t,n,o,r){const s=Wa(),i=e.ploie,a=Ek(e.seauxMurs,t.x,t.y);for(const c of e.contour)l4(t,s,Ya(c.base,c.graine,n,o,i,Uk(c.base)),r);for(const c of a){const l=e.murs[c];l4(t,s,Ya(l.base,l.graine,n,o,i),r)}P_(e,t,s)}function P_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=hd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=hf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function T_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,S_(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*l,i.vy-=(1+oe.rebond)*d*f)});return i}function Ta(e){return e.cote*.42}function D_(e,t,n){const[o,r]=Ha(e,e.sortie);return Math.hypot(t-o,n-r)<Ta(e)}function q1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>Ya(l.base,l.graine,t,n,o,Uk(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(_k(e,g[0],g[1])||rv(p[p.length-2],g,m[1])<=Rk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=o4(s[f],s[l]);continue}const[y,b]=o4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Nk(e,t,n){return sy(q1(e,t,n),e.contour.map(o=>o.rebours))}function Qk(e,t,n){const o=oe.sortie,r=Ta(e);if(n<o.effaceFin){const[a,c]=Ha(e,e.sortie),l=V((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=V((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*rr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=V((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=V((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=V((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function xm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return B_(h)}function B_(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function R_(e,t,n){return t+n>=e.xGoulot}function F_(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return rr(Math.min(1,e/oe.paniqueMonte))}return 0}function $_(e){return e.xEntree-Wa()+.5}function jk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=pd(e,t,f+m),y=md(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=V(s,d+i,Math.max(d+i,h-i));return[l,p]}function iv(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function av(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function bd(e){const t=1-u.dlS/ql(e);return V((t-.45)/.5,0,1)}function Gk(e,t){return rr((e-.1-.6*t)/.3)}function I_(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,mn=null,uc(),dm()}let mn=null;function q_(){const e=u.width,t=u.height;if(mn&&(mn.W!==e||mn.H!==t)&&(mn=null),!mn){const n=u1("formeDedale"),o=Ik??v_(u.dlForme,n),r=u1("dedale");mn={W:e,H:t,forme:o,rng:r,essais:M_(e,t,zk(oe.cases),o,r),trace:null}}if(!mn.trace){const n=mn.essais.next();return n.done&&(mn.trace=n.value),!1}return!0}function zk(e){return e[Math.min(u.dlCompte,e.length-1)]}function __(){const e=q_(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<oe.blanc||!e||!mn?.trace)return;const{plan:o,forme:r}=mn.trace;u.dlForme=mn.forme,u.dlPlan=o,u.dlLab=A_(r,mn.rng),mn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=ql(o),u.dlXG=-Ve,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(zk(oe.chrono)*60),u.dlChrono=u.dlChronoMax,e_(o)}function ql(e){return u.width+Ve-e.xPente+gd(e)+10}function xd(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,t_(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,od(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=p8,u.invulnTimer=90)}function O_(e){(u.dlBoule>0||U_(u.dlS,iv(ql(e),u.currentSpeed))<=oe.mue+oe.roulade||R_(e,u.birdX-u.dlS,De))&&Vk()}function U_(e,t){let n=0;for(;e>0&&n<1e4;)e=av(e,t),n++;return n}function Vk(){const e=u.dlBoule+1/oe.mue;u.dlBoule=e>1-1e-9?1:e}function N_(){return De+(Wa()-De)*u.dlBoule}function Q_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:pd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:md(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function j_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const l=Math.hypot(c.vx,c.vy);l>oe.vMax&&(c.vx*=oe.vMax/l,c.vy*=oe.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of Q_(e,t,n,o,c.x,a)){const w=Ok(c,a,b,M,x,A);w&&f(w)}const[h,p]=jk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function G_(e,t,n,o){const r=u.birdX,s=u.birdY;O_(e);const i=N_();if(u.dlBoule>0){const a=o>1?1/o:1,c=j_(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=xm(u.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=xi*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=jk(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function z_(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Rx(u)&&(u.dlTimer--,u.dlTimer<=0&&I_());return}if(u.dlPeurT++,u.dlPhase==="calme"){__();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){xd(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=av(u.dlS,iv(ql(o),u.currentSpeed));const i=1-u.dlS/ql(o);u.dlXG=-Ve+($_(o)+Ve)*i,G_(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/oe.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){Vk(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=T_(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,yd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=xm(u.dlRot,l.x-a,l.y-c,oe.boule),D_(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*oe.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=Ha(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-rr((s/oe.porte-.05)/.4),s>=oe.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,H_(r));return}if(u.dlPhase==="teleporte"){Y_(r,s);return}V_(s)}function V_(e){const t=yr;if(e===t.detache&&(bC()||(u.lives--,u.lives>0&&u.coups++),HF(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){cv(e),e>=t.finPartie&&(u.lives=0,qi(),xd(!1),fc.onDeath());return}e>=t.detache&&!te()&&u.porteur?J_(e):W_(e)}function J_(e){const t=yr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)AC(n,o,r);if(e<t.accroche){cv(e);return}const[s,i]=zF(n,o,r);e>t.accroche&&(u.dlRot=xm(u.dlRot,s-u.birdX,i-u.birdY,oe.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+oe.boule*3?0:1,e>=ci.mue&&(u.dlBoule=Math.max(0,1-(e-ci.mue)/t.formation)),e>=ci.mueFin&&(u.lookX=0,u.lookY=-1),e>=ci.vol&&xd(!0)}function W_(e){const t=yr.repli;if(e<t.remonte){cv(e);return}u.dlEchelle=1,rm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&xd(!0)}function cv(e){e<=oe.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+oe.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function H_(e){const t=yd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...q1(e,t,n).map((r,s)=>i4(r,e.contour[s].chute)),...e.murs.map(r=>i4(Ya(r.base,r.graine,t,n,o,10),r.graine))]}function Y_(e,t){const n=oe.sortie,o=Qk(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ve+.5}:null;for(const a of u.dlDebris)g_(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Ta(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=V((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=xm(u.dlRot,c-u.birdX,0,oe.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-V(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&xd(!0)}const vm=-1,Jk=-2,u4=new WeakMap;function _i(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function X_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const nh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function K_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=hd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function Z_(e,t){const n=t[0],o=t[t.length-1],r=X_(t);for(const a of Ek(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(nh(l,n)&&nh(f,o)||nh(l,o)&&nh(f,n))return a}let s=Jk,i=.05;return e.contour.forEach((a,c)=>{const l=K_(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function eO(e,t){const n=gm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Wk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=_i(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Hk(e,t,n,o){const r=Wk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Yk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Xk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function f4(e,t,n){const o=_i(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const tO=.7;function d4(e,t,n){const o=_i(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>tO*Math.abs(i-r)}function vd(e){const t=u4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(gm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?vm:Z_(e,_i(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=T0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Hk(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:eO(_i(l,h[1].k),1.5),yc:h[1].y})}),u4.set(e,a),a}function Md(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-oe.effondre):0}function h4(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return bd(e)>0;case"jeu":case"porte":return!0;case"effondre":return Md()===0;default:return!1}}function Mm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return rr(bd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-rr(Md()/(vn.retombee*60));default:return 0}}function nO(){const e=u.dlLab,t=Mm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=vd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||hf(l,f-n,d)||hf(l,f-n,d-h))}}const oh=0,ly=1,t0=2,pl=3,hr=vn.gouttes*2,oO=169,p4=1.2,rO=.035;function Kk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Zk=(()=>{const e=Kk(53);return Array.from({length:hr},()=>({l:4+e()*5,v:e()}))})();function sO(){return{lab:null,alea:Kk(4321),x:new Float32Array(hr),y:new Float32Array(hr),al:new Float32Array(hr),mode:new Uint8Array(hr).fill(pl),dir:new Int8Array(hr),cible:new Float32Array(hr),ici:new Int16Array(hr),bord:new Int16Array(hr)}}function eL(e){return Math.min(hr,Math.round(vn.gouttes*e.cases.length/oO))}function tL(e,t,n,o){return Ya(e.base,e.graine,t,n,o,e.n)}function nL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=tL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:Yk(h,t)}function oL(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(f4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==vm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return f4(f,p,d)?{i:l,k:p,passe:!0}:null}function iO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(d4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=oL(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(d4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===vm)return{d:b,ligne:_i(A,x.k)};if(w===Jk)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=aO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const m4=1.5;function aO(e,t){const[n,o]=Xk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-m4){a=d;continue}a=f===h?l:l+(d-l)*(i-m4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function g4(e){e.lab=null,e.mode.fill(pl),e.al.fill(0)}function cO(e){const t=u.dlLab;if(!t){e.lab&&g4(e);return}e.lab!==t&&(g4(e),e.lab=t);const n=Mm(),o=Md()>0,r=vd(t),{cases:s}=t,i=eL(t),a=yd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>nL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Zk[p].v*.8)*vn.chute;if(m===pl){if(n<=0||o||e.alea()>rO)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=Wk(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=oh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?pl:oh;continue}if(m===oh){const M=e.x[p];let x=e.y[p]+y;const A=Hk(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=t0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-p4;if(x>=C){x=C;const E=iO(t,r,b,A.k,e.alea);E?(e.mode[p]=ly,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=t0}}else x>=A.y&&(w===vm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=t0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===ly){const M=e.dir[p],x=e.x[p]+M*vn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,P]=Xk(_i(s[A],w));if(M<0?x>=k:x<P)break;const T=oL(t,r,A,w,M);if(!T){C=!0;break}A=T.i,w=T.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=t0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,Yk(_i(s[A],w),x))-p4);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=oh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=pl)}}}function lO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?bd(e):1,s:t?u.dlS:0,tau:Md(),mol:yd(),q:u.dlJeuT,reduit:te()}}const y4=14;function uO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*gm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function fO(e,t){const n=vd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Gk(t.f,a.rang);d>.001&&i.push(uO(a.base,d));continue}const c=tL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=y4*(1-Math.exp(-l/y4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const rL=5;function dO(e,t,n,o){const r=vd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:nL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+vn.respire*.35*Math.sin(n*.021+i*1.7),p=vn.brumeHaut*e.cote*h*(1-o/rL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function hO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Nk(e,t.mol,t.q)]}const kn=16,D2=8,B2=4;let Jr=null;function pO(e,t){if(!Jr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Jr={c:n,x:o}}return(Jr.c.width!==e||Jr.c.height!==t)&&(Jr.c.width=e,Jr.c.height=t),Jr.x}function qu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function mO(e,t){const n=u.dlLab,o=u.dlPlan,r=Mm();if(!n||!o||r<=.001)return;const s=vd(n),i=lO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Nk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const $ of y?[y]:hO(n,i))qu(e,[$],m,g),e.fill();e.globalAlpha=1;const b=c>0?rr(c/(vn.retombee*60)):0,M=l?1:1+(vn.resserre-1)*(1-r),x=vn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/vn.flou,C=Math.ceil((h+2*kn)*w),E=Math.ceil((p+2*kn)*w),k=pO(C,E);if(!k||!Jr)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(w,0,0,w,(kn-f)*w,(kn-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),qu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:T,debout:S}=fO(n,i);for(let $=0;$<D2;$++){const R=($+1)*x/D2;k.globalAlpha=.04+.42*(1-$/D2),k.lineWidth=R,qu(k,T,0,R/2),k.stroke()}for(let $=0;$<B2;$++){const R=($+1)*x*.5/B2;k.globalAlpha=(.06+.5*(1-$/B2))*vn.debout,k.lineWidth=R,qu(k,S,-R/2,0),k.stroke()}for(let $=0;$<rL;$++)k.globalAlpha=vn.brume*.24*(a?r:1),qu(k,dO(n,i,t.image,$)),k.fill();P&&k.restore();const F=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach(($,R)=>F.addColorStop(R/Math.max(1,t.teintes.length-1),$)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=F,k.fillRect(f-kn,d-kn,h+2*kn,p+2*kn),e.globalAlpha=A,e.drawImage(Jr.c,0,0,(h+2*kn)*w,(p+2*kn)*w,m+f-kn+i.s,g+d-kn,h+2*kn,p+2*kn),e.globalAlpha=1}function gO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Md()>0?1:Mm();if(a<=0)return;const c=eL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===pl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=Zk[p].l;e.moveTo(g,y),t.mode[p]===ly?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===t0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(vn.encreGouttes*a*d/f),e.stroke())}}const R2=2026,yO=7e3,bO=2200,rh=1500,b4=10,ml=.4,xO=2,vO=8e6;function MO(e,t,n){return n*ml+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function wO(e,t,n){const o=e*2*t*(1+2*ml),r=Math.min(xO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(vO/o)):r}function*AO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*ml),i=wO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=Ho(R2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=$e.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>MO(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?$e.nebuleuses[0]:$e.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?$e.lueurs[0]:$e.lueurs[1],.07),b%b4===b4-1&&(yield)}for(let b=0;b<yO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?$e.etoiles[0]:$e.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%rh===rh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,$e.poussiere,.5)}yield;for(let b=0;b<bO;b++){c.fillStyle=`rgba(${$e.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%rh===rh-1&&(yield)}const p=r*.3,m=n*ml+n*.22,g=n*.07;CO(c,r,s,{x:p,y:m,r:g},Ho(R2+1)),yield,kO(c,p,m,g,i,Ho(R2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*ml,densite:i}:null}function CO(e,t,n,o,r){const s=$e.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?$e.etoiles[0]:$e.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function kO(e,t,n,o,r,s){const i=$e.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=$e.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=$e.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,k=Math.sin(w)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Wr=$e.filantes;function LO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Wr.periode),r=Math.max(0,Wr.periode-Wr.duree),s=o*Wr.periode+se(8,o,0,0)*r,i=(e-s)/Wr.duree;if(i<0||i>1)return null;const a=se(8,o,1,0)<.5?-1:1,c=.25+se(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Wr.course*t,h=a>0?t*(.08+se(8,o,3,0)*.55):t*(.37+se(8,o,3,0)*.55),p=n*(.06+se(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=Wr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function EO(e,t,n,o,r,s){const i=LO(t,r,s);if(!i||i.eclat<=.01)return;const a=$e.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Wr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=Wr.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const uy=375,SO=(e,t,n)=>e+(t-e)*n,PO=(e,t)=>(e%t+t)%t,_1=4;function sL(){return{debut:Je,fin:Er()}}const TO=Array.from({length:_1},sL);function lv(e){return TO[e]??sL()}function DO(e,t){const{debut:n,fin:o}=lv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function BO(e,t){return t>=lv(e).fin}function iL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function RO(e,t,n,o,r){return r.vit[e]*(n.d0+iL(o,t))/n.s0}function FO(e,t,n){const o=e.cretes[t],r=PO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return SO(o[s],o[s+1],r-s)}function $O(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function ur(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Da(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function uv(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+q.profondeur,f=G8({avance:e}),d=Pg(c,f),h=g1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-q.entree,g=M=>wo.courbe*(Pg(c,m(M))-d),y=M=>wo.courbe*(g1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(q.proche,l),d=Math.min(q.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function fv(e,t){const n=G8(e),o=-(Pg(e.table,n)/(Math.PI/2)*t.w*wo.glisse),r=g1(e.table,n)/(Math.PI/4)*t.h*wo.leve*wo.glisse,s=ml*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function dv(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=vR(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function IO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ht=(e,t)=>`rgba(${e.join(",")},${t})`,x4=4,v4=.03,_u=3,qO=.012,n0=(e,t)=>(e%t+t)%t,Cs=10.5,hv=.4,aL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pv=aL(W),fa=aL(Ze),_O=pv.map((e,t)=>Math.round(e+(fa[t]-e)*.42)),OO=pv.map((e,t)=>Math.round(e+(fa[t]-e)*.21));function mv(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-nn.ecrase,1+nn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,ht(_O,.85*nn.volume)),l.addColorStop(.45,ht(OO,.5*nn.volume)),l.addColorStop(1,ht(pv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?IB(r.balle,r.w,_*nn.flou*y):r.balle,M=nn.couture.force*(y?.4:1)/(f>1?1.25:1);_B(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=nn.couture.large*o*[.55,.8,1][A],e.strokeStyle=ht(fa,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,ht(q.sombre,0)),l.addColorStop(1,ht(q.sombre,.85*nn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,ht(q.lumiere,.55*nn.verre)),l.addColorStop(1,ht(q.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,ht(fa,.35*nn.reflet)),l.addColorStop(1,ht(fa,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,ht(fa,.9*nn.reflet)),l.addColorStop(1,ht(fa,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=hv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function UO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=kx(e.roulis),s=j8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=nn.cahots*t*Math.sin(Math.PI*i),c=nn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function NO(e,t,n){return new DOMMatrix().translateSelf(t.x+n0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function QO(){return q.voile*q.paroi.voile}function fy(e,t,n,o){const r=te(),s=Lx(t.sortie,r).verre,i=T8(t),a=Array.from({length:q.paroi.lignes.n},(R,I)=>UB(t.eclat,t.sortie,I,i,r)),c=Math.max(s,...a);if(c<=0)return;const l=s/c,f=a.map(R=>R/c),d=f.every(R=>R===f[0]),h=t,p=ur(n),{cx:m,cy:g,f:y}=p,b=q.cases,M=q.longueur,x=Math.PI*2/b,A=o?.rogne??n,w=q.paroi,C=w.lignes;e.save(),e.globalAlpha*=c,e.beginPath(),e.rect(A.x,A.y,A.w,A.h),e.clip();const E=(R,I,B,O=1)=>m+y*(O*Math.cos(R)+B)/I,k=(R,I,B,O=1)=>g-y*(O*Math.sin(R)+B)/I,P=[],T=uv(h.avance,h);for(const R of T){const{k:I,z0:B,z1:O,fondu:U}=R;if(o&&y/O>o.rayonMax)continue;const[J,j]=Da(R,B),[Y,X]=Da(R,O),ve=Lr(h,I),z=Lr(h,I-1),N=pe=>!!ve&&ve.trous[n0(pe,b)]===1,K=pe=>!!z&&z.trous[n0(pe,b)]===1,Z=pe=>{const Le=pe*x+h.tour,je=Le+x;e.moveTo(E(Le,B,J),k(Le,B,j)),e.lineTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je,O,Y),k(je,O,X)),e.lineTo(E(Le,O,Y),k(Le,O,X)),e.closePath()};e.beginPath();for(let pe=0;pe<b;pe++)N(pe)||Z(pe);e.fillStyle=ht(q.verre,QO()*U*l),e.fill();const ae=Math.pow(Math.max(0,1-B/q.loin),C.fuite)*U;for(const pe of d?[-1]:f.map((Le,je)=>je)){const Le=f[Math.max(0,pe)];if(ae*Le<=.01)continue;const je=Zt=>{e.beginPath();for(let Qr=0;Qr<C.n;Qr++){if(pe>=0&&Qr!==pe)continue;const fr=h.tour+(Qr+.5)*Math.PI*2/C.n+Zt;N(Math.floor(n0(fr-h.tour,Math.PI*2)/x))||(e.moveTo(E(fr,B,J),k(fr,B,j)),e.lineTo(E(fr,O,Y),k(fr,O,X)))}},Cn=Math.max(C.fine,Math.min(C.epaisse,C.largeur/B));je(0),e.lineWidth=Cn,e.strokeStyle=ht(q.clair,C.force*ae*Le),e.stroke(),je(C.filet.ecart),e.lineWidth=Math.max(C.fine*.7,Cn*C.filet.largeur),e.strokeStyle=ht(q.clair,C.filet.force*ae*Le),e.stroke()}const he=I*M-h.avance,Me=(B+O)/2;if(ve?.givre&&he>q.proche&&Me<q.givre){const pe=Math.min(1,(q.givre-Me)/2)*U*l,Le=1/he,je=1/(he+M),Cn=(R.xb-R.xa)/M,Zt=(R.yb-R.ya)/M,Qr=R.xa-Cn*R.za,fr=R.ya-Zt*R.za,Lu=(Pe,Su)=>m+y*Cn+y*(Math.cos(Pe*x+h.tour)+Qr)*(Le+(je-Le)*Su),Eu=(Pe,Su)=>g-y*Zt-y*(Math.sin(Pe*x+h.tour)+fr)*(Le+(je-Le)*Su),{pointes:Un,cristaux:jr}=ve.givre;e.beginPath();for(let Pe=0;Pe+5<Un.length;Pe+=6)e.moveTo(Lu(Un[Pe],Un[Pe+1]),Eu(Un[Pe],Un[Pe+1])),e.lineTo(Lu(Un[Pe+2],Un[Pe+3]),Eu(Un[Pe+2],Un[Pe+3])),e.lineTo(Lu(Un[Pe+4],Un[Pe+5]),Eu(Un[Pe+4],Un[Pe+5])),e.closePath();e.fillStyle=ht(q.pointe,.18*pe),e.fill(),e.lineWidth=.8,e.strokeStyle=ht(q.pointeTrait,.6*pe),e.stroke(),e.beginPath();for(let Pe=0;Pe+3<jr.length;Pe+=4)e.moveTo(Lu(jr[Pe],jr[Pe+1]),Eu(jr[Pe],jr[Pe+1])),e.lineTo(Lu(jr[Pe+2],jr[Pe+3]),Eu(jr[Pe+2],jr[Pe+3]));if(e.strokeStyle=ht(q.cristal,.85*pe),e.stroke(),Me>.5){const[Pe,Su]=Da(R,Me);for(let Gd=0;Gd<b;Gd++)N(Gd)&&P.push([I,Gd,Me,Pe,Su])}}const Ue=n0(I,w.joint)===0&&B8(h.eclat,h.jointsAvant,I,R.za,i,r)==="la",Lt=pe=>{e.beginPath();for(let Le=0;Le<b;Le++){const je=Le*x+h.tour;!pe&&N(Le)!==N(Le-1)&&(e.moveTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je,O,Y),k(je,O,X))),(pe?!(N(Le)&&K(Le)):N(Le)!==K(Le))&&(e.moveTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je+x,B,J),k(je+x,B,j)))}},ke=Math.max(.3,Math.min(2.4,1.4/B));for(const pe of Ue?[!1,!0]:[!1]){const Le=pe?w.jointForce:1;Lt(pe),e.lineWidth=(pe?ke*.6:ke)+1.4,e.strokeStyle=ht(q.clair,q.lisere*Le*U*l),e.stroke(),e.lineWidth=pe?ke*.6:ke,e.strokeStyle=ht(q.sombre,.95*Le*U*l),e.stroke()}}if(P.length&&!te()){const R=h.age*_,I=Array.from({length:x4*_u},()=>[]);let B=0,O=0;const U=(j,Y,X,ve)=>{const z=Math.max(q.proche,Y);ve.push(E(j,z,B,X),k(j,z,O,X))};for(const[j,Y,X,ve,z]of P){B=ve,O=z;const N=(Y+.5)*x+h.tour,K=Math.pow(Math.max(0,1-X/q.loin),1.2)*.45*q.brume;for(let Z=0;Z<q.filets;Z++){const ae=Xr(j,Y,20,Z),he=Xr(j,Y,21,Z),Me=Xr(j,Y,22,Z),Ue=(R*.42+Z/q.filets+Me)%1,Lt=.42*Math.sin(Math.PI*Ue)*K*Math.min(1,X/3);if(Lt<qO)continue;const ke=Math.max(.8,Math.min(3.5,5/X))*(.6+he),pe=[];for(const Cn of[Math.max(0,Ue-.05),Ue])if(Cn<.72){const Zt=vt(Cn/.72);U(N+(ae-.5)*x*5*(1-Zt),X+(he*1.6-.3)*M*5*(1-Zt),.97,pe)}else{const Zt=(Cn-.72)/.28;U(N+(Me-.5)*x*.8*Zt,X+(Me-.5)*M*Zt,1+Zt*.9,pe)}if(Math.hypot(pe[2]-pe[0],pe[3]-pe[1])<1)continue;const Le=Math.min(x4-1,Math.floor(Lt/v4)),je=Math.min(_u-1,Math.floor(ke/1.4));I[Le*_u+je].push(...pe)}}e.lineCap="round",e.strokeStyle=ht(q.brumeTeinte,1);const J=e.globalAlpha;I.forEach((j,Y)=>{if(j.length){e.globalAlpha=J*l*(Math.floor(Y/_u)+.5)*v4,e.lineWidth=(Y%_u+.5)*1.4,e.beginPath();for(let X=0;X+3<j.length;X+=4)e.moveTo(j[X],j[X+1]),e.lineTo(j[X+2],j[X+3]);e.stroke()}}),e.globalAlpha=J,e.lineCap="butt"}const S=dv(h,p),F=IO(h,te()),$=e.globalAlpha;if(e.globalAlpha=$*F*l,F>0&&(o?.zephyr??!0)){const R=te(),I=UO(h,S.r,R||h.chute>=0),B=S.x+I.x,O=S.y+I.y,U=S.r,J=()=>mv(e,B,O,U,{balle:h.balle,w:V8(h),contact:kx(h.roulis),lisere:h.eclair>0?wx:Ze});o?.balle?o.balle(e,B,O,U,J):J()}e.globalAlpha=$,e.restore()}const pf=Math.PI*2,cL=(e,t,n)=>Math.max(t,Math.min(n,e)),dy=e=>{const t=cL(e,0,1);return t*t*(3-2*t)};function jO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function lL(e,t,n,o=!1){const r=ur(n);return aI(o?Math.min(e,ek):e,t,{x:r.cx,y:r.cy})}function GO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=ur(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Nr)*_;return{...a,couvre:!0,decal:M4(e,n,o),ciel:c}}case"retour":return{...a,decal:M4(e,n,o)};default:{const c=or(e.gcT),l=lL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-dy((l.r-.85*d)/(.25*d)))*rk(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/cd(t,i),couvre:f>=1||l.r>0&&jO(l,t),fondu:f,anneau:Math.min(1,Pl.anneau*h*(1+r)),largeur:kt.point.contour*t.h/ne.ecranRef,fil:Pl.fil*(1-dy(c.entree/.6))}}}}function M4(e,t,n){const o=e.gcTube,r=o?fv(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Nr)*_*q.derive)+r.x,y:r.y}}function uL(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Pl.pluie;return dy((e.gcT*_-t)/(n-t))}case"retour":return FI(Math.max(0,e.gcRetour)*_);default:return 1}}function gv(e=u){return e.gcPhase!=="none"}const Ou=3;function zO(e=u,t=null){const n=o=>Math.round(cL(o,0,1)*8)*Ou;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Ou]:BO(_1-1,e.gcT)?[3*Ou]:[];case"tube":case"choix":return[Ou];case"retour":return[2*Ou,n(fk(Math.max(0,e.gcRetour)*_))];default:return[]}}const fL=[1024,512,256,128,64];let Pr=null,o0=null,O1="",_l=[],Rh="",qc=null;function yv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(NO(e,{x:0,y:0},r)))}function*VO(e,t,n){const o=[];let r=null;for(const s of fL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);yv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,pf),a.fill(),r=i,o.unshift(i),yield}dL(_l),_l=o}function dL(e){for(const t of e)t.width=0}function JO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==O1&&(O1=r,Rh="",qc=null,o0=AO(e,t.w,t.h,o)),o0){const a=o0.next();a.done&&(Pr=a.value,o0=null);return}if(!Pr||!n.sphere)return;const s=cd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Rh&&(Rh=i,qc=VO(Pr,n.fond,s)),qc&&qc.next().done&&(qc=null)}function WO(){Pr=null,o0=null,O1="",dL(_l),_l=[],Rh="",qc=null}function HO(e,t,n,o,r=0){if(u.gcPhase==="none")return O1&&WO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=GO(u,s,i,te(),r);return a&&JO(e,s,a),a}function bv(e,t,n,o,r,s,i,a){Pr?(yv(Pr,n,o,t.fond,t.decal),e.fillStyle=Pr.motif):e.fillStyle=$e.fond,e.fillRect(r,s,i,a)}function YO(e,t,n){e.fillStyle=$e.fond,e.fillRect(0,0,t,n)}function XO(e,t,n,o){const r=t.sphere;bv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&EO(e,t.ciel,0,0,n,o)}function KO(e,t,n,o){bv(e,t,t.fond,1,0,0,n,o)}function ZO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=_l.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=fL[0]&&!_l.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,pf),Pr&&!c?(yv(Pr,s,t.echelle,t.fond,t.decal),e.fillStyle=Pr.motif):e.fillStyle=$e.fond,e.fill()}if(t.anneau>.004&&eU(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Pl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,pf),e.lineWidth=Pl.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,bv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function eU(e,t,n,o){const[r,s,i]=Pl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,pf),e.arc(t.x,t.y,t.r,0,pf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const w4=Math.PI*2,Fh=(e,t,n)=>Math.max(t,Math.min(n,e)),A4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],$h=(e,t=1)=>`rgba(${Math.round(Fh(e[0],0,255))},${Math.round(Fh(e[1],0,255))},${Math.round(Fh(e[2],0,255))},${t})`,rn=4,F2=3;function tU(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=w4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+w4*Hx(e,c,31,7))}),r*xe.monts.ondulation*o}function nU(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-rn;f<=t+rn;f+=rn){const d=f+o.dec;c.push(o.crete(d)+tU(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-rn,n+20),c.forEach((h,p)=>e.lineTo(-rn+p*rn,h+f)),d&&(e.lineTo(t+rn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<F2;h++){const p=1-(h+1)/F2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(F2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=$h(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function oU(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const C=fk(o);if(C<=0)return;e.globalAlpha=l*C,c(e),e.globalAlpha=l;return}const f=n/375,d=S1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=C=>{const E=[];for(let k=-rn;k<=t+rn;k+=rn)E.push(d.y+CI(k,f)+C);return E},y=(C,E)=>{if(e.beginPath(),C.forEach((k,P)=>e.lineTo(-rn+P*rn,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-rn+k*rn,E[k]);else e.lineTo(t+rn,n+2),e.lineTo(-rn,n+2);e.closePath()},b=A4(r,s,Fh(d.y/n,0,1)),M=A4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,$h(M,0)),A.addColorStop(1,$h(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=$h(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const C4=Math.PI*2,rU=(e,t,n)=>Math.max(t,Math.min(n,e)),wc=e=>{const t=rU(e,0,1);return t*t*(3-2*t)},sh=ne.montee+ne.effondrement+ne.entree;function sU(e,t=!1){const n=At(e)*_,o=ne.montee,r=or(e).montee,s=sI(e),i=n>=0&&n<sh,a=1-wc((n-Mc.b)/Math.max(.05,sh-Mc.b)),c=wc((n-o)/Math.max(.1,Mc.milieu-o)),l=(.25*wc((r-.3)/.7)+.75*c)*a,f=i?pt.noircit*(1-rk(e)):0,d=i?pt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,pt.ondule/3),p=sh-pt.tourDuree,m=(n-p)/pt.tourDuree,g=m>0&&m<1&&pt.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:pt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:pt.allonge*wc((n-(Mc.milieu-y))/y)*(1-wc((n-Mc.milieu)/Math.max(.1,sh-Mc.milieu))),angle:g?pt.tours*C4*wc(m):0,vit:g?pt.tours*C4*6*m*(1-m)/pt.tourDuree:0}}function iU(e,t,n,o,r=pt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function aU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function cU(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function lU(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function bu(e=u.gcT,t=te()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Uu.get(o);if(r)return r;const s=lL(e,cU(),lU(),t);return Uu.size>=uU&&Uu.delete(Uu.keys().next().value),Uu.set(o,s),s}const uU=8,Uu=new Map;function Ol(e=u.gcT,t=te()){const n=bu(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const fU=2;function ts(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function hL(){const e=ur({x:0,y:0,w:u.width,h:u.height});return cd(ts(),{x:e.cx,y:e.cy})}function xv(e=te()){return{sphere:t=>Ol(t,e),rFin:hL(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function dU(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const hU=Math.PI*2,Ac=$e.fondRgb.join(","),pU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function vv(e=u,t=te()){if(!pU(e))return null;const n=sU(e.gcT,t),o=UC(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const U1={copie:0,pose:0,appels:0};function wm(e,t,n){U1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),U1.appels++}const k4=new WeakMap;function pL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=k4.get(t);n||(n=document.createElement("canvas"),k4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),U1.copie+=n.width*n.height,n):null}function mL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const gL=()=>(Q.hauteur||375)/ne.ecranRef;function yL(e,t,n,o,r,s,i){const a=gL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=pL(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=iU(f,o.y+r,d,s.t,d<pt.onduleFine?pt.bandes/2:pt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),mL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),wm(e.canvas,c.width,M))}e.restore()}const L4=new WeakMap;function bL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=L4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},L4.set(s,i));const a=Math.max(1,Math.round(s.width*pt.traineReduite)),c=Math.max(1,Math.round(s.height*pt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),mL(l,o.x,o.y,-r.vit*.025,1+r.allonge/pt.echos),l.globalAlpha=.24*(1-1/(pt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=pt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),U1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),wm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function E4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function mU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=gL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Ac},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Ac},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Ac},0)`),e.fillStyle=a,E4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Ac},${i})`),c.addColorStop(.6,`rgba(${Ac},${.6*i})`),c.addColorStop(1,`rgba(${Ac},0)`),e.fillStyle=c,E4(e,t,n,o,a)}}function gU(e,t,n,o,r){!o||!r||o.r<=0||(yL(e,t,n,o,0,r,!1),bL(e,t,n,o,r))}function yU(e,t,n){const o=vv();if(!o||!UC().surLeVol)return;const r=bu();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,yL(e,t,n,i,s.y,o,!0),bL(e,t,n,i,o),e.restore()}let r0=!1;function bU(){return r0}function xU(e=document.body){const t=vv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-hU*pt.tours)<1e-4){r0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),r0=!1);return}const o=bu(),r=Q.largeur,s=Q.hauteur,i=aU(n,o.x,o.y,r,s);r0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,r0=!0}let hy=null,Ih=null;function S4(){hy=null,Ih=null}const vU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function MU(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Ih&&S4(),null;const s=u.gcDefile;Ih!==s&&(S4(),Ih=s);const i=u.gcT,a=n();hy??={d0:t-iL(s,i),s0:e/uy};const c=hy,l=e/uy,f=Array.from({length:_1},(h,p)=>RO(p,i,c,s,a)*l),d=i>=lv(_1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-vU(DO(p,i)):1)}}const wU="nom-juste",ks=1200,Ul=1e3,xL=Math.round(Qe.de*ro),vL=Math.round(kt.duree*ro)-xL,ni=[0,1,2].map(e=>kt.calme+e*(kt.onde.fin+kt.entre)-(e===2?kt.point.monte:0));function ML(e){for(let t=0;t<ni.length-1;t++)if(e<ni[t]+kt.onde.fin)return ni[t];return ni[ni.length-1]}function AU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-ML(t)}const P4=Math.atan(Math.PI)/Math.PI,CU=1/(Math.sin(Math.PI*P4)*Math.exp(-P4));function kU(e,t,n){const o=kt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function qh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=kt.onde.queue||t<=0)return 0;const o=e.creux*CU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function LU(e,t,n=kt.onde.couture){const o=[],r=Math.max(0,e.R-kt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=qh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=qh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=qh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const D0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};ni[1]+kt.onde.fin;function EU(e,t=kt.point.coeurAcoup){const n=kt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*D0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*D0(e/n.monte):t+(1-t)*D0((e-n.monte)/n.retombe)}function SU(e,t,n=!1){const o=kt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<xL?vL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=D0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*D0(s/o.grandit),c=ML(s),l=c===ni[ni.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*EU(s-c,l)}}function wL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const PU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function TU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=Ur,s=r.disperse*(1-r.ecart),i=PU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}function DU(e,t){const n=Math.max(0,Math.min(1,t)),o=Ur.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}const BU="Esquive et retiens le chemin.";function AL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:se(11,o,1,0),v:se(11,o,2,0),allume:se(11,o,3,0),depart:se(11,o,4,0),phase:se(11,o,5,0)*Math.PI*2,taille:se(11,o,6,0),angle:se(11,o,7,0)*Math.PI*2,elan:se(11,o,8,0)}))}function Mv(){const e=Ur,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function RU(e,t=!1){const n=Ur,o=e*_,r=Mv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function $2(e,t,n,o,r,s,i=Ur.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function FU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,BU,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return wL(n,d)},retirer(){t.remove()}}}function CL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function T4(e,t){return t(Ho(e.graine))}function kL(e){return 1+e.chutes+e.refaits}function $U(e,t){const n=kL(t);if(n<=1)return e;const o=td(e.traces.map((r,s)=>s),Ho((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function LL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function IU(e,t,n=!1){return!e||n?1:Math.min(1,LL(e,t)/w8.fondu)}function EL(e){return!e||e.depuis<0}function qU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1};const o=LL(e,t),{vient:r,part:s,roule:i}=w8.etiquette,a=Mv().lu,c=kL(e),l=`Essai ${c}`,f=String(c-1);if(o>=a+s)return{texte:l,alpha:0,avant:f,roule:1};if(n)return{texte:l,alpha:1,avant:f,roule:1};const d=o<r?o/r:o<=a?1:1-(o-a)/s,h=Math.max(0,Math.min(1,(o-i.de)/i.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h)}}const _U=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],OU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function wv(e){return e.etape==="meme"?OU:_U}function D4(e,t){const n=xs.couleurs;return e==="meme"&&t?n[t]:n[e]}function UU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function SL(e){return e!=="retenir"}function Av(e){return e!=="esquiver"}const NU=1/60,QU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function jU(e,t,n,o=!1){const r=xs,s=((n-e.debut)*NU-t*r.entre)/r.allume;return o?s>=0?1:0:QU(s)}const Am=(e,t,n)=>Math.max(t,Math.min(n,e)),da=(e,t,n)=>e+(t-e)*n,mf=e=>{const t=Am(e,0,1);return t*t*(3-2*t)},I2=Math.PI*2,GU=(e,t)=>(e%t+t)%t,Xa=Bs+Math.round(_e.zephyr.spirale*ne.effondrement/_);function PL(e){return 1-(1-Am((At(e)-Xa)/(At(Nr)-Xa),0,1))**2}function zU(e){const t=or(e).effondrement,n=_e.zephyr;return mf((t-n.rouleDe)/n.rouleEn)}function q2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function TL(e){const t=ur(e);return{...dv({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function VU(e,t){const n=t.sphere(e),o=TL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Cs,s:n}}function JU(e,t,n){const o=_e.zephyr,r=TL(n.cadre).r/Cs,s=mf((At(e)-Xa)*_/o.retrecit),i=n.sphere(Bs).r,a=i>0&&n.rFin>i&&t.r>0?Am(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return da(da(1,o.fond,s),r,mf((a-.25)/.75))}function DL(e,t){const n=_e.zephyr,o=t.sphere(Xa),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=GU(Math.PI/2-i,I2)+I2*n.tours,l=WU,f=Math.min(n.prise,l),[d,h]=BL(f,l,l);let p=2*I2*Rr.elan/Rr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const WU=Math.max(.1,(At(Nr)-At(Xa))*_);function BL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function HU(e,t){const n=Am((At(t)-At(Xa))*_,0,e.duree),[o,r]=BL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function B4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function Cv(e,t,n,o=!1){const r=or(e);if(e<Bs||r.entree>=1)return null;const s=_e.zephyr,i=zU(e);if(o){const R=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:ZC(e),regard:1,alpha:1-r.entree,croise:!0,sx:R.x,sy:R.y}}const a=PL(e),c=n.sphere(e),l=mf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=DL(t,n),d=VU(e,n),h=da(s.plat,1,a),p=da(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+HU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=JU(e,c,n),M=mf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=R=>da(Math.min(Math.max(0,R),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let T=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<P){const R=B4(c,g,y,C,E,k,P),I=n.sphere(Xa),B=Math.min(Math.max(0,t.x-A.x),x),O=Math.min(Math.max(0,A.x+A.w-t.x),x),U=Math.min(Math.max(0,t.y-A.y),x),J=Math.min(Math.max(0,A.y+A.h-t.y),x),j=B4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-O,A.y+U,A.y+A.h-J),Y=da(Math.max(1,f.d0/j),1,M);T=Math.max(0,q2(p,-1e9,R*Y,s.borneDouce*M))}const S=q2(c.x+g*T,C,E,s.borneDouce*M),F=q2(c.y+y*T,k,P,s.borneDouce*M),$=da(1,s.regardTube,r.entree);return{x:S,y:F,echelle:b,roule:i,lisere:l,regard:$,alpha:1,croise:!1,sx:c.x,sy:c.y}}const YU={beta:0,el:re.regard};function RL(e){return{beta:re.tour.cote*e,el:re.regard*(1-e)}}const Cm=(e,t,n)=>Math.max(t,Math.min(n,e)),Wc=e=>{const t=Cm(e,0,1);return t*t*(3-2*t)};function XU(e,t=!1){const n=e.traces.map(o=>Px(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const kv=e=>e.sortie<0?-1/0:e.sortie*_,Lv=re.parait+re.couche+re.coucheEn;function KU(e,t=!1){const n=kv(e);return t?n>=Lv?1:0:Wc((n-re.parait-re.couche)/re.coucheEn)}const ZU=.12;function eN(e,t,n=!1){const o=kv(e);if(n)return o>=Lv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-re.parait;return i<0?{part:0,alpha:0,marques:0}:{part:Wc((i-.1)/re.ecrit),alpha:1,marques:Wc(i/re.vient)}}const r=o-re.parait-ZU-(t-1)*re.decale,s=Wc(r/re.vient);return{part:Wc((r-re.vient*.6)/re.ecrit),alpha:s,marques:s}}function tN(e){return kv(e)>=Lv}function R4(e,t,n,o=YU){return FL(o)(e,t,n)}function FL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function va(e){const t=re.carte,n=e.y+re.haut+t.dessus,o=Math.max(t.hMin,e.h-re.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const F4=new WeakMap,nN=24;function oN(e,t,n,o=0){let r=F4.get(e);r||F4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=RL(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=R4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=R4(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*re.carte.remplit/Math.max(y-g,1),n*re.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=nN&&r.clear(),r.set(s,f),f}function $L(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Wc(e.bascule*_/re.carte.bascule))-e.glisse}function xu(e,t,n){const o=re.carte,r=va(n),s=t-$L(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=oN(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function rN(e,t,n,o,r){const s=re.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Ev(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const F of f)h.push(l(F,F.z),l(F,d));const p=h.reduce((F,$)=>F+$[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],k=n.boite,P=re.carte.numero.marge*i;let T=y,S=1/0;for(const F of E){let R=F.x<k.x+P||F.y<k.y+P||F.x+F.w>k.x+k.w-P||F.y+F.h>k.y+k.h-P?1e3:0;for(const[I,B]of h)I>F.x-c&&I<F.x+F.w+c&&B>F.y-c&&B<F.y+F.h+c&&R++;if(R===0)return F;R<S&&([T,S]=[F,R])}return T}function IL(e){const t=re.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Ev(e,t,n){const o=e.pts[t],r=e.sols[t],s=FL(RL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function sN(e,t,n,o){const r=xu(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const Sv=e=>e.pts.length;function Pv(e,t){const n=Cm(Math.round(t),0,Sv(e)-1);e.de=$L(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function $4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===Sv(e)-1&&t<0;e.glisse=n?t*re.carte.resiste:t}function iN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>re.carte.seuil||Math.abs(t)>re.carte.vite?n<0?1:-1:0;Pv(e,e.ici+o)}function N1(e,t,n=e.pan){e.zoom=Cm(t,re.zoomMin,re.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function aN(e,t){const n=Cm(e.zoom*t,re.zoomMin,re.zoomMax),o=n/e.zoom;N1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function cN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function lN(e){N1(e,1)}function qL(e,t=e.ici){e.verdict>=0||t<0||t>=Sv(e)||(e.coche=e.coche===t?-1:t)}function _L(e){return e.verdict<0&&e.coche>=0}function OL(e){return _L(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Pv(e,e.choisi),!0):!1}const uN="Quel tunnel as-tu parcouru ?",fN="Non : c’était celui en vert.";function dN(e){return e.verdict<0||Yi(e)||e.cache?"":fN}function Yi(e){return e.choisi>=0&&e.choisi===e.iVrai}function hN(e,t){Pv(e,e.ici+t)}function pN(e){e.verdict>=0||(e.coche>=0?OL(e):qL(e))}function mN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=re.carte.bascule&&(e.bascule=-1)}function gN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/re.encre)}function UL(e){return e.verdict>=0&&!Yi(e)&&!e.cache}function yN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&UL(e)?1:.45,faux:t===e.choisi&&!Yi(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const No={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function bN(e,t,n){const o=e-t<No.memoire,r=e-n<No.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const xN=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],ns=[];let dr=null,I4=!1;function vN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function MN(){dr||(dr=document.createElement("canvas"),dr.className="etincelles",dr.setAttribute("aria-hidden","true"),document.body.appendChild(dr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(dr.width!==Math.round(t*e)||dr.height!==Math.round(n*e))&&(dr.width=Math.round(t*e),dr.height=Math.round(n*e));const o=dr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function wN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function on(e,t){return e+Math.random()*(t-e)}function xn(e,t){const[n,o,r]=NL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function NL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function AN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=No.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,xn(o,.85*r)),l.addColorStop(.35,xn(o,.35*r)),l.addColorStop(1,xn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=No.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,xn(o,.45*r)),h.addColorStop(1,xn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,xn(o,.9*r)),p.addColorStop(1,xn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function CN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+on(-.4,.4),n+on(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function q4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function kN(e,t,n,o){const r=n?1:-1,s=Math.floor(No.debit*o+Math.random());for(let i=0;i<s&&ns.length<No.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?on(30,48):c==="gerbe"?on(16,26):on(No.vieMin,No.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;ns.push({x:e,y:t,vx:d?on(-.4,.9)*r:on(1.2,3.4)*r*f,vy:d?h*on(1.1,2.3)*f:on(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&ns.length<No.max+8){const i=Math.round(on(34,56));ns.push({x:e,y:t-1,vx:on(.15,.35)*r,vy:on(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function LN(e){e.lineCap="round";const t=[];for(let n=ns.length-1;n>=0;n--){const o=ns[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=on(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){ns.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=q4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(on(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+on(-.5,.5),vy:o.vy*.5+on(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=q4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)ns.length<No.max+12&&ns.push(n);e.globalAlpha=1}function QL(e){requestAnimationFrame(QL);const t=MN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of xN){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&wN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>No.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=bN(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;AN(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(CN(t,l,f,o.meche),kN(l,f,o.bout==="droite",o.meche))}LN(t)}function EN(){I4||vN()||typeof requestAnimationFrame!="function"||(I4=!0,requestAnimationFrame(QL))}function SN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function jL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Tv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function PN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function GL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function TN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:jL(r,i).trim(),boite:c,st:i})}return t}function km(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:jL(n,i),boite:s,st:i}}function zL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=TN(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:F,st:$}of n){M.font=Tv($),"letterSpacing"in M&&(M.letterSpacing=PN($)),M.fillStyle=$.color;const R=M.measureText(S),I=parseFloat($.fontSize)||16;M.fillText(S,F.left,GL(R,I,F.top,F.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,k=1/0,P=-1/0;for(let S=0;S<d;S++)for(let F=0;F<f;F++)(x[(S*f+F)*4+3]??0)<=8||(A.push(F),w.push(S),S<C&&(C=S),S>E&&(E=S),F<k&&(k=F),F>P&&(P=F));if(!A.length)return null;const T=SN(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:k,droite:P,lignes:T}}function VL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Nl=Oe.fil;function DN(e,t,n,o,r,s,i,a,c,l){const f=Nl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function BN(e){const t=Nl.effrite;return t.de+e/Math.max(1,Nl.points-1)*t.duree}function RN(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Nl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<BN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function _4(e){return e.manges.every(Boolean)}function JL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Nl.minceEn));return e.larg*(1+(Nl.mince-1)*n)}const WL=Math.PI*2;function Dv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Xi(e){return Math.abs(Dv(e))}function hc(e){if(Dv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Bv(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Rv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function FN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function HL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Fv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*WL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Q1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function $N(e){return L$(_e.pas)*e}function YL(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(WL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function IN(e,t,n,o){const{parts:r}=YL(n,o);return Fv(e,t,n,Math.max(Bv(n),3*r))}function XL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function KL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function qN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const _N=1e-6;function ON(e,t){const n=t.length/2,o=Dv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<_N)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const UN=1e-6,NN=64;function py(e,t,n,o){const[r,s,i,a]=HL(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of XL(r,s,i,a,c,l,o)){const h=ON(d,e);h.length&&Xi(h)>UN&&f.push(h)}if(f.length>=n||c*l>=NN)return f;c++,l++}}function QN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function O4(e,t,n,o){if(qN(e))return py(e,t,n,o);const[r,s]=Rv(e),i=Math.max(n,Math.round(QN(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(Xi(e)/Math.PI)/t));return KL(r,s,e,i,a,o)}function U4(e,t,n,o,r){const{parts:s,anneaux:i}=YL(n,o);return KL(e,t,IN(e,t,n,o),s,i,r)}function Lm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function jN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Lm(e)&&!e.ar}function GN(e){return Lm(e)&&!!e.ar||e.t==="heart"}const $v=2;function j1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function wd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Ad(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function zN(e,t,n,o){return VN(e,t,$N(n),o).map(hc)}function VN(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return U4(e.x,r,(e.s??0)*.5,n,o);if(Lm(e)&&!e.ar)return O4(ZL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Ds(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...XL(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...py(f,n,s.forme,o),...py(d,n,s.forme,o)]}case"bomb":return U4(e.x,r,wd(e),n,o);case"bombsq":{const i=Ad(e),a=Q1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return O4(a,n,s.carre,o)}default:return[]}}function ZL(e){return hc(eE(e))}function eE(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Fv(e.x,t,n*.5,Bv(n*.5));case"square":return Q1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Q1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function JN(e,t){const n=e.y??0;if(Lm(e))return[eE(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Ds(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=tE(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=wd(e);return[Fv(e.x,n,o,Bv(o))]}case"bombsq":{const o=Ad(e);return[Q1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function tE(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const N4=24,WN=22,my=[12,21],nE=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${my.join(" ")}${nE.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function oE(e,t,n,o){const r=o/N4,s=a=>t+(a[0]-N4/2)*r,i=a=>n+(a[1]-WN/2)*r;e.moveTo(s(my),i(my));for(const[a,c,l]of nE)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const Iv=1.2;function gf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Cd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function rE(e,t,n,o,r,s,i=Zp.lavis,a=vi.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,gf(r,i.centre)),f.addColorStop(.75,gf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),oE(e,t,n,o),e.fill(),e.globalAlpha=l*s*vi.opacite,e.strokeStyle=Cd(r,vi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const HN=(e,t,n)=>e+(t-e)*n,YN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Po(e,t,n,o,r,s,i){const a=Ro.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Ro.obstacle:1),c=(r()-.5)*2*Ro.ecart,l=Ro.loin*s*(.4+.6*r()),f=(r()-.5)*2*Ro.tourne,d=n*_/Ro.grandit,h=i===void 0?1:Ro.grain*HN(Ro.petit,1,YN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function sE(e){return!1}function iE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Ro.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function XN(e,t){return 0}function Q4(e,t){return 0}function so(e){return e/ne.ecranRef}const ui=_e.obstacles;function Ai(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function vu(e,t){if(e.t==="couloir")return Ds(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function aE(e,t,n){return vu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function KN(e,t){let n=1/0;for(const[o,r,s,i]of vu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function j4(e,t,n){let o=n?1/0:-1/0;for(const r of vu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function ZN(e,t,n){return vu(e,n).every(o=>o[2]<=t)}function Is(){const e=Ol(Je,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Vx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function kd(e,t,n){return Ka(e,t+e.ox,n+e.oy)}function Ka(e,t,n){return J$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const gy=3;let ih=null;function eQ(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(ih&&ih.cle===o)return ih.t;const r=Math.max(1,Math.ceil(n/gy)),s=[];for(let a=0;a<=r;a++)s.push(kd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return ih={cle:o,t:i},i}function G4(){return u.gcPhase!=="montee"||u.gcT<Je?!1:u.gcT>=eQ(Is())}function tQ(e,t,n){const o=[];for(const[r,s,i,a]of vu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/gy)),p=Math.max(1,Math.ceil((d-l)/gy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function nQ(e,t){let n=1/0;for(const[r,s,i,a]of vu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Qe.proche*q$(n-Jx(t.H),t.dmax);return N$(o)}function oQ(e,t,n=u.gcT,o=!1,r=0){const s=nQ(e,t);if(s>n+r)return s;const i=tQ(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=kd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function Hc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ai(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ai(e):Ai(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function cE(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?Hc(e,"palit",o,o,n):jN(e)?Hc(e,"fendu",o,-1,n):GN(e)&&!(e.t==="heart"&&e.rare)?Hc(e,"entier",o,-1,n):Hc(e,"palit",o,o,n)}function lE(e){if((e.t==="bomb"||e.t==="bombsq")&&j1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function rQ(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||lE(o),!o.gc)){if(!aE(o,e,t)){o.dead=!0;continue}o.gc=cE(o,n,!1)}}function sQ(e,t,n){lE(e),t.x0=e.x,t.y0=Ai(e);for(const o of zN(e,u.height,so(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function uE(){return 1-(1-$s())*Ms()}function yy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function iQ(e){return e.t==="gate"?(e.flash??0)>0?Qa:et:W}function by(e,t){const n=Ol(u.gcT,!1);return n.r>ui.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-ui.margeSphere}function fE(e,t,n,o,r,s,i=0){const a=u.height,c=dE(t,-o,-r),l=i?c:FN(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=Rv(l),h=uE();return u.gcPremier.pieces.push({sorte:"eclat",p:Po(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,so(a),Xi(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:yy(iQ(e),h),terne:yy(et,h),trait:i}),!0}function aQ(e,t,n,o,r){const s=uE(),i=yy(mu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Po(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,so(u.height)),rang:-1,larg:(e.s??0)*Iv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:vi.large})}function cQ(e){const[t,n,o,r]=HL(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function dE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function lQ(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Is();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Hc(c,"palit",t,t);else if(aE(c,n,o)&&ZN(c,n,o))c.gc=cE(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ai(c);if(l.px=c.x,l.py=Ai(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Fr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=oQ(c,a,t,!m,m?_e.fleches/_:0);m?g-t<=_e.fleches/_&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(_e.fleches/_)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=j4(c,o,l.sorte==="entier"),p=s&&(KN(c,o)<ui.pres||f>0&&h<ui.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*_>=Oe.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*_>=ui.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&sQ(c,l,e);const m=c.x-l.x0,g=Ai(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=dE(M.poly,m,g),[w,C]=Rv(A);if(M.tb===1/0&&t>=l.tb&&(b||kd(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(by(w,C))M.avale=t;else{const E=fE(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=ui.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!uQ(c,l,t,f,d,e)&&f>0&&j4(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Fr(c))&&(c.flash=(c.flash??0)-1)}function uQ(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Iv/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(by(e.x,i)?t.avale=n:(aQ(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=ZL(e);return cQ(a)?(by(e.x,i)?t.avale=n:(fE(e,a,n,o,r,s,e.ar?$v:0),t.cache=n+Oe.relais),!0):!1}function fQ(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=Hc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function dQ(){for(const e of u.obs)e.gc&&(Fr(e)?e.dead=!0:delete e.gc)}function hQ(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function qv(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/ui.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Oe.palit)):1}function pQ(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/ui.avale))}function hE(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const yf=(e,t,n)=>Math.max(t,Math.min(n,e)),Yc=(e,t,n)=>e+(t-e)*n,_v=e=>{const t=yf(e,0,1);return t*t*(3-2*t)},mQ=Math.PI*2,_h=6,Ba=.001,bf=.999,gQ=Je,gl=At(lc),pE=At(Nr)+it.reforme/_,yQ=Math.ceil(Nr+it.reforme/_);function xy(e,t=!1){return 0}function bQ(e){const t=At(e);return t<gl?t>=Er()?1:0:(1-yf((t-gl)/(pE-gl),0,1))**2}function z4(e,t=!1){return t?0:e>=lc?1:0}function mE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const gE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=it.boite,r=it.pas,{queue:s,bec:i}=it.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=yf((d-s)/(i-s),0,1),m=yf(it.hasard*se(_h,l,f,0)+(1-it.hasard)*p,.001,.999),g=mE(gQ,lc,b=>bQ(b)>=m),y=gl+(1-Math.sqrt(m))*(pE-gl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Cs,tr:y,an:mQ*se(_h,l,f,1),loin:it.loin+it.plusLoin*se(_h,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of gE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function xQ(e){return[]}const yE=[0,1].map(e=>{const t=it.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:it.oeilDe+it.oeilEn*se(_h,100+e,o,r)});return n});function Ov(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const fi=2/it.oeil;function vQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Cs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function MQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function wQ(e,t=!1){return[]}function Uv(e){const t=or(e).effondrement;return _v((t-_e.zephyr.rouleDe-it.detacheApres)/it.detacheEn)}function AQ(e){const t=it.rentre/_;return _v((At(e)-(gl-t))/t)}const vy=mE(Bs,lc,e=>Uv(e)>0);function CQ(e,t){const n=lc-vy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Cv(vy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function kQ(e,t){const n=yf(t-vy,0,e.long.length-1);return e.long[Math.floor(n)]}function LQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Yc(e.xs[r],e.xs[s],i),y:Yc(e.ys[r],e.ys[s],i)}}const Em=e=>3.5*(1+.75*e);function EQ(e,t,n,o){const r=Uv(e),s=AQ(e);if(r<=.01||s>=bf)return null;const i=kQ(o,e),a=Cs*t.echelle,c=Em(t.peur)*t.echelle,l=it.chevauche,f=1-_v(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=LQ(o,m),[y,b]=n[h];return{x:Yc(Yc(g.x,y,f),t.x,s),y:Yc(Yc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function V4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const bE=2*Te.aller+Te.tenue,SQ=Math.max(bE,Te.retard+1);function PQ(e){return e<0||e>=bE?0:e<Te.aller?V4(e/Te.aller):e<Te.aller+Te.tenue?1:1-V4((e-Te.aller-Te.tenue)/Te.aller)}function TQ(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function G1(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=PQ(s),[a,c]=TQ(r);return[e+(a-e)*i,t+(c-t)*i]}function xE(e){return e<0?$i:pu}const DQ=9;function BQ(e){u.smoke.push({x:u.birdX+e*DQ,y:u.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function J4(e,t){return e<0?-1:(e===Te.retard&&BQ(t),e+1>=SQ?-1:e+1)}function RQ(){if(u.apercu)return;const e=tv()||B1(u.pretBleu,u.slowGauge,u.slowActive),t=nv()||B1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:J4(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:J4(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function Nv(){return u.gcPhase==="montee"&&u.gcT>=Je}const xf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),My=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function vE(){return 1-(1-$s())*Ms()}function ME(e,t,n,o,r,s,i,a){const c=o/2,l=hc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Po(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,so(u.height),Xi(l)),poly:l,v:0,encre:s,terne:i})}function W4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const H4=new Map;function wE(e){const t=H4.get(e);if(t)return t;const n=Lh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;W4(c,l,e,n*.75)&&r.push({x:c,y:l,encre:W4(c,l,e)})}const s={pas:n,c:r};return H4.set(e,s),s}function FQ(e,t,n=u.gcT,o=Is(),r=Math.random){const{pas:s,c:i}=wE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=te(),f=xf(Fi),d=My(xf(et),vE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;kd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&ME(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function AE(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function $Q(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!AE(e,n,t))return!1;return!0}function IQ(e){return e.porte?xf(Qa):e.pouvoir!==void 0?xf(xE(e.pouvoir)):qx(e.glycine??0)}function qQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Lh.fil!==0)return;const s=t.fil!==void 0?tM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=IQ(t),a=t.pouvoir!==void 0||!!t.porte;ME(e,t.x,t.y,Math.max(Lh.grainMin,Math.min(Lh.grainMax,s)),n,a?i:My(i,o),My(xf(et),o),r)}let Nu=new Uint8Array(64);function _Q(e,t=u.gcT,n=Is(),o=Math.random){const r=u.smoke;if(!r.length)return;Nu.length<r.length&&(Nu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=kd(n,d.x,d.y)<=t?1:0;Nu[f]=h,s+=h}if(!s)return;const i=te(),a=vE(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Nu[f]===1;if(h&&!i&&qQ(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Nu[d]!==1)}const OQ=C0.bouchee/_;function UQ(e=Math.random){u.gcPremier=Dx(),u.gcPremier.heuresEclats=LR(e),u.gcPremier.bandeau=ER(Mk(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Fx,e),NQ(u.gcPremier)}function NQ(e){const t=Is(),n=qs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Ka(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>x1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=ud(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(km(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(ld(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,Ka(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>x1?1/0:l}}function CE(){u.gcPremier=Dx()}function QQ(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?jQ(t,n,e):u.gcPhase==="effondrement"&&oj(t,n,e),u.gcPhase==="montee"&&ij(t),XQ(t,n),Nv()&&_Q(t,n),sj(t,n),KQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of RN(s,n))HQ(t,s,a,i,n,e)}t.fils.some(_4)&&(t.fils=t.fils.filter(s=>!_4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+OQ>=n&&(o[r++]=i)}o.length=r}function jQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=JQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Ql(e,s)||wy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Ql(e,s)&&ud(s)&&wy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&Y4(e,t,n,"tawFerveur")}else Y4(e,t,n,"tawPauseBtn")}GQ(e,t,n),zQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&LE(e,t,o);for(const o of e.heuresEclats)o===t&&YQ(e,t,n)}function GQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=ud(i),f=l?km(l.n,l.i)?.boite:null,d=qs();c=f&&f.width>0?Ka(Is(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Ql(e,i)&&wy(e,t,n,i)}}}function zQ(e,t,n){if(e.heuresCoeurs.size)for(const o of H8(Math.max(0,u.lives),Qv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=ld(o)?.getBoundingClientRect(),i=qs();r=s&&s.width>0?Ka(Is(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&kE(e,t,n,o)}}function Y4(e,t,n,o){const r={sorte:"case",id:o};if(!Ql(e,r)){e.aCacher.push({piece:r,des:t});for(const s of SE(r,qs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Po(i,a,t,{sorte:"bandeau"},n,so(u.height))})}}}function qs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function VQ(){return bu(u.gcT,!1)}function Qv(e){const t=new Set(rq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function JQ(e,t,n){const o=H8(Math.max(0,u.lives),Qv(e));return o.length?(kE(e,t,n,o[0]),!0):!1}function kE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=ld(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=qs();e.pieces.push({sorte:"coeur",p:Po(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,so(u.height)),rang:o,larg:s.width,couleur:PE(getComputedStyle(r).color)??mu})}function wy(e,t,n,o){const r=ud(o);e.aCacher.push({piece:o,des:t});const s=r?km(r.n,r.i):null;if(!s)return;const i=qs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Po(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,so(u.height)),ch:s.ch,police:Tv(s.st),couleur:vf(Oi(s.st.color)??to(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function LE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Oe.fil.vide)return;const f=qs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(DN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,VQ(),so(Q.hauteur),n==="bleue"?$i:pu,Q.largeur>0?WQ(Is()):void 0))}const WQ=e=>(t,n)=>Math.min(x1,Ka(e,t,n));function HQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=JL(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Po(a,c,r,{sorte:"cadre"},s,t.s,Xi(b)),poly:hc(b),v:0,encre:Oi(t.couleur)??to(t.couleur),terne:to(et)})}function X4(e,t){return Fr(e)||!!e.gc&&t>=e.gc.tb}function YQ(e,t,n){const o=Oe.eclats,r=ye/o.mur,s=o.bout*r,i=so(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||ws(x)||X4(x,t)))for(const A of Ds(x,u.height)){const[w,C,E,k]=A.rect;(c(w)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||ws(x)||x.bouncy||x.libre||X4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Fl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=wd(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Ad(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=hc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=$s();e.pieces.push({sorte:"eclat",p:Po(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,Xi(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Oe.elan*m,encre:yl(to(W),M),terne:yl(to(et),M)})}function XQ(e,t){const n=xQ();if(Nv()&&it.actif,!n.length||te())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=Cv(t,{x:u.birdX,y:u.birdY},xv(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Mu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=vQ(a,c.queue),g=Ms(),y=1-(1-$s())*g,b=yl(to(W),y),M=yl(to(et),y),x=Oi(Rl($r(),g))??to(W),A=vf(yl(x,y)),w=so(u.height),C=(k,P)=>{const T=k*h,S=P*p;return[r+T*f-S*d,s+T*d+S*f]},E=k=>{if(!MQ(k.x,k.y,m))return;const[P,T]=C(k.x,k.y),S=P+Q.origine.x,F=T+Q.origine.y,$=k.s*i/2,R=hc([-$,-$,$,-$,$,$,-$,$]);let I=0;const B=()=>se(6,k.i,50,I++);e.pieces.push({sorte:"miette",p:Po(S,F,t,{sorte:"zephyr"},B,w,Xi(R)),poly:R,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function KQ(e,t,n){const o=EE(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&ej(e,t,n,r,o)}function EE(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<fl-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=ZQ(n,e)}function ZQ(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:lI),c=e?.encre??(s&&Oi(s.borderTopColor))??to(W),l=yl(to(et),$s()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=qs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=uI(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Is();d=dI(g,(b,M)=>Ka(y,b,M),fl,ik),e&&(d=hI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function ej(e,t,n,o,r){const s=hc(pI(o,r.largeur));e.pieces.push({sorte:"eclat",p:Po((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,so(u.height),Xi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function tj(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Ql(e,t){return oq(t)||e.aCacher.some(n=>tj(n.piece,t))}function K4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function Z4(e,t,n){const o=km(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Tv(o.st),couleur:vf(Oi(o.st.color)??to(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function SE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=ud(e),o=n?Z4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=ld(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...K4(o,t),rang:e.rang,larg:o.width,couleur:PE(getComputedStyle(n).color)??mu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=Z4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...K4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:vf(Oi(r.borderTopColor)??to(W)),barres:vf(Oi(r.color)??to(W))}]}default:return[]}}function nj(e=Math.random){hm();const t=u.gcPremier,n=qs(),o=[],r=d=>{if(Ql(t,d))return;const h=SE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=Mk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:Bs+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*ne.effondrement/_),fait:!1}))}function oj(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||LE(e,t,r.cote);continue}if(!Ql(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Po(i,a,t,{sorte:"bandeau"},n,so(u.height))})}}}}function rj(){for(const e of u.gcPremier.restes)e.fait=!0}function sj(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(ny(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function ij(e){const t=Math.max(0,u.lives);for(const n of Qv(e))n>=t&&aj(e,n,!1)}function aj(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):sq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Oi(e){return NL(e)}function PE(e){const t=Oi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function to(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function yl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function vf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const TE=["montee","effondrement","entree","tube","choix","retour"],Go=e=>TE.indexOf(e),cj=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function lj(){if(!Rs()){if(u.gcOuverture>=0){++u.gcOuverture>=vL&&fj();return}!u.gcGarde&&v1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&uc()),u.flightFrames>=u.gcA&&!Bx(u)&&uj()}}function uj(){Rs()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&uc())}function fj(){Rs()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=CL(Math.floor(u1("tube")()*2**32)),u.gcTube=Sm(),u.gcTube.avance=RE(Bs),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,UQ(),uc())}function Sm(){const e=u.gcEssais??(u.gcEssais=CL(Math.floor(u1("tube")()*4294967296)));let n=T4(e,o=>Y3(o,L1.actif,Rr.duree));if(Mf()==="retenir"){const o=n.chemin;n=T4({graine:(e.graine^1540483477)>>>0},r=>Y3(r,L1.actif,Rr.duree,o))}return SL(Mf())||Tx(n),n}function Mf(){return u.gcQuestion?.mode??null}function jv(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=UU(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&ND(r.mode),n.attend=!1,r.mode==="retenir"){const s=Sm();dR(n,s),s.attend=!1,u.gcTube=s}else SL(r.mode)||Tx(n)}const dj={effondrement:Bs,entree:ek,tube:Nr};function hj(e){u.gcPhase=e;const t=dj[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{rQ(),nj(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&dm(),u.relic&&u.relic.trem===void 0&&uc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Nx(.4));break}case"entree":fQ(),rj();for(const n of cj)ny({sorte:"case",id:n});ny({sorte:"nom"});break;case"tube":{CE(),hQ();const n=u.gcTube??(u.gcTube=Sm());if(om(n,0),n.peur=_e.zephyr.peurTube,u.gcQuestion=null,!te()){const o={x:u.birdX,y:u.birdY};gR(n,DL(o,xv(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&Av(Mf())&&(u.gcChoix=XU($U(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,rm(),Kx(),D("tawStick")?.classList.add("on");break}}function DE(e){D("taw")?.classList.toggle("cadre-casse",e)}function BE(){return D("taw")?.querySelector(".g-cadre")??null}let Xc=-1;function pj(e){const t=BE();if(e>=1){Xc>=0&&t?.style.removeProperty("border-color"),Xc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Xc&&(Xc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Ay(){const e=te();u.gcPhase==="retour"&&pj(dk(lr(),e)),DE(qI(u,e))}function mj(){DE(!1),Xc>=0&&BE()?.style.removeProperty("border-color"),Xc=-1}function Kc(e){for(;Go(u.gcPhase)<Go(e);)hj(TE[Go(u.gcPhase)+1])}function gj(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return Yi(e)?t>=re.encre+ks/1e3:t>=Ur.disperse}function ew(e){const t=u.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,u.gcChoix=null,u.gcPhase="tube",u.gcTube=Sm(),D("tawStick")?.classList.add("on"))}function yj(){Pm();const e=m8*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const bj=Bs;function RE(e){return(At(e)+1-At(Nr))*q.vitesse*_}function xj(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>bj||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function vj(){const e=u.gcChoix;if(Av(Mf())&&(!e||!Yi(e)))return;const t=re.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function Mj(e){if(!Rs())return;u.gcT++,xj(),Go(u.gcPhase)<Go("tube")&&(Kc(iI(u.gcT).phase),QQ(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(om(u.gcTube,RE(u.gcT)),u.gcTube.peur=lf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?ew(!1):(kR(t,e),t.sortie>=0&&Kc("choix"),!Av(Mf())&&t.sortie*_>=D8&&Kc("retour"),u.gcChoix&&mN(u.gcChoix),gj()&&(Yi(u.gcChoix)?Kc("retour"):ew(!0)))),u.gcPhase==="retour"){const n=Kg();if(++u.gcRetour,!n&&Kg()&&vj(),u.gcRetour>=vI){yj();return}}Ay()}function wj(e){if(!(!Rs()||Go(u.gcPhase)>=Go(e))){if(e==="choix"){Kc("tube"),Ay(),jv("deux",!1),AR(u.gcTube);return}Kc(e),EE(),Ay()}}const Aj=6;function bae(){!Rs()||Go(u.gcPhase)>Go("tube")||(Go(u.gcPhase)<Go("tube")&&wj("tube"),jv("deux",!1),wR(u.gcTube,Aj))}function Pm(){dQ(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,CE(),Kx(),Ak(null),D("tawStick")?.style.removeProperty("opacity"),mj();for(const e of Cy)e()}const Cy=[];function Ld(e){Cy.includes(e)||Cy.push(e)}const ky=Math.PI*2,Oh=()=>(Q.hauteur||ne.ecranRef)/ne.ecranRef;function FE(e){const t=bu(0,e);return{x:t.x,y:t.y}}function Cj(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Gv(e){if(e)return null;const t=AU(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=FE(e),o=Cj(n.x,n.y),r=kU(t,o,Oh());return r?{o:r,x:n.x,y:n.y,anneaux:LU(r,o)}:null}function _2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const tw=new WeakMap;function kj(e){let t=tw.get(e);return t||(t=document.createElement("canvas"),tw.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function $E(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,ky),o>0&&e.arc(t,n,o,0,ky,!0)}function nw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),$E(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),k=Math.max(A,y),P=Math.min(w,b),T=Math.min(C,M);if(P-E<.5||T-k<.5)continue;const S=r+(E-r)/h,F=s+(k-s)/h;e.drawImage(t,S*p,F*m,(P-E)/h*p,(T-k)/h*m,E,k,P-E,T-k),wm(e.canvas,(P-E)*p,(T-k)*m)}e.restore()}function IE(e,t,n,o,r,s,i){if(!s.length)return;const a=pL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];nw(e,a,t,n,o,r,g,0,_2(o,r,g.a,g.b,t,n))}e.restore();return}const c=kj(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=_2(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)nw(c,a,t,n,o,r,m,m.a,_2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",$E(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),wm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function Lj(e,t,n,o){const r=kt.point,s=SU(u,Oh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,ky);const i=Math.min(1,s.coeur/(r.coeur*Oh()));e.lineWidth=2*r.contour*Oh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function Ej(e,t,n,o=te()){if(u.gcOuverture<0)return;const r=Gv(o);r&&IE(e,t,n,r.x,r.y,r.anneaux,!1)}function Sj(e,t,n){if(u.gcOuverture<0)return;const o=Gv(te());if(!o)return;const r=Q.origine;IE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const Pj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",B0=new Map;function ow(){for(const e of B0.keys())e.style.removeProperty("translate");B0.clear()}function Tj(){const e=u.gcOuverture>=0?Gv(te()):null,t=e?D("lavisFond"):null;if(!e||!t){B0.size&&ow();return}const n=t.getBoundingClientRect();for(const o of oo(Pj)){let r=B0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},B0.set(o,r),Ld(ow)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?qh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function Dj(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=te(),n=FE(t);Lj(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const Bj=60,Rj=5e3;let zv="",Ly=null,_c=null,vr=null,ot=null,Vv=null,wf=null,Jv="",jl=-1/0,Ey=-1/0,Ra=null,Af=!1,rw=0,sw=0,iw=!1;const yo=[],Zc=[];function Sy(){ot&&(ot.width=0),ot=null,Vv=null,wf=null,Jv="",vr=null,_c=null,zv="",Ly=null,jl=-1/0,Ey=-1/0,Ra=null,yo.length=0,Zc.length=0}const Fj=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function $j(){return Fj()&&u.gcT>=Je-Bj?!0:(zv&&Sy(),!1)}const Ij=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function qE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function aw(e,t,n){ot||(ot=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);ot.width=Math.max(1,Math.ceil(e*o)),ot.height=Math.max(1,Math.ceil(t*o));const r=ot.getContext("2d");if(!r){ot=null;return}r.setTransform(o,0,0,o,0,0),Vv=n.peindre(r),wf=n.teinte,Jv=qE(wf(e/2,t/2)),vr&&eI(vr,n.astres),jl=Je-1,yo.length=0,Zc.length=0}const en=new Float32Array(8),qj={};function _j(e,t){const n=vr,{i0:o,i1:r}=Y$(n,jl,e);if(jl=e,r<=o||!ot)return;const s=ot.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=so(t);for(let a=o;a<r;a++){const c=n.ordre[a];KC(n,c,en),s.moveTo(en[0],en[1]);for(let y=2;y<8;y+=2)s.lineTo(en[y],en[y+1]);if(s.closePath(),!n.envol[c])continue;H$(n,c,en);const l=(en[0]+en[2]+en[4]+en[6])/4,f=(en[1]+en[3]+en[5]+en[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=en[y]-l,h[y+1]=en[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Po(l,f,d,{sorte:"ciel"},Ho(X$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||yo.push({p:m,poly:h,couleur:qE(wf?wf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function Oj(e){let t=0;for(const r of yo)r.fin>e?yo[t++]=r:Zc.push(r.p);yo.length=t;const n=C0.bouchee/_;let o=0;for(const r of Zc)r.tb+r.T>e-n&&(Zc[o++]=r);Zc.length=o}function Uj(e,t,n,o){iw||(Ld(Sy),iw=!0);const r=u.gcT;if((Ly!==u.gcDefile||e!==rw||t!==sw)&&(Sy(),Ly=u.gcDefile,rw=e,sw=t,zv=`${e}x${t}`),!vr){if(_c||(_c=W$(e,t,bu(Je),qj,_C(Qe.envol*Qe.densite),Rj)),r>=Je){for(let i=_c.next();;i=_c.next())if(i.done){vr=i.value;break}}else if(r!==Ey){Ey=r;const i=_c.next();i.done&&(vr=i.value)}}return Ra=r,Af=o,r<Je||!vr?{pouls:0,peint:!1}:r>Er()&&!yo.length?(ot&&(ot.width=0),ot=null,{pouls:Q4(),peint:!0}):((!ot&&r<=Er()||ot&&r<jl)&&aw(e,t,n()),!o&&ot&&r>jl&&_j(Math.min(r,Er()),t),Oj(r),{pouls:Q4(),peint:!0})}const Nj=[...bs.echos,[0,Ro.opacite]],Qj={x:0,y:0,e:0,rot:0,u:0,vers:0},Cc=new Map;function jj(e,t,n,o,r){const s=o.e*(1+bs.etire*o.u*o.u)*n,i=o.e*(1-bs.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function cw(e,t,n,o){const r=Ra;let s=0;for(const i of t){if(o&&(r-i.p.tb<bs.echoDes*i.p.T||!sE(i.p)))continue;const a=iE(i.p,r-o*i.p.T,n.x,n.y,Qj);a&&(s||e.beginPath(),jj(e,i.poly,1,a,0),s++)}return s>0}function lw(){return!Af&&ot?ot:null}function Gj(e,t,n,o){const r=Ra??u.gcT;if(YO(e,t,n),ot){const s=e.globalAlpha;Af&&(e.globalAlpha=s*(1-Ij((r-Je)/(Er()-Je)))),e.drawImage(ot,0,0,ot.width,ot.height,0,0,t,n),e.globalAlpha=s}return o&&!Af&&yo.length&&zj(e,o),Vv}function zj(e,t){for(const s of Cc.values())s.length=0;for(const s of yo){let i=Cc.get(s.couleur);i||(i=[],Cc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Cc)i.length||Cc.delete(s);const n=Jv||yo[yo.length>>1].couleur,o=e.globalAlpha,r=E$();for(const[s,i]of Nj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){cw(e,yo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Cc)cw(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Vj(){return!vr||Ra===null?null:Af?Ra>=Er():Z$(vr,Ra)}const Jj={x:0,y:0,e:0,rot:0,u:0,vers:0},Cf=[...bs.echos,[0,Ro.opacite]],uw=new WeakMap;function Wj(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(C0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=XN(s.p))}return Math.min(C0.poulsMax,e+o*C0.pouls)}function Hj(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)oG(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Oe.palit;i<=0||(e.globalAlpha=i,O2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Xj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Xt((r-s.p.tb)*_/Oe.efface);if(i<=0)continue;e.globalAlpha=i,O2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}sE(s.p);for(let i=0;i<Cf.length;i++){const[a,c]=Cf[i];if(a)continue;const l=iE(s.p,r-a*s.p.T,t.x,t.y,Jj);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Kj(i,a>0,s,l,f);continue}e.globalAlpha=c,O2(e,s,l,f)}}Zj(e)}e.restore()}function Yj(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<fl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Xt((o-fl)/(ik-fl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Wv=Cf.map(()=>[new Map,new Map,new Map]),_E=new WeakMap;function Xj(){for(const e of Wv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Kj(e,t,n,o,r){const s=tG(n),i=nG(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Wv[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&_E.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+bs.etire*o.u*o.u),d=o.e*(1-bs.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Zj(e){for(let t=0;t<Cf.length;t++){const n=Cf[t][1],o=Wv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=$v,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?_E.get(s):void 0;l&&(e.globalAlpha=n*it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=l,e.stroke())}}}}function O2(e,t,n,o){const r=n.e*(1+bs.etire*n.u*n.u),s=n.e*(1-bs.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=uw.get(t);i===void 0&&(i=GL(e.measureText(t.ch),t.corps,-t.h/2,t.h),uw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":rE(e,0,0,t.larg,t.couleur,1,Zp.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const U2=8,fw=new WeakMap,ah=new Map,eG=512;function tG(e){let t=fw.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},fw.set(e,t)),t}function nG(e,t,n){const o=Math.max(0,Math.min(U2-1,Math.floor(n*U2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=ah.get(s),r===void 0){const i=o/(U2-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,ah.size>=eG&&ah.clear(),ah.set(s,r)}t.crans[o]=r}return r}function oG(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=JL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Ct=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Tt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Yo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ui(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const bl=1-Gt.part,dw=Math.min(Gt.passage,Gt.part/2),z1={midi:bl/2,crepuscule:bl,minuit:bl+Gt.part/2},ch=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:z1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:z1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Ct(e.haut),bas:Ct(e.bas),encre:Ct(e.encre),soleil:Ct(e.soleil)}));function OE(e){let t=0;for(;t<ch.length-2&&e>ch[t+1].h;)t++;const n=ch[t],o=ch[t+1],r=Yo((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function Ed(e){return e<=bl?0:Math.min(Yo((e-bl)/dw),Yo((1-e)/dw))}const UE=Ct("#EEF1F5"),NE=Ct("#1E2947"),rG=me(UE,NE,Gt.haut),sG=me(UE,NE,Gt.horizon),QE=Ct("#141A33");function Gl(e,t,n,o=0){const r=cG(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Py(r.haut,iG,Ft.fonceHaut*o,Ft.encreCiel),bas:Py(r.bas,aG,Ft.fonceBas*o,Ft.encreCiel),contraste:r.contraste*(1+.15*o)}}const iG=Ct("#0F1426"),aG=Ct("#232B45"),hw=Ct(W);function Py(e,t,n,o){if(pw(hw,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;pw(hw,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function jE(e){return Py(e,QE,Ft.nuee,Ft.encreMin)}function GE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,jE(e.haut),CF(t))}}function cG(e,t,n){const o=OE(e),{trou:r}=t;let s=me(o.haut,Ct("#F2D6CC"),n*fs.force),i=me(o.bas,Ct("#F7E4DC"),n*fs.force*.8),a=me(o.encre,Ct("#5C1A10"),n*fs.encre);s=me(s,Ct("#D9D7CF"),r*.9),i=me(i,Ct("#E6E4DD"),r*.7),a=me(a,Ct("#0B0B07"),r);const c=Ed(e),l=Rt.contraste*(1+.6*r)*(1-Hv(t))*(1+(Gt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,rG),bas:f(o.bas,i,sG),encre:f(o.encre,a,QE),soleil:o.soleil,contraste:l,hautJour:s}}function V1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function pw(e,t){const n=V1(e),o=V1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const lG=OE(z1.midi).haut;function Ty(e,t){const n=(V1(e.haut)+.05)/(V1(lG)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Gt.suit*(1-mw(o)/mw(t))}function mw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const zE=.28,uG=.163;function VE(e){return 1-Gt.teinte*Math.min(1,Math.max(0,e))}function $r(){const e=ad(),t=GE(Gl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=Ty(t,zE)/VE(t.nuit);return Ct(Ze).map(o=>Math.min(255,Math.round(o*n)))}function fG(e,t){const n=((e+t)/Gt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Co=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function dG(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function Hv(e){const{paliDefi:t,paliDedale:n}=Rt;return e.defi*(t+(n-t)*(e.dedale??0))}const Yv=667,Sd=375,JE=16,Ma=Math.ceil(Math.max(JE,de.trait.long)*de.rouge.couchee*1.3)+4,WE=4,hG=Math.max(JE,de.trait.long*1.5)+4;function pG(e){return 1+de.profondeur*(e-.5)}const mG=Math.ceil(de.gouttes*2*(1+de.rideaux.part)),Dy=10,J1=31,uo=(()=>{const e=Ui(J1),t=Ui(J1+2);return Array.from({length:mG},()=>{const n=de.trait.court+e()*(de.trait.long-de.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(de.plans-1,Math.floor(s*de.plans)),kz:pG(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function gG(){const e=uo.length,t=Ui(J1+1),n=Ui(J1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:HE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function HE(e){return de.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:Rt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ui(Rt.graine+1),allure:Rt.allureCalme,largeur:Yv,hauteur:Sd,pouvoirs:{bleu:0,rouge:0},pluie:gG(),couloirs:sO(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function By(e=Date.now()){const t=e/1e3/Rt.duree;Ry=Fy!==void 0?Fy:yG()?z1.minuit:null,Q.heure=Ry??t%1,Q.jours=Math.floor(t)%Gt.lunaison}let Ry=null,Fy;function xae(e,t=Date.now()){Fy=e,By(t)}function yG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function YE(e){const{monte:t,tient:n,retombe:o}=fs;return e<0?0:e<t?Yo(e/t):e<t+n?1:1-Yo((e-t-n)/o)}function bG(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:H.active||H.injecting||u.injecting||h4()?1:0,dedale:h4()?1:0}}function xG(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function vG(e,t){const n=Q.hauteur,o=Co[e],r=Kv(n)[e].pts,s=oS(t+Q.defile*o.vit,Zv(e,n))/(n/Sd);return r[Math.min(r.length-1,Math.round(s/2))].y}function MG(){const e=Q,t=Ui(Rt.graine+2+u.defisGagnes),n=gn.plan,o=[.7,1,1.4][n],r=e.largeur*gn.depuis,s=Math.ceil((gn.oiseaux-1)/2)*12*o,i=Array.from({length:gn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:vG(n+1,r-m*gn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Yv*(1-gn.depuis)+40+s),l=Math.round(gn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*gn.cime,duree:l,oiseaux:i}}function wG(e,t,n){const o=n-t.rang*gn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Yo(r*3),c=gn.serre+(1-gn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(gn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:Yo(o/14)*Yo((e.duree-o)/10)}}function AG(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=gn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!gv()?MG():e.fete&&++e.fete.age>gn.etale+e.fete.duree&&(e.fete=null)}function CG(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Rt.allureCalme}function kG(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function XE(e,t){return{lx:e+2*Ma,ly:t+WE+hG}}function KE(){const e=Math.min(2,Q.largeur*Q.hauteur/(Yv*Sd));return Math.min(uo.length,Math.round(de.gouttes*e*(1+vF())))}function LG(e){const t=e/de.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return de.penche+de.sautes*n}function $y(e,t){return Yo((e-t*de.tour)/(1-de.tour))}function EG(){const e=Q.pluie,t=de.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+Ma+t*.5,w:t,a:de.coups.force*(.6+.4*e.alea()),v:de.coups.vitesse*(.8+.4*e.alea())})}function ZE(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function eS(e){const t=de.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function SG(e,t){let o=0;for(let r=0;r<48;r++)o+=eS(e+(r+.5)/48*t);return o/48}function N2(e){const t=(e+.5)/de.plans,n=de.profondeur;return{encre:Math.min(.95,de.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function tS(){return Math.min(uo.length,Math.ceil(KE()*(1+de.rideaux.part))+Dy)}function PG(e){const t=Q,n=t.pluie,o=1/(de.fondu*60),r=kG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=LG(t.image),i=.55+.45*lC(),a=(Ox()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=de.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=XE(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(EG(),n.prochainCoup=HE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Ma)),d&&(n.coups=[]),n.rideau+=s*1.7+de.emport*e;const h=KE(),p=SG(-Ma,l),m=d?0:de.flotte.ampleur*.55,g=Math.PI*2/(de.flotte.rythme*60),y=tS();for(let b=0;b<y;b++){const M=uo[b],x=$y(t.pouvoirs.bleu,M.tour),A=$y(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-Ma,E=n.coups.length?ZE(C):0,k=1.7*(1+2*de.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+de.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,F=w*k+A*i*S,$=w*(T-P*k)-A*i*c*S,R=w*(1+de.profondeur*(1.2*M.z-.6))+A,I=$+(x*de.bleu.remonte-R*de.emport)*e,B=n.x[b]+I/l,O=n.y[b]+F/f;n.x[b]=B-Math.floor(B),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=F>.01?$/F:0;const U=de.rideaux.part*(eS(n.x[b]*l-Ma)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Dy/2-b)/Dy))}}function TG(){const e=Q;e.image++;const t=1/(Rt.passage*60),n=bG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=fs.monte+fs.tient+fs.retombe&&(e.coupAge=-1)),e.allure+=(CG()-e.allure)*Rt.lissage;const o=e.allure*(1-Rt.freinDefi*e.etats.defi);e.defile+=o,e.heure=Ry??e.heure+1/(Rt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Gt.lunaison);const r=gv();xF(Ed(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Rt.vols/3600&&!r&&xG();for(const s of e.vols)s.x-=.35+o*Co[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),AG(),PG(o),cO(e.couloirs)}let zr=null;function Xv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function gw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let lh=null;function Kv(e){if(lh&&lh.H===e)return lh.plans;const t=Ui(Rt.graine),n=Co.map((o,r)=>{const s=dG(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return lh={H:e,plans:n},n}const DG=14,BG=e=>(30+150*(1-Rt.brume))*(e/375),RG=()=>.06+.3*(1-Rt.brume);function FG(e){return 1+Rt.flou*e.flouMul*.5}function $G(e,t,n){const o=FG(e),r=Xv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])gw(i,a,h,0,n),i.fill();const c=DG,l=BG(n),f=RG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])gw(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function IG(e,t){if(zr&&zr.W===e&&zr.H===t)return zr;const n=Xv(e,t);if(!n)return null;let o=zr&&zr.H===t?zr.masques:null;if(!o){const r=Kv(t);o=[];for(let s=0;s<Co.length;s++){const i=$G(Co[s],r[s],t);if(!i)return null;o.push(i)}}return zr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},zr}let uh=null;function nS(e){if(uh&&uh.H===e)return uh.m;const t=e/Sd,n=Kv(e),o={vit:Co.map(r=>r.vit),periode:Co.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return uh={H:e,m:o},o}function Zv(e,t){return Co[e].periode*(t/Sd)}const oS=(e,t)=>(e%t+t)%t;function xl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=Zv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-oS(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Tt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let Q2=null;const j2=new WeakMap;function rS(e){if(!j2.has(e)){if(!Q2){const t=Xv(160,160);if(!t)return null;const n=Ui(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Q2=t[0]}j2.set(e,e.createPattern(Q2,"repeat"))}return j2.get(e)??null}const qG=Ct($i),_G=Ct(pu);function sS(e,t,n,o){const r=Q.pluie,s=tS(),{lx:i,ly:a}=XE(t,n),c=w=>r.x[w]*i-Ma,l=w=>r.y[w]*a-WE,f=(w,C,E=1)=>{const k=c(w),P=l(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*C*E,P-C)},d=nO(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,uo[w].l*uo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=uL();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-$y(y,uo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<de.plans;w++){const{encre:C,epaisseur:E}=N2(w);e.lineWidth=E,e.strokeStyle=Tt(o,C),e.beginPath();for(let k=0;k<s;k++){const P=uo[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Tt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=uo[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=uo[w],{encre:k,epaisseur:P}=N2(E.plan),T=m(w)?1-(d?.k??0):1;T<=0||(e.lineWidth=P,e.strokeStyle=Tt(o,k*C*T),e.beginPath(),f(w,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=me(o,qG,de.pigment),x=me(o,_G,de.pigment),A=de.bleu.point;e.strokeStyle=Tt(x,de.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,uo[w].l);e.stroke(),e.fillStyle=Tt(M,de.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=l(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const P=uo[w],T=N2(P.plan),S=1-C-E,F=me(me(o,M,C),x,C<1?E/(1-C):0),$=k*(S*T.encre+C*de.bleu.encre+E*de.rouge.encre),R=P.l*(S*P.kz+E);R>.3&&(e.strokeStyle=Tt(F,$),e.lineWidth=S*T.epaisseur+C*.7+E*.9,e.beginPath(),f(w,R),e.stroke()),C>0&&(e.fillStyle=Tt(F,$),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function OG(e,t,n,o){const r=t.k;e.strokeStyle=Tt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function UG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=wG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Tt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function iS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/bl));return{sx:e*.72,sy:t*(.42-.22*o+.3*Ed(n)),mx:e*.2,my:t*.2}}function NG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function QG(){return!!u.dlLab||gv()||u.gcOuverture>=0}function jG(){const e=te()?0:YE(Q.coupAge),t=Gl(Q.heure,Q.etats,e,ad());return[...t.bas,...t.encre,255*Hv(Q.etats),...zO(u,Vj())]}function GG(e){return e<.7?Yo(e/.7):Yo((1-e)/.3)}function aS(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function vl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=aS(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Tt(r,.55*Rt.brume*GG(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function zG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),sS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function VG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=aS(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),vl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function JG(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=Co[n],d=Q.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const A=LI(n,o);if(A<=0)return;xl(e,t,n,d,h,0,A),vl(e,f,c,l,r,A);return}const p=nS(l),m=l/uy,g=kI(n,o,c,l,$O(p,n)*m);if(!g)return;if(g.sec){xl(e,t,n,d,h),vl(e,f,c,l,r);return}const y=xe.monts,b=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Zv(n,l),crete:A=>FO(p,n,A/m)*m,perle:M,grain:null};xl(e,t,n,d,b,0,1,A=>nU(A,c,l,{...x,grain:rS(A)},g)),vl(e,f,c,l,r,g.brume)}function cS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Tt(g)),A.addColorStop(1,Tt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Ed(c.heure),{sx:C,sy:E,mx:k,my:P}=iS(n,o,c.heure);if(w<.99&&(e.fillStyle=Tt(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Gt.lueur>0){const S=Gt.lueurPortee*p,F=e.createRadialGradient(k,P,6*p,k,P,S);for(let $=0;$<=8;$++)F.addColorStop($/8,Tt(kf,.55*Gt.lueur*m*Math.pow(1-$/8,2)));e.fillStyle=F,e.fillRect(k-S,P-S,S*2,S*2)}const T=me(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Tt(me(T,kf,m)),NG(e,k,P,16*p,fG(c.jours,c.heure)),e.fill(),Ig(e,n,o,l,p,1),xl(e,t,1,c.defile*.04,me(y,b,Math.min(1,x*.35)),o*.7),BF(e,n,o,l,jE(g),a,c.defile,c.image),yC(e,l,p,0,y,c.defile,f),A}const G2=8;function WG(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Ed(a.heure),{sx:y,sy:b,mx:M,my:x}=iS(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),kf,c),P=Gt.lueurPortee*m;return{peindre:T=>cS(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,S)=>{const F=(Math.min(G2-1,Math.floor(Math.max(0,S/n)*G2))+.5)/G2;let $=me(l,f,F);A>0&&Math.hypot(T-y,S-b)<A&&($=me($,C,E));const R=Math.hypot(T-M,S-x);return c>.01&&Gt.lueur>0&&R<P&&($=me($,kf,.55*Gt.lueur*c*Math.pow(1-R/P,2))),R<16*m&&($=k),$},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function HG(e,t,n){if(t<1||n<1)return;const o=IG(t,n);if(!o)return;const r=Q,s=te(),{trou:i}=r.etats,a=Hv(r.etats),c=a/Rt.paliDedale,l=s?0:YE(r.coupAge),f=ad(),d=Gl(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=MU(n,r.defile,()=>nS(n),s),M=$j()?Uj(t,n,()=>WG(o,t,n,l?Gl(r.heure,r.etats,0,f):d,c,i,f),s):null,x=HO(e,t,n,r.origine,Wj(M?.pouls??0,s));if(x?.couvre){e.save(),XO(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Ft.defi*r.etats.defi),C=wF(w,A),E=M?.peint?Gj(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):cS(e,o,t,n,d,{lueurs:C,attenue:w},{ef:c,et:i},f),k=u.gcPhase==="retour"?lr():null;for(let S=0;S<Co.length;S++){const F=Co[S];if(k!==null)JG(e,o,S,k,m,g,y,s);else if(!b)xl(e,o,S,r.defile*F.vit,me(m,g,Math.min(1,y*F.prof))),vl(e,F,t,n,m);else if(!b.parti[S]){const R=me(m,g,Math.min(1,y*F.prof)),{dec:I,opacite:B}=b,O=lw();xl(e,o,S,I[S],R,0,B[S],null,O),O?VG(e,o,F,m,B[S],O):vl(e,F,t,n,m,B[S])}const $=me(m,g,Math.min(1,y*(F.prof+.25)));for(const R of r.vols)R.plan===S&&OG(e,R,n,$);r.fete&&r.fete.plan===S&&UG(e,r.fete,me(m,g,Math.min(1,y*(F.prof+.25)*gn.encre))),S===0?(Ig(e,t,n,C,A,.35),yC(e,C,A,1,m,r.defile,w)):S===1&&Ig(e,t,n,C,A,.12)}const P=y/(1-a)*vn.encre;if(mO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Co.map(S=>Tt(me(m,g,Math.min(1,P*S.prof)))),image:r.image}),!s){const S=me(me(m,g,Math.min(1,y*1.8)),k1,.5*AF(C)),F=b?lw():null;F?uL()<1&&zG(e,o,S,F):sS(e,t,n,S);const $=me(m,g,Math.min(1,y/(1-a)*1.8));gO(e,r.couloirs,r.origine.x,r.origine.y,R=>Tt($,R))}const T=rS(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){Yj(e,s),Hj(e,x.sphere,s);const S=vv(u,s);mU(e,t,n,x.sphere,S),ZO(e,x,t,n,Tt(g)),gU(e,t,n,x.sphere,S)}if(Ej(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(l*fs.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*l*fs.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}k!==null&&x&&oU(e,t,n,k,p,m,kf,s,S=>KO(S,x,t,n)),e.restore()}const kf=Ct(Ze),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Mu(){return UR(u.smokeTimer,u.agite,u.penche)}function YG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function XG(e){const[t,n]=JR(e);return[t+Be.recul,n*(1-Be.recul/4)]}function KG(e){const t=Mu(),[n,o]=e==="queue"?XG(t.queue):WR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function yw(e,t,n,o,r){const[s,i]=KG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function ZG(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),yw("queue",o.queue,Be.vie,Be.eventail,n);const r=YG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);yw(r.de,o.filPointe,i,a,n)}function zl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function eM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function lS(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function uS(e){return 1-eM((zl(e)-lS(e))/Be.bascule.fondu)}function fS(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function ez(e){return eM(fS(e))}function tz(){const e=Be.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=lS(n);if(zl(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=tM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,dS(n))-i),a:sm*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(zl(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function nz(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function oz(e){return Q.pluie.coups.length?ZE(e+(Q.largeur-u.width)/2):0}function rz(){if(te())return;const e=Be.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?nz(n):zl(n),e.depart),r=oz(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=eM(fS(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function tM(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(zl(e),Be.courbe))*dS(e)*(1-Be.bascule.amincit*(1-uS(e)))}function sz(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function dS(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(zl(e),t.depart)*(2*r-1)}function iz(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=tM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let $t=Dt;function hS(e,t){const n=$t;$t=e;const o=t();return $t=n,o}function pr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=$x(e),s=Ix(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=$t;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,$t=h/n;const p=t();return u.birdX=f,u.birdY=d,$t=h,p}function pS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return M1(u.birdX,u.birdY,$t,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return M1(u.birdX,u.birdY,$t,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<($t+n)*($t+n)}function mS(){const{birdX:e,birdY:t}=u,n=$t*.7;return[[e,t],[e-$t,t],[e+$t,t],[e,t-$t],[e,t+$t],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function nM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of mS())if(Bg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Bg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function az(e){const t=Z8(e);for(const[n,o]of mS())if(Bg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function oM(e){return sd(e,u.height).some(([t,n,o,r])=>M1(u.birdX,u.birdY,$t,t,n,o-t,r-n))}function bw(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<($t+t)*($t+t)}function cz(e,t){return M1(u.birdX,u.birdY,$t,e.x-t,(e.y??0)-t,t*2,t*2)}function gS(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Ie()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+Ie()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function lz(){Vi("ramassable");const e=u.width+22;u.relic={x:e,y:gS(e,13),s:13,bob:0,rot:0}}function uz(){Vi("ramassable");const e=u.width+22;u.braise={x:e,y:gS(e,11),s:11,bob:0,rot:0}}const Iy={taille:15,pousse:2.4};function fz(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Iy.taille}function dz(e){if(!pr(e,()=>pS(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Dt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||As(e),e.vx0=r*Iy.pousse,e.vy0=s*Iy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function hz(){if(u.svPhase==="none"){Rx(u)||(u.svTimer--,u.svTimer<=0&&pz());return}u.svT++,u.svPhase==="salve"&&u.svT>=yn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=yn.repit&&(u.svPhase="none",u.svT=0,od(u,"sv"))}function pz(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,uc(),dm()}function mz(){return u.svPhase==="repit"}function gz(e){return Math.max(yn.intervalleMin,Math.round(e/yn.cadence))}function yz(){return Math.max(yn.mecheMin,DC(eo(yn.pres,yn.loin)))}function bz(e){const t=e<yn.carrees,n=t?e/yn.carrees:(e-yn.carrees)/(1-yn.carrees),o=n<yn.gigognes?"gigogne":n<yn.gigognes+yn.muettes?"muette":"simple";return{carree:t,variante:o}}function xz(e,t,n,o,r=yn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function vz(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const xw={meche:yz,hauteur:(e,t)=>xz(e,vz(),t,u.height-t)};function Mz(){Vi("decor");const{carree:e,variante:t}=bz(Ie());e?Th(t,xw):Ph(t,xw)}function wz(){u.bouOn=!1,u.bouT=0,u.bouPh=0,cF()}function Az(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ee.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function yS(){nv()&&Az()}function qy(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function Cz(e){return hS(ee.r,()=>pr(e,()=>e.t==="gate"?nM(e):oM(e)))}function bS(e){const t=e.w??ye,n=V(u.birdX,e.x,e.x+t),o=e.t==="couloir"?sd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=V(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function rM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:AB})}function kz(e){const[t,n]=bS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},_x(Math.atan2(n-u.birdY,t-u.birdX),.75),sf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function Lz(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(hk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function xS(e,t){const[n,o]=bS(e),r=t.length;e.t==="couloir"?Zg(e,t):Lz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),r5(a.x,a.y??0),r5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;sf(n,o,s,0,1),_x(Math.atan2(o-u.birdY,n-u.birdX),1),Ux(n,o,ee.trophMur),rM(ee.ptsMur,n,o)}function Ez(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||As(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ee.r,s=u.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;_x(Math.atan2(n,t),i?.6:.25),sf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ux(r,s,ee.trophObjet),rM(ee.ptsObjet,r,s))}function Sz(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||ws(t)||Fr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&Cz(t)&&kz(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ee.r+qy(t);r>=s||Ez(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function Pz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function Tz(){const e=sF().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||ws(o)||Fr(o)||!Pz(o))continue;if(o.t==="couloir"||o.t==="gate"){hS(t,()=>pr(o,()=>o.t==="gate"?nM(o):oM(o)))&&xS(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+qy(o))continue;if(i<t*ee.popDetruit){o.dead=!0,sf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ux(o.x,o.y??0,ee.trophObjet),rM(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||As(o),o.tnTouche=1;const a=1-i/(t+qy(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ee.popRepit),Nx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;sf(u.birdX+Math.cos(r)*ee.r,u.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function Dz(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Nx(.4)):(u.bouPh+=ee.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ee.dur),Sz(),u.bouT<=0&&(u.bouOn=!1,Tz())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&xS(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));aF()}function Bz(){u.slowWave=jt.dur,u.slowGraine=Math.random()}function Vl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function W1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=jt,a=u.height,c=Vl(e/i)*Vl((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function vS(e){const{veines:t,veineL:n}=jt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function MS(){return jt.dur-u.slowWave}const Rz=new Set(["mote","dislo","bcercle","betoile","batt"]);function wS(e,t,n,o){return Vl((u.width-e)/n)*Vl(t/o)}function Fz(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||Rz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Ds(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=wS(o.x,i,jt.ecluseAmont,jt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=vw(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Sa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:vw(r,i,c)})}return{ecluses:t,cailloux:n}}function vw(e,t,n){const o=n+jt.caillouPad;return wS(e,t,o*jt.caillouAmont,o*jt.caillouAval)}function _y(e,t,n,o,r){return e<t?Vl(1-(t-e)/o):e>n?Vl(1-(e-n)/r):1}function Oy(e,t,n){const o=jt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*_y(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*_y(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:sM(t,r,n)}}function $z(e,t,n){const o=(e+t)/n-t,r=Math.min(o,jt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function sM(e,t,n){const o=jt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-_y(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function AS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=jt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function Iz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=jt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function qz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=jt,r=Iz(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=MS();let p=f;for(let b=0;b<3;b++)p=f-W1(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+W1(p,l,h),y=Oy(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:AS(vS(p),m,h)*sM(l,f+y.y-g,e)})}}function _z(e,t){const{caillouPousse:n,caillouPousseR:o}=jt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function Oz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=jt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=MS();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=vS(g.ligne),b=Oy(g.ligne+W1(g.ligne,g.hx,m),g.hx,t),M=$z(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=Oy(g.ligne+W1(g.ligne,A,m),A,t).y-g.hy,P=C?k:Math.max(-2,Math.min(jt.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=AS(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,S=g.y-u.birdY,F=T*T+S*S;if(e&&F<d&&F>.01){const $=Math.sqrt(F),R=(1-$/r)*s;g.vx+=T/$*R,g.vy+=S/$*R}e&&_z(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=sM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function Uz(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=Fz();e&&(qz(t),u.slowWave--),Oz(e,t)}const CS=Math.PI/180;function zo(e,t=0,n=1){return e<t?t:e>n?n:e}function Mw(e){const t=zo(e);return t*t*(3-2*t)}function Tm(e=Xe.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=Yt(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return zo(1-(o-n)/Math.max(1,r-n))*t.fade}function Nz(e){return Xe.loin*Math.pow(Xe.pres/Xe.loin,zo(e))}function kS(){if(u.apercu)return 0;if(u.tnPhase==="warn")return Xe.pressent*Math.min(1,u.tnWarn/kh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(Xe.pressent+(1-Xe.pressent)*Tm())}function LS(e=!1){return e?kS():u.peur.effroi}function Qz(e,t,n=!1){const o=LS(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+Yt()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return ES(e,t,a/l,c/l,o)}function ES(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const R0=["Non","!"],H1=.3,SS=5,PS=3.5,TS=Ax,Mr=3,ww=56,Aw=20;function Uy(e,t,n,o){return e*(t+n+o*H1)+Math.max(0,e-1)*2*o*H1}function jz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*H1,i:1}),s+=t+n+3*o*H1;return r}function DS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function Cw(e){if(Math.cos(e)<-.9)return!1;const t=TS+DS(e,ww,Aw)+Xe.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Mr+ww/2,s=Mr+Aw/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function Gz(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Xe.eventail*CS;let c=a;if(!Cw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&Cw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function zz(e=Math.random){const{peur:t}=u;t.effroi+=(kS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Tm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Nz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Xe.maxi&&Gz(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Xe.duree)}}function Vz(e,t,n,o){const r=zo(e.age/Xe.duree),s=1+Xe.grossit*e.p,i=Xe.corps*s,a=t*s+2*SS,c=i+2*PS,l=1-Math.pow(1-r,3),f=Mw(e.age/5),d=TS+DS(e.a,a,c)*f+Xe.elan*e.loin*l;return{x:zo(e.x+Math.cos(e.a)*d,Mr+a/2,n-Mr-a/2),y:zo(e.y+Math.sin(e.a)*d,Mr+c/2,o-Mr-c/2),l:a,h:c,corps:i,echelle:f*(1+Xe.rebond*Math.sin(Math.PI*zo(e.age/11))),rot:e.penche*Xe.penche*CS*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-Mw((r-.6)/.4))}}function Jz(e){return e<=0?0:e<.34?1:e<.67?2:3}function BS(e,t,n,o){const r=Xe.corps+2*PS,s=t-18-r<Mr,i=e+12+n>o-Mr;return{x:zo(i?e-12-n/2:e+12+n/2,Mr+n/2,o-Mr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Wz=SS;function Hz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=zo(r-c-5,0,7);if(l<1.5)return null;const f=a?zo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:zo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Lf(e,t=0,n=1){return e<t?t:e>n?n:e}function z2(e){const t=Lf(e);return t*t*(3-2*t)}function Yz(){return u.injecting||u.dlLock?0:Tm(Ut.portee)}function Xz(e){return Ut.videLoin*Math.pow(Ut.videPres/Ut.videLoin,Lf(e))}function Kz(e){return Ut.cadLoin*Math.pow(Ut.cadPres/Ut.cadLoin,Lf(e))}function Zz(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Yt()*1.5,r-Ax),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function eV(){return Math.floor(Ut.plafond*u.avale.entree)}function tV(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Yz();o>0&&n.entree===0&&(n.entree=u.souffle);const r=eV(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/Xz(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Ut.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Kz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Ut.maxi&&(n.charge=Math.max(0,n.charge-1),Zz(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ut.chute)}function nV(e){const t=Lf(e.age/Ut.chute),n=Yt()*ln.dessin*.7,o=Ut.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ut.tours*2*Math.PI*Math.pow(r,1.2),a=z2(e.age/5)*(1+.3*Math.sin(Math.PI*Lf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=Ax+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Ut.corps*(1+Ut.grossit*e.q),echelle:a*(1-.85*z2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-z2((t-.82)/.18)}}function RS(e){return`−${e}`}function oV(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Ut.corps,o),texte:RS(t.perdu)}}function iM(e,t=0,n=1){return e<t?t:e>n?n:e}function FS(){return Yt()*ln.dessin*1.3}function rV(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=FS()+Wn.plein,o=Math.max(n+1,Wn.portee*Yt());return Math.pow(iM(1-(t-n)/(o-n)),Wn.monte)*e.fade}function sV(e){const t=u.happe;t.age++;const n=rV(),o=n>t.e,r=o?Wn.tension:Wn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Wn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=iM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const iV=-3;function aV(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-iV,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Wn.partie)*Math.min(1,y/8);let M=o*Wn.longueur*b;if(M>0){const w=Math.max(0,r-s-Wn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*Wn.pince*f*b*(.4+.6*iM(M/10));return A-=Wn.courbe*M*M/28,a||(A+=Wn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function cV(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return aV({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:FS(),age:o.age,reduit:t})}const lV=9;function uV(){u.serieAge=0,cq()}function fV(){u.smoke.push({x:u.birdX-lV,y:u.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function dV(){const e=u.serieAge;e<0||(e%m2.ecart===0&&fV(),u.serieAge=e+1>(m2.bouffees-1)*m2.ecart?-1:e+1)}function hV(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function pV(e){const t=(e%an.cadence+an.cadence)%an.cadence/an.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function mV(e){return 1+an.ampleur*pV(e)}const kw=8;function gV(e){const t=[];for(const n of[0,an.anneau*an.second]){const o=(e-n)/an.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:kw+(an.rayon-kw)*r,encre:an.encre*(1-hV(o)),trait:an.trait*(1-.6*o)})}return t}const yV=Math.ceil(an.anneau*(1+an.second));function $S(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Lw=8;function bV(e){const t=e/Xn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:Lw+(Xn.rayon-Lw)*n,encre:Xn.encre*(1-$S(t)),trait:Xn.trait*(1-.6*t)}}function xV(e){return e<0||e>=Xn.rentre?null:$S(e/Xn.rentre)}function vV(e){return e>=Xn.yeuxApres&&e<Xn.yeuxApres+Xn.yeux}const MV=Math.max(Xn.anneau,yV,Xn.rentre,Xn.yeuxApres+Xn.yeux);function V2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function IS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=p1;if(e<t){const g=V2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*V2(h),a:f*(h<d?1:1-V2((h-d)/(1-d)))}}function wV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function AV(){if(wV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Oc=[];function CV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function qS(){const e=u.coeursPerdus;for(;Oc.length>e.length;)Oc.shift()?.remove();for(;Oc.length<e.length;)Oc.push(CV());e.forEach((t,n)=>{const o=IS(t.age),r=Oc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function kV(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>p1.elan&&(t.glisse+=p1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>IS(t.age)!==null)}(Oc.length||u.coeursPerdus.length)&&qS()}function aM(){u.coeursPerdus=[],qS(),KF()}const LV=8;function _S(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>LV,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const P=E*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,T=Math.floor(k/t);m+=P,g+=T,P<y&&(y=P),T<b&&(b=T),P>M&&(M=P),T>x&&(x=T)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);P>E&&(E=P)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function EV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const SV=2;function OS(e,t=1024){const n=SV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function PV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ny(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(PV(e,t,n,o,r)),i.putImageData(a,0,0),s}function US(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Uh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function TV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-We.lancer*(1-Math.exp(-r/We.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=Uh(1-o/We.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(Uh(o/.14),Uh((1-o)/.45))}}function NS(e){return e*We.ecart}function DV(e){return NS(Math.max(0,e-1))+We.effrite+We.vie[1]}const BV={cote:40,haut:220,bas:20};function J2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const Y1=new Set;function RV(){for(const e of Y1)e.boucle.stop(),e.cv.remove();Y1.clear()}function FV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function QS(e,t,n){if(FV())return!1;const o=zL(e,BV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=_S(a,i,o.ch,f,{forme:"rond",petite:We.petite*s,grande:We.grande*s},Math.random),h=US(a,i,f,o);if(!h||!d.length)return!1;const p=OS(d),m=Ny(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,S)=>{const F=T.cx/s,$=T.cy/s,R=EV(T.cy,o.lignes),I=o.lignes[R],B=I?(I.haut+I.bas)/2/s:$,O=(o.gauche+o.droite)/2/s,U=Math.atan2($-B,F-O)+(Math.random()-.5)*.8,J=We.eclat[0]+Math.random()*(We.eclat[1]-We.eclat[0]),j=Math.max(1.2,2*T.rayon/s),Y=Uh((j-We.petite)/Math.max(.5,We.grande-We.petite));g.push({b:{x:F,y:$,d:j,depart:NS(R)+Math.random()*We.effrite,vie:We.vie[0]+Math.random()*(We.vie[1]-We.vie[0]),ex:Math.cos(U)*J,ey:Math.sin(U)*J,vitesse:We.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:We.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:We.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=xn(J2("--muted"),We.cerne.gris),M=xn(J2("--bad"),We.cerne.faux),x=J2("--surface"),A=xn(x,We.reflet),w=xn(x,0),C=DV(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:S,place:F,faux:$}of g){const R=TV(T,E);if(!R)continue;const I=T.d*R.s/2;if(R.encre>0){r.globalAlpha=R.encre;const J=S.x1-S.x0+1,j=S.y1-S.y0+1,Y=J/s*R.s,X=j/s*R.s;r.drawImage(m,F.x,F.y,J,j,R.x+(S.x0/s-T.x)*R.s,R.y+(S.y0/s-T.y)*R.s,Y,X)}if(y(S)||R.cerne<=0)continue;r.globalAlpha=.9*R.cerne;const B=R.x-.36*I,O=R.y-.4*I,U=r.createRadialGradient(B,O,0,B,O,I*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc(R.x,R.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=$?M:b,r.lineWidth=.75,r.beginPath(),r.arc(R.x,R.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Wi({step(){E+=1e3/ro;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<C?!0:(P.boucle.stop(),P.cv.remove(),Y1.delete(P),!1)},draw:k}),VL(o,n),k(),Y1.add(P),P.boucle.start(),!0}let Ae=null,jS=null,Dm=0,oi=0,Bm=!1,X1=1,Qy=[],Nh=0;const GS=560,zS=320,$V=GS+zS,VS=1e3;function Ef(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function IV(e,t){XS(),Dm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();jS=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=$l(t),s.style.setProperty("--mult-l",`${OV(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),d1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;Ef(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function qV(){return Ae}function JS(e,t){Ae&&(Ae.classList.add("en-paire"),Ef(Ae,e,t))}function _V(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&JS(t.left+t.width/2,t.top)}function OV(e){return Math.max($l(Math.max(1,e)).length,...bk.map(t=>$l(t).length))}function UV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,Ef(Ae,n.left+n.width/2,n.top)}function NV(){return jS}function QV(){Ae?.classList.add("withmult")}function WS(e){if(Bm){X1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=$l(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Rm()&&(n.offsetWidth,n.classList.add("saut"))}const HS=840;function Rm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function jV(e){cM(),Ae&&(Bm=!0,Qy=[setTimeout(()=>lM(e,!0),d1.descente+d1.lecture)])}function cM(){for(const e of Qy)clearTimeout(e);Qy=[],Bm=!1,X1=1}function GV(e){YS(e),cM();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(lM(e),!0)}function lM(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Nh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Nh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Bm=!1;const f=X1;X1=1,f>1&&WS(f)};if(Rm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Ae!==n||r!==Nh)return;const f=Math.min(1,(performance.now()-c)/HS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function zV(){Ae?.classList.add("acquis")}function YS(e){Dm=Math.max(0,Math.floor(e))}const VV=620;function JV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=l8(Dm,e),r=parseInt(n.textContent??"",10)||0;if(oi&&cancelAnimationFrame(oi),oi=0,Rm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),Ew(n,{nombre:5,retard:80,teinte:"faux"}),Ew(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/VV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),oi=a<1?requestAnimationFrame(i):0};oi=requestAnimationFrame(i)}function WV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const Nn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function Ew(e,t={}){if(Rm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Nn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Nn.min+Math.pow(Math.random(),1.6)*(Nn.max-Nn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Nn.eclatMin+Math.random()*(Nn.eclatMax-Nn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Nn.monteeMin+Math.random()*(Nn.monteeMax-Nn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Nn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Nn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Nn.etalement+50)}}function HV(){if(!Ae)return;const e=Ae;Ae=null,QS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},VS)}function XS(){oi&&cancelAnimationFrame(oi),oi=0,cM(),Nh++,Dm=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function YV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Ef(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Ef(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},zS)},GS)}const ut={setMult:WS,start:IV,toEl:UV,origine:NV,showMult:QV,porterFerveur:jV,valider:GV,fondre:lM,miser:YS,entamer:JV,acquire:zV,setValue:WV,bloc:qV,placer:JS,suivre:_V,evaporate:HV,kill:XS,home:YV};function KS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function Sw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const ZS=e=>Math.min(5,Math.max(1,e));function e9(e){return ed(Math.round(ZS(e.p)))}function t9(e){return e.mode==="ressort"?e.cible:e9(e)}function XV(e,t,n){e.v=t,e.cible=ed(Math.round(ZS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function KV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Fm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const Pw=4;function ZV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/Pw;for(let i=0;i<Pw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Fm(e,e.cible),!1):!0}function eJ(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const tJ=1/60;let ze=KS(),jy=null,F0=!1,Sf=!1,Gy=1,$m=0,zy=[],n9=()=>{},el=null,W2=0,Tw=0,kc=1,Ns=[],wr=0;function uM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const fM=()=>$m*st.repere,$0=()=>st.ecart;function nJ(e){ie(e),zy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),zy.push({el:n,u:t})}}function oJ(){const e=D("tiLuCorps");e&&!uM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(st.vibre)}catch{}}function o9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=P0(e)),n&&(n.textContent=$l(uf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${P0(e)}, mise ${$l(uf(e))}`)}function Pf(){const e=fM();for(const n of zy){const o=eJ(n.u,ze.p,st.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/st.fondu),i=e-o.y*$0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=e9(ze);t!==Gy&&(Gy=t,o9(t),oJ(),n9(t))}function Qh(){jy??=Wi({step:()=>ZV(ze,tJ,st.raideur,st.amorti),draw:Pf}),jy.start()}function Vy(e){if(XV(ze,e,st.elan),uM()){Fm(ze,ze.cible),Pf();return}Qh()}function rJ(e,t){const n=e-t.getBoundingClientRect().top,o=st.rayon,r=Math.max(-1,Math.min(1,(fM()-n)/(o*$0())));return ed(Math.round(Math.min(5,Math.max(1,ze.p+o*Math.asin(r)))))}function sJ(e){e.addEventListener("pointerdown",n=>{if(!(!F0||Sf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}el=n.pointerId,ze.mode="tire",ze.v=0,kc=ze.p,W2=Tw=n.clientY,Ns=[{t:n.timeStamp,y:n.clientY}],Qh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==el||ze.mode!=="tire")return;const o=n.clientY-W2;for(W2=n.clientY,kc+=o*st.sensibilite/$0(),ze.p=Sw(kc,st.elastique),Ns.push({t:n.timeStamp,y:n.clientY});Ns.length>2&&n.timeStamp-(Ns[0]?.t??0)>100;)Ns.shift()});const t=n=>{if(n.pointerId!==el||(el=null,ze.mode!=="tire"))return;if(Math.abs(n.clientY-Tw)<4){KV(ze,rJ(n.clientY,e)),uM()?(Fm(ze,ze.cible),Pf()):Qh();return}const o=Ns[0],r=Ns[Ns.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Vy(s*st.sensibilite/$0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{F0&&($m=e.clientHeight,r9(),Pf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!F0||Sf)return;ze.mode!=="tire"&&(kc=ze.p),ze.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;kc-=o*st.molette/$0(),ze.p=Sw(kc,st.elastique),Qh(),wr&&clearTimeout(wr),wr=setTimeout(()=>{wr=0,Vy(0)},130)},{passive:!1})}let Dw=!1;function r9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${st.largeur}px`),t("--repere",`${fM()}px`),t("--lu-echelle",String(st.badge)),t("--cran-echelle",String(st.cranEchelle)),t("--cran-ms",`${st.cranMs}ms`),t("--jouer-d",`${st.bouton}px`),t("--jouer-y",`${$m*st.boutonHaut}px`),t("--jouer-bord",`${st.boutonBord}px`)}function iJ(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(Dw||(Dw=!0,sJ(t)),n9=e,$m=t.clientHeight,r9(),nJ(n),ze=KS(1),Gy=1,Sf=!1,F0=!0,o9(1),Pf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function aJ(){wr&&(clearTimeout(wr),wr=0),ze.mode==="tire"&&Vy(0),Sf=!0,el=null;const e=t9(ze);return D("tiRoulette")?.classList.add("valide"),e}function cJ(){return t9(ze)}function lJ(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function s9(){F0=!1,Sf=!1,el=null,wr&&clearTimeout(wr),wr=0,jy?.stop(),Fm(ze,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ue=Zn.vitrail,qe=TB,Ni=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Io=(e,[t,n])=>Ni((e-t)/(n-t)),Xo=e=>{const t=Ni(e);return t*t*(3-2*t)},K1=e=>{const t=Ni(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Jy=e=>1-(1-Ni(e))**3;function H2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function uJ(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ni(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const wa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function fJ(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const Bw=(1+Math.sqrt(5))/2,dJ=(()=>{const e=[];for(const t of[-1,1])for(const n of[-Bw,Bw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Ci=e=>dJ[e],dM=(()=>{const e=(r,s)=>{const i=Ci(r),a=Ci(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function i9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Uc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Uo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],os=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Z1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],a9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],I0=e=>os(e,1/(Math.hypot(...e)||1));function Rw(e,t,n,o){const r=Uc(e,t),s=Math.cos(o),i=Math.sin(o);return Uo(t,Uo(Uo(os(r,s),os(a9(n,r),i)),os(n,Z1(n,r)*(1-s))))}function Wy(e,t){const[n,o,r]=dM[e],s=[Ci(n),Ci(o),Ci(r)].map(c=>i9(c,t.a)),i=I0(Uo(Uo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function hJ(e,t,n,o,r,s){const i=qe.petale,[a,c,l]=dM[e],[f,d,h]=[Ci(a),Ci(c),Ci(l)].map(U=>i9(U,t.a)),p=(U,J)=>{const j=os(Uo(U,J),.5);return os(j,1+(1/Math.hypot(...j)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,J,j)=>{const Y=I0(a9(Uc(J,U),Uc(j,U)));return Z1(Y,Uo(Uo(U,J),j))<0?os(Y,-1):Y},x=Math.floor(wa(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=I0(Uc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*wa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*wa(e+.8)));let P=i.angle*o+k;Math.hypot(...Rw(C,A,E,.1))<Math.hypot(...C)&&(P=-P);const T=U=>{const J=Uc(U,A),j=Uc(J,os(E,Z1(J,E)));return Rw(Uo(U,os(j,i.pointe*s+i.effile*o)),A,E,P)},[S,F,$,R,I,B]=[f,d,h,m,g,y].map(T),O=(U,J,j)=>({pts:[b(U),b(J),b(j)],n:M(U,J,j)});return{faces:[O(S,R,B),O(R,F,I),O(B,I,$),O(R,I,B)],bord:[S,R,F,I,$,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:I0(Uo(Uo(f,d),h))}}function c9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function Fw(e){return 1-(1-Xo(Io(Math.min(e,ue.monte[1]),ue.monte)))**1.65}function wu(e,t){const n=Fw(t),o=1-n,r=Math.min(t,ue.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ue.rayonLache+(e.rayon-ue.rayonLache)*K1(Io(t,ue.serre)),sx:1,sy:1,a:.03*r+2.4*Fw(r)}}function $w(e,t){if(t<0||t>=ue.casse)return null;const n=wu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Iw(e,t){const n=wu(e,t);return[n.cx,n.cy]}const Im=e=>e-ue.pose[0];function Hy(e){const t=Im(e);if(t<=0)return 0;const n=e-(ue.casse-2*qe.souffle.periode);return Xo(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function pJ(e,t){const n=Im(t),o=n<=0?0:Xo(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,l=I0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Z1(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function mJ(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function gJ(e,t){const n=h1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function yJ(e,t){const n=ue.escortes,[o,r]=e.p0,s=gJ(n,t),i={...wu(e,ue.pose[1]),cx:o,cy:r,r:ue.rayonLache},a=c=>{const l=Wy(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return dM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:ue.pose[0]+(ue.pose[1]-ue.pose[0])*l/(n-1),col:s[l]}))}function l9(e,t,n,o){const r=Im(o),s=Xo((o-t.arrivee)/12),i=.42+.58*K1(Io(o,ue.ferme)),a=Jy((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*Hy(o))*s,l=hJ(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=pJ(l.n,o),m=1+(qe.souffle.ampl*Hy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Xo(r/qe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*wa(A))+6.28*wa(A+.3))+.4*Math.sin(r*(.11+.05*wa(A+.7))+6.28*wa(A+.9)),C=Math.max(0,w-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const T=Math.hypot(k,P)||1,S=k/T*C,F=P/T*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap($=>{const R=g($);return[R[0]+S,R[1]+F]}),col:t.col,a:Ni(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function bJ(e,t,n){const o={dos:[],devant:[]};if(n>=ue.casse||!e.escortes.length)return o;const r=wu(t,n);for(const s of e.escortes)n>=s.arrivee&&l9(o,s,r,n);return o}function xJ(e,t,n){const o=ue.casse-1,r=wu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=l9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function vJ(e){const t=qe.feuille;e.t++;const n=Xo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function u9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function MJ(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*Xo(e.t/45));const o=u9(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function wJ(e,t,n,o){const r=Im(n);if(n>=ue.casse||r<=10)return;const s=qe.miette,i=n-(ue.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=wu(t,n),l=1+qe.souffle.ampl*Hy(n),f=e.escortes.filter(d=>n>=d.arrivee&&Wy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Wy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function AJ(e,t,n,o,r){Number.isFinite(o)&&wJ(e,n,o,r),o===ue.casse&&e.escortes.length&&xJ(e,n,r);for(const i of e.feuilles)vJ(i),e.rond&&MJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function CJ(e,t){const n=[];for(const o of e.feuilles){const r=u9(o).flat(),s=uJ(o.teinte,o.col,Xo(o.t/20));n.push({pts:r,col:s,a:Ni((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:fJ(o.x,o.y,o.s,o.rot),col:o.col,a:Ni((t.hauteur-6-o.y)/40)});return n}function kJ(e,t,n,o){const r=c9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ue.casse){if([s.cx,s.cy]=Iw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ue.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ue.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ue.monte[0]?.35*Io(t,[0,ue.ferme[1]]):0,t>=ue.monte[0]&&t<ue.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Io(t,[ue.monte[0],ue.arret[0]]))),t>=ue.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ue.elan[0]){const b=K1(Io(t,ue.elan));s.th=n.th+H2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=ue.touche[0]){const E=Jy(Io(t+1,ue.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ue.touche[1]&&(s.peur=.6*Xo(Io(t,[ue.touche[1],ue.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=Iw(r,ue.casse),f=ue.lance[1]-ue.casse,d=ue.casse+f,h=[l[0],l[1]+qe.pese/2*f*f],p=b=>r.thTouche+H2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-ue.casse;m.cx=l[0],m.cy=l[1]+qe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=K1(Io(t,ue.raccord));E+=(c-E)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const T=Math.PI/2-E;m.th=T+H2(T,p(f))*.65**b;const S=A*(1-k)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<ue.lance[1]){const b=Jy(Io(t+1,ue.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Xo(Io(t,ue.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Xo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Tf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),lt=(e,t,n)=>e+(t-e)*n,yt=e=>{const t=Tf(e);return t*t*(3-2*t)},St=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),tl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(yt(e/n),yt((t-e)/n)),qw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,LJ=e=>Math.min(qw((e%197+197)%197),qw((e%431+431)%431-14)),qm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function f9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function d9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function _w(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Qu=3,ju=20,ep=3.5,EJ=Zn.debut,SJ=Zn.arrivee,Ls=Zn.vitrail.debut,Df=Ls+Zn.vitrail.duree,PJ=128,h9=e=>e>=Df?e-(Df-PJ):e,hM=e=>e>=Ls&&e<Df;function _m(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Oo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:ep,ext:1,extTours:1,ondule:0,ph:0,...t}}function Ws(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Bf(e,t){if(hM(t))return kJ(e,t-Ls,Bf(e,Ls-1),Bf(e,Df));const n=h9(t),o=_m(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=St(f,0,10);return Ws(o,s,d,lt(24,i,yt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Oo(s,{tours:2.5,R:2.6-.5*St(f,0,12)}),o.peur=.3*(1-yt(f/30)),o.reg=qm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=tl(f,20,6);return Ws(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-yt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Oo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=yt(f/14);return Ws(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Oo(s,{tours:lt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*yt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=yt((f-9)/5);return o.q={...Oo([lt(h[0],s[0],p),lt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Ws(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Oo(s,{tours:1.5,extTours:yt(f/6),R:2.4}),o.peur=lt(.9,.2,yt(f/22)),o.reg=[0,-1],o.oG=1-.95*St(f,26,33),o.oD=1-.95*St(f,29,36),o}if(n<266+Qu*ju){const f=n-266,d=Math.floor(f/ju),h=f%ju/ju,p=d%2?1:-1,m=c-4,g=(m-i)/Qu,y=(ep-1.5)/Qu,b=yt(h/.6),M=m-g*(d+b);Ws(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=St(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Oo(s,{tours:1.5+y*(d+b),R:lt(2.4,2.1,(d+b)/Qu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Qu*ju);return Ws(o,s,0,i),o.sx=1+.04*St(l,0,6)-.05*St(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*St(l,1,14),o.q=Oo(s),o.reg=[0,0],o}function TJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=_w(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:EJ,v:0,pose:_m(),fumee:[],rnd:o,vitrail:mJ(),chemin:null,rndVerre:_w(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=nl(r),r}function DJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Zn.suitGeste?e.geste:e.geo.centre}function BJ(e){let t=0;for(const n of e.inclins)t+=n.a*tl(e.v-n.v0,n.d,10);return t}function p9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function RJ(e){const t=_m(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=LJ(n),t.reg=e.regard,e.reduit)return Ws(t,r,0,o.tige),t.q=Oo(r,{tours:ep}),t.rieur=e.content||e.reactions.some(g=>FJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=BJ(e),c=o.tige,l=2.1,f=ep,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=St(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=yt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-yt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=St(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Tf(y/2)),c+=2*St(y,0,8),t.peur=Math.max(t.peur,.75*Tf(y/2)*(1-yt((y-4)/18))),l-=.3*St(y,2,22);const b=tl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,lt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*tl(M,50,8),t.douteY=2*yt(M/12))}else if(g.type==="penche"&&y<80){const b=tl(y,76,16);a+=.22*b;const M=St(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=St(y,34,42)+St(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*tl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=St(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(St(y,34,52)+St(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=yt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=lt(l,1.8,m),f+=.8*m,t.sx=lt(t.sx,.965,m),t.sy=lt(t.sy,1.02,m),t.oG=lt(t.oG,.72,m),t.oD=lt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<p9(g.type))&&(t.rieur=1),Ws(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Oo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function FJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function $J(e){const t=_m(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=yt(n/8);return t.cx=lt(r.cx,i[0],a),t.cy=lt(r.cy,i[1],a),t.th=lt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Oo(s)),t.reg=qm(o[0]-t.cx,o[1]-t.cy),t}if(n<Zn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=yt((n-8)/48),f=f9(i,a,c,o,l),d=d9(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=lt(lt(Math.PI/2,h,yt((n-8)/10)),0,yt((l-.75)/.25));const p=St(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-yt((n-10)/16);return s&&m>0&&(t.q=Oo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function nl(e){if(e.mode==="arrivee"){const t=Bf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?$J(e):RJ(e)}function ki(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Yy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Fa(e,t=.3){return(e.rnd()-.5)*2*t}function jh(e,t,n,o){ki(e,[t.cx+Fa(e,3),t.cy+12],n+Fa(e),o+Fa(e),{vie:20,r0:2.2,a:.32})}function Ow(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();ki(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function IJ(e,t){if(e.t<Ls&&e.t%3===0){const o=Yy(t);ki(e,[o[0],o[1]+Fa(e,1.5)],-.5,0)}if(hM(e.t))return;const n=h9(e.t);n===150&&ki(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&jh(e,t,0,1.3),(n===328||n===332||n===336)&&ki(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function qJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?jh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Ow(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?jh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&jh(e,t,.2,1),o===76&&Ow(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&ki(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function _J(e,t){const n=e.retourU;if(n>=9&&n<13&&ki(e,Yy(t),-1.3*Math.cos(t.th)+Fa(e),-1.3*Math.sin(t.th)+Fa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Yy(t);ki(e,[o[0],o[1]+Fa(e,1.5)],-.6,0)}}function Uw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Ls:1/0;if(t===0&&!e.vitrail.choisi){const n=Bf(e.geo,Ls-1),o=Bf(e.geo,Df);e.chemin=c9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=yJ(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||AJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function OJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<p9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=DJ(e),o=e.pose,r=n==="joueur"?[0,0]:qm(n[0]-o.cx,n[1]-o.cy);e.regard=[lt(e.regard[0],r[0],.3),lt(e.regard[1],r[1],.3)]}function UJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Ls;if(t<Zn.vitrail.ferme[1])return null;const n=$w(e.chemin,t);if(!n)return null;const o=$w(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function NJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Uw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=SJ?(e.mode="vie",e.regard=[0,0],e.pose=nl(e)):(e.pose=nl(e),IJ(e,e.pose)),Uw(e)):e.mode==="vie"?(OJ(e),e.pose=nl(e),qJ(e,e.pose)):(e.retourU++,e.retourU>=Zn.retour&&(e.mode="fini"),e.pose=nl(e),e.mode==="retour"&&_J(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,m9(e)):e.attente--))}function m9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=nl(e)}function QJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function g9(e,t){e.geste=t,e.gesteDepuis=e.v}function jJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Zn.retour-1;o<0?m9(e):e.attente=o}function GJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function zJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,im(e,t.queue),e.fill(),GJ(e,t),e.restore()}function VJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=f9(i,l,f,a,x),w=d9(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=qm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Tf(1-(c-13)/60,.55,1),y=M=>d[M].helice?lt(1.3,2.4,Tf((m-1-M)/10)):lt(3,2.4,M/h)*lt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${$r().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),W)}}function JJ(e,t){e.fillStyle=et;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function WJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Y2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=ev(t.col),e.fill(),e.globalAlpha=1}}function HJ(e,t){const n=t.pose;JJ(e,t);const o=t.mode==="arrivee"&&hM(t.t)&&t.chemin?bJ(t.vitrail,t.chemin,t.t-Ls):null;if(o)for(const r of o.dos)Y2(e,r);if(VJ(e,n,t.geo.K0[1]),zJ(e,n),WJ(e,n),o)for(const r of o.devant)Y2(e,r,b8.devant);for(const r of CJ(t.vitrail,t.geo))Y2(e,r)}const di=16,YJ=30,y9=e=>Math.max(di,Math.min(YJ,Math.floor(e)));let Kt=null,Et=null,hi=null,Xy=null,Ky=[0,0];function XJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Pd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function b9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function KJ(){const e=Pd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function x9(e,t){const n=Pd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function v9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?x9(t.left+t.width/2,t.top+t.height/2):null}function tp(e){if(!Kt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=x9(e.clientX,e.clientY);t&&g9(Kt,t)}function M9(){if(!Kt)return;const e=v9(document.activeElement);e&&g9(Kt,e)}function ZJ(e){Kt&&QJ(Kt,e.signal,v9(e.cible))}function eW(e){if(!Et||!hi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=y9(e.top),o=Math.round(e.width+2*di),r=Math.round(e.height+di+n),s=`${e.left-di}px`,i=`${e.top-n}px`;Et.style.left!==s&&(Et.style.left=s),Et.style.top!==i&&(Et.style.top=i),(Et.width!==Math.round(o*t)||Et.height!==Math.round(r*t))&&(Et.width=Math.round(o*t),Et.height=Math.round(r*t),Et.style.width=`${o}px`,Et.style.height=`${r}px`),hi.setTransform(t,0,0,t,t*di,t*n)}function tW(){const e=Kt;if(!e)return;const t=Pd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Au();return}if(hi&&Et){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};eW(n);const o=y9(n.top);hi.clearRect(-di,-o,n.width+2*di,n.height+di+o),HJ(hi,e),Zx(hi)}}function nW(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Pd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const w9=Wi({step(){Kt&&(Kt.vitrail.rond=Kt.vitrail.feuilles.length?nW():null,NJ(Kt))},draw:tW});function oW(){const e=Kt?UJ(Kt):null;return e?{...e,x:e.x-Ky[0],y:e.y-Ky[1]}:null}function rW(e,t){Au();const[n,o]=b9();Ky=[n,o];const{w:r,h:s}=KJ(),i=gu()?Zn.coinTel:Zn.coin,a=Pd()?.r.top??125;Kt=TJ({F:[e+n,t+o],K0:[i,.75],tige:Zn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:XJ()}),u.spectateur=!0,Et=document.createElement("canvas"),Et.className="zspectateur",Et.setAttribute("aria-hidden","true"),document.body.appendChild(Et),hi=Et.getContext("2d"),Xy=H.ecouter(ZJ),document.addEventListener("pointerdown",tp,{capture:!0,passive:!0}),document.addEventListener("pointermove",tp,{capture:!0,passive:!0}),document.addEventListener("keydown",M9,{capture:!0}),w9.start()}function sW(e,t,n){if(!Kt)return;if(!(n>0)){Au();return}const[o,r]=b9();jJ(Kt,[e+o,t+r],n/1e3*60)}function Au(){w9.stop(),Xy?.(),Xy=null,document.removeEventListener("pointerdown",tp,{capture:!0}),document.removeEventListener("pointermove",tp,{capture:!0}),document.removeEventListener("keydown",M9,{capture:!0}),Et?.remove(),Et=null,hi=null,Kt=null,u.spectateur=!1}const sn=PB;function Nw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const X2=e=>Math.abs(e)<.001?0:e;function K2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=X2(t.bx*sn.amorti),t.by=X2(t.by*sn.amorti),t.bs=X2(t.bs*sn.amorti))}function iW(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=sn.amorti,n.by*=sn.amorti,n.bs*=sn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function aW(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*sn.biais*Math.abs(m)*i,f+=h*g*sn.biais*Math.abs(m)*i,[l,f]}function cW(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<sn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+sn.epaisseur+o.s*.5;if(a>=c+sn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=aW(d,h,l,f,a,c),g=Nw(o);g.bx+=p*sn.prise,g.by+=m*sn.prise,g.bs+=V((p*-f+m*l)*sn.prise*sn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(sn.sortieMax,c-a);if(r!==null){const m=Nw(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Rf=e=>{const t=V(e,0,1);return t*t*(3-2*t)},Zy=e=>1-(1-V(e,0,1))**3;function lW(e,t){const n=V(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const A9=2.5*dn.depassement;function uW(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(dn.etalement*V(o,0,1))}function fW(e){const t=dn.elan*dn.trajet/(3+A9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function dW(e,t,n){const o=e.arc;if(!o)return;const r=V(t/dn.trajet,0,1),s=lW(r,A9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Zy(r);const l=o.r0+(e.spin??.08)*dn.trajet*.6*Zy(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Rf((r-.6)/.4)}function C9(e){return 1-Rf(e/dn.trajet)}function eb(e){const t=(e+3)/dn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:dn.tache*Zy(t),pigment:dn.pigment*.32*(1-Rf(t*.9-.1)),eclat:1-Rf(t*1.5)}}const k9=e=>e+dn.diffusion;function hW(e,t){const n=dn.diffusion*.35;return Rf((e-(t-n))/n)}function pW(e){const t=e/dn.bondPas;return t<=0||t>=1?1:1+dn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Sn=[],ha=null,q0=null;function mW(){const e=new URLSearchParams(location.search).get("defi");return Sl.find(t=>t===e)??null}function vae(e){q0=e}function L9(){Sn=[],ha=null,q0=mW()}function gW(){Vi("sac"),Sn=Wt(Sl);const e=Sn[Sn.length-1];if(Sn.length>1&&e===ha){const t=Ie()*(Sn.length-1)|0;Sn[Sn.length-1]=Sn[t],Sn[t]=e}}function yW(){return Sn.length||gW(),q0?(ha=q0,q0=null,Sn=Sn.filter(e=>e!==ha),ha):(ha=Sn.pop(),ha)}const tb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let co=null,Rn=null,Vn=null,jn=null,Qo=null,tn=null;const E9=1.2,S9=1.4;let np=2.4,nb=0,P9=0,ob=!1,T9={x:0,y:0};function bW(){Rn=null}function xW(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Gh(e,t){return`${x8} ${e}px ${t}`}function rb(e){try{e.letterSpacing=v8}catch{}}function vW(e,t,n,o){try{const r=xW(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,vB));rb(i),i.font=Gh(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*MB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=Gh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;rb(i),i.font=Gh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function D9(){return h1[Math.random()*h1.length|0]}function MW(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,T9={x:e.x,y:e.y},u.shards=[])}function wW(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of sd(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:D9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function AW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:V(m,c,n-c),y:V(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??D9()})}}function CW(){if(!co)return;const e=V(u.shards.length,170,460),t=vW(u.injName,co.w,co.h,e);if(!t||!t.points.length){u.shards=[];return}np=Math.max(1.6,t.step*.68),Rn={cx:co.cx,cy:co.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Vn=document.createElement("canvas"),Vn.width=Math.round(t.pw*E9*n),Vn.height=Math.round(t.ph*S9*n),jn=Vn.getContext("2d"),Qo=document.createElement("canvas"),Qo.width=Vn.width,Qo.height=Vn.height,tn=Qo.getContext("2d")}catch{Vn=null,jn=null,Qo=null,tn=null}AW(u.shards,t.points.length,u.width,u.height,T9);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=co.cx+m[0],p.ty=co.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=uW(m[0],c,Math.random()),p.pose=p.depart+dn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-co.cy,d.x-co.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}nb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),ob=I9(),P9=k9(nb)+(ob?0:dn.bondPas)}const Z2=new Map;function Qw(e,t){const n=`${e}${t?"+":""}`;if(Z2.has(n))return Z2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return Z2.set(n,o),o}function B9(e,t,n,o){rb(e),e.font=Gh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function kW(e){if(Rn){if(u.injPhase==="mot"){LW(e,Rn);return}u.injPhase==="tirage"&&(e.save(),B9(e,Rn,Rn.cx,Rn.cy),e.restore())}}function LW(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=eb(n-h.pose);if(p.pigment<=.005)continue;const m=Qw(h.cf??W,!1);if(!m)continue;const g=np*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Qw("#000000",!0);if(!tn||!Qo||!jn||!Vn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*E9,i=t.ph*S9,a=t.cx-s/2,c=t.cy-i/2,l=k9(nb);jn.setTransform(1,0,0,1,0,0),jn.clearRect(0,0,Vn.width,Vn.height),jn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=np*eb(n-h.pose).rayon;p<=0||jn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=hW(n,l);f>0&&(jn.globalAlpha=f,jn.fillStyle="#000",jn.fillRect(0,0,s,i),jn.globalAlpha=1),tn.setTransform(1,0,0,1,0,0),tn.globalCompositeOperation="source-over",tn.clearRect(0,0,Qo.width,Qo.height),tn.setTransform(r,0,0,r,0,0);const d=ob?1:pW(n-l);tn.translate(s/2,i/2),tn.scale(d,d),B9(tn,t,0,0),tn.globalCompositeOperation="destination-in",tn.setTransform(1,0,0,1,0,0),tn.drawImage(Vn,0,0),tn.globalCompositeOperation="source-over",e.drawImage(Qo,a,c,s,i)}function R9(){D("tiScoreSlot")?.classList.remove("on"),s9(),u.tapArm=!1}function EW(){D("tawInject")?.classList.add("on")}function SW(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function PW(){R9();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}co={cx:r,cy:s,w:n,h:o}}let $a=0,Ml=0,Ff=!1;const TW=d1.attente;function F9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function DW(e,t,n){return Math.floor(F9(e,t)*uf(n))}function $9(){$a&&clearTimeout($a),Ml&&clearTimeout(Ml),$a=0,Ml=0}function I9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function q9(){$a&&clearTimeout($a),$a=0,!(Ff||!u.injecting)&&(Ff=!0,D("tiScoreSlot")?.classList.add("on"),fc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),uf(cJ())))}function BW(e){Ff&&ut.setMult(uf(e))}function RW(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(iJ(BW),$9(),Ff=!1,u.tapArm=!0,$a=setTimeout(q9,TW))}function jw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function FW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=V((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Gw(e){const t=oW();t&&cW(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?C9(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function $W(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/bB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=yB&&(u.relic=null,wW(),rW(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)jw(n,.994,e,t),K2(n);if(Gw(null),u.injT>=xB){PW();const n=yW();u.chosenKey=n,u.injName=tb[n].toUpperCase(),CW(),R9(),EW(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){FW(o,n),K2(o);continue}const r=o.depart??0;if(n<r){jw(o,.95,e,t),K2(o);continue}o.arc||fW(o),dW(o,n-r,np),iW(o,C9(n-r)),o.a=eb(n-(o.pose??0)).eclat}Gw(n),n>=P9&&(u.shards=[],Vn=null,jn=null,Qo=null,tn=null,co=null,RW())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<y8),u.injPhase!=="tirage"}function IW(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=aJ();q9(),u.mise=DW(u.souffle,u.mult,e);const t=ut.valider(u.mise),n=u.chosenKey,o=()=>{if(Ml=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Ml=setTimeout(o,400);return}fc.onLaunch(n,e)}},r=I9()?0:st.lancer+(t?HS:0);return r>0?Ml=setTimeout(o,r):o(),!0}function _9(){$9(),s9(),Ff=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,co=null,Rn=null,Vn=null,jn=null,Qo=null,tn=null}function qW(){const e=D("tawCanvas");if(!Rn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Rn.txt,fs:Rn.fs,fam:Rn.fam,weight:x8,track:v8,x:t.left+Rn.cx,y:t.top+Rn.cy}}catch{return null}}const He={active:!1,dx:0,dy:0,cote:0},$f=Math.PI/180;function O9(e,t){const n=e*$f,o=t*$f;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function U9(e,t){const n=t*$f,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function N9(e){return{pitch:Math.atan2(e.y,e.z)/$f,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/$f}}function sb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function ib(e){const t=(Math.abs(e)-ya.mort)/ya.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ya.courbe)}function _W(e,t){let n=ib(sb(e.roll,t.roll)),o=ib(sb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function Q9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function j9(){return(Math.round(Q9())%360+360)%360}const Jl=new Map;let zw=null,pa=[],Vw=0;function G9(){Jl.clear(),pa=[],He.dx=0,He.dy=0,He.cote=0}function OW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function zh(e){D("taw")?.classList.toggle("prise",e)}function UW(e,t,n=performance.now()){if(e===null||t===null)return;const o=j9(),r=N9(U9(O9(e,t),o));o!==zw&&(zw=o,pa=[],He.dx=0,He.dy=0,He.cote=0,zh(!1));let s=Jl.get(o);if(!s){if(pa.length||(Vw=n,zh(!0)),pa.push(r),n-Vw<ya.prise){Jw();return}s=OW(pa),Jl.set(o,s),pa=[],zh(!1)}const i=_W(r,s);He.dx+=(i.dx-He.dx)*ya.lissage,He.dy+=(i.dy-He.dy)*ya.lissage,He.cote+=(ib(sb(r.roll,s.roll))-He.cote)*ya.lissage,Math.abs(He.dx)<.02&&(He.dx=0),Math.abs(He.dy)<.02&&(He.dy=0),Math.abs(He.cote)<.02&&(He.cote=0),Jw()}function Jw(){He.active||(He.active=!0,D("taw")?.classList.add("tilt"))}let Ww=!1,Hw=!1,ta=null;const op=new Set;function Yw(){Hw||(Hw=!0,window.addEventListener("deviceorientation",NW))}function NW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(op.size){const n=N9(U9(O9(e.beta,e.gamma),Q9()));for(const o of op)o(n,t)}UW(e.beta,e.gamma,t)}function rp(){if(ta)return ta;if(typeof matchMedia!="function"||!matchMedia(rd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Yw(),ta=Promise.resolve(!0),ta):(ta=t.call(e).then(n=>(n==="granted"&&Yw(),n==="granted")).catch(()=>(ta=null,!1)),ta)}function z9(e){return op.add(e),()=>op.delete(e)}function QW(e){Jl.clear(),Jl.set(j9(),{...e}),pa=[],zh(!1)}function V9(){return Jl.size>0}function jW(){if(Ww||(Ww=!0,!matchMedia(rd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){rp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||rp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Tn={u:!1,d:!1,l:!1,r:!1},Dn={active:!1,dx:0,dy:0};function GW(){let e=0,t=0,n=0;const o=Tn.l||Tn.r||Tn.u||Tn.d;return Dn.active?(e=Dn.dx,t=Dn.dy,n=e):o||!He.active?(Tn.l&&(e-=1),Tn.r&&(e+=1),Tn.u&&(t-=1),Tn.d&&(t+=1),n=e):(e=He.dx,t=He.dy,n=He.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Om(){Tn.u=!1,Tn.d=!1,Tn.l=!1,Tn.r=!1,Dn.active=!1,Dn.dx=0,Dn.dy=0}function Xw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Kw=!1;function zW(e){Kw||(Kw=!0,cr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return yS(),t.preventDefault(),!0;const n=Xw(t);return n?(Tn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=Xw(t);n&&(Tn[n]=!1)}),xx(Om),jW(),JW(),VW(e),WW(e))}function VW(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function JW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Dn.dx=0,Dn.dy=0):(Dn.dx=l/d,Dn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Dn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Dn.active=!1,Dn.dx=0,Dn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function WW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():yS()})}function Lc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:bC()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(AV(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,fd(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:wx})),u.lives<=0?(fc.onDeath(),!0):!1)}function HW(){const e=Math.floor(u.souffle);u.souffle=0,e0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:wx}),u.mult>1&&(u.mult=1,fd(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,fc.onDeath()}function YW(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*$R(rf())*Y8(u.width)*II(),u.targetGap=V(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function XW(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Fl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function KW(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Fl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<cn+s?(a=2*(cn+s)-a,r<0&&(r=-r)):a>t-cn-s&&(a=2*(t-cn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||ws(l)||Fr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=V(i,d[0],d[2]),p=V(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(A,w,C,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&RC(e)}const Hs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function ZW(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*Hs.ecart+0,y:u.birdY+t*Hs.ecart+o,vx:e*Hs.elan,vy:t*Hs.elan,life:Hs.vie,maxLife:Hs.vie,r0:2,a:.26,glycine:n})}function Zw(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=GW();z_(e,t,n);const r=!u.apercu&&!u.dlLock&&(!ba()||Kg())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=xi*(u.injecting?.45:1)*Math.min(1,n),C=x<0?RR(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=V(u.birdX+x*w*C,De,u.width-De),u.birdY=V(u.birdY+A*w,cn+De,u.height-cn-De),s=(u.birdX-E)/(xi*C),i=(u.birdY-k)/xi}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=NR(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=jR();r&&u.smokeTimer%Hs.tous===0&&s<-.35&&ZW(1,0,c),rz(),tz();for(const x of u.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??Hs.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),ZG(r,i,c),Uz(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/Cx),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Bl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/EB)),!u.injecting&&!u.dlLock&&!Bl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/SB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?A0.relique:u.slowActive?A0.ralenti:1;if(u.frein=_R(u.frein,l),u.slowMul=u.frein*u.bouVit,YW(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(GI(),zI(HW))return!1;hz(),lj(),Mj(o)}hm(),Ck();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=V((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(sB-1)*x*u.tn.fade}const d=f*u.bouVit*DR(u.width,u.height)*(u.apercu?pB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),WI();const h=u.progress+BR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*hB),g=!u.injecting&&!Bx(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!G4());g&&!v1(u)&&yk.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=gB&&(lz(),u.relicTimer=g8)),y&&u.mult<kg&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(uz(),u.braiseTimer=uB)),u.spawnTimer<=0&&(!u.injecting&&b$()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!mz()&&!ba()&&!G4()&&(u.svPhase==="salve"?Mz():M$()),u.spawnTimer=u.svPhase==="salve"?gz(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)XW(x);else if(x.bouncy)KW(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Fl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Fl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(u$(),JI(),VI(),Dz(),$I()&&lQ(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!ba()){for(const x of u.obs)if(!(x.dead||x.inerte||ws(x)||Fr(x))){if(x.t==="gate"){if(pr(x,()=>nM(x))&&Lc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:Qa}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:Qa}),uV()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(pr(x,()=>az(x))&&Lc())return!1}else if(x.t==="couloir"){if(pr(x,()=>oM(x))&&Lc())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,pr(x,()=>bw(x,7))&&Lc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];Fg(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:M5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...A1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,pr(x,()=>cz(x,8))&&Lc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];Fg(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:M5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...A1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),pr(x,()=>bw(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?Fx:mo);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&aq())}}else if(fz(x))dz(x);else if(pr(x,()=>pS(x))&&Lc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),kV(),XF(),u.cueillette&&++u.cueillette.age>=MV&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!ba()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(Nv()&&FQ(b,x)||b.noir)$Q(b)&&(u.braise=null);else if(jg(b))b.trem=(b.trem??0)+1,b.rot+=kr.vrille*b.trem/Math.max(1,kr.tremble),b.trem>=kr.tremble&&pk();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Dt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(kg,u.mult+1),fd(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Fi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(jg(M))M.trem=(M.trem??0)+1,M.trem>=Or.tremble&&mk();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Dt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!Rs()&&!v1(u)&&fc.onRelicCaptured()}return C$(),pq(),RQ(),dV(),zz(),tV(te()),sV(te()),Tq(),f_(),$W()}let eA=null,ma=null,tA=!1;function nA(e,t){t!==tA&&(tA=t,e?.classList.toggle("plie",t))}function eH(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==eA&&(eA=e,ma=e.getContext("2d")),!ma)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return ma.setTransform(s,0,0,s,0,0),ma.clearRect(0,0,o.width,o.height),ma.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Ys(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function pM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function oA(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function ab(e,t,n,o){if(o<=n||e.length<2)return[];const r=[oA(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(oA(e,t,o)),r}function mr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function tH(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=pM(e);return ab(e,r,0,r[r.length-1]*t)}function rA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function sA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:mr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function nH(e,t,n,o,r,s,i){const a=Math.min(o+Ve,t.boite.x1+r),c=gd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=V(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...sA(h,r,d),...rA(h,r,a).slice(1)),g.push(...sA(p,r,d),...rA(p,r,a).slice(1));break}C>f-d||(m.push([C,pd(e,n,E)]),g.push([C,md(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=bm?C:0,A=x(V(M-s,0,i)),w=x(V(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function oH(e,t,n,o,r,s,i){const a=l=>_k(t,l[0]-r,l[1]),c=t.grille?void 0:l=>k_(t,l[0]-r,l[1]);return h_(rH(nH(e,t,n,o,r,s,i)),bm,!0,void 0,a,c)}function rH(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...mr(i,[0,-1],[1,0],o),...s(t,e.nH),...mr(a,[1,0],[0,1],r),...mr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...mr(c,[-1,0],[0,-1],o),mr(i,[0,-1],[1,0],o)[0]]}function sH(e,t,n){const o=-Ve,r=e+Ve,s=-Ve,i=t+Ve,a=Math.max(0,n-Ve),c=[[o,t/2],...mr([o,s],[0,-1],[1,0],a),...mr([r,s],[1,0],[0,1],a),[r,t/2]],l=pM(c),f=l[l.length-1];return c.push(...mr([r,i],[0,1],[-1,0],a),...mr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ve-a+Math.PI*a/2}}function iH(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=sH(t,n,o),c=pM(s),l=c[c.length-1],f=(1-r)*a,d=[ab(s,c,f,i-f),ab(s,c,i+f,l-f)];for(const h of d)Ys(e,h)}function aH(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),nA(t,!1);return}e.style.display="block";const r=eH(e,t);if(!r||!ma)return;nA(t,!0);const s=ma,{width:i,height:a}=u;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=yd(),h=o.ploie,p=Math.max(0,r.rayon-Ve);if(c==="arrivee"){const m=te(),g=Math.min(u.dlXG,n.xBouche+u.dlS);Ys(s,oH(n,o,a,i,u.dlS,g,p));const y=m?1:bd(n);for(const b of o.murs){const M=Gk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,Ys(s,tH(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of q1(o,d,f))Ys(s,m);for(const m of o.murs)Ys(s,Ya(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)Ys(s,$k(g));const m=oe.sortie;iA(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...q1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ya(g.base,g.graine,d,f,h,10),g.graine])];if(l-oe.effondre<cH)for(const[g,y]of m)Ys(s,J9(g,y));u.lives>0&&l>=yr.recadre&&iA(s,i,a,r.rayon,(l-yr.recadre)/(yr.recadreFin-yr.recadre));return}}const cH=120;function iA(e,t,n,o,r){const s=rr(r/.45),i=rr((r-.4)/.45),a=Math.max(0,o-Ve);if(i<=0&&s>0){const c=(t/2+Ve-a)*s;for(const l of[-Ve,n+Ve])Ys(e,[[t/2-c,l],[t/2+c,l]])}i>0&&iH(e,t,n,o,i)}function J9(e,t){const n=Math.max(0,u.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function lH(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){dH(e,t);return}let[o,r]=Ha(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=te()||!m?1:V(bd(m)*1.5,0,1)}else n==="porte"?i=rr((u.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=J9([[o,r]],.5)[0]);if(s<=.01)return;const a=Ta(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?W:Ze,p=h===W?Ze:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ze,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const uH=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function fH(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=et,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function dH(e,t){const n=u.dlT,o=oe.sortie,r=te(),s=Qk(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*rr(n/30):.7;fH(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...hH(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ta(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=V(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ta(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Ta(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=et;for(const d of uH){const h=f+2+d.v*(1-(1-V(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=et,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function hH(e){const[t,n]=Ha(e,e.sortie);return{x:t,y:n}}const pH=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function mH(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=et;const i=a=>r[a];for(const[a,c,l]of pH){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const cb=yr,lb=ci,Ln=(e,t)=>e[t];function gH(e,t){return vi.large*(1-t*(1-V((1-e)/.2,.35,1)))}const fh=new Float32Array($o),dh=new Float32Array($o);function yH(e,t,n){const o=t.t;if(o>=lb.retraitFin)return;const r=Ln(t.qx,0),s=Ln(t.qy,0),i=Ln(t.qx,$o-1),a=Ln(t.qy,$o-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<cb.accroche?1:vt((o-lb.lache)/8);for(let p=0;p<$o;p++){const m=p/($o-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);fh[p]=Ln(t.qx,p)+l*g,dh[p]=Ln(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min($o-1,p+1),b=Ln(fh,y)-Ln(fh,g),M=Ln(dh,y)-Ln(dh,g),x=Math.hypot(b,M)||1,A=m*gH(p/($o-1),d)/2;return[Ln(fh,p)-M/x*A,Ln(dh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<$o;p++)e.lineTo(...h(p,1));for(let p=$o-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function bH(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function W9(e,t,n,o){if(t.t<cb.accroche||t.t>=lb.mue+cb.efface)return;e.save(),e.globalAlpha*=1-_F(t.t);const r=Ln(t.qx,0)-t.vuX,s=Ln(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])bH(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,vi.large,o);e.restore()}function xH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,yH(e,t,n),W9(e,t,!1,n),e.restore())}function vH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,W9(e,t,!0,n),e.restore())}function MH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let l=o/2;l<r.height;l+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(l)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,l-r.height/2]);return c}const hh=new Map;function wH(e){const t=`${e.police}|${e.texte}`;let n=hh.get(t);return n||(n=AL(MH(e.texte,e.police,e.corps,Math.max(2,e.corps*Ur.pas))),hh.size>8&&hh.clear(),hh.set(t,n)),n}const aA=(e,t)=>(e%t+t)%t,Ec=8;function H9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=Ur,a=wH(t);if(!a.length)return;const c=Array.from({length:Ec},()=>new Path2D),l=Array.from({length:Ec},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=TU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=DU(d,h),A=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40+x.dx,w=y+(M-y)*h+x.dy,C=h>0?o.x+aA(A+r.dx*h-o.x,o.w):A,E=h>0?o.y+aA(w+r.dy*h-o.y,o.h):w,k=.85+.15*Math.sin(n*5+d.phase),P=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+k*p)*m,S=Math.min(Ec-1,Math.floor(T*Ec));if(!(S<=0)&&(l[S].moveTo(C+P,E),l[S].arc(C,E,P,0,Math.PI*2),p>.05)){const F=i.eclat.halo*p;c[S].moveTo(C+F,E),c[S].arc(C,E,F,0,Math.PI*2)}}const f=$e.etoiles[0];for(let d=1;d<Ec;d++){const h=(d+.5)/Ec;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(l[d])}}let s0=null,i0=null;function AH(e,t,n){const o=fv(e,t);return{x:(te()?0:-n*_*q.derive)+o.x,y:o.y}}function CH(e,t,n,o,r){if(te())return;const s=Mv(),i=t.age*_,a=Math.round(s.lu/_),c=AH(t,n,t.age);(t.age<a||i0?.tube!==t)&&(i0={tube:t,...c}),!(i<s.lu)&&(s0?.tube!==t&&(s0={tube:t,texte:r()}),s0.texte&&H9(e,s0.texte,i-s.lu,o,{dx:c.x-i0.x,dy:c.y-i0.y}))}function kH(){s0=null,i0=null}let Vh=null;function LH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=wv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*xs.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*xs.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:AL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function EH(e,t){const n=Math.round(t.h*xs.corps),o=`${e}|${n}`;return Vh?.cle!==o&&(Vh={cle:o,texte:LH(e,n)}),Vh.texte}let sp=[],Qn=null;function SH(){return sp}const cA=(e,t)=>(e%t+t)%t,Gu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Sc=8;function PH(e,t,n,o,r,s){if(sp=[],!n){Qn=null;return}const i=Ur,a=xs,c=te(),l=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=fv(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};l<f||!Qn?Qn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Qn.tube!==t?Object.assign(Qn,{tube:t,x:h.x,y:h.y}):(Qn.dx+=h.x-Qn.x,Qn.dy+=h.y-Qn.y,Qn.x=h.x,Qn.y=h.y);const{dx:p,dy:m}=Qn,g=EH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=wv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=ur(r),C=M.map((S,F)=>jU(n,F,o,c)),E=Array.from({length:Sc},()=>new Path2D),k=Array.from({length:Sc},()=>new Path2D);g.etoiles.forEach((S,F)=>{const $=C[g.ligne[F]];if($<=0)return;const R=c?$:Gu(($-S.allume*.75)/.25);let I=0;if(l>=f){const ae=i.disperse*(1-i.ecart);I=c?1:Gu((l-f-S.depart*i.disperse*i.ecart)/ae)}if(R<=.01)return;const B=1-I,O=$2(x+S.tx,A+S.ty,x,y,w.cx,w.cy,a.fuite),U=s.x+S.u*s.w,J=s.y+S.v*s.h,j=O.x+(U-O.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,Y=O.y+(J-O.y)*I,X=I>0?s.x+cA(j+p*I-s.x,s.w):j,ve=I>0?s.y+cA(Y+m*I-s.y,s.h):Y,z=.85+.15*Math.sin(l*5+S.phase),N=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*O.s*B,K=(i.etoile.force*I+z*B)*R,Z=Math.min(Sc-1,Math.floor(K*Sc));if(!(Z<=0)&&(k[Z].moveTo(X+N,ve),k[Z].arc(X,ve,N,0,Math.PI*2),B>.05)){const ae=i.eclat.halo*O.s*B;E[Z].moveTo(X+ae,ve),E[Z].arc(X,ve,ae,0,Math.PI*2)}});const P=DH(n),T=P&&l>=f?BH($e.etoiles[0],D4(P,n.precedent),Gu((l-f)/a.teinte)):$e.etoiles[0];for(let S=1;S<Sc;S++){const F=(S+.5)/Sc;e.fillStyle=`rgba(${T},${(F*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${T},${F.toFixed(3)})`,e.fill(k[S])}l>=f+i.disperse||M.forEach((S,F)=>{if(!S.reponse)return;const $=C[F];if($<=0)return;const R=g.lignes[F],I=$2(x+R.g-a.ecart*b,A+R.y,x,y,w.cx,w.cy,a.fuite),B=$2(x+R.d,A+R.y,x,y,w.cx,w.cy,a.fuite),O=S.reponse===P;let U=$,J=1;if(l>=f){const ae=(l-f)/i.disperse;O?(J=1+1.2*Math.sin(Math.min(1,ae*2)*Math.PI*.5),U*=1-Gu((ae-.4)/.6)):U*=1-Gu(ae*3)}const j=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+F),Y=Math.max(2.5,a.etoile.r*b*I.s)*j*J,X=Math.max(8,a.etoile.halo*b*I.s)*j*J,ve=D4(S.reponse,n.precedent);U>.01&&TH(e,I.x,I.y,Y,X,ve,U);const z=b*a.interligne*Math.min(I.s,B.s),N=a.cible,K=Math.min(I.x-X,B.x)-N,Z=Math.max(B.x,I.x+X)+N;sp.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:Y,boite:{x:K,y:(I.y+B.y)/2-z/2,w:Z-K,h:z},ouverte:$>=1&&!n.mode})})}function TH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=xs.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${$e.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function DH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function BH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function RH(){Vh=null,sp=[],Qn=null}const Mn=Ao.depart.etoiles,Eo=Ao.depart.carte,hs=Math.PI*2,wl=(e,t)=>(e%t+t)%t,Li=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},xt=12;function FH(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=ur(t),a=q.cases,c=hs/a,l=q.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of uv(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Lr(e,g),A=C=>!!x&&x.trous[wl(C,a)]===1,w=Math.pow(Math.max(0,1-y/q.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*hs/l.n;if(A(Math.floor(wl(E-e.tour,hs)/c)))continue;const[k,P]=Da(m,y),[T,S]=Da(m,b),F=Math.hypot(h(E,b,T)-h(E,y,k),p(E,b,S)-p(E,y,P)),$=Math.max(1,Math.round(F/Mn.ligne));for(let R=0;R<$;R++){const I=(R+se(xt,g,C,R))/$,B=1/(1/y+(1/b-1/y)*I),[O,U]=Da(m,B),J=h(E,B,O),j=p(E,B,U);d(J,j)&&f.push({x:J,y:j,force:w,ligne:C})}}}return f}function $H(e,t,n,o=0,r=Mn.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>se(xt,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=L0(c.ligne,o)+Mn.long*Math.min(1,.85*f+.15*se(xt,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+se(xt,l,8,0)*n.w,y1:n.y+se(xt,l,9,0)*n.h,allume:d,depart:d+Mn.tenue*(.6+.8*se(xt,l,14,0)),vol:Mn.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:se(xt,l,12,0),phase:se(xt,l,13,0)*hs}})}function IH(e,t,n,o,r,s=Math.ceil(Mn.max/q.paroi.lignes.n)){const{cx:i,cy:a,f:c}=ur(t),l=q.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Lr(e,f),m=Lr(e,f-1),g=w=>!!p&&p.trous[wl(w,l)]===1&&!!m&&m.trous[wl(w,l)]===1,[y,b]=Da(o,d),M=Math.max(1,Math.round(hs*c/d/Mn.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+se(xt,f,30,w))/M;if(g(Math.floor(C*l)))continue;const E=e.tour+C*hs,k=i+c*(Math.cos(E)+y)/d,P=a-c*(Math.sin(E)+b)/d;k<n.x||k>n.x+n.w||P<n.y||P>n.y+n.h||x.push({x:k,y:P,i:1e6+wl(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>se(xt,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+se(xt,w.i,8,0)*n.w,y1:n.y+se(xt,w.i,9,0)*n.h,allume:r-.3,depart:r+Mn.tenue*(.6+.8*se(xt,w.i,14,0)),vol:Mn.vol,cadre:!1,force:A,taille:se(xt,w.i,12,0),phase:se(xt,w.i,13,0)*hs}))}function lA(e){const t=va(e);return{boite:{x:t.x,y:t.y,w:t.w,h:t.h},rayon:re.carte.rayon}}function qH(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=Math.max(8,Math.round(i/Eo.etoiles.pas)),c=(d,h,p)=>[d+n*Math.cos(p),h+n*Math.sin(p)],l=[[o,d=>[t.x+n+d*o,t.y]],[s,d=>c(t.x+t.w-n,t.y+n,-Math.PI/2+d*Math.PI/2)],[r,d=>[t.x+t.w,t.y+n+d*r]],[s,d=>c(t.x+t.w-n,t.y+t.h-n,d*Math.PI/2)],[o,d=>[t.x+t.w-n-d*o,t.y+t.h]],[s,d=>c(t.x+n,t.y+t.h-n,Math.PI/2+d*Math.PI/2)],[r,d=>[t.x,t.y+t.h-n-d*r]],[s,d=>c(t.x+n,t.y+n,Math.PI+d*Math.PI/2)]],f=d=>{for(let h=0;h<l.length;h++){const[p,m]=l[h];if(d<=p||h===l.length-1)return m(p>0?Math.min(1,d/p):0);d-=p}return[t.x,t.y]};return Array.from({length:a},(d,h)=>{const[p,m]=f((h+.5)/a*i);return{x:p,y:m}})}function _H(e,t){return Array.from({length:e},(n,o)=>o).sort((n,o)=>se(xt,n,35,t)-se(xt,o,35,t)||n-o)}function OH(e){return(e.sortie>=0?(e.eclat-e.sortie)*_:Ao.etoilesAvant)+Eo.etoiles.arrivee}function UH(e,t){return Math.max(Eo.etoiles.volMin,Math.min(Eo.etoiles.vol,t-e))}let pn=null;function NH(e,t,n=t,o=e.eclat*_,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=T8(e);if(!pn||pn.tube!==e||pn.cle!==i){const p=r?qH(r):[];pn={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{places:p,ordre:_H(p.length,a),pris:0,extra:[]}:null}}const{cx:c,cy:l}=ur(t),f=q.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>L0(p,a)-L0(m,a)||p-m);for(const p of d){if(pn.lignes.has(p)||o<L0(p,a))continue;const m=FH(e,t,n,p);let g=$H(m,{x:c,y:l},n,a,Math.ceil(Mn.max/f));pn.cadre&&(g=QH(pn.cadre,g,pn.lignes.size,e,n,o)),pn.lignes.set(p,g)}for(const p of uv(e.avance,e))wl(p.k,q.paroi.joint)!==0||pn.joints.has(p.k)||B8(e.eclat,e.jointsAvant,p.k,p.za,a)==="parti"&&pn.joints.set(p.k,IH(e,t,n,p,o));const h=[];for(const p of pn.lignes.values())h.push(...p);for(const p of pn.joints.values())h.push(...p);return pn.cadre&&h.push(...pn.cadre.extra),h}function QH(e,t,n,o,r,s){const i=q.paroi.lignes.n,a=e.places.length,c=n>=i-1,l=c?a:Math.round(a*(n+1)/i),f=Math.max(0,Math.min(l-e.pris,t.length)),d=OH(o),h=new Set;for(let g=0;g<f;g++)h.add(Math.floor((g+.5)*t.length/f));const p=g=>{const y=e.places[e.ordre[e.pris++]];return{...g,x1:y.x,y1:y.y,cadre:!0,force:1,vol:UH(g.depart,d)}},m=t.map((g,y)=>h.has(y)?p(g):g);if(c)for(let g=0;e.pris<a;g++){const y=2e6+g,b=s+.15;e.extra.push(p({x0:r.x+se(xt,y,8,0)*r.w,y0:r.y+se(xt,y,9,0)*r.h,x1:0,y1:0,allume:s,depart:b,vol:Mn.vol,cadre:!0,force:1,taille:se(xt,y,12,0),phase:se(xt,y,13,0)*hs}))}return m}function jH(e,t){const n=Li((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const o=Li((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/hs-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=.85+.15*Math.sin(t*3+e.phase);let f=Mn.r*(.7+.8*e.taille)*(.9+.2*r),d=Mn.calme+(Mn.vif-Mn.calme)*r;return e.cadre&&(f+=(Eo.etoiles.r-f)*o,d+=(Eo.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f,alpha:n*e.force*d*l,eclat:r}}function mM(e,t=!1){return e<0||t?-1:e*_}function GH(e,t,n,o){const r=Math.max(0,Math.min(1,e/Eo.pose)),s=Li(r),i=(t.x+n.x)/2,a=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),c=1-s,l=Math.max(0,o);return{x:c*c*t.x+2*c*s*i+s*s*n.x,y:c*c*t.y+2*c*s*a+s*s*n.y,r:l+(t.r-l)*Math.pow(1-r,1.6),balle:1-Li((r-.8)/.2),point:Li((r-.8)/.2)}}function zH(e){const t=Eo.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Li((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function Y9(e){return Li((e-Eo.trait.de)/Eo.trait.en)}function VH(e){return Li((e-Eo.fond.de)/Eo.fond.en)}const JH=re.parait,X9=Math.PI*2,{trait:_0,juste:uA,faux:ph}=re.couleurs;function fA(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Ev(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*re.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=re.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,k]=p(C,h),[P,T]=p(C,C.z);e.moveTo(E,k),e.lineTo(P,T)}e.globalAlpha=g*re.fils*c,e.lineWidth=re.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*re.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,K9(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,X9),e.fillStyle=o,e.fill(),e.globalAlpha=g}function K9(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,X9),e.fillStyle=$e.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function WH(e,t,n){const o=e.pts[t],r=o[o.length-1];return Ev(e,t,n)(r,r.z)}function ip(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[HH,YH,XH]=$e.fondRgb,Z9=`rgba(${HH},${YH},${XH},${re.carte.fond})`;function ub(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=re.carte,c=e.globalAlpha;for(let l=t.pts.length-1;l>=0;l--){const f=xu(t,l,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(l):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=yN(t,l),p=s?s(l,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(xe.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=va(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),ip(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=Z9,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?ph:uA:null;e.strokeStyle=x??_0,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,fA(e,t,l,h.faux?ph:_0,2.2,d.part,f,m,g,y,!0),l===t.iVrai&&UL(t)&&(e.globalAlpha=b*f.trace,fA(e,t,l,uA,3,gN(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);if(A>0){const w=x===ph?ph:_0;eY(e,IL(f),M,w,A),KH(e,l+1,f,w,A),f.trace>0&&(e.save(),ip(e,f.boite,a.rayon*f.s),e.clip(),ZH(e,t,l,f,w,A*f.trace),e.restore())}e.restore()}e.globalAlpha=c}function KH(e,t,n,o,r){const s=re.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function ZH(e,t,n,o,r,s){const i=re.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(dA).width,l=rN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(dA,l.x,l.y)}const dA="Départ";function eY(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:re.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,ip(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const zu=8;function eg(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*_,a=Ao.depart.etoiles,c=NH(t,n,o,i,r);if(!c.length)return;const l=mM(t.sortie),f=l<0?1:1-Y9(l),d=Array.from({length:zu},()=>[]);for(const m of c){if(s&&s==="cadre"!==m.cadre)continue;const g=jH(m,i),y=m.cadre?g.alpha*f:g.alpha,b=Math.min(zu-1,Math.floor(y*zu));b<=0||d[b].push(g.x,g.y,g.r,g.eclat>.05?a.halo*g.eclat:0)}const h=$e.etoiles[0],p=(m,g)=>{e.beginPath();for(let y=0;y+3<m.length;y+=4){const b=g?m[y+3]:m[y+2];b<=0||(e.moveTo(m[y]+b,m[y+1]),e.arc(m[y],m[y+1],b,0,Math.PI*2))}e.fill()};for(let m=1;m<zu;m++){const g=d[m];if(!g.length)continue;const y=(m+.5)/zu;e.fillStyle=`rgba(${h},${(y*.12).toFixed(3)})`,p(g,!0),e.fillStyle=`rgba(${h},${y.toFixed(3)})`,p(g,!1)}}const hA=2.2*1.6;function tY(e,t,n,o,r,s=!1){const i=mM(t.sortie,s);if(i<0||i>=JH)return;const a=re.carte,c=xu(n,0,r),l=a.rayon*c.s,f=e.globalAlpha;e.save(),ip(e,c.boite,l);const d=VH(i)*c.alpha;d>0&&(e.globalAlpha=f*d,e.fillStyle=Z9,e.fill());const h=Y9(i)*c.alpha;h>0&&(e.globalAlpha=f*h*a.bord,e.strokeStyle=_0,e.lineWidth=1,e.stroke());const p=dv(t,ur(o)),m=GH(i,p,{x:c.ax,y:c.ay},hA);m.point>0&&(e.globalAlpha=f*m.point*c.alpha,e.strokeStyle=_0,K9(e,c.ax,c.ay,hA)),m.balle>0&&(e.globalAlpha=f*m.balle,mv(e,m.x,m.y,m.r,{balle:t.balle,w:V8(t),contact:kx(t.roulis),lisere:Ze,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=f}function nY(e,t,n,o,r=!1){const s=zH(mM(t.sortie,r));if(s<=0)return;const i=xu(n,0,o);oY(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,$e.etoiles[0])}function oY(e,t,n,o,r,s){const i=Ao.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let a0=null;function eP(e,t,n,o,r=!1){r||t.verdict<0||(a0?.ch!==t&&(a0={ch:t,texte:o()}),a0.texte&&H9(e,a0.texte,t.verdict*_,n,void 0,t.cache&&!Yi(t)))}function rY(){a0=null}const sY=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},iY=8,aY=350,cY=.0015;function Qs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function lY(e){const t=Qs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Qs("div","tc-tete"),o=Qs("div","tc-textes"),r=Qs("p","tc-question",uN),s=Qs("p","tc-verdict");s.setAttribute("role","status");const i=Qs("p","tc-aide");o.append(r,s,i);const a=Qs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Qs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&qL(l)}),a.addEventListener("click",()=>{l&&OL(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Yi(g),C=A?g.verdict*_:-1,E=te(),k=A?E?Math.max(0,1-C/Ur.disperse):0:1;m(r,k);const P=re.question,T=A?E?C>=P.verdictDe?1:0:sY((C-P.verdictDe)/P.verdictEn):0,S=dN(g);d(s,S,()=>{s.textContent=S}),m(s,T);const F=A?x:"";d(i,F,()=>{i.textContent=F}),m(i,T);const $=_L(g);d(a,`${A},${$},${M}`,()=>{h(a,M&&!A),a.disabled=!$});const R=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,B=IL(xu(g,g.ici,y)),O=I?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${R},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String(R)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return wL(r,g)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ie(t),t.remove()}}}function uY(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=va(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),$4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),E=r.z0*A.d/Math.max(r.d0,1);N1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>iY&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){N1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){$4(g,M/va(y).ecart);return}cN(g,(s.dernierY-m.clientY)/(va(y).h*re.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;iN(y,(m.clientX-g.x)/va(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!sN(y,b,x,A))return;const w=performance.now();w-i<aY?(lN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),aN(g,Math.exp(-m.deltaY*cY)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const tP=.05;function ap(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of gE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+tP;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function nP(e,t,n,o,r=tP,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=yE[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-fi/2)*o-r,c+(d.v-fi/2)*o-r,fi*o+2*r,fi*o+2*r)}}e.clip()}function fY(e,t,n,o,r){if(t.echelle<=.01)return;const s=Em(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Ba){e.beginPath();for(const c of yE[n])c.h<=r||e.rect(t.x+(c.u-fi/2)*s-.1,t.y+(c.v-fi/2)*s-.1,fi*s+.2,fi*s+.2);e.clip()}e.fillStyle=Ze,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function oP(e,t,n,o,r,s,i,a=!1){const c=wQ(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Jh=null;function dY(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Jh?.cle!==o&&(Jh={cle:o,ch:CQ(e,t)}),Jh.ch}Ld(()=>{Jh=null});let $n=null,rs=null,ol=null,fb=null,O0=null;const Js=(e,t)=>({x:0,y:0,w:e,h:t});function rP(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const sP=()=>rP().y;function iP(e,t){const{x:n,y:o}=rP();return{x:n,y:0,w:e,h:t+o}}const Ei=(e,t)=>{const n=sP();return{x:0,y:-n,w:e,h:t+n}};function aP(){const e=u.gcTube,t=!!e&&e.sortie>=0&&!!u.gcChoix&&!te(),n={rogne:ts(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<yQ&&!te()?{...n,balle:hY}:n}function hY(e,t,n,o,r){const s=u.gcT,i=o/Cs;oP(e,s,t,n,i,u.height,Ze);const a=xy(s);if(!(a>=bf)){if(a<=Ba){r();return}e.save(),ap(e,a,t,n,i),r(),e.restore()}}let En=null;function pY(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!En||En.canvas!==e){const s=e.getContext("2d");if(!s)return null;En={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(En.l!==t||En.h!==n||En.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),En.l=t,En.h=n,En.dpr=o);const{ctx:r}=En;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function cP(){En&&(En.canvas.width=0,En.canvas.height=0,En=null)}function mY(e,t){const n=u.gcTube,o=u.gcPhase,r=te(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(Lx(n.sortie,r).verre>0||s||n.sortie*_<D8)||o==="retour"&&s&&!!u.gcChoix&&!gY();if(!n||!i){cP();return}const a=pY();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){yY(a,e,t);return}if(o==="retour"){const f=gM(lr()),d=ts();a.save(),a.beginPath(),a.rect(d.x,f,d.w,d.y+d.h-f),a.clip(),eg(a,n,Js(e,t),d,lA(Ei(e,t))),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*IU(u.gcEssais,u.gcT,r),u.gcQuestion&&PH(a,n,u.gcQuestion,u.gcT,Js(e,t),ts()),fy(a,n,Js(e,t),aP());const l=lA(Ei(e,t));r||eg(a,n,Js(e,t),ts(),l,"ciel"),u.gcChoix&&tY(a,n,u.gcChoix,Js(e,t),Ei(e,t),r),r||eg(a,n,Js(e,t),ts(),l,"cadre"),!u.gcQuestion&&EL(u.gcEssais)&&CH(a,n,Js(e,t),ts(),()=>{const f=D("tawCanvas");return rs&&f?rs.mesurerAnnonce(f):null}),a.globalAlpha=c}Ld(cP);function gY(){const e=ts();return gM(lr())>=e.y+e.h}function yY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Js(t,n),i=e.globalAlpha;if(te()){const S=or(r).entree;if(S<=0)return;e.globalAlpha=i*S,fy(e,o,s,aP()),e.globalAlpha=i;return}const a=sk(r);if(a<bY)return;const c=Ol(r,!1),l=Ol(Math.max(Bs,r-fU),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=ur(s),d=c.r/hL(),h=ts(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(S,F)=>[f.cx+(S-c.x)/d,f.cy+(F-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),fy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+xY),zephyr:!1,lueur:PL(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,P),Math.hypot(E,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const bY=.01,xY=.05;function gM(e){const t=D("lavisFond")?.clientHeight||u.height;return S1(e,t).y-Q.origine.y}function vY(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=lr();if(te()){ub(e,o,Ei(t,n),Xg(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=Ei(t,n),l=B5(r,a+c.y+re.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),eP(e,o,c,lP),e.globalAlpha=f}ub(e,o,c,1,!1,(f,d)=>B5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function MY(e,t){const n=u.gcChoix;if(!n)return null;const o=xu(n,n.iVrai,Ei(e,t)),[r,s]=WH(n,n.iVrai,o);return{x:r,y:s}}let ra={masque:"",stick:"",bandeau:""};function wY(e,t,n){if(u.gcPhase!=="retour")return;const o=lr(),r=te(),s=u.gcChoix,i=D("tawCanvas");if($n&&s&&i){const l=gM(o),f=xe.page.masque,d=r?Xg(o)<=0:l-f>=n,h=sP();$n.poser(s,iP(t,n),d?0:r?Math.round(Xg(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==ra.masque&&(ra.masque=p,$n.racine.style.maskImage=p,$n.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==ra.bandeau&&(ra.bandeau=a,Ak((l,f)=>DI(l,f,o,r)));const c=(r?o>=lk.main?1:0:BI(o)).toFixed(2);if(c!==ra.stick){ra.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function AY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Ei(t,n),s=u.gcChoix,i=te();if(kY(),CY(EL(u.gcEssais)?!u.gcQuestion&&!s?RU(o.age,i):0:null,qU(u.gcEssais,u.gcT,i)),!s)return $n?.cacher(),!0;const a=KU(o,i);eP(e,s,r,lP,i),ub(e,s,r,1,i,null,l=>eN(o,l,i)),nY(e,o,s,r,i);const c=D("tawCanvas");return c&&LY(c).poser(s,iP(t,n),a,Wh()),!0}function lP(){const e=D("tawCanvas");return $n&&e?$n.mesurerQuestion(e):null}function CY(e,t){if(!(!rs&&(e??0)<=0&&t.alpha<=0)){if(!rs){const n=D("tawStage");if(!n)return;rs=FU(n)}rs.annonce(e),rs.etiquette(t.texte,t.alpha,t)}}function kY(){const e=u.gcQuestion,t=SH(),n=D("tawCanvas");if(!e||!n||!t.length&&!ol)return;if(!ol){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),ol={racine:l,boutons:new Map,ecrit:""}}const o=ol,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",wv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),jv(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function LY(e){return $n||($n=lY(D("tawStage")??e.parentElement??document.body),fb=uY(e,()=>({ch:u.gcChoix,b:Ei(u.width,u.height),ouvert:Wh()})),O0=t=>{const n=u.gcChoix;if(!(!n||!Wh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")hN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||pN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",O0,!0),$n.racine.addEventListener("click",t=>{Wh()||(t.preventDefault(),t.stopPropagation())},!0),$n)}function Wh(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&tN(u.gcTube)}function EY(){$n?.retirer(),$n=null,ol?.racine.remove(),ol=null,rs?.retirer(),rs=null,kH(),rY(),RH(),fb?.(),fb=null,O0&&window.removeEventListener("keydown",O0,!0),O0=null}function SY(){EY(),ra={masque:"",stick:"",bandeau:""}}Ld(SY);let v,Hh=null;function Bo(e){return Hh??e}function PY(e){v=e}let pA=!1,mA=!1;function TY(e,t){if(e===pA&&t===mA)return;pA=e,mA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function cp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function DY(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;cp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;cp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function uP(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function fP(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);uP(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function dP(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);uP(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function db(e,t){v.fillStyle=e;for(let n=0;n<4;n++)fP(t,n);v.fillStyle=Cd(e,.35);for(let n=0;n<4;n++)dP(t,n)}function BY(e,t,n){v.fillStyle=e,fP(t,n),v.fillStyle=Cd(e,.35),dP(t,n)}function hP(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function RY(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function hb(e,t){if(e.muet)return;const n=Fg(e),o=(.3+.7*V((e.life??0)/Math.max(1,e.fuse??1),0,1))*Al;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*RY(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function mh(e){return e==="mote"?ja:Fi}function FY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Kp/2)}function pP(e,t,n,o,r,s=Zp.lavis){rE(v,e,t,n,o,r,s)}function mP(e){const{couleur:t,alpha:n}=Dh(e*Or.terniT,mu);return{couleur:t,alpha:n,queue:Cd(t,vi.encre),alphaQueue:n*vi.opacite}}function $Y(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=mP(e.terni);xH(v,e,t,n)}function IY(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=mP(e.terni);vH(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,pP(0,0,e.largeur,t,e.a*n),v.restore())}function pb(e){const t=e.y??0;if(e.t==="bomb"){const o=wd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Ad(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function qY(e){const t=e.gc,n=qv(e),o=u.gcT,r=e.x-t.x0,s=Ai(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Qa:Bo(et):Bo(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&gA(a.poly,r,s);v.fill();for(let a=i?Ia:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||gP(pQ(l))!==a||(c||v.beginPath(),gA(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Ia,v.fill())}v.globalAlpha=n,Al=n*hE(e),(e.t==="bomb"||e.t==="bombsq")&&Al>0&&hb(e,pb(e)),Al=1,v.globalAlpha=1}const Ia=8;function gP(e){return Math.max(0,Math.min(Ia,Math.round(e*Ia)))}function gA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Al=1,c0=1;function mb(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Qa:Bo(et);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),db(bn(mh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Dh(e.terni,bn(Fi),kr),o=n?n.couleur:bn(mh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Dh(e.terni,bn(Fi),kr),o=n?n.couleur:bn(mh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?BY(o,s,e.branche):db(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:bn(mh("mote")),alpha:1}:Dh(e.terni,bn(ja)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Kp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Bo(et);const n=Z8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Bo(W);for(const{cote:n,rect:o}of Ds(e,u.height)){const[r,s,i,a]=o,c=tE(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Bo(W),v.strokeStyle=Bo(W),v.lineWidth=2;const n=wd(e);v.beginPath(),v.arc(e.x,t,n,0,7),j1(e)?v.stroke():v.fill(),hb(e,pb(e));return}if(e.t==="bombsq"){v.fillStyle=Bo(W),v.strokeStyle=Bo(W),v.lineWidth=2;const n=Ad(e);cp(e.x-n,t-n,n*2,n*2,3),j1(e)?v.stroke():v.fill(),hb(e,pb(e));return}if(e.t==="heart"){const n=e.rare?ja:mu,o=e.rare&&!te()?mV(e.battu??0):1,r=(e.s??0)*Iv*o;pP(e.x,t,r,n,1,Zp.cueilli),e.rare&&(v.globalAlpha=.75*c0,v.strokeStyle=Cd(n,.35),v.lineWidth=.8,v.beginPath(),oE(v,e.x,t,r+an.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Bo(W),v.strokeStyle=Bo(W),v.lineWidth=2,DY(e)}function _Y(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function yA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*_Y(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const bA=new WeakMap;function OY(e){const t=Yt()*ln.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*ln.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*cB+Yx()*ln.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(bA.get(e)??0)+1;bA.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,yA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,yA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function xA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ze,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function yP(e,t,n=1){xA(2,-5,e,t,n),xA(2,5,e,t,n)}function UY(){v.strokeStyle=Ze,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function vA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=gf(Ze,Xe.papier),cp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Hz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ze,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=yM(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(R0[0]).width,M=v.measureText(R0[1]).width,x=-Uy(s,b,M,r)/2;for(const A of jz(s,b,M,r))v.fillText(R0[A.i],x+A.x,.5);v.restore()}function yM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function NY(){if(u.apercu)return;const{bulles:e}=u.peur,t=te(),n=t?Jz(Tm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=yM(Xe.corps);const o=v.measureText(R0[0]).width,r=v.measureText(R0[1]).width;if(t){const s=Uy(n,o,r,Xe.corps)+2*Wz,i=BS(u.birdX,u.birdY,s,u.width);vA(i.x,i.y,s,i.h,Xe.corps,n,0,1,1,i.tx,i.ty)}else{const s=Uy(1,o,r,Xe.corps);for(const i of e){const a=Vz(i,s,u.width,u.height);vA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function MA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=yM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ze,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function QY(){if(!u.apercu){if(te()){const e=oV(BS(u.birdX,u.birdY,0,u.width).h);e&&MA(e.texte,e.x,e.y,Ut.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=nV(e);MA(RS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function jY(){const e=u.cueillette;if(!e||te())return;const t=xV(e.age);t!==null&&mb({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?ja:mu,o=bV(e.age);for(const r of e.rare?gV(e.age):o?[o]:[])v.strokeStyle=gf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Pc=[2,80,87],Yh=[40,171,186],GY=[74,145,159],If=()=>pm(GY),gb=[1,99,111],wA=[24,102,113],bP=[15,109,122],zY=[171,211,235],VY=[3,79,88],wn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,JY=18;function un(e,t){const n=1/($s()||1),o=Math.min(255,(Pc[0]+(Yh[0]-Pc[0])*e)*n),r=Math.min(255,(Pc[1]+(Yh[1]-Pc[1])*e)*n),s=Math.min(255,(Pc[2]+(Yh[2]-Pc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function bM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function pi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?tF(l,r,s):[0,0],h=e*(1+t*(.5+.5*bM(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function lp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function mi(e,t=!0){const n=e.length,o=lp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=lp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function AA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=V((.5+.5*bM(l-n*1.7,t*1.4))*o,0,1),d=lp(e,a===0?i-1:a-1,a),h=lp(e,a,c),p=e[a];v.strokeStyle=un(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let tg=null;function WY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function HY(){if(u.bouOn){const e=u.bouPh,t=ee.r,n=ee.dur-u.bouT-(te()?0:ee.ondeImplo),o=V(n/JY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ee.endWin){const x=u.bouT/ee.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,wn(If(),0)),h.addColorStop(.66,wn(If(),(.06*r).toFixed(3))),h.addColorStop(.88,wn(gb,(.18*r).toFixed(3))),h.addColorStop(1,wn(gb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=pi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=un(.06,.2*r),mi(y),mi(pi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=pi(t*p,.3+a,e*.85+.6,m,g,f),M=pi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=un(.22,.42*r),mi(b),mi(M,!1),v.fill("evenodd"),AA(b,e*.85,m,i,r,1.1),AA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*bM(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),P=V(w*i,0,1);v.strokeStyle=un(P,(.1+.3*P)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const T=A+k,S=(C+E)/2;v.quadraticCurveTo(Math.cos(T)*S,Math.sin(T)*S,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}tg??=WY();for(const x of tg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=V((A-.76)/.4,0,1)*i;v.fillStyle=un(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else tg=null;rX(),iX(),aX(),lX()}function YY(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!te()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=wn(If(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,wn(wA,0)),r.addColorStop(1,wn(wA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const XY={bleue:$i,rouge:pu};function KY(){if(!te())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=gf(bn(XY[e.cote]),Number((ct.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function ZY(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ee.r*.8,u.birdX,u.birdY,ee.chaleurR);return e.addColorStop(0,wn(Yh,.95)),e.addColorStop(.25,wn(If(),.8)),e.addColorStop(.6,wn(gb,.35)),e.addColorStop(1,wn(bP,0)),e}function eX(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function tX(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(V(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function nX(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function oX(e){const t=e.bouFis;if(!t)return;const n=V((t.t+1)/ee.fisDur,0,1),o=e.w??ye,r=nX(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Ds(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=V(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=un(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function rX(){if(u.bouOnde<0||!u.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ee.ondeImplo){const a=u.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(mi(pi(f,.08,s*.9,s*.3)),v.strokeStyle=un(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,wn(zY,(.85*d).toFixed(3))),h.addColorStop(.5,wn(If(),(.45*d).toFixed(3))),h.addColorStop(1,wn(bP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;mi(pi(l,.1,s*.9,s*.3)),v.fillStyle=un(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=un(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);mi(pi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=un(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function sX(e,t){if(e===0){hP(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function iX(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?V(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),sX(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=un(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function aX(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=V(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=un(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=et):(v.globalAlpha=1,v.fillStyle=un(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function cX(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?wn(VY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function lX(){if(u.bouPop<0)return;const e=u.bouPop/aC,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(u.bouPopR*1.05-ee.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=un(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),mi(pi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=un(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function uX(){const{braise:e}=u;if(!e)return;v.save();const t=bn(Fi);v.fillStyle=t;const n=e.noir?[]:zx(e,kr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?IC(e.trem,kr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=wE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{AE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}db(t,e.s),v.restore()}function fX(){const{relic:e}=u;if(!e)return;v.save();const t=bn(ja);if(!u.injecting){v.fillStyle=t;for(const r of zx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?IC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=FY(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Kp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function dX(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=bn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=bn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function hX(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function pX(){if(u.shards.length){v.save();for(const e of u.shards){let t=V(e.s/6,.25,1);if(e.a!==void 0&&(t*=V(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of hX(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?ev(e.col):W,v.fill(),v.restore()}}v.restore()}}function mX(){if(u.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/y8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function gX(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=V(V(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let ng=!1;function yX(){v.globalAlpha=1;for(const e of iz(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>oC(i.glycine??0,i.life/i.maxLife*uS(i)*rC(sm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function bX(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=K$(u.gcT);if(t<=.01)return;const n=Rl($r(),Ms()),o=Qe.lisere.largeur;for(let r=Ia;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||ws(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?gP(qv(a)):Ia)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&j1(a))!==s)){for(const l of JN(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qe.lisere.force*t*r/Ia,v.lineWidth=s?$v+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function xP(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(xX()||MX()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!ng){ng=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),xP(e),v.restore(),ng=!1;return}const n=F_();if(u.dlBoule>0||n>0){PX(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/p8:1;if(u.rebuildT>0){v.save(),v.fillStyle=W;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),hP(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Mu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=u.gcPhase==="montee"?vP(u.gcT,i):0,c=u.gcPhase==="montee"?xM(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Oe.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>Ba||d;g&&(v.save(),ap(v,a,0,0,1,h));const y=cV(s.rot,i);y?(v.beginPath(),HR(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):im(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?ZC(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=hv,v.strokeStyle=Rl($r(),Ms()),v.stroke(),v.globalAlpha=x,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>Ba||p;if(M){v.save();const x=u.gcPhase==="montee"?lf(u.gcT):0;nP(v,c,Ov(x),Em(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&vV(u.cueillette.age),A=u.gcPhase==="montee",w=A?lf(u.gcT):LS(i);if(x)UY();else if(w>.01){const C=A?MP(Ol(u.gcT,i),u.birdX,u.birdY,1,w):Qz(...G1(u.lookX,u.lookY),i),E=y?(k,P)=>{const[T,S]=y([k,P],Wn.yeux);return[T-k,S-P]}:void 0;id(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Xe.yeux),C,E)}else{const[C,E]=G1(u.lookX,u.lookY);yP(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function vP(e,t){return e<lc?xy(Math.max(0,e-Oe.relais),t):xy(e,t)}function xM(e,t){return e<lc?z4(Math.max(0,e-Oe.relais),t):z4(e,t)}function xX(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=te(),t={x:u.birdX,y:u.birdY},n=xv(e),o=Cv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&og(o,0,o.alpha*(1-o.roule)),o.roule>0&&og(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Rl($r(),Ms());oP(v,r,o.x,o.y,o.echelle,u.height,s);const i=Uv(r)>.01;return og(o,o.roule,o.alpha,vP(r,!1),i),i&&vX(o,t,n),!0}function vX(e,t,n){const o=u.gcT,r=lf(o),s=Mu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Ov(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=dY(t,n,dU()),p=EQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=xM(o,!1);m>=bf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>fY(v,g,y,r,m)),v.restore())}function MX(){if(u.gcPhase!=="retour")return!1;const e=lr(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=te()?TI(e,t,n):PI(e,MY(u.width,u.height)??t,t,n);return o&&wX(o),!0}function wX(e){const t=Mu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),im(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Gx(v,e.roule,Cs,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=$r();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=G1(u.lookX,u.lookY);yP(r,s,t.ouv)}else id(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function og(e,t,n,o=0,r=!1){if(o>=bf)return;const s=Mu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Ba;a&&(v.save(),ap(v,o)),v.fillStyle=W,Gx(v,t,Cs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=hv/e.echelle,v.strokeStyle=Rl($r(),Ms()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:or(u.gcT).entree,l=lf(u.gcT),f=e.croise?0:xM(u.gcT,!1);c<1&&!r&&f<bf&&(v.globalAlpha=n*(1-c),f>Ba&&(v.save(),nP(v,f,Ov(l),Em(l))),id(v,Math.max(s.ouv,Math.min(1,l*3)),l,MP({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>Ba&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&ap(v,o,e.x,e.y,e.echelle),mv(v,e.x,e.y,Cs*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Rl($r(),Ms()),liseA:e.lisere}),v.restore())}function MP(e,t,n,o,r){const[s,i]=G1(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return ES(s,i,a/l*o,c/l*o,r)}function gh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const AX=[-2.05,-1.35,-.7,-.05,.6,1.25],CX=[-1.75,-.85,.25],kX=10,LX=8,EX=60;function SX(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,AX.forEach((s,i)=>{if((Math.floor(o/LX)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,CX.forEach((s,i)=>{const a=EX,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ze,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function PX(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=FF(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(gh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(gh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/kX),b=gh(y)*Math.PI*2,M=.55+.45*gh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if($F(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=W,Gx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),id(v,1-o,h,x),v.restore()}v.restore(),SX(m,g,h),a>0&&mH(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function Um(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),mY(e,t),AY(v,e,t)){W5();return}vY(v,e,t),YY(e,t),cX(),KY(),NY();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),bX();const o=ZY();for(const r of u.obs){if(r.dead||ws(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){qY(r);continue}r.gc&&(c0=qv(r),Al=c0*hE(r),v.globalAlpha=c0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=$x(r),c=Ix(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}mb(r);const i=r.bouChaud??0;if(i>0||o&&eX(r)&&tX(r)){const a=v.globalAlpha;i>0?(Hh=un(i,1),v.globalAlpha=a*i):(Hh=o,v.globalAlpha=a*u.bouFond),mb(r),Hh=null,v.globalAlpha=a}r.bouFis&&oX(r),s&&v.restore(),r.gc&&(c0=1,Al=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=V(r.life/tt.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&OY(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=bn($i),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),TY(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),dX(),uX(),fX(),kW(v),pX(),mX(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=V(r.life/42,0,1),v.fillStyle=r.col||wB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",yX();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Qa:r.pouvoir===void 0?VR(i):bn(xE(r.pouvoir));const a=r.bulle?ez(r):1,c=r.life/r.maxLife*a*rC(r.a??sm,i);if(r.bulle){const l=sz(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,oC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}gX(u.slowMotes,bn($i)),lH(v),$Y(),jY(),QY(),yU(v,e,t),xP(n),IY(),HY(),W5(),Sj(v,e,t),Tj(),aH(),Zx(v,Ms()),Dj(v),wY(v,e,t)}const CA=24,kA=8;function TX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+CA,c=n-De-CA;for(let l=t*.2;l<=t*.4;l+=kA)for(let f=a;f<=c;f+=kA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,DX(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function DX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Ds({...e,x:t},r))a=Math.min(a,BX(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/xi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function BX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let na=null,LA=null;function wP(){if(na)return na;const e=L("tawCanvas");return na=bx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=V(u.birdX,De,t-De),u.birdY=V(u.birdY,cn+De,n-cn-De)}),PY(na.ctx),u.width=na.width,u.height=na.height,na}const AP=oB(()=>CP());function RX(){const e=d8(),t=e?performance.now():0;Um(),e?.("vol",performance.now()-t)}function So(){return LA??=Wi({step:AP.pas,draw:RX}),LA}const EA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function CP(){if(!u.apercu)return Zw();const e=EA.map(n=>u[n]),t=Zw();return EA.forEach((n,o)=>{u[n]=e[o]}),t}const FX=40;function $X(e){AM({garderTenue:!0},!0),Nm(),u.apercu=!0,e&&IX(e(u.width,u.height)),So().start()}function IX({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+FX)/t),Um()}function qX(e){if(!u.apercu)return;const t=TX(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function _X({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,DP(),(bi.actif||MM!==null)&&(od(u,null),L9()),(!e||!V9())&&G9(),wM(),hm())}function vM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function kP(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",So().stop(),Om(),D("tawPauseOverlay")?.classList.add("on"),vM(!0))}function LP(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),vM(!1),So().start())}function yb(){u.injecting||u.apercu||(u.phase==="play"?kP():u.phase==="paused"&&LP())}function Mae(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",So().stop(),Om(),!0)}function wae(){u.phase==="paused"&&(u.phase="play",So().start())}function Aae(){return u.phase!=="paused"||(u.phase="play",CP(),Um(),u.phase!=="play")?!1:u.injecting?(So().start(),!1):(u.phase="paused",!0)}function Cae(e){AP.regler(e)}let MM=null;function kae(e){MM=e}function OX(){u.apercu||tv()&&(u.slowActive=!0,u.slowTimer=Cx,Bz())}let Xh=0;const UX=["left","top","width","height"];function EP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function SP(e){for(const t of UX)e.style.removeProperty(t)}function up(){Xh&&window.clearTimeout(Xh),Xh=0;const e=L("tawStage");e.classList.remove("part","revient"),SP(e)}function NX(){up();const e=L("tawStage"),t=()=>{up(),e.classList.remove("show"),Nm()};if(!EP(e))return t();e.classList.add("part");const n=yx(e);if(!(n>1))return t();Xh=window.setTimeout(t,n)}let Kh=0;function U0(){Kh&&window.clearTimeout(Kh),Kh=0;const e=L("tawResult");e.classList.remove("part"),SP(e)}function QX(){U0();const e=L("tawResult"),t=e.classList.contains("show")&&EP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=yx(e);return n>1?(Kh=window.setTimeout(U0,n),!0):(U0(),!1)}const PP="distance",TP="duree",SA={libre:"Vol terminé",jour:"Vol du jour"};function jX(){u.phase="over",u.live=!1,So().stop(),aM(),Pm(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,bi.actif){const n=bi.finir(e);tr("#tawResult .g-over-title").textContent=SA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${bi.resultat().meilleur}`)}else{const n=f2("zephyr",e);f2(PP,u.progress);const o=Math.floor(u.dureePas/ro);f2(TP,o),wt.noterVol({duree:o,score:e,distance:u.progress}),tr("#tawResult .g-over-title").textContent=SA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${w0("zephyr")}`)}NX(),U0(),L("tawResult").classList.add("show")}function Nm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function wM(){D("tawStick")?.classList.add("on")}function GX(){So().stop(),Au(),aM(),Pm(),gx(null),H.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,Om(),up(),U0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),Nm()}function DP(){const e=bi.commencer();gx(e??MM),H.jour(e!==null),YD()}function zX(){gx(null)}function AM({garderTenue:e=!1}={},t=!1){const n=QX();up();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=wP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Au(),aM(),Pm(),t?zX():DP(),FR(),wz(),nq(),_9(),L9(),u.phase="play",u.live=!0,(!e||!V9())&&G9(),Sr("tawScore",0),Sr("tawSouffle",0),fd(!1),qi(),Ck(),wM(),D("tawPauseOverlay")?.classList.remove("on"),vM(!1)}function BP(){So().start()}function RP(e={}){AM(e),BP()}function VX(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function JX(){bW(),Um()}function WX(){So().stop(),u.phase="suspended"}function HX(e,t=0,n=0,o=e){SW(),D("tiScoreSlot")?.classList.remove("on"),_9();const r=o?l8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,qi(),u.relicTimer=g8,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,rm(),sW(u.birdX,u.birdY,t);const i=Math.round(m8*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),wM(),So().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,So().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,fd(!1)),!o){e0(0),Sr("tawScore",Math.floor(u.score)),qi(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");e0(r),m&&ut.suivre(m);const g=t>0?Math.max(200,t-$V):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Sr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(ut.setValue(w),e0(w),m&&ut.suivre(m),x<1){requestAnimationFrame(b);return}Sr("tawScore",p),ut.setValue(0),e0(0),ut.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let PA=!1;function YX(){if(PA)return;PA=!0,wP(),gk({onDeath:jX,onRelicCaptured:MW,onStake:(t,n,o)=>{Nm(),ut.start(t,n),requestAnimationFrame(()=>ut.toEl("tiScoreSlot")),n>1?ut.porterFerveur(F9(t,n)):ut.setMult(o)}}),zW({togglePause:yb,activateSlow:OX,fireTirage:IW}),L("tawAgainBtn").addEventListener("click",()=>RP());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),yb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),LP())}),xx(()=>{u.phase==="play"&&kP()}),hm()}function XX(e){u.gaugesHeld=e}const zt={install:YX,start:RP,preparer:AM,envol:BP,placeDeDepart:VX,apercu:$X,choisirDepart:qX,finApercu:_X,stop:GX,suspend:WX,togglePause:yb,resumeFromInjection:HX,arreterSpectateur:Au,holdGauges:XX,nameInfo:qW,hideName:JX,features:yk};function In(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function bb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function KX(e,t,n){return n?!!(In(e)===n||t.some(o=>In(o)===n)||n.length>=4&&(bb(n,In(e))<=2||t.some(o=>{const r=In(o);return r.length>=4&&bb(n,r)<=2}))):!1}function ZX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function FP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const eK=5,tK=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Ki(e){return Math.max(1,Math.min(eK,e|0))}function nK(e,t){e&&(t!=null&&(e.textContent=String(t)),Na(e,"juice-pop"))}function oK(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function CM(e){return e?.querySelector(":scope > .juice-combo")??null}function Td(e,t,n=!1){if(!e)return;let o=CM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Ki(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Na(o,"bump"),n&&Na(o,"shake")}function $P(e,t){CM(e)?.classList.toggle("warn",t)}function pc(e){const t=CM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function rK(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function mc(e){const t=e.combo??0,n=Ki(t);if(e.scoreEl&&e.scoreValue!=null&&nK(e.scoreEl,e.scoreValue),e.host&&Td(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&oK(o,r,s);const i=tK.find(a=>a.at===t);i&&rK(i.label)}let rg=null;function IP(){return rg??=mx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw rg=null,e}),rg}const sK=`[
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
]`,iK=`{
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
}`,aK=`{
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
`,gr=JSON.parse(sK),cK=JSON.parse(iK),lK=JSON.parse(aK);function qP(e){return cK[e]??null}function uK(e){return lK[e]??null}function l0(e){return e!==""&&e!=="—"}function fK(e){return l0(e)?e.split(" et "):[]}const TA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function dK(e,t){return TA[e.kind]===TA[t.kind]}function DA(e,t){return In(e.title)===t||e.accepted.some(n=>In(n)===t)}function hK(e,t,n){return KX(e.title,e.accepted,t)?DA(e,t)?!0:!n.some(o=>o!==e&&DA(o,t)):!1}function gc(e,t){L(e).addEventListener("click",()=>{H.active||t()})}const fp=new Set;function _P(e){return fp.add(e),()=>fp.delete(e)}function Lae(e){for(const t of fp)e?t.figer():t.rendre()}function Eae(){for(const e of[...fp])e.ecouler()}function Dd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return _P({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const sg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],pK=["1","2","3","4","5","6","7","8","9","0"],mK=["W","X","C","V","B","N","'","-"],kM="⌫",BA="123",gK="ABC";function yK(e,t){return t===kM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Tc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===kM&&n.setAttribute("aria-label","Effacer"),n}function yh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function OP(e,t){const n=yh(sg[0].map(c=>Tc(c))),o=Tc(BA,"large");e.append(n,yh(sg[1].map(c=>Tc(c))),yh([...mK.map(c=>Tc(c)),Tc(kM,"large")]),yh([o,Tc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?pK:sg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?gK:BA};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=yK(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(rd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const bK="(orientation: landscape) and (max-height: 500px)",Tr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},UP=42,xK=24,Cl=e=>Math.min(1,Math.max(0,e)),xb=e=>e*e*(3-2*e),NP=e=>1-(1-e)**3;function Aa(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function QP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function jP(){return matchMedia(bK).matches}function vK(e,t,n,o=Tr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Cl((e-t*s)/r)}function MK(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,UP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function GP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function zP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function LM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function wK(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function VP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Tr.duree):Math.max(n,t-c/Tr.retour)},i=Wi({step(){return s(1e3/ro),t!==n},draw:r}),a=c=>{n=c,QP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){jP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Tr.retour):0,pas(c){s(c),r()}}}function AK(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Aa(e,s,1)*t,y:Aa(e,s,2)*n,rayon:n*.5+Aa(e,s,4)*n*.45,retard:Aa(e,s,3)*.32}))}function CK(e,t){const{style:n}=e.el;if(t<=0){JP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-xb(Cl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Tr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),LM(n);return}n.filter=`blur(${(xb(Cl(t*1.7))*Tr.flou).toFixed(2)}px)`,zP(n,GP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*NP(Cl((t-o.retard)/.62))}))))}function JP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),LM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function WP(e,t){let n=[];return VP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=MK(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:AK(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>CK(r,vK(o,s,n.length)))},rendre(){for(const o of n)JP(o),o.eau.remove();n=[]}})}function kK(e,t,n=xK){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Aa(f,d,7)*.4)*a,p=r+(f+.3+Aa(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function LK(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function EK(e,t){let n=null,o=[];return VP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=kK(r,LK(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,UP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Aa(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Tr.ecart);n.style.opacity=(1-xb(Cl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Tr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),zP(n.style,GP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*NP(Cl((r-i.d*Tr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),LM(n.style),delete n.dataset.eau),n=null,o=[]}})}const dp=new WeakMap;function HP(e){const t=dp.get(e);t!==void 0&&clearTimeout(t),dp.delete(e)}function YP(e){HP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Qm(e,t=!1){HP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!jP()||QP()){e.classList.remove("part"),ie(e);return}e.classList.add("part"),dp.set(e,setTimeout(()=>{dp.delete(e),e.classList.remove("part"),ie(e)},Tr.listePart))}const SK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function PK(e,t,n,o=Math.random){const r=SK,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const bh=2e4,XP=45e3,RA=4e3,FA=.45,TK=2400,DK=2600,BK=3800,RK=2e3,FK=2400,$K=[0,.2,.4,.55,.7];let jm=!1,sa=[],sr=null,N0=0,us=0,no=!1,Q0=0,Hr=0,j0=3,hp=0,Vo=!1,Ar=0,pp=!0,EM=0,Ye=!1,gi=[],mp=0,Xs=0,vb=[],Gm=[],qf=0,Ks=[];const gp=new Set,Za=WP(()=>L("stage"),()=>Ks.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function IK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function qK(){const e=Ye?$K[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,EM/8);return{cap:FA-(FA-.2)*e,start:RA+(8e3-RA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function _K(){if(Ye){const t=gr.filter(n=>n.tier===H.level);return f1("pixele",t.length?t:gr,n=>n.title)}sa.length||(sa=Wt(gr.map((t,n)=>n)));let e=sa.pop();return sr&&gr[e].title===sr.title&&sa.length&&(sa.unshift(e),e=sa.pop()),gr[e]}function OK(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=PK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const UK=/[a-z0-9\u00c0-\u024f]/i;function KP(e){return UK.test(e)}function NK(e){const t=[...e].map(KP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Wt(n.filter(i=>!o(i)));return r.concat(s)}function QK(e,t){return t>0&&e>=t?1:0}function jK(e){vb=[...e].map(n=>({ch:n,letter:KP(n)})),Gm=NK(e),qf=0;const t=L("amask");t.style.setProperty("--mask-n",String(vb.length)),t.classList.remove("rate")}function Mb(){const e=new Set(Gm.slice(0,qf)),t=L("amask");ie(t),vb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function GK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),gp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);gp.add(a)})}function ZP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function SM(){for(const e of gp)clearInterval(e);gp.clear()}function zK(e){const t=document.createElement("span");t.className="flag";const n=uK(e);return n?(t.innerHTML=n,t):(IP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function VK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=qP(e.val)??"";else if(e.kind==="pays")t.append(...fK(e.val).map(zK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?FP(n):n}return t}function G0(){sr=_K();const e=sr;cancelAnimationFrame(us),no=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",ec(),Za.oublier(),t.focus(),jK(e.title),Mb();const n=ZX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(l0),r=[];n.forEach((y,b)=>{const M=n.length>1?TK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:DK}),l0(e.year)&&r.push({kind:"year",val:e.year,at:BK}),l0(e.studio)&&r.push({kind:"studio",val:e.studio,at:RK}),qP(e.title)&&r.push({kind:"motif",val:e.title,at:FK}),l0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=bh-6e3,a=Wt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),SM();const c=L("stage");ie(c),Ks=[{kind:"categorie",val:FP(e.kind),at:0},...a].map(y=>{const b=VK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),OK(Ks);const f=qK(),d=Ye?0:Math.floor(Gm.length*f.cap);let h=!1;N0=performance.now();let p=0,m=N0;const g=y=>{if(Xs){m=y,us=requestAnimationFrame(g);return}const b=y-N0,M=Math.min(1,b/bh),x=Za.enCours();x||(p+=y-m),m=y;let A=0;Ye?A=e7(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if($P(w,no&&(Ye?A:M)>.82&&Hr>=2),!x)if(b>=bh-f.finalWin){if(!h){h=!0;for(const k of Ks)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&ZP(k.el,k.val)}}else for(const k of Ks)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+IK(k.kind)*f.flashMul,k.kind==="year"&&GK(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ye?QK(Ks.filter(k=>k.shown).length,Ks.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(bh-f.start))));if(E>qf&&(qf=E,Mb()),Ye?A>=1:M>=1){Wl(!1);return}no&&(us=requestAnimationFrame(g))};us=requestAnimationFrame(g)}function e7(e){const t=Math.min(1,(e-mp)/XP);return L("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function t7(e){!Xs&&e7(e)>=1||(us=requestAnimationFrame(t7))}function $A(){if(Ar=0,Ye&&H.ecoule){Vo=!0,L("go").disabled=!0,Cb();return}G0()}function Wl(e){if(!sr)return;const t=sr;no=!1,cancelAnimationFrame(us);const n=e&&Za.enCours();ec(e);const o=e?0:Za.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(wt.reconnaitre("pixele",t.title),wt.mesurer("pixele",Math.round(performance.now()-N0)));const r=L("score").parentElement;$P(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ye,e||(L("go").textContent="Suivant"),SM();for(const a of n?[]:Ks)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&ZP(a.el,a.val);if(qf=Gm.length,Mb(),L("amask").classList.toggle("rate",!e),Ye||(L("timebar").style.width="0%"),e){Hr++;const c=100*(Ye?1:Ki(Hr));Q0+=c,EM++,Hr>hp&&(hp=Hr),mc({scoreEl:L("score"),scoreValue:Q0,gain:c,host:r,combo:Hr,perfect:!0}),L("result").className="result bad",ie(L("result")),Ye&&(gi.push(!0),Ab(),ys(gi)&&(Vo=!0,L("go").disabled=!0,Cb())),Vo||(Ar=setTimeout($A,o+Ul))}else Hr=0,pc(r),j0--,Fs("aLives",j0,Ye?Ot:3),L("result").className="result bad",ie(L("result")),Ye?(gi.push(!1),Ab(),s=ys(gi)||H.ecoule,s||(Ar=setTimeout($A,o+ks))):s=j0<=0;L("score").textContent=String(Q0),L("streak").textContent=String(Hr),Ye&&!Vo&&!s&&(us=requestAnimationFrame(t7)),s&&(Vo=!0,L("go").disabled=!0,Ar=setTimeout(()=>{Ar=0,Cb()},o+ks))}function wb(e){if(!no||!sr)return;const t=In(e);if(t){if(hK(sr,t,gr)){Wl(!0);return}Wl(!1)}}let Si=[],qo=-1;function ec(e=!1){Qm(L("sug")),Si=[],qo=-1,e||Za.fermer()}function n7(){const e=L("sug");ie(e),Si.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===qo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function JK(){const e=In(L("answer").value),t=sr;if(!no||!t||e.length<1){ec();return}if(Si=gr.filter(n=>dK(n,t)&&In(n.title).includes(e)).slice(0,6),!Si.length){ec();return}qo=-1,n7(),YP(L("sug")),Za.ouvrir()}function IA(e){const t=Si[e];t&&(L("answer").value=t.title,ec(!0),wb(t.title))}function Ab(){const e=D("aRemain");if(!e)return;if(!Ye){e.style.display="none";return}const t=ac(gi);e.textContent=cc(t),e.style.display="",H.showDiamonds(t)}function Cb(){Vo=!0,no=!1,cancelAnimationFrame(us),L("go").disabled=!0,L("answer").disabled=!0;const e=Ye&&!H.ecoule&&hu(gi);dc("aOver",e);const t=L("aOverSub");ie(t),Ye?(H.report(e),L("aOverScore").textContent=`${gi.filter(Boolean).length} / ${Ji}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${Q0}`,t.style.display="",t.append(`Série max ${hp}`)),Ye||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function o7(){Ar&&clearTimeout(Ar),Ar=0}function r7(){o7(),Ye=H.active,gi=[],Q0=0,Hr=0,EM=0,j0=Ye?Ot:3,hp=0,Vo=!1,L("score").textContent="0",L("streak").textContent="0",Td(L("score").parentElement,0),Fs("aLives",j0,Ye?Ot:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,sa=[],no=!1,L("result").textContent="",L("result").className="result",Ab()}function kb(){jm=!0,r7(),pp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",mp=performance.now(),G0()}function WK(){jm=!0,pp=!0,r7(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function HK(){o7(),jm=!1,no=!1,cancelAnimationFrame(us),SM(),ec(),Qm(L("sug"),!0),Za.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let qA=!1;function YK(){if(qA)return;qA=!0;const e=L("answer");e.addEventListener("input",JK),OP(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&IA(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{Vo||pp||Ar||(no?e.value.trim()?wb(e.value):Wl(!1):G0())}),L("aGoBtn").addEventListener("click",kb),gc("aOverAgain",kb),cr(t=>{if(!jm)return!1;if(Ar)return t.key==="Enter";if(Vo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(pp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),qo+=t.key==="ArrowDown"?1:-1,qo<0&&(qo=Si.length-1),qo>=Si.length&&(qo=0),e.value=Si[qo].title,n7(),!0):t.key==="Escape"?(ec(),!0):t.key!=="Enter"?!1:n&&qo>=0?(t.preventDefault(),IA(qo),!0):no?(e.value.trim()?wb(e.value):G0(),!0):(G0(),!0)},{section:"game",allowWhileTyping:!0})}function XK(){Vo||!no||!sr||Wl(!1)}function KK(){Vo||!no||!sr||Wl(!0)}_P({figer(){Ye&&!Xs&&(Xs=performance.now())},rendre(){if(!Xs)return;const e=performance.now()-Xs;Xs=0,N0+=e,mp+=e},ecouler(){if(!Ye)return;Xs=0,mp=performance.now()-XP-1}});const ZK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:WK,stop:HK,begin:kb,passer:XK,reussir:KK},Bd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],eZ=Bd.length,PM=3,s7=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Lb=s7.length,tZ=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],_A={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},nZ=4e4;let u0=0,Ca=1,yp=PM,ga=0,ft=!1,yi=[],Ko=2,ri=2,qa=[],Es=[],Jo=0,dt="idle",i7=0;const bp=new Set;function TM(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);bp.add(n)}function Cu(){for(const e of bp)clearTimeout(e);bp.clear()}const zm=Dd({fillId:"mtimeFill",duration:nZ,onExpire:()=>{!ft||dt==="over"||Pb(!1)}}),a7=e=>s7[Math.min(e,Lb)-1];function oZ(e){const t=a7(e)[2];return e<=Lb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Lb)))}const OA=e=>25*e;function rZ(e){const t=H.level,n=tZ[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function sZ(e){return td([...Array(Bd.length).keys()]).slice(0,e)}const ig=e=>`var(${Bd[e].jeton})`;function Eb(){const e=L("mhud");ie(e);const t=ac(yi);if(ft){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=cc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Fs("mLives",yp,ft?Ot:PM),ft&&H.showDiamonds(t)}function iZ(){const e=L("mgrid");ie(e),e.style.gridTemplateColumns=`repeat(${ri},1fr)`,e.style.width=_A[ri]??_A[4];for(let t=0;t<Ko;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{dt==="recall"&&(Jo=t,Qi())}),e.appendChild(n)}}function Qi(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),dt==="observe"){t.style.backgroundColor=ig(qa[n]);return}if(dt==="reveal"){t.style.backgroundColor=ig(qa[n]),Es[n]===qa[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Es[n];t.style.backgroundColor=r>=0?ig(r):"transparent",dt==="recall"&&n===Jo&&t.classList.add("m-cur")})}function aZ(){const e=L("mswatches");ie(e),Bd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>u7(n)),e.appendChild(o)})}function c7(e){for(const t of oo("#mswatches button"))t.disabled=e}function Sb(){Cu();const e=ft?rZ(Math.min(yi.length,2)):a7(Ca);Ko=Math.min(e[0],eZ),ri=e[1],qa=sZ(Ko),Es=new Array(Ko).fill(-1),Jo=0,dt="idle",iZ(),Eb(),Qi(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ie(L("mbanner")),TM(l7,950)}function l7(){if(L("mstartBtn").classList.add("hidden"),dt="observe",i7=performance.now(),Qi(),ie(L("mbanner")),ft){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}TM(Vm,oZ(Ca))}function UA(){dt==="observe"&&(L("mstartBtn").classList.add("hidden"),Vm())}function Vm(){dt="recall",Es=new Array(Ko).fill(-1),Jo=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,c7(!1),ie(L("mbanner")),Qi()}function u7(e){dt==="recall"&&(Es[Jo]=e,Jo=Math.min(Ko-1,Jo+1),Qi())}function xp(){if(dt!=="recall")return;dt="reveal",L("mvalidBtn").disabled=!0,c7(!0);let e=0;for(let r=0;r<Ko;r++)Es[r]===qa[r]&&e++;Qi();const t=e===Ko;t&&wt.mesurer("memoire",Math.round(performance.now()-i7));const n=qa.findIndex((r,s)=>Es[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){u0++;const r=OA(Ca)*e*(ft?1:Ki(u0));ga+=r,L("mtotal").textContent=String(ga),mc({scoreEl:L("mtotal"),scoreValue:ga,gain:r,host:o,combo:u0,perfect:!0})}else u0=0,ga+=OA(Ca)*e,L("mtotal").textContent=String(ga),pc(o),yp--,Eb();if(ft&&(yi.push(t),Eb()),!t){const r=L("mbanner");ie(r);const s=document.createElement("b");s.textContent=`${e}/${Ko}`,r.append(s," cases")}ft&&ys(yi)&&zm.pause(),TM(()=>{if(ft){if(ys(yi)){Pb(hu(yi));return}Ca++,Sb();return}if(yp<=0){Pb(!1);return}t&&Ca++,Sb()},t?Ul:ks)}function Pb(e){Cu(),zm.stop(),dt="over",ft||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ie(L("mbanner"))),dc("mresult",e),ft?(H.report(e),L("mgain").textContent=`${yi.filter(Boolean).length} / ${Ji}`):L("mgain").textContent=`Total ${ga} points`,L("mroundName").textContent="",ft||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function f7(){Cu(),ft=H.active,yi=[],Ca=ft?5:1,yp=ft?Ot:PM,ga=0,u0=0,Td(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",ft),L("mresult").classList.remove("show"),aZ(),L("mswatches").classList.remove("hidden"),Sb(),zm.start(ft)}function cZ(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function lZ(){Cu(),zm.stop(),dt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ie(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function d7(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",f7()}let NA=!1;function uZ(){NA||(NA=!0,L("mstartBtn").addEventListener("click",()=>{ft?UA():l7()}),L("mvalidBtn").addEventListener("click",xp),gc("mnextBtn",f7),L("mGoBtn").addEventListener("click",d7),cr(e=>{if(ft&&dt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),UA(),!0;if(dt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Ko/ri);let o=Math.floor(Jo/ri),r=Jo%ri;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(ri-1,r+1));const s=o*ri+r;return s<Ko&&(Jo=s),Qi(),!0}if(t==="Enter")return e.preventDefault(),xp(),!0;if(t==="Backspace")return e.preventDefault(),Es[Jo]=-1,Qi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Bd.length&&(e.preventDefault(),u7(n-1)),!0}return!1},{section:"memoire"}))}function fZ(){!ft||dt==="over"||dt==="reveal"||(Cu(),L("mstartBtn").classList.add("hidden"),dt!=="recall"&&Vm(),xp())}function dZ(){!ft||dt==="over"||dt==="reveal"||(Cu(),L("mstartBtn").classList.add("hidden"),dt!=="recall"&&Vm(),Es=[...qa],xp())}const hZ={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:cZ,stop:lZ,begin:d7,passer:fZ,reussir:dZ};let ag=null;function h7(){return ag??=mx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw ag=null,e}),ag}function pZ(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const mZ=1.5,gZ=1.04;function yZ(e){const[t,n,o,r]=e,s=DM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function DM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*mZ,Math.max(t,n)*gZ)}const bZ=.1,xZ=.1,QA=new WeakMap;function p7(e){let t=QA.get(e);return t||(t=vZ(e.d),QA.set(e,t)),t}function vZ(e){const t=MZ(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*bZ),r=jA(o.map(c=>c.boite)),s=CZ(r),i=DM(r)*xZ,a=t.filter(c=>o.includes(c)||kZ(c.boite,s)||LZ(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:jA(a.map(c=>c.boite))}}function MZ(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:AZ(f),aire:wZ(f)})}return t}function wZ(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function AZ(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function jA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function CZ(e){const[t,n,o,r]=e,s=DM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function kZ(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function LZ(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const m7=["contour","drapeau","capitale"],g7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),EZ=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function SZ(e){return m7.filter(t=>!(t==="capitale"&&g7.has(e.fr))&&!(t==="drapeau"&&EZ.has(e.fr)))}function PZ(){const e=new URLSearchParams(location.search).get("forme");return m7.find(t=>t===e)??null}function TZ(e,t=Ie){const n=SZ(e),o=PZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function DZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return g7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const GA=2,BZ=4;function RZ(e,t,n){const o=In(e);if(!o)return null;const r=t.find(c=>In(c.fr)===o);if(r)return r;if(o.length<BZ)return null;const s=c=>bb(o,In(c.fr));if(n&&s(n)<=GA)return n;let i=null,a=GA+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const BM=[1e3,750,500,300,150],FZ=45e3,zA="http://www.w3.org/2000/svg";let f0=0,fn=null,ps=0,hn=!1,Hl=0,z0=0,RM=[],VA=null,Yl=3,ka=0,ko=!1,Fe=!1,tc=[],Ir=!1,y7=0,bo=[],vp=new Map,b7={},Tb=0;const Mp=new Set;function wp(e,t){const n=setTimeout(()=>{Mp.delete(n),e()},t);Mp.add(n)}function x7(){for(const e of Mp)clearTimeout(e);Mp.clear()}const FM=Dd({fillId:"ctimeFill",duration:FZ,onExpire:()=>$Z()});function $Z(){!Fe||ko||!fn||(hn=!0,ko=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,ji(),$M(fn.fr,!0,!0),pc(tr("#carte .g-hud")),wp(()=>{Ir||Wm()},ks))}function Db(){return tr("#carte .g-hud")}function Jm(){L("cHudTotal").textContent=String(Hl),L("ctotal").textContent=String(Hl),Fs("cLives",Yl,Fe?Ot:3)}function v7(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=ac(tc);e.textContent=cc(t),e.style.display="block",H.showDiamonds(t)}function IZ(e){return RZ(e,bo,fn)}function $M(e,t,n=!1){const o=L("cmask");ie(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let ss=[],_o=-1,M7=null;const Rd=EK(()=>L("cshape").querySelector("svg"),()=>M7),Fd=WP(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function ji(e=!1){Qm(L("csug")),ss=[],_o=-1,!e&&(Rd.fermer(),Fd.fermer())}function w7(){const e=L("csug");ie(e),ss.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===_o&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function qZ(){const e=In(L("canswer").value);if(!Fe||hn||e.length<1){ji();return}if(ss=bo.filter(t=>In(t.fr).includes(e)).slice(0,6),!ss.length){ji();return}_o=-1,w7(),YP(L("csug")),Rd.ouvrir(),Fd.ouvrir()}function Vu(e){if(!Fe||hn)return;const t=IZ(e);t&&IM(t===fn)}function IM(e){ji(e),hn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Cp(!0,BM[ps]):(Yl--,Jm(),Cp(!1,0))}function _Z(){const e=vp.get(H.level)??[];return f1("carte",e.length?e:bo,t=>t.fr)}function A7(){const e=L("cstages");ie(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=ps&&(r.className="on"),e.appendChild(r)}const t=L("chint");ie(t);const n=document.createElement("b");n.textContent=String(BM[ps]),t.append(n," pts en jeu")}function OZ(e){const t=RM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function JA(e){const t=L("cchoices");ie(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>zZ(n,o)),t.appendChild(o)}}function UZ(){if(!fn)return;const e=fn;if(Fe){const o=vp.get(e.tier)??[];let r=Wt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Wt(bo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}JA(Wt([e,...r]));return}const t=ka<=6?4:ka<=9?5:6;let n;if(ka<=3)n=Wt((vp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Wt(bo.filter(r=>r!==e&&r.cont===e.cont));if(ka>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Wt(bo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Wt(bo.filter(o=>o!==e&&!n.includes(o))))),JA(Wt([e,...n.slice(0,t-1)]))}function NZ(e){const t=p7(e),[n,o,r,s]=t.vb;M7=t.vb;let i;if(Fe)i=yZ(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ie(a);const c=document.createElementNS(zA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(zA,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function QZ(e){const t=L("cshape");ie(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(b7[e.fr]??"")}`,t.appendChild(n)}function jZ(e){const t=L("cshape");ie(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function GZ(e,t){Rd.oublier(),Fd.oublier(),t==="drapeau"?QZ(e):t==="capitale"?jZ(e):NZ(e)}function C7(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=z0<RM.length?"":"hidden")}function Ap(){if(hn=!1,ps=0,z0=0,ka++,Fe)fn=_Z();else do fn=RB(bo);while(bo.length>1&&fn.fr===VA);const e=fn;VA=e.fr;const t=TZ(e);if(RM=DZ(e,t),GZ(e,t),y7=performance.now(),ie(L("cclues")),A7(),Fe){$M(e.fr,!1),ji(),ie(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,wp(()=>{!Ir&&Fe&&!hn&&o.focus()},60)}else UZ();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),C7(),L("cnextBtn").textContent="Suivant",Jm()}function k7(){if(!(ps>=4)){for(ps++,A7();z0<ps;)OZ(z0),z0++;C7()}}function zZ(e,t){if(!hn){if(e===fn){hn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Cp(!0,BM[ps]);return}t.classList.add("wrong"),t.disabled=!0,Yl--,Jm(),Yl<=0||ps>=4?(hn=!0,Cp(!1,0)):k7()}}function Cp(e,t){if(!fn)return;const n=fn,o=e?0:Math.max(Rd.retourRestant(),Fd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(wt.reconnaitre("carte",n.fr),wt.mesurer("carte",Math.round(performance.now()-y7))),!Fe&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&$M(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(f0++,r=t*Ki(f0)):f0=0,Hl+=r,Jm(),e?mc({scoreEl:L("cHudTotal"),scoreValue:Hl,gain:r,host:Db(),combo:Fe?0:f0,perfect:!0}):pc(Db()),Fe){tc.push(e),v7(),ko=ys(tc),wp(()=>{Ir||(ko?Wm():Ap())},o+(e?Ul:ks));return}if(e){wp(()=>{Ir||Ap()},o+Ul);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(wU);const s=L("cgain");ie(s),s.className="pts",Yl<=0&&(ko=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function Wm(){FM.stop(),x7(),Fe||L("cresult").classList.remove("show");const e=Fe&&!H.ecoule&&hu(tc);dc("cOver",e),Fe?(H.report(e),L("cOverScore").textContent=`${tc.filter(Boolean).length} / ${Ji}`,ie(L("cOverSub"))):(L("cOverScore").textContent=`Total ${Hl} points`,L("cOverSub").textContent=`${ka} pays affrontés`),L("cOver").classList.add("show")}function Bb(){Fe=H.active,tc=[],Ir=!1,Yl=Fe?Ot:3,Hl=0,ka=0,ko=!1,f0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Fe),L("cTotalWrap").style.display=Fe?"none":"",ji();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ie(L("cmask")),v7(),Td(Db(),0),Ap(),FM.start(Fe)}function L7(){return Promise.all([h7(),IP()]).then(([e,t])=>{bo.length||(bo=e,vp=pZ(e),b7=t)})}function E7(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",bo.length){Bb();return}const e=++Tb;Fe=H.active,tc=[],fn=null,ko=!1,Ir=!1,hn=!0,L7().then(()=>{e===Tb&&!Ir&&!ko&&Bb()},()=>{})}function VZ(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function JZ(){hn=!0,Ir=!0,Tb++,ji(),Qm(L("csug"),!0),Rd.oublier(),Fd.oublier(),FM.stop(),x7(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let WA=!1;function WZ(){if(WA)return;WA=!0;const e=L("canswer");e.addEventListener("input",qZ),OP(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),_o+=t.key==="ArrowDown"?1:-1,_o<0&&(_o=ss.length-1),_o>=ss.length&&(_o=0),e.value=ss[_o].fr,w7();return}if(t.key==="Escape"){ji(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Ir||hn))){if(o&&_o>=0){const r=ss[_o];e.value=r.fr,Vu(r.fr);return}Vu(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=ss[Number(n.dataset.i)];o&&(e.value=o.fr,Vu(o.fr))}),L("cgo").addEventListener("click",()=>{Fe&&Vu(e.value)}),L("cmoreBtn").addEventListener("click",()=>{hn||k7()}),L("cnextBtn").addEventListener("click",()=>{ko?Wm():Ap()}),gc("cOverAgain",Bb),L("cGoBtn").addEventListener("click",E7),cr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Fe||Ir||hn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Vu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function HZ(){if(!(!Fe||ko)){if(!fn){ko=!0,Wm();return}hn||IM(!1)}}function YZ(){!Fe||ko||!fn||hn||IM(!0)}const XZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:VZ,stop:JZ,begin:E7,passer:HZ,reussir:YZ},V0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],S7=e=>`var(${e.jeton})`,P7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];P7.map(e=>e.tries);const T7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],KZ=75e3;let d0=0,kp=0,Lp=0,qt=3,Gi=5,_a=6,Rb=!1,Ep=[],Wo=[],Kn=[],On=!1,Xl=0,Hm=!1,Fn=0,Sp=3,Ss=!1,It=!1,Oa=!1;const HA=e=>Ie()*e|0,Ym=Dd({fillId:"ktimeFill",duration:KZ,onExpire:()=>{!It||Ss||(On=!0,Oa=!1,Ss=!0,pc(tr("#code .g-hud")),qM(),OM())}});function qM(){const e=D("kRemain");if(!e)return;if(!It){e.style.display="none",e.textContent="";return}const t=ac(Ss?[Oa]:[],1);e.textContent=cc(t),e.style.display="",H.showDiamonds(t)}function Fb(){L("kHudTotal").textContent=String(Xl),L("ktotal").textContent=String(Xl);const e=D("kHudTotalWrap"),t=D("kLives");if(It){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Fs("kLives",Sp,3)}function ZZ(){if(Rb)return Array.from({length:qt},()=>HA(Gi));const e=Array.from({length:Gi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=HA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,qt)}function eee(e){let t=0;const n=new Array(V0.length).fill(0),o=new Array(V0.length).fill(0);for(let s=0;s<qt;s++)e[s]===Ep[s]?t++:(n[Ep[s]]++,o[e[s]]++);let r=0;for(let s=0;s<V0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function _f(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=V0[e];n.style.backgroundColor=S7(o),n.setAttribute("aria-label",o.name)}return n}function tee(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<qt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function nee(){return qt<=3?38:qt===4?36:qt===5?34:30}function oee(){return qt<=4?10:9}function YA(e){for(let t=0;t<qt;t++){const n=Kn[t],o=n!=null?_f(n):_f(-1,"slot");t===Fn&&o.classList.add("sel"),o.addEventListener("click",()=>{On||(Fn=t,$d())}),e.appendChild(o)}}function $d(){const e=L("kboard");ie(e),It?(e.style.setProperty("--kpeg",`${nee()}px`),e.style.setProperty("--kgap",`${oee()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(_a)),t.style.setProperty("--k-long",String(qt)),t.style.setProperty("--k-couleurs",String(Gi));for(let o=0;o<_a;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Wo.length){const a=Wo[o];r.classList.add("done");for(const c of a.g)i.appendChild(_f(c));r.appendChild(i),r.appendChild(tee(a.fb.ex,a.fb.co))}else if(o===Wo.length&&!On)r.classList.add("active"),YA(i),r.appendChild(i);else{for(let a=0;a<qt;a++)i.appendChild(_f(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ie(n),!On&&Wo.length<_a){const o=document.createElement("div");o.className="k-pegs",YA(o),n.appendChild(o)}L("kokBtn").disabled=On||Kn.includes(null)||Kn.length!==qt}function ree(){const e=L("kpalette");ie(e);for(let t=0;t<Gi;t++){const n=V0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=S7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>D7(t)),e.appendChild(o)}}function XA(){for(let e=0;e<qt;e++)if(Kn[e]==null)return e;return-1}function D7(e){if(On||e>=Gi||((Fn<0||Fn>=qt)&&(Fn=XA()),Fn<0))return;Kn[Fn]=e;const t=XA();t>=0&&(Fn=t),$d()}function KA(){if(!On){if(Kn[Fn]!=null)Kn[Fn]=null;else for(let e=Fn-1;e>=0;e--)if(Kn[e]!=null){Kn[e]=null,Fn=e;break}$d()}}function ZA(){if(On||Kn.includes(null))return;const e=Kn.map(o=>o),t=eee(e);Wo.push({g:e,fb:t});const n=t.ex===qt;Kn=new Array(qt).fill(null),Fn=0,(n||Wo.length>=_a)&&_M(n),$d()}function B7(){const e=It?P7[Math.min(4,Math.max(0,H.level-1))]:T7[kp];qt=e.len,Gi=e.colors,_a=e.tries,Rb=e.repeats,!It&&Lp>0&&(_a=Math.max(7,_a-Lp)),Ep=ZZ(),Wo=[],Kn=new Array(qt).fill(null),Fn=0,On=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ie(t),!It){const n=document.createElement("b");n.textContent=String(qt);const o=document.createElement("b");o.textContent=String(Gi),t.append(n," cases · ",o,Rb?" couleurs · répétitions":" couleurs · sans répétition")}ree(),$d(),Ym.start(It)}function _M(e){Ym.stop(),On=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,Ot),e&&wt.mesurer("code",Wo.length),It||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(Wo.length-1)*120):0;e?(d0++,t*=It?1:Ki(d0)):d0=0,Xl+=t,Fb();const n=tr("#code .g-hud");if(e?mc({scoreEl:L("kHudTotal"),scoreValue:Xl,gain:t,host:n,combo:It?0:d0,perfect:!0}):pc(n),It){Oa=e,Ss=!0,qM(),OM();return}L("kverdict").textContent=e?`résolu en ${Wo.length} essai${Wo.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ie(o);for(const s of Ep)o.appendChild(_f(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Sp--,Fb()),e&&(kp<T7.length-1?kp++:Lp++),Sp<=0&&(Ss=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function OM(){Ym.stop(),It||L("kresult").classList.remove("show"),dc("kOver",Oa),It?(H.report(Oa),L("kOverScore").textContent=`${Oa?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${Xl} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function R7(){It=H.active,Oa=!1,kp=0,Lp=0,Xl=0,Sp=3,Ss=!1,Hm=!0,d0=0,L("kPlayArea").classList.toggle("kdefi",It),L("kOver").classList.remove("show"),Td(tr("#code .g-hud"),0),qM(),Fb(),B7()}function F7(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",R7(),L("kTotalWrap").style.display=It?"none":""}function see(){Hm=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function iee(){Hm=!1,On=!0,Ym.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let e6=!1;function aee(){e6||(e6=!0,L("keraseBtn").addEventListener("click",KA),L("kokBtn").addEventListener("click",ZA),L("knextBtn").addEventListener("click",()=>{Ss?OM():B7()}),gc("kOverAgain",R7),L("kGoBtn").addEventListener("click",F7),cr(e=>!Hm||On?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Gi?(D7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),KA(),!0):e.key==="Enter"?(ZA(),!0):!1,{section:"code"}))}function cee(){!It||On||Ss||_M(!1)}function lee(){!It||On||Ss||_M(!0)}const uee={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:see,stop:iee,begin:F7,passer:cee,reussir:lee},fee=["+","−","×","÷"],dee=3,cg=["calcul","voles","symboles"],UM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],hee=UM.length;function Xm(e){return UM[$7(e)-1]}function $7(e){return Math.min(hee,Math.max(1,Math.floor(e)||1))}function pee(e,t="calcul"){const n=Xm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function mee(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const I7=Math.max(...UM.map(e=>String(mee(e)).length));function js(e,t){return Fo(Math.min(e,t),Math.max(e,t))}function $b(e,t){const n=Xm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=js(o,n.addMax-o),s=js(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=js(Math.min(2*o,n.addMax),n.addMax),s=js(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=js(n.tableMin,n.tableMax),s=js(n.multMin,n.multMax);return Fo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=js(n.tableMin,n.tableMax),s=js(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function q7(){let e=[];return()=>(e.length===0&&(e=Wt(fee)),e.pop())}function gee(e){return`${e.a} ${e.op} ${e.b}`}const yee=400,bee=200;function _7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const lg=e=>String(e).split("").map(Number);function xee(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(_7(l,t,f)===d&&++o>1)return o}return o}function t6(e,t){const n=t.map((o,r)=>[e,r]);return Wt(n).slice(0,Math.max(1,t.length-1))}function n6(e,t){const n=[lg(e.a),lg(e.b),lg(e.answer)],o=[t6(0,n[0]),t6(1,n[1])],r=Wt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),xee(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function vee(e,t){const n=Xm(e).trous;for(let o=0;o<yee;o++){const r=o<bee?n:Fo(1,n),s=n6($b(e,t),r);if(s)return s}for(;;){const o=n6($b(e,t),1);if(o)return o}}function Mee(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const O7=["rond","triangle","carre","etoile"],o6=["+","−","×"],r6=999,wee=400;function s6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=_7(n,o,t[e.symboles[r+1]])}),n}function Aee(e,t,n){const o=Array.from({length:e},()=>Fo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Fo(0,2)]];for(let b=1;b<e;b++){const M=Fo(0,b-1),x=o6[Fo(0,2)],A=Fo(0,1)?[b,M]:[M,b],w=s6({symboles:A,ops:[x]},o);if(!(w>=1)||w>r6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Fo(0,f.length-1)],p=o6.filter(b=>!a(d,h,b)),m=p[Fo(0,p.length-1)],g={symboles:Fo(0,1)?[d,h]:[h,d],ops:[m]},y=s6(g,o);return!(y>=0)||y>r6?null:{valeurs:o,formes:Wt(O7).slice(0,e),indices:i,question:g,reponse:y}}function Cee(e){const t=Xm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,O7.length);r>=2;r--)for(let s=0;s<wee;s++){const i=Aee(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const kee={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function Lee(e){const t=o=>o.symboles.map((r,s)=>kee[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function Eee(e,t,n){switch(e){case"calcul":{const o=$b(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=vee(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=Cee(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function See(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function NM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function Pee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Tee(e){switch(e.epreuve){case"calcul":return gee(e.calcul);case"voles":return Mee(e.voles);case"symboles":return Lee(e.symboles)}}const Dee=" ";function Dr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Of(e,t,n=!1){const o=Dr(e||Dee,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function U7(e,t,n){const o=n?Of(e.reponse,n,!0):Of(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(N7)),o}const N7=I7,Ju="http://www.w3.org/2000/svg";function Q7(e){const t=document.createElementNS(Ju,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Ju,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Ju,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Ju,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Ju,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function j7(e){const t=Dr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Bee(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=j7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Of(String(a),n));else{const f=t[l];r.append(Of(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Dr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Dr(" = ","co-op"))}),r}function i6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(Q7(e.formes[o]));const s=t.ops[r];s&&n.append(Dr(s,"co-op"))}),n}function Ree(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(i6(o,a),Dr("=","co-op"),Dr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(U7(e,t,n)),r.append(i6(o,o.question),Dr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(Q7(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function Fee(e,t,n,o){switch(ie(e),t.epreuve){case"calcul":{const r=t.calcul,s=j7(`${r.a}${r.b}`.length+6+N7);s.append(String(r.a),Dr(` ${r.op} `,"co-op"),String(r.b),Dr(" = ","co-op"),U7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Bee(t.voles,n,o));return;case"symboles":e.appendChild(Ree(t,n,o))}}function $ee(e,t,n){if(ie(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Of(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const Iee=120,a6=700,qee=75e3;let h0=0,Vt=!1,nc=1,Km=0,Uf=3,Nt=!1,oc=[],Ib=0,rt=null,ir=!1,Zm=null,qb=0,G7=q7(),Cr="",_b=0,QM=0;const Pp=new Set;function e2(e,t){const n=setTimeout(()=>{Pp.delete(n),e()},t);return Pp.add(n),n}function Id(){for(const e of Pp)clearTimeout(e);Pp.clear(),Pi=null,p0=null}const t2=Dd({duration:qee,onExpire:()=>{Vt&&qd(!1)}});function Nf(){return L("co_frame")}function z7(){Nf().classList.remove("on")}function jM(){if(!rt)return;const e=Nf();Fee(e,rt,Cr,Zm),e.setAttribute("aria-label",Tee(rt)),e.classList.add("on")}function V7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function J7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Pi=null,p0=null,W7=0,H7=0,GM=0;function Y7(e,t=e){Nt||(J7(e,!1,t>0?e/t:1),Pi&&clearTimeout(Pi),W7=t,H7=Date.now()+e,Pi=e2(()=>{Vt&&qd(!1)},e))}function _ee(){Pi&&(clearTimeout(Pi),GM=Math.max(0,H7-Date.now())),Pi=null}const Oee=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Uee(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ie(e);for(const t of Oee){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Ob(t)),e.appendChild(n)}Tp("")}function Tp(e){Cr=e,$ee(L("co_entry"),Vt?rt:null,e),rt&&Nf().classList.contains("on")&&jM()}function Ob(e){if(!(!Vt||ir||!rt)){if(QM=performance.now(),e==="⏎"){NM(rt,Cr)&&zM();return}if(e==="⌫")Tp(Cr.slice(0,-1));else if(Cr.length<See(rt,I7))Tp(Cr+e);else return;Nee()}}function Nee(){if(p0&&clearTimeout(p0),p0=null,!rt||!NM(rt,Cr)){!Pi&&!Nt&&Vt&&!ir&&Y7(Math.max(GM,1),W7);return}_ee(),J7(a6,!0),p0=e2(zM,a6)}function zM(){!Vt||ir||!rt||qd(Pee(rt,Cr))}function VM(e){L("co_ask").textContent=e}function Qee(){const e=D("co_remain");if(!e)return;if(!Nt){e.style.display="none";return}const t=ac(oc);e.textContent=cc(t),e.style.display="",H.showDiamonds(t)}function JM(){Fs("co_lives",Uf,Nt?Ot:3),Qee()}function X7(){if(!Vt)return;Id();const e=cg[Nt?Math.min(oc.length,cg.length-1):qb%cg.length];qb++;const t=Eee(e??"calcul",nc,G7);rt=null,ir=!1,Zm=null,z7(),VM(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),Nt||V7(),e2(()=>jee(t),Iee)}function jee(e){Vt&&(rt=e,_b=performance.now(),QM=_b,GM=0,Uee(),jM(),Y7(pee(nc,e.epreuve)))}function Gee(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&rt&&(t.textContent=`${Cr||"—"} → ${rt.reponse}`)}function qd(e){if(!(!Vt||ir)){ir=!0,Id(),V7(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&wt.mesurer("compte",Math.round(QM-_b)),rt&&(Zm=e?"juste":"faux",Gee(e),jM());for(const t of oo("#co_keys .co-key"))t.style.pointerEvents="none";if(VM(""),e){h0++;const t=nc*(Nt?1:Ki(h0));Km+=t,Nt||Ib++,mc({gain:t,anchor:L("co_stage"),combo:h0,perfect:!0})}else h0=0,Uf--;Nt&&oc.push(e),JM(),Nt||(nc=$7(1+Math.floor(Ib/dee))),e2(()=>{if(!Vt)return;(Nt?ys(oc)||H.ecoule:Uf<=0)?zee():X7()},e?Ul:ks)}}function zee(){Vt=!1,t2.stop(),Id(),Nt||L("co_zone").classList.remove("show");const e=Nt&&!H.ecoule&&hu(oc);dc("co_result",e),Nt?(H.report(e),L("co_finalScore").textContent=`${oc.filter(Boolean).length} / ${Ji}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${Km}`,L("co_finalLevel").textContent=`Niveau ${nc}`),L("co_result").classList.add("show")}function K7(){z7(),ie(Nf()),Nf().removeAttribute("aria-label"),VM(""),Tp(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ie(L("co_keys"))}function Ub(){Nt=H.active,oc=[],Ib=0,nc=Nt?H.level:1,Km=0,Uf=Nt?Ot:3,Vt=!0,h0=0,rt=null,ir=!1,Zm=null,qb=0,G7=q7(),K7(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),JM(),t2.start(Nt),X7()}function Vee(){Vt=!1,t2.stop(),Id(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),K7(),nc=1,Km=0,Uf=3,JM()}function Jee(){Vt=!1,t2.stop(),Id(),L("co_result").classList.remove("show")}let c6=!1;function Wee(){c6||(c6=!0,L("co_goBtn").addEventListener("click",Ub),gc("co_againBtn",Ub),cr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Vt&&!ir&&rt&&NM(rt,Cr)?(e.preventDefault(),zM(),!0):!1:!Vt||ir||!rt?!1:e.key==="Backspace"?(e.preventDefault(),Ob("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Ob(e.key),!0):!1,{section:"compte"}))}function Hee(){!Vt||ir||!rt||qd(!1)}function Yee(){!Vt||ir||!rt||qd(!0)}const Xee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:Vee,stop:Jee,begin:Ub,passer:Hee,reussir:Yee},Kee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Zee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,ete=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,tte=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,nte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",ote=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,rte=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,ste=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,ite=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,ate="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",cte=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,lte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",ute=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,fte=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,dte=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,hte=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,pte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",mte=""+new URL("ori-rvMasorS.svg",import.meta.url).href,gte=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,yte=""+new URL("per-C3XGuirF.svg",import.meta.url).href,bte=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,xte=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,vte=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,Mte=""+new URL("uma-CazFfclM.svg",import.meta.url).href,wte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Ate=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Cte=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,kte=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Lte=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Ete=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Ste=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Pte=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Tte=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Dte=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Bte=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Rte=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Fte=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,$te=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Ite=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,qte=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,_te=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Ote=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Ute=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Nte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Qte=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,jte=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Gte=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,zte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Vte=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Jte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Wte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Hte=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Yte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Xte=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Kte=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Zte=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,ene=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,tne=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,nne=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,one=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,rne=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,sne=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,ine=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,ane=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,cne=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,lne=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,une=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,fne=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,dne=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,hne=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,pne=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,mne=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,gne=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,yne=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,bne=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,xne=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,vne=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Mne=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,wne=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Ane=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Cne=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,kne=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Lne=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Ene=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Sne=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Pne=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Tne=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Dne=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Bne=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Rne=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Fne=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,$ne=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Ine=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,qne=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,_ne=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,One=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Une=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Nne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Qne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,jne=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Gne=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,zne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Vne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Jne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Wne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Hne=Object.assign({"../assets/constellations/and.svg":Kee,"../assets/constellations/aql.svg":Zee,"../assets/constellations/aur.svg":ete,"../assets/constellations/boo.svg":tte,"../assets/constellations/cas.svg":nte,"../assets/constellations/cep.svg":ote,"../assets/constellations/cma.svg":rte,"../assets/constellations/crb.svg":ste,"../assets/constellations/cru.svg":ite,"../assets/constellations/crv.svg":ate,"../assets/constellations/cyg.svg":cte,"../assets/constellations/del.svg":lte,"../assets/constellations/dra.svg":ute,"../assets/constellations/gem.svg":fte,"../assets/constellations/her.svg":dte,"../assets/constellations/leo.svg":hte,"../assets/constellations/lyr.svg":pte,"../assets/constellations/ori.svg":mte,"../assets/constellations/peg.svg":gte,"../assets/constellations/per.svg":yte,"../assets/constellations/sco.svg":bte,"../assets/constellations/sgr.svg":xte,"../assets/constellations/tau.svg":vte,"../assets/constellations/uma.svg":Mte,"../assets/constellations/umi.svg":wte,"../assets/monuments/aboussimbel.webp":Ate,"../assets/monuments/alhambra.webp":Cte,"../assets/monuments/angkor.webp":kte,"../assets/monuments/arc.webp":Lte,"../assets/monuments/basile.webp":Ete,"../assets/monuments/bigben.webp":Ste,"../assets/monuments/borobudur.webp":Pte,"../assets/monuments/brandebourg.webp":Tte,"../assets/monuments/carcassonne.webp":Dte,"../assets/monuments/chambord.webp":Bte,"../assets/monuments/chichen.webp":Rte,"../assets/monuments/citeinterdite.webp":Fte,"../assets/monuments/colisee.webp":$te,"../assets/monuments/djenne.webp":Ite,"../assets/monuments/eiffel.webp":qte,"../assets/monuments/gizeh.webp":_te,"../assets/monuments/goldengate.webp":Ote,"../assets/monuments/himeji.webp":Ute,"../assets/monuments/liberte.webp":Nte,"../assets/monuments/machupicchu.webp":Qte,"../assets/monuments/moais.webp":jte,"../assets/monuments/msm.webp":Gte,"../assets/monuments/muraille.webp":zte,"../assets/monuments/neuschwanstein.webp":Vte,"../assets/monuments/notredame.webp":Jte,"../assets/monuments/pantheon.webp":Wte,"../assets/monuments/parthenon.webp":Hte,"../assets/monuments/persepolis.webp":Yte,"../assets/monuments/petra.webp":Xte,"../assets/monuments/pise.webp":Kte,"../assets/monuments/pontcharles.webp":Zte,"../assets/monuments/pontdugard.webp":ene,"../assets/monuments/potala.webp":tne,"../assets/monuments/sagrada.webp":nne,"../assets/monuments/saintesophie.webp":one,"../assets/monuments/shwedagon.webp":rne,"../assets/monuments/stonehenge.webp":sne,"../assets/monuments/tajmahal.webp":ine,"../assets/monuments/templeduciel.webp":ane,"../assets/monuments/towerbridge.webp":cne,"../assets/portraits/bach.webp":lne,"../assets/portraits/balzac.webp":une,"../assets/portraits/baudelaire.webp":fne,"../assets/portraits/beethoven.webp":dne,"../assets/portraits/berlioz.webp":hne,"../assets/portraits/bernhardt.webp":pne,"../assets/portraits/catherine2.webp":mne,"../assets/portraits/chopin.webp":gne,"../assets/portraits/curie.webp":yne,"../assets/portraits/darwin.webp":bne,"../assets/portraits/dumas.webp":xne,"../assets/portraits/eiffel.webp":vne,"../assets/portraits/einstein.webp":Mne,"../assets/portraits/elisabeth1.webp":wne,"../assets/portraits/freud.webp":Ane,"../assets/portraits/galilee.webp":Cne,"../assets/portraits/hugo.webp":kne,"../assets/portraits/lavoisier.webp":Lne,"../assets/portraits/lincoln.webp":Ene,"../assets/portraits/liszt.webp":Sne,"../assets/portraits/louis14.webp":Pne,"../assets/portraits/lovelace.webp":Tne,"../assets/portraits/marie-antoinette.webp":Dne,"../assets/portraits/marx.webp":Bne,"../assets/portraits/mendeleiev.webp":Rne,"../assets/portraits/mozart.webp":Fne,"../assets/portraits/napoleon.webp":$ne,"../assets/portraits/newton.webp":Ine,"../assets/portraits/nightingale.webp":qne,"../assets/portraits/pasteur.webp":_ne,"../assets/portraits/rembrandt.webp":One,"../assets/portraits/rousseau.webp":Une,"../assets/portraits/sand.webp":Nne,"../assets/portraits/shakespeare.webp":Qne,"../assets/portraits/sissi.webp":jne,"../assets/portraits/tesla.webp":Gne,"../assets/portraits/tolstoi.webp":zne,"../assets/portraits/van-gogh.webp":Vne,"../assets/portraits/verne.webp":Jne,"../assets/portraits/voltaire.webp":Wne}),Yne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Xne=(()=>{const e={};for(const[t,n]of Object.entries(Hne)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Kne(e){const t=Yne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Zne(e){const t=Kne(e);return t?Xne[t]??null:null}function eoe(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const Z7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function toe(e,t,n=Z7){const o=noe(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return f1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return f1("pansophie",a.length?a:i,c=>c.id)}function noe(){const e=new URLSearchParams(location.search).get("famille");return Z7.find(t=>t.famille===e)?.famille??null}function ooe(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Ie()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const roe=3,soe=5,ioe=45e3;let _s=!1,qn=!1,Kl=1,_d=3,WM=0,m0=0,Zl=[],Nb=0,eu=null,rc=!1,Qb=null,eT=0;const Dp=new Set;function aoe(e,t){const n=setTimeout(()=>{Dp.delete(n),e()},t);Dp.add(n)}function Od(){for(const e of Dp)clearTimeout(e);Dp.clear()}const ku=Dd({duration:ioe,onExpire:()=>{_s&&!rc&&Ud(null)}});function coe(){const e=L("pa_remain");if(!qn){e.style.display="none";return}const t=ac(Zl);e.textContent=cc(t),e.style.display="",H.showDiamonds(t)}function HM(){Fs("pa_lives",_d,qn?Ot:3),coe()}function YM(){return oo("#pa_props .pa-prop")}function tT(e){const t=e?Zne(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=eoe(e.famille)}function nT(){if(!_s)return;Od();const e=toe(Kl,Qb);eu=e,Qb=e.famille,rc=!1,L("pa_question").textContent=e.question,tT(e);const t=L("pa_props");ie(t),ooe(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Ud(r)),t.append(r)}),eT=performance.now(),ku.resume()}function Ud(e){if(!_s||rc||!eu)return;rc=!0,ku.pause();const t=eu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of YM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&wt.mesurer("pansophie",Math.round(performance.now()-eT)),n){m0++;const r=Kl*(qn?1:Ki(m0));WM+=r,qn||Nb++,mc({gain:r,anchor:L("pa_lecture"),combo:m0,perfect:!0})}else m0=0,_d--;qn&&Zl.push(n),HM(),qn||(Kl=Math.min(soe,1+Math.floor(Nb/roe))),aoe(loe,n?Ul:ks)}function loe(){if(!_s||!rc)return;(qn?ys(Zl)||H.ecoule:_d<=0)?uoe():nT()}function uoe(){_s=!1,ku.stop(),Od();const e=qn&&!H.ecoule&&hu(Zl);dc("pa_result",e),qn?(H.report(e),L("pa_finalScore").textContent=`${Zl.filter(Boolean).length} / ${Ji}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${WM}`,L("pa_finalLevel").textContent=`Niveau ${Kl}`),L("pa_result").classList.add("show")}function oT(){L("pa_question").textContent="",ie(L("pa_props")),tT(null)}function jb(){Od(),qn=H.active,Kl=qn?H.level:1,_d=qn?Ot:3,WM=0,m0=0,Zl=[],Nb=0,eu=null,rc=!1,Qb=null,_s=!0,oT(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),HM(),ku.start(qn),nT()}function foe(){_s=!1,ku.stop(),Od(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),oT(),Kl=1,_d=3,qn=!1,HM()}function doe(){_s=!1,ku.stop(),Od(),L("pa_result").classList.remove("show")}function hoe(){Ud(null)}function poe(){if(!eu)return;const e=YM().find(t=>t.textContent===eu?.bonne)??null;e&&Ud(e)}let l6=!1;function moe(){l6||(l6=!0,L("pa_goBtn").addEventListener("click",jb),gc("pa_againBtn",jb),cr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!_s||rc||!/^[1-4]$/.test(e.key))return!1;const t=YM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Ud(t),!0):!1},{section:"pansophie"}))}const goe={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:foe,stop:doe,begin:jb,passer:hoe,reussir:poe},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},yoe=-Math.SQRT1_2,boe=-Math.SQRT1_2,g0=Ce.vitesse*Ce.duree+1;function xoe(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<g0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=g0){g=g0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(g0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function rT(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=xoe(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function voe(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function sT(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function iT(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function aT(e,t){const n=sT(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of iT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>g0)continue;const l=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function Moe(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of aT(e,t)){for(let m=0;m<r;m++)c[m]=voe(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*yoe+y.uy*boe;if(x*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function woe(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of aT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function Aoe(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Coe(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ce.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,k,P)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=k,g[w]=P},b=(w,C,E,k)=>y(w,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const Wu=1e3/240;function koe(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Wu),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of iT(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(Ce.decroit,C),k=w.delai+C*w.ecart;for(const P of e.rais)for(const T of P.bords){const S=k+T.s/Ce.vitesse;if(S>=Ce.duree)break;const F=Math.round(S/Wu)*o,$=t.indice(T),R=E*sT(S)*Math.pow(a,T.b);for(let I=-l;I<=l;I++){const B=F+($+I+o)%o;i[B]=i[B]+R*f[I+l]}}}const d=Wu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let T=0;T<o;T++){const S=y[T],F=(y[(T+o-1)%o]-2*S+y[(T+1)%o])/(r*r);b[T]=(2*S-g[T]*(1-m)+d*d*(h*F-p*p*S))/(1+m)+i[(w-1)*o+T]*d}const C=Math.min(1,Math.max(0,(Ce.duree-w*Wu)/n.fin)),E=C*C*(3-2*C),k=w%2===0;for(let T=0;T<o;T++){const S=b[T]*E;Math.abs(S)>A&&(A=Math.abs(S)),k&&(x[w/2*o+T]=S)}const P=g;g=y,y=b,b=P}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:Wu*2,lignes:M,table:x}}function Loe(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let J0=0,Zh=!1;function cT(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function XM(){Zh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function lT(){J0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(J0),J0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),XM()}function uT(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let xh=null;function fT(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(xh?.cle===i)return xh;const a=Coe(e,r,s);return xh={cle:i,contour:a,ondulation:koe(n??rT(e),a)},xh}function Eoe(){if(cT())return;const e=uT();e&&fT(e.scene,e.cadre)}function Soe(){if(lT(),cT())return!1;const e=uT();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=rT(e.scene),{contour:p,ondulation:m}=fT(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Zh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let $=0;$<p.n;$++){const R=g[$],I=p.x[$]+p.nx[$]*R,B=p.y[$]+p.ny[$]*R;$===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},P=new Map,T=($,R,I,B,O,U,J)=>{if(I<.004)return;const j=Math.min(1,Math.round(I*48)/48);if(j<=0)return;const Y=`${$?1:0}|${R.toFixed(2)}|${j}`;let X=P.get(Y);X||(X={papier:$,w:R,a:j,pts:[]},P.set(Y,X)),X.pts.push(B,O,U,J)},S=performance.now(),F=()=>{const $=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),$>=Ce.duree){J0=0,n.classList.remove("sur-echo"),XM();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),Zh&&(Loe(m,$,g),k(),d.clip()),P.clear(),Moe(h,$,T),d.lineCap="butt",d.lineJoin="round";for(const Y of P.values()){d.strokeStyle=Y.papier?xn(C,Y.a):xn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const X=Y.pts;let ve=NaN,z=NaN;for(let N=0;N<X.length;N+=4)(X[N]!==ve||X[N+1]!==z)&&d.moveTo(X[N],X[N+1]),ve=X[N+2],z=X[N+3],d.lineTo(ve,z);d.stroke()}d.restore(),Zh&&(k(),d.strokeStyle=xn(A,1),d.lineWidth=w,d.stroke());const R=n.getBoundingClientRect(),I=R.width/s.width||1,B=(R.left+R.width/2-r.left)*c-l,O=(R.top+R.height/2-r.top)*c-f,U=(R.width-M*I)/2*c,J=woe(h,$),j=Ce.contour;d.beginPath();for(let Y=0;Y<=j;Y++){const X=-Math.PI+2*Math.PI*Y/j,ve=U-Aoe(J,X)*I;Y===0?d.moveTo(B+ve*Math.cos(X),O+ve*Math.sin(X)):d.lineTo(B+ve*Math.cos(X),O+ve*Math.sin(X))}d.closePath(),d.strokeStyle=xn(b,1),d.lineWidth=M*I*c,d.stroke(),J0=requestAnimationFrame(F)};return F(),!0}const Poe=[[2e3,3200],[3400,5e3],[5200,6800]],u6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Bp="A",Ps=0,Br="idle";function qr(e){Br=e,L("pstage").dataset.phase=e}let f6=0,tu=3,ms=0,Qt=!1,y0=1,ia=0,e1=0,sc=[],Gb=[];const Rp=new Set;function KM(e,t){const n=setTimeout(()=>{Rp.delete(n),e()},t);Rp.add(n)}let t1=null;function dT(e,t){ZM(),t1=setInterval(e,t)}function ZM(){t1!==null&&(clearInterval(t1),t1=null)}function Os(){for(const e of Rp)clearTimeout(e);Rp.clear(),ZM()}function Toe(){if(Qt){const e=u6[H.level-1]??u6[0],t=Gb[Math.min(Gb.length-1,ms)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ms<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ms<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Doe(){const e=D("pRemain");if(!e)return;if(!Qt){e.style.display="none",e.textContent="";return}const t=ac(sc);e.textContent=cc(t),e.style.display="",H.showDiamonds(t)}function e3(){L("pHudRounds").textContent=String(ms);const e=D("pHudRoundsWrap");e&&(e.style.display=Qt?"none":""),Fs("pLives",tu,Qt?Ot:3),Doe()}function hT(){Soe()||Na(L("pwave"),"go")}function Boe(){Na(L("psquare"),"pulse")}function kl(e){return(e/1e3).toFixed(2).replace(".",",")}function t3(){Os(),qr("countdown");const e=Toe();Bp=e.blind?"B":"A",y0=e.mul,ia=e.tol,Ps=e.lo+Math.floor(Ie()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Qt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),dT(()=>{t--,t>=1?(L("pnum").textContent=String(t),Eoe()):(ZM(),Roe())},Qt?1e3:760)}function Roe(){qr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Bp==="A"?kl(0):"",hT();const e=Date.now();Bp==="A"&&dT(()=>{const t=Date.now()-e;t<Ps&&(L("pnum").textContent=kl(t))},40),KM(Foe,Ps)}function Foe(){Os(),qr("wait"),Bp==="A"&&(L("pnum").textContent=kl(Ps)),Boe(),KM(()=>{L("pnum").textContent="",qr("ready")},600)}function d6(){if(Br==="ready")qr("running"),L("pnum").textContent="",hT(),f6=Date.now();else if(Br==="running")qr("result"),n3(Date.now()-f6);else return!1;return!0}function $oe(e,t){const n=L("prows");ie(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Ioe(e,t,n,o){const r=L("prows");ie(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${kl(Ps)} s · toi ${kl(n)} s · écart ${i}${kl(Math.abs(o))} s${a}`,r.append(s,c)}function n3(e){Os();const t=e-Ps,n=Math.abs(t)/Ps;let o,r="";if(ia>0){const i=Math.abs(t);i<=ia*.2?(o="Parfait",r="good"):i<=ia*.4?(o="Excellent",r="good"):i<=ia*.7?o="Bien":i<=ia?o="Presque":o="Loin"}else n<=.04*y0?(o="Parfait",r="good"):n<=.08*y0?(o="Excellent",r="good"):n<=.15*y0?o="Bien":n<=.25*y0?o="Presque":o="Loin";ms++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&wt.mesurer("parfait",Math.abs(t)),s?(e1++,mc({scoreEl:L("pHudRounds"),scoreValue:ms,host:L("pHud"),combo:Qt?0:e1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(e1=0,tu--,pc(L("pHud"))),Qt&&sc.push(s),e3(),Qt){const i=ia*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));$oe(s,a)}else Ioe(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Qt){KM(()=>{ys(sc)?pT():t3()},ks);return}L("pnextBtn").textContent=tu<=0?"Voir le score":"Suivant"}function pT(){Os(),XM(),Qt||L("presult").classList.remove("show");const e=Qt&&hu(sc);dc("pOver",e),Qt?(H.report(e),L("pOverScore").textContent=`${sc.filter(Boolean).length} / ${Ji}`):L("pOverScore").textContent=`${ms} instants saisis`,L("pOver").classList.add("show")}function qoe(){Os(),qr("idle"),tu=3,ms=0,sc=[],e3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function _oe(){Os(),lT(),qr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function zb(){Qt=H.active,sc=[],tu=Qt?Ot:3,ms=0,e1=0,Gb=Wt(Poe),L("parfait").classList.toggle("pdefi",Qt),e3(),t3()}let h6=!1;function Ooe(){h6||(h6=!0,L("pgoBtn").addEventListener("click",zb),L("pnextBtn").addEventListener("click",()=>{tu<=0?pT():t3()}),gc("pOverAgain",()=>{L("pOver").classList.remove("show"),zb()}),tr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||d6()&&e.preventDefault()}),cr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Br!=="ready"&&Br!=="running"?!1:(e.preventDefault(),d6(),!0),{section:"parfait",allowWhileTyping:!0}),xx(()=>{Br!=="idle"&&Os()}))}function Uoe(){!Qt||Br==="idle"||Br==="result"||(Os(),qr("result"),n3(Ps*3))}function Noe(){!Qt||Br==="idle"||Br==="result"||(Os(),qr("result"),n3(Ps))}const Qoe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:qoe,stop:_oe,begin:zb,passer:Uoe,reussir:Noe},joe=.995,Vb=e=>parseFloat(e)||0;function Fp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Fp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Fp(n,t))}return t}function Goe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Vb(t.borderTopWidth),{bas:o}=Fp(e,{haut:1/0,bas:n});return o>n?o-n+Vb(t.paddingBottom):0}function zoe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Vb(getComputedStyle(n).paddingBottom):0)}function Voe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Fp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Joe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=zoe(e),o=Goe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=joe)return;const s=Math.round(Voe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let p6=!1;function Woe(){if(p6)return;p6=!0;const e=oo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Joe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||wK(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Bn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},oa=1/240,m6=.25,Hoe=12;class mT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Bn.longueur*o/Bn.segments;this.reprendre(Array.from({length:Bn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>m6&&(this.t=t-m6);this.t+oa<=t;)this.t+=oa,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Bn.segments,i=Bn.longueur*n/s,a=Math.max(0,1-Bn.air*oa),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Bn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*oa*oa,f.y+=h+Bn.poids*n*oa*oa}for(let l=0;l<Hoe;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Gs=e=>Math.round(e*100)/100;function gT(e){if(e.length<2)return"";const t=e;let n=`M${Gs(t[0].x)} ${Gs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Gs(t[r].x)} ${Gs(t[r].y)} ${Gs(s.x)} ${Gs(s.y)}`}const o=t[t.length-1];return`${n}L${Gs(o.x)} ${Gs(o.y)}`}function Yoe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Bn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(gT(t))),e.beginPath(),e.arc(r.x,r.y,Bn.epais*Bn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const rl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},n1={tenu:0,souplesse:.5,suit:1.4},b0=[12,18.5],Xoe=12-2.6,fo={trait:1,tranche:.7,ecrit:.6},$p=new WeakSet,Jb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return $p.add(n),n},vh=([e,t])=>[24-e,t],o3=e=>{const t=[vh(e[0]),vh(e[1]),vh(e[2]),vh(e[3])];return $p.has(e)&&$p.add(t),t},Koe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],g6=[Koe,Jb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Jb([12,20.8],[12,16.2])],y6=[Jb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Ip=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],b6=[o3(Ip[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Zoe=[[12,20.8],[12,22.4]],ere=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],yT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},tre=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},bT=e=>e*e*(3-2*e),x6=e=>Math.max(0,Math.min(1,e));function ug(e,t){const n=[];for(const o of e){const r=$p.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(yT(o,s/r))}return t&&n.pop(),n}function xT(e){const t=x6(Math.abs(e-b0[0])/Xoe);return bT(x6((t-n1.tenu)/(1-n1.tenu)))**n1.souplesse}function vT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-b0[0],s=t-b0[1],i=Math.cos(o),a=Math.sin(o);return[b0[0]+r*i-s*a,b0[1]+r*a+s*i]}const fg=(e,t)=>vT(e,t*xT(e[0]));function nre(){const e=Ip[0],t=e[3],n=tre(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+rl.descente];return[r,[r[0],r[1]+rl.galbeCol],[t[0]+n[0]/o*rl.galbeEcrit,t[1]+n[1]/o*rl.galbeEcrit],t]}const MT=nre(),ore=o3(MT);function v6(e,t){const n=t*xT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(vT(yT(e,s),n*s**n1.suit))}return o}function wT(e,t){const n=(c,l,f=!1)=>({pts:ug(c,f).map(d=>fg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:ug(c.map(o3),f).map(d=>fg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:ug([c],!1).map(f=>fg(f,-t)),k:l,ferme:!1}),s=[n(g6,fo.trait,!0),o(g6,fo.trait,!0),...y6.map(c=>n([c],fo.tranche)),...y6.map(c=>o([c],fo.tranche)),...Ip.slice(1).map(c=>n([c],fo.ecrit)),...b6.slice(1).map(c=>r(c,fo.ecrit))],i=v6(MT,e),a=v6(ore,-t);return{pages:s,ecrits:[n([Ip[0]],fo.ecrit),r(b6[0],fo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function AT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*bT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const M6=e=>Math.round(e*1e3)/1e3;function is(e,t=!1){return"M"+e.map(n=>`${M6(n[0])} ${M6(n[1])}`).join("L")+(t?"Z":"")}const Yr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},w6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],A6=1.5*24/Yr.taille,C6=[12,22.4],rre=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,sre=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function k6(e,t=!1){const n={dy:0,aile:0,reflets:w6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Yr.soufflePeriode)*sre(0,.8,e);n.dy=-3*o,n.aile=Yr.pages*o;const r=e-Yr.premierReflet;if(r>=0){const s=r%Yr.periode;w6.forEach((i,a)=>{const c=(s-a*Yr.refletEcart)/Yr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+rre(c)*(i.a-i.de),long:Yr.refletLong*i.l})})}return n}let Wb=!1,L6=0,Mh=!1;const wh=new mT;let o1=null;function ire(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Yr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),are(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let E6=0;function are(e,t){if(t===E6)return;E6=t;const n=wT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",is(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",is(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",is(AT(i,A6,A6*fo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",is(n.gomme,!0))}function cre(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:C6[0]+a.x*o,y:C6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",gT(r)),s?.setAttribute("stroke-width",String(Bn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Bn.epais*Bn.noeud*o))}function lre(e){o1=e}function ure(e,t){if(e&&!Wb&&(L6=t,Mh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,o1&&!Mh?wh.reprendre(o1,{x:0,y:0},0):wh.pendre({x:0,y:0},0),o1=null),Wb=e,!e)return;const n=(t-L6)/1e3;ire(k6(n,Mh)),Mh||wh.avancer(n,o=>({x:0,y:k6(o).dy})),cre(wh.points())}function fre(){Wb=!1}const Zo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},CT="http://www.w3.org/2000/svg",dre="retour",Hu="RETOUR",ic=11,S6=1.3,hre=.2*11,pre=[3.7,13,22.1,32.1,42.5,52.5],mre=56.2,kT=e=>e*e*(3-2*e),P6=e=>1-(1-e)**3,sl=e=>Math.max(0,Math.min(1,e)),Hb=e=>e*Math.PI/180;function gre(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function yre(){return Math.min(Zo.largeur,Zo.largeur*(1-Math.cos(Hb(Zo.ouverture))))}function T6(e,t){const n=Zo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=ic+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*yre(),vy:a+n.fuiteY*n.hauteur}}function bre(e,t){const n=Zo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:ic};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:ic};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function xre(e,t,n,o){const r=Zo;if(o<0)return{x:e.lettres[t],y:ic,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=sl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-kT(sl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function x0(e){return{angle:Zo.ouverture,lettres:e.lettres.map(t=>({x:t,y:ic,sx:1,sy:1,opacite:1,dedans:!1}))}}function LT(e){return Math.max(...e.map((t,n)=>n*Zo.decalage+t.duree))}function vre(e){const t=Zo;return LT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Mre(e,t,n){const o=Zo,r=LT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return x0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>xre(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:ic,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-sl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*sl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=sl((n-a)/o.reouverture);return{angle:o.ouverture*P6(l),lettres:e.lettres.map(f=>({x:f,y:ic-o.revient*(1-P6(l)),sx:1,sy:1,opacite:kT(sl(l*1.4-.25)),dedans:!1}))}}function Do(e,t){const n=document.createElementNS(CT,e);return n.setAttribute("class",t),n}function zs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const wre=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Are(e){const t=Zo;ie(e),e.setAttribute("aria-label",dre);const n=document.createElementNS(CT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Do("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Do("rect","");o.append(s);const i=Do("rect","porte-embrasure"),a=Do("g","porte-lettres"),c=Do("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...Hu].map(P=>{const T=Do("text","porte-lettre");return T.textContent=P,T}),f=Do("path","porte-trait"),d=Do("path","porte-trait"),h=Do("circle","porte-poignee"),p=Do("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=pre,g=mre;function y(){const P=Do("text","porte-lettre porte-mesure");n.append(P);const T=F=>(P.textContent=F,P.getComputedTextLength?.()??0),S=T(Hu);if(S>0){const F=Number.parseFloat(getComputedStyle(P).letterSpacing),$=Number.isFinite(F)?F:hre;g=S-$,m=[...Hu].map((R,I)=>T(Hu.slice(0,I))+(T(Hu[I])-$)/2)}P.remove()}let b=T6(g,m),M=[],x=0;function A(){b=T6(g,m),M=b.lettres.map((S,F)=>bre(b,F)),x=vre(M);const P=t.perspective*t.largeur*Math.sin(Hb(t.ouverture)),T=b.yB+P+t.trait;zs(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*S6,height:T*S6})}function w(P){const{x0:T,xR:S,yT:F,yB:$}=b,R=Hb(P.angle),I=S-t.largeur*Math.cos(R),B=t.perspective*t.largeur*Math.sin(R),O=Math.max(0,Math.min(I,S)-T);zs(i,{x:T,y:F,width:O,height:t.hauteur}),zs(s,{x:T-30,y:F-3,width:O+30,height:t.hauteur+6}),zs(d,{d:`M${S} ${F}L${S} ${$}L${I} ${$+B}L${I} ${F-B}Z`}),zs(f,{d:gre(T,S,I,F,$)});const U=Math.abs(S-I)/t.largeur,J=.2,j=I+(S-I)*J,Y=F-B*(1-J),X=Y+($+B*(1-J)-Y)*t.poigneeY,ve=U>=.2;zs(h,{cx:j,cy:X,r:t.poigneeEpais*.75,opacity:ve?1:0}),zs(p,{x1:j,y1:X,x2:j+(Math.sign(S-I)||1)*t.poignee*U,y2:X,"stroke-width":t.poigneeEpais,opacity:ve?1:0}),l.forEach((z,N)=>{const K=P.lettres[N],Z=K.dedans?c:a;z.parentNode!==Z&&Z.append(z),zs(z,{transform:`translate(${K.x} ${K.y}) scale(${K.sx} ${K.sy})`,opacity:K.opacite})})}let C=0,E=!1;const k=Wi({step(){C+=1},draw(){const P=C*1e3/ro-t.premier,T=P<0?-1:P%t.periode,S=T<0||T>=x;S&&E||(E=S,w(S?x0(b):Mre(b,M,T)))}});return A(),w(x0(b)),{demarrer(){y(),A(),w(x0(b)),C=0,E=!0,!wre()&&!k.running&&k.start()},arreter(){k.stop(),w(x0(b))}}}const qp="http://www.w3.org/2000/svg",Qf=" ",gs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Cre={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},v0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Ti=!1,jf=null,nu="pixele",Zs=null,La="",r3=null,ET=()=>{};function le(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Yu(e,t,n){const o=document.createElementNS(qp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const _n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),zi=(e,t,n)=>`${_n(e)} ${e>1?n:t}`;function _p(e,t,n){const o=le("p","carnet-legende");return o.append(le("b","",t),n),e.append(o),o}const kre=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Lre(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),le("small","","min")),e.append(o,le("small","","s"))}const Ere=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Sre(){const e=le("div","carnet-vol"),t={duree:w0(TP),score:w0("zephyr"),distance:w0(PP)},n=wt.dernierVol;for(const[o,r]of kre){const s=t[o],i=le("div","carnet-vol-case");i.append(le("div","carnet-etq",r));const a=le("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Lre(a,s):o==="distance"?a.append(_n(s),le("small","","m")):a.textContent=_n(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=le("div",l?"carnet-suite battu":"carnet-suite"),d=le("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=le("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Ere(c):o==="distance"?`${_n(c)} m`:_n(c);f.append(d,le("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Qf}: ${p}`)),i.append(f)}e.append(i)}return e}function Pre(){const{n:e,nuls:t}=wt.vols;if(e===0)return null;const n=`sur${Qf}${_n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${_n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return le("div","carnet-nuls",o)}function ST(e,t,n=!1){const o=le("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=le("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(le("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&La&&(La="",Op()),s3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function PT(){const e=new Map(gr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:wt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Tre(e){if(e==="pixele"){const t=PT().titres.length;return["films",t>0?zi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=wt.reconnus("carte").length;return["pays",t>0?zi(t,"pays","pays"):"pays"]}return null}const Dre=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Bre(){const e=le("div","carnet-liste");for(const t of Sl){const n=wt.niveaux(t),o=le("div",t===nu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=le("button","carnet-jeu-nom",tb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===nu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${tb[t]}, ${zi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=le("span","carnet-jeu-tete");i.append(r);const a=Tre(t);a&&i.append(ST(a[0],a[1]));const c=le("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(le("i",Dre(l)));o.append(i,c),o.addEventListener("click",()=>$re(t)),e.append(o)}return e}function Rre(e,t){const{haut:n,rayon:o,bord:r}=v0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*v0.pas],c=document.createElementNS(qp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(Yu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(Yu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/v0.grains-.1}`}));else{const m=l.gagnes>0;c.append(Yu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Yu("circle","carnet-coeur",{cx:d,cy:h,r:v0.coeur}))}const p=Yu("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function TT(){const e=D("carnetMontee");e&&(ie(e),e.append(Rre(wt.niveaux(nu),e.clientWidth||v0.largeur)))}const Xu=e=>`moy. ${_n(e/1e3,1)}${Qf}s`,Fre={pixele:Xu,memoire:Xu,carte:Xu,compte:Xu,pansophie:Xu,code:e=>`${_n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Qf}${_n(e/1e3,2)}${Qf}s`};function DT(){const e=L("carnetDetail");ie(e);const t=le("div","carnet-anneaux");t.id="carnetMontee";const n=le("div","carnet-chiffres");for(const o of wt.niveaux(nu)){const r=le("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(le("span","",zi(o.joues,"joué","joués")),le("span","",zi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(le("b","",Fre[nu](o.moyenne)))),n.append(r)}e.append(t,n),TT()}function $re(e){nu=e;for(const t of oo(".carnet-jeu",L(gs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}DT()}function Ire(){const e=L(gs.stats);ie(e);const t=le("div","carnet-sous-vol"),n=Pre();n&&t.append(n),t.append(ST("jour","vol du jour",!0));const o=le("div","carnet-tete-vol");o.append(Sre(),t);const r=le("div","carnet-jeux"),s=le("div","carnet-detail");s.id="carnetDetail",r.append(Bre(),s),e.append(o,r),DT()}function qre(){const e=L(gs.films);ie(e);const{titres:t,annees:n}=PT();if(t.length===0){_p(e,"Aucun titre",` reconnu sur ${_n(gr.length)}`),e.append(le("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}_p(e,zi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${_n(gr.length)}`);const o=le("div","carnet-films");for(const r of t.slice().reverse()){const s=le("div","carnet-film");s.append(le("span","carnet-titre",r),le("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function _re(e){const t=p7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(qp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(qp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Op(){const e=L(gs.pays);ie(e);const t=new Set(wt.reconnus("carte")),n=Zs?Zs.filter(i=>t.has(i.fr)).length:t.size,o=Zs?` sur ${_n(Zs.length)}`:"",r=n>0?_p(e,zi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):_p(e,"Aucun pays",` reconnu${o}`);if(La&&t.has(La)&&r.append(` · ${La}`),!Zs)return;const s=le("div","carnet-pays carnet-corps");for(const i of Zs){if(!t.has(i.fr)){const c=le("div","carnet-case");c.append(le("span","carnet-point")),s.append(c);continue}const a=le("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(_re(i)),a.addEventListener("click",()=>{La=i.fr;const c=e.scrollTop;Op(),e.scrollTop=c}),s.append(a)}e.append(s)}function Ore(){const e=L(gs.jour);ie(e);const t=le("div","carnet-jour"),n=bi.resultat(),o=le("div","carnet-ligne");n.essais===0?o.append(le("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${_n(n.meilleur)}`:"Aucun vol fini",le("span","",` · ${zi(n.essais,"essai","essais")}`));const r=le("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Up(),bi.armer(),ET()}),t.append(le("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function s3(e,t=!0){const n=gs[e??"stats"],o=gs[jf??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(gs)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,jf=e,L("carnetTitre").textContent=Cre[e??"stats"]}}function D6(){const e=jf;e&&(s3(null),L(gs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Ure(){return Ti}function i3(e){ure(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Nre(){const e=D("carnet");Ti||!e||(Ti=!0,La="",Ire(),qre(),Op(),Ore(),Zs||h7().then(t=>{Zs=t,Ti&&Op()},()=>{}),s3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),r3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Up(e=!1){if(!Ti)return;Ti=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),r3?.arreter(),fre(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Qre(e){ET=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Nre()}),r3=Are(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{jf?D6():Up(!0)}),window.addEventListener("resize",()=>{Ti&&TT()}),cr(n=>!Ti||n.key!=="Escape"?!1:(jf?D6():Up(!0),!0),{section:"home",priority:1})}const Ah={fenetre:450,appui:120,lent:400};function B6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class jre{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Ah.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Ah.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Ah.fenetre&&r.t<=t-Ah.appui);return o.length?B6(o):n.length?B6(n):null}}const r1=3e3,BT=1.2,Yb=60,Vs=20,Kr=.75,Gf=42*Kr,RT=23*Kr;function Gre(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const zre=(()=>{const e=Gre(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<r1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Gf/Kr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Kr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Kr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Kr});else{const c=(25+e()*33)*Kr,l=(9+e()*9)*Kr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function Vre(e,t){return((e.x-t)%r1+r1)%r1-Yb}function FT(e,t){const n=[];for(const o of zre){const r=Vre(o,e);r<-Yb||r>t+Yb||n.push({...o,x:r})}return n}function R6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function F6(e,t,n,o){for(const r of FT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+RT;e.fillStyle=et;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Gf,i+c*a),e.lineTo(s+Gf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")R6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Kr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&R6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Dc=.5;class Jre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Vs)*Dc),l=Math.ceil((n+2*Vs)*Dc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Dc,0,0,Dc,Vs*Dc,Vs*Dc),a.globalAlpha=1,a.clearRect(-Vs,-Vs,t+2*Vs,n+2*Vs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),F6(a,n,t,o)):F6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ne=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},ou=e=>1-(1-Math.max(0,Math.min(1,e)))**3,ru=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Wre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function $T(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const xo={descente:56,remontee:38,pose:40},Nd=(()=>{let e=0;const t={};for(const n of Object.keys(xo))t[n]=e,e+=xo[n];return t.fin=e,t})(),Hre=Nd.fin,$6=440,I6=22,Yre=.82;function IT(e,t){const n=Nd,o=-t*Yre;if(e<n.remontee){const r=e/xo.descente;return $6+(o-$6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/xo.remontee;return o+(I6-o)*ru(r)}if(e<n.fin){const r=(e-n.pose)/xo.pose;return I6*(1-ru(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Xre(e,t){const n=$T(),o=Nd;if(n.saut=IT(e,t),e<o.remontee){const r=e/xo.descente,s=Ne((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/xo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ne(r),n.sy=.96+.04*Ne(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/xo.pose,s=1-Ne(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Kre(e,t){const n=Nd,o=[],r=IT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ne(e/xo.descente*1.6):1-Ne((e-n.remontee)/xo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(xo.remontee+xo.pose);o.push([0,1/(1+Math.max(0,r)/70),Ne((s-.4)/.6)])}return o}const Bc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Zre(e){const t=(e%400+400)%400;let n=0;for(;n+1<Bc.length&&Bc[n+1][0]<=t;)n++;const o=Bc[(n+Bc.length-1)%Bc.length][1],[r,s]=Bc[n],i=Ne((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function q6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Xb=170,qT=300,s1=34;function ese(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(q6(e%197),q6(e%431-14)),peur:0,regard:Zre(e),rieur:!1};if(t&&e>=Xb){const r=(e-Xb)%qT;if(r<10){const s=Ne(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<s1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<s1+10){const s=Math.sin(Math.PI*(r-s1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Pn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},a3=Math.PI/2;function tse(e){return-a3*Wre((e-Pn.rotation)/Pn.rotationDuree)}const nse=!1;function _T(e,t){return 0}function ose(e){const t=(n,o)=>({k:ou(n/Pn.flecheTrace),alpha:1-Ne((n-o)/14)});if(e>=Pn.fleche&&e<Pn.flecheFin+14)return t(e-Pn.fleche,Pn.flecheFin-Pn.fleche);if(e>=Pn.rappel){const n=(e-Pn.rappel)%Pn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function OT(e){return e===270||e===-90?1:-1}const aa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function UT(e,t=Math.random){const n=()=>({tours:Math.min(aa.toursMax,Math.floor(t()*(aa.toursMax+1)))+.25,duree:Math.round(aa.dureeMin+t()*(aa.dureeMax-aa.dureeMin))});return{oiseau:{...n(),tours:aa.oiseau},lettres:Array.from({length:e},n)}}function rse(e){return 1-(1-Math.max(0,Math.min(1,e)))**aa.freinage}function NT(e,t,n=.25){return t*n*4*a3*(1-rse(e))}const QT={ecart:5};function sse(e){return Math.max(0,...e.lettres.map((t,n)=>n*QT.ecart+t.duree))}function ise(e,t,n,o){return NT((t-e*QT.ecart)/o.duree,n,o.tours)}const Kb=34;function ase(e,t,n){return(e+t*a3)*(1-ru(n/Kb))}const cse=34;function lse(e,t,n){if(!(n||!(t>=0&&t<cse))){if(t<7){const o=ou(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Np=60;function use(e){return e===null||e<=0?1:1-2*Ne((e-10)/35)}function c3(e,t){return t.h>0?e.h/t.h:1}function fse(e,t,n,o){const r=c3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of FT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Gf):d.x;f.push({t:"gate",x:i(p),w:Gf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+RT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function dse(e,t){return BT/c3(e,t)}function hse(e,t,n){const o=c3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function pse(e){return ru(e/Np)}function mse(e){return Ne((e-Np*.4)/(Np*.6))}const Bt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function jT(){const e=Bt.touche-Bt.entre,t=Bt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Bt.entre,plane:Bt.entre+e*.38,freine:Bt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const GT=(22.4-12)/24,io=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function dg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Ch(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function _6(e){const t=Bt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Bt.ecart+n:e.oiseau.gauche-Bt.ecart-n,a={x:e.cible.x+8*Bt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function gse(e){return[[e.entre,Bt.battements],[e.plane-.06,Bt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function yse(e){return[[e.entre,Bt.ailes],[e.plane-.06,Bt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Bt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function bse(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Rc=1/240;class xse{constructor(t){this.scene=t}horaire=jT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new mT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+GT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=gse(n),r=Math.ceil((n.fin-n.entre)/Rc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Rc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*io(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Rc,a+=2*Math.PI*dg(o,g)*Rc}const l=i[Math.round((n.touche-n.entre)/Rc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=_6(this.scene),d=[0];let h=Ch(f,0);for(let m=1;m<=400;m++){const g=Ch(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Rc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=_6(o),i=Bt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Ch(r,c);const d=Ch(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=dg(yse(n),t);t>n.freine+.08&&t<n.touche&&(p=Bt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=dg(bse(n),t)+p*Math.sin(h);const g=i*26*io(n.touche-.02,n.touche+.06,t)*(1-io(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*io(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-io(n.freine-.1,n.freine+.1,t)),b+=-13*io(n.freine-.06,n.freine+.2,t)*(1-io(n.touche-.1,n.touche,t));const w=io(n.plane-.05,n.plane+.15,t)*(1-io(n.freine-.15,n.freine,t))*io(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Bt.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,P,T)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*T):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Bt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=io(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=io(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let O6=null;function vse(){return typeof Path2D>"u"?null:(O6??=ere.map(e=>new Path2D(e)),O6)}let Fc=null;function Mse(e){return Fc??=document.createElement("canvas"),(Fc.width!==e.width||Fc.height!==e.height)&&(Fc.width=e.width,Fc.height=e.height),Fc.getContext("2d")}function wse(e,t,n,o,r){const s=vse();if(!s||t.fini)return;const i=Mse(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+GT*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=wT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(is(A.pts,A.ferme)));i.lineWidth=c*fo.tranche,i.stroke(new Path2D(is(Zoe))),i.globalCompositeOperation="destination-out";const x=new Path2D(is(M.gomme,!0));i.lineWidth=c+2*rl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*fo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(is(A.pts)));for(const A of M.bords)e.fill(new Path2D(is(AT(A,c,c*fo.ecrit),!0)));e.translate(0,rl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const po={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Ase='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Cse=44,zT=30,VT=34,JT=9;(po.texte.length-1)*JT+zT+VT;function kse(e,t){return`${e.poids} ${t}px ${Ase}`}function WT(e,t,n){e.font=kse(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function U6(e,t,n,o,r){const s=WT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function N6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=WT(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*JT,p=Math.max(0,Math.min(1,h/Cse)),m=Math.max(0,Math.min(1,(h-zT)/VT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const as=3,zf=20,Q6=zf+Nd.remontee,su=zf+Hre,hg=jT().fin*60,HT=su-30,Lse=12,Ese=72,YT=60,Sse=40,Pse=90,Ge={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Di=null,_r=null,Zb=null,XT=0,ce=0,we="repos",Re=!1,Qp=0;const _t=1/0;let iu=_t,au=_t,ar=_t,W0=-1,jp=0,KT=Math.random,Ua=UT([...po.texte].length,KT),Vf=0,Gp=0,pg=null,er=_t,n2=_t,Qd=_t,jd=_t,zp=_t,o2=!1,Vp=null,Jn=null,Bi=null,vo=null,jo={x:0,y:0},Jf=!1,Wf=!1,Hn=null,H0=!1,Mo=!1,l3=_t,r2=0,i1=1,ex=0,Y0=null,Hf=!1,Ri=null,Yf=!1;function Ts(){return typeof matchMedia=="function"&&matchMedia(rd).matches}function Tse(){if(!Mo)return null;if(Ri)return Ri.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Dse=56;function An(){const e=_r?.width??0,t=_r?.height??0,n=t>e,o=t/2,r=Tse();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Dse:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function ZT(e){return e.h/2-11*as-(e.port?56:22)}function eD(e){const t=D("accueilCarnet")?.querySelector("svg");if(!_r||!t)return null;const n=_r.ctx,o=po.taille*e.titreEch,r=U6(n,e.cx,po,o,0),s=U6(n,e.cx,po,o,[...po.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*as;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function j6(e,t){if(!Re&&e<zf)return null;let n=t.cx,o=t.cy,r=as,s;Re?s=$T():e<su?s=Xre(e-zf,ZT(t)):s=ese(e-su,we==="repos"),n+=s.dx,Re||lse(s,e-iu,Ts());let i=0;if(e>=au&&e<ar){const h=e-au;i=_T();const p=(h-Pn.rotation)/Pn.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-ar;if(a>=0&&!Re&&nse){i=ase(jp,W0,a);const h=Math.abs(jp+W0*(Math.PI/2));if(h>.1&&a<Kb){const p=a/Kb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ne(p*1.4)))}}else if(a>=0&&!Re&&a<Ua.oiseau.duree){const h=a/Ua.oiseau.duree;i=NT(h,W0,Ua.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ne((h-.75)/.25))}we==="calibre"&&e>=er&&(n+=jo.x,o+=jo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(jo.x,jo.y)/12)));const c=e-Qd;!Re&&c>=0&&c<YT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-jd;if(f>=0&&Jn)if(f<Ge.elan){const h=Ne(f/Ge.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ge.elan)/(Ge.pose-Ge.elan)),p=ru(h);n=Jn.de.x+(Jn.vers.x-Jn.de.x)*p,o=Jn.de.y+(Jn.vers.y-Jn.de.y)*p,r=as+(1-as)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ne(h*2)}let d=o+s.dy*(r/as)-s.saut*(r/as)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Bse(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,im(e,t.o.queue),e.fill(),t.o.rieur?YR(e):id(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Rse(e,t,n){if(t.ombre<=0)return;const o=ce-zf;if(!Re&&o>=0&&ce<su){for(const[i,a,c]of Kre(o,ZT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/as),3.6*s*(t.s/as),0,0,7),e.fill(),e.restore()}function Fse(){const e=[],t=Math.min(iu,ce);for(let n=su+Xb+s1;n<t;n+=qT)e.push([n,.45]);return Ts()||e.push([iu+24,.35]),e}function $se(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Fse()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=et;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*ou(i)*(.6+l*.3)),n-2-6*ou(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Ise(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function qse(e,t){if(ce<au)return;const n=(1-Vf)*(1-Math.min(1,Math.max(0,ce-ar)/10));if(n<=0)return;const o=ce-au,r=Re?-Math.PI/2:tse(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/Pn.trace);if(e.setLineDash([a*640,9999]),Ise(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ne((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=ar)return;const c=Re?{k:1,alpha:1}:ose(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ne((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function _se(e,t){if(we==="calibre"&&ce>=er){const r=ce-er;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*ou(a),0,7),e.stroke(),e.restore()}return}const o=ce-Qd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ne(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*ou(r),0,7),e.stroke(),e.restore()}}function Ose(e,t){const n=Jn?.cadre;if(!n)return;const o=Ne(t/.5),r=Ne((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let il=0,G6=-1;function tD(e){Math.abs(e-G6)<.004||(G6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function z6(e,t,n){il=1-(1-il)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function u3(){if(!_r)return;const e=_r.ctx,t=An();e.clearRect(0,0,t.w,t.h),il=0;const n=ce-jd;let o=n>=0?1-Ne((n-Ge.voile[0])/(Ge.voile[1]-Ge.voile[0])):1;if(Mo){o=Math.min(o,1-Ne((ce-n2)/Pse));const i=1-Ne((ce-l3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,il=1-(1-il)*(1-i*o),e.fillStyle=Ze,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&z6(e,t,o),Zb?.cacher()}else{const i=Re?1:Ne(ce/50);Hf=t.port&&Ts(),Zb?.dessiner(t.w,t.h,r2,i*.85,o,Hf?"couche":"droit"),o>0&&z6(e,t,o)}n>=0&&!Mo&&Ose(e,(n-Ge.cadre[0])/(Ge.cadre[1]-Ge.cadre[0]));const r=Hn&&n<0?Hn.etat(ce/60):null;if(Re||ce>=Q6){const i=po.taille*t.titreEch;if(n<Ge.titre[0]||!Jn?.titre)n<Ge.titre[0]&&N6(e,t.cx,t.titreY,po,i,Re?1/0:ce-Q6,H0?0:1,Use());else{const a=ru((n-Ge.titre[0])/(Ge.titre[1]-Ge.titre[0])),c=Jn.titre,l={...po,esp:po.esp+(c.esp-po.esp)*a};N6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,H0?0:1-Ne((a-.7)/.3))}}const s=j6(ce,t);if(s&&Jf===!1){if(Rse(e,s,t),n<0&&$se(e,s),qse(e,t),_se(e,t),n>=Ge.elan&&n<Ge.pose+12){e.save(),e.fillStyle=et;for(let i=1;i<=5;i++){const a=j6(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ne((n-Ge.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Bse(e,s)}r&&Hn&&!r.fini&&!H0&&(Yoe(e,Hn.ficelle.points(),Hn.scene.taille/48,W),wse(e,r,Hn.scene.taille,1.5,W)),tD(il)}function Use(){const e=ce-ar;if(!(Re||!(e>=0)||e>sse(Ua)))return t=>ise(t,e,W0,Ua.lettres[t])}let tx="";function nD(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ce>=er?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ce-er<Sse);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===tx)return;tx=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Nse(){if(An().port&&Ts()){oD();return}rD()}function oD(){we="tourne",au=ce,n2=_t,ar=_t,Vf=Gp=0,pg=null,Y0=null,vo?.(),vo=o2?z9(e=>{if(we!=="tourne")return;pg??=e.roll,Y0=e.roll-pg;const t=Math.abs(Y0);Gp=Math.max(0,Math.min(1,(t-12)/30))}):null}function rD(){if(!o2||Yf){rx(J6());return}we="calibre",er=ce+J6(),n2=er,Bi=new jre,zp=_t,vo?.(),vo=z9((e,t)=>{we!=="calibre"||!Bi||ce<er||(Bi.ajouter(e,t),zp=ce)})}function sD(e){if(!Di||!_r||we==="depart"||we==="parti")return;const t=!Re&&Ts()&&!e.port;if(t&&!Mo){const n=Hf;Hf=!1;const o=OT(fD());Di.ouvrirApercu(n?(r,s)=>Qse(e,o,r,s):void 0),Mo=!0,l3=n?-_t:ce,D("taw")?.classList.add("apercu","entree-titre"),aD()}else!t&&Mo&&(s2(),D("taw")?.classList.remove("apercu","entree-titre"),Di.fermerApercu(),Mo=!1)}function V6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Qse(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=V6("#tawCanvas",s,i),l=V6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Ri={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:fse(r2,a,f,t),allure:dse(a,f)}}const f3=()=>document.querySelector("#taw .g-cadre"),iD=()=>document.querySelector("#taw .g-bande");function aD(){if(!Ri)return;const e=ce-Ri.t,t=f3(),n=iD();if(e>=Np||!t){s2();return}const{canevas:o,ecran:r,origine:s}=Ri,i=pse(e),a=hse(i,r,o),c=mse(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function s2(){Ri=null,D("taw")?.classList.remove("liaison");const e=f3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=iD();t&&(t.style.opacity="")}function jse(e){const t=f3();if(!Ri||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Gse(){const e=Math.max(0,ce-ex);if(ex=ce,Re)return;const t=we==="tourne"&&o2?use(Y0):1;i1+=(t-i1)*.3,r2+=BT*i1*e}let nx=!1;function cD(e){const t=nx&&!e.port;nx=e.port,!(!t||!Ts())&&(we==="repos"||we==="demande"||we==="tourne")&&lD()}function lD(){jp=we==="tourne"?_T():0,ar=ce,W0=OT(fD()),Ua=UT([...po.texte].length,KT)}function J6(){return ar===_t?0:Math.max(0,ar+Ua.oiseau.duree+Lse-ce)}function uD(e){H0=Ts()&&!e.port&&we!=="repos"&&we!=="demande"}function ox(){Gse(),cD(An()),sD(An()),aD(),Wf&&we==="repos"&&ce>=HT&&Jp();const e=An();if(we==="demande")Vp!==null&&(Re||Ts()||ce-iu>=24)&&Nse();else if(we==="tourne")Vf+=(Gp-Vf)*.3,e.port||(ar===_t&&lD(),vo?.(),vo=null,rD());else if(we==="calibre"&&Bi){if(e.port&&Ts()){oD();return}const t=Bi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};jo={x:jo.x+(n.x-jo.x)*.3,y:jo.y+(n.y-jo.y)*.3},ce-er>Ese&&zp===_t&&(vo?.(),vo=null,rx())}else if(we==="note")ce-Qd>=(Re?20:YT)&&rx();else if(we==="depart"){const t=ce-jd,n=D("taw");Mo&&t>=Ge.voile[0]&&n?.classList.remove("apercu"),t>=Ge.titreReel&&n?.classList.remove("entree-titre"),t>=Ge.bande&&n?.classList.remove("entree-bande"),t>=Ge.pose&&!Jf&&(Jf=!0,Mo?zt.finApercu({garderTenue:Yf}):zt.envol()),t>=Ge.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ge.fin&&dD()}}function fD(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function zse(){if(we!=="calibre"||!Bi||ce<er)return;const e=Bi.reference(performance.now());e&&QW(e),Yf=!0,vo?.(),vo=null,we="note",Qd=ce,jo={x:0,y:0}}function rx(e=0){if(!Di)return;if(we="depart",jd=ce+e,Mo){zt.choisirDepart(Ge.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Jn=jse(W6);return}if(Re){Di.ouvrirVol(Yf),zt.envol(),Jf=!0,dD();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Di.ouvrirVol(Yf),Jn=W6()}function W6(){const e=An(),t=zt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function dD(){we="parti",tD(0),s2(),Mo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Qp),vo?.(),vo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Di?.fermerAccueil()}function hD(e){if(we==="parti"||(ce=Re?ce+1:(e-XT)/1e3*60,ox(),we==="parti"))return;if(uD(An()),Hn&&ce<hg&&(Hn.scene=eD(An())??Hn.scene),Hn?.avancerFicelle(ce/60),Hn&&ce>=hg){const n=Hn.relaisFicelle();n&&lre(n)}u3(),nD(An());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),i3(we==="repos"&&!Wf&&(Re||ce>=Math.max(su,hg))),Qp=requestAnimationFrame(hD)}function Jp(){if(!(we!=="repos"||Ure())){if(i3(!1),!Re&&ce<HT){Wf=!0,rp();return}Wf=!1,iu=ce,we="demande",Vp=null,rp().then(e=>{o2=e,Vp=e,Re&&ox()}),Re&&ox()}}function Vse(){if(!_r)return;_r.measure(),nx=An().port,cancelAnimationFrame(Qp),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,XT=performance.now(),ce=0,we="repos",iu=au=ar=er=n2=Qd=jd=_t,Vf=Gp=0,jp=0,H0=!1,zp=_t,Vp=null,Jn=null,Bi=null,Jf=!1,Wf=!1,Mo=!1,l3=_t,s2(),r2=0,i1=1,ex=0,Y0=null,Hf=!1,D("taw")?.classList.remove("apercu"),jo={x:0,y:0},tx="",D("accueilMot")?.classList.remove("on"),bi.quitter(),Up();const e=Re?null:eD(An());Hn=e?new xse(e):null,i3(Re),u3(),Qp=requestAnimationFrame(hD)}function Jse(e){Di=e,Zb=new Jre(L("accueilFond")),_r=bx(L("accueilCanvas"),()=>{we!=="parti"&&(sD(An()),uD(An()),cD(An()),u3(),nD(An()))}),L("home").addEventListener("click",Jp),L("home").addEventListener("pointerdown",zse),cr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Jp(),!0),{section:"home"})}const Wse=new Set(["parfait"]),Hse=8e3;let cu=null,X0=0,ao=null;function pD(){return cu?D(cu.section):null}function mD(){return!!pD()?.querySelector(".g-over.show")}function Yse(){ao?.classList.remove("on")}function Xse(){if(X0=0,!cu||mD())return;const e=pD()?.querySelector(".g-cadre");e&&(ao||(ao=document.createElement("button"),ao.type="button",ao.className="link g-passe",ao.textContent="Je passe",ao.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Kse()})),ao.parentElement!==e&&e.appendChild(ao),ao.offsetWidth,ao.classList.add("on"))}function Kse(){const e=cu;!e||mD()||e.passer()}function Zse(e){d3(),!Wse.has(e.key)&&(cu=e,X0=setTimeout(Xse,Hse))}function d3(){X0&&clearTimeout(X0),X0=0,Yse(),ao?.remove(),cu=null}const Wp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function eie(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=mt.vie[0]+(mt.vie[1]-mt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=mt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(mt.monte[0]+(mt.monte[1]-mt.monte[0])*a),M=mt.frein,x=mt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*mt.flotte*Wp(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const tie=mt.effrite+mt.vie[1],nie={cote:150,haut:140,bas:260};let a1=null;function sx(){a1?.boucle.stop(),a1?.cv.remove(),a1=null}function oie(){return h1.map(e=>ev(e,1))}function rie(e,t){return mt.effrite*Wp(e+(t-.5)*.25)}function sie(e,t){const n=Wp(e/(t*mt.vert));return{vire:n*n*(3-2*n),installe:Wp(e/mt.installe)}}const iie=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function aie(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function cie(e){if(sx(),aie())return!1;const t=zL(e,nie);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=_S(s,r,t.ch,m,{forme:"papier",petite:mt.petit*o,grande:mt.grand*o,long:mt.long},Math.random),y=US(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=OS(g),x=oie(),A=g.map((T,S)=>{const F=T.cx/o,$=T.cy/o,R=[0,0,0,0,0,0,0].map(()=>Math.random()),I=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:F,y:$,ox:h,oy:p,h:R},m:T,place:M.places[S]??{x:0,y:0},depart:rie(Math.hypot(F-h,($-p)*2)/b,Math.random()),teinte:I,papier:T.pixels.length>=o*o,parti:!1}}),w=Ny(s,r,g,M),C=Ny(s,r,g,M,T=>iie(A[T]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of A){const S=eie(T.p,E-T.depart);if(!S)continue;const F=mt.vie[0]+(mt.vie[1]-mt.vie[0])*T.p.h[2],{vire:$,installe:R}=sie(E-T.depart,F),I=T.m,B=I.x1-I.x0+1,O=I.y1-I.y0+1,U=B/o,J=O/o,j=I.x0/o-T.p.x,Y=I.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*R),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*R),$<1&&(n.globalAlpha=S.alpha*(1-$),n.drawImage(w,T.place.x,T.place.y,B,O,j,Y,U,J)),!($<=0))if(T.papier){n.globalAlpha=S.alpha*$*(1-$),n.drawImage(C,T.place.x,T.place.y,B,O,j,Y,U,J),n.globalAlpha=S.alpha*$,n.fillStyle=T.teinte;const X=I.long?2:3,ve=I.long?4.5:3,z=U+(X-U)*$,N=J+(ve-J)*$;n.fillRect(-z/2,-N/2,z,N)}else n.globalAlpha=S.alpha*$,n.drawImage(C,T.place.x,T.place.y,B,O,j,Y,U,J)}n.globalAlpha=1},P=Wi({step(){E+=1e3/ro;for(const T of A)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<tie?!0:(sx(),!1)},draw:k});return VL(t,"zconfettis"),k(),a1={boucle:P,cv:t.cv},P.start(),!0}const lie=420,H6=280,uie=50,i2=380,h3=160,$c=560,gD=180,yD=h3+20+i2,mg=yD+gD,ei=h3+20+i2,ix=lie,fie=380,gg=170,Ku=1900,bD="rgba(22,22,15,0.08)",xD="var(--slow)",vD="var(--bouclier)",yc=new Map,ax=new Map;let Lo=null,MD=null;function die(e,t){for(const n of e)yc.set(n.key,n);MD=t}function cx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function p3(){D("defiBanner")?.classList.remove("on")}let si=null,lu=!1,K0=null,ti=null,m3="0%",Hp="0%",lx=0;function hie(){lu&&a2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),K0=e.parentElement,!K0))return;ti=document.createElement("div"),ti.dataset.zspacer="1",ti.style.height=`${o.bottom-n.top}px`,ti.style.width="100%",ti.style.pointerEvents="none",K0.insertBefore(ti,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=bD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),lx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";m3=a(s),Hp=a(i),s&&(s.style.height="100%",s.style.background=xD),i&&(i.style.height="100%",i.style.background=vD,i.style.marginLeft="auto"),document.body.append(e,t),si=e,lu=!0,zt.holdGauges(!0)}function a2(){if(lu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",m3],["tawWipeFill",Hp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??K0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ti?.remove()}D("zTimebar")?.remove(),zt.holdGauges(!1),si=null,lu=!1,K0=null,ti=null}let bt=null,Yn=null,M0=null,Ll=null;function pie(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(c2(),bt=document.createElement("div"),bt.id="zHud",bt.style.left=`${o.left}px`,bt.style.top=`${o.top}px`,bt.style.width=`${o.width}px`,bt.style.height=`${o.height}px`,Yn=t.cloneNode(!0),Yn.removeAttribute("id"),Yn.removeAttribute("aria-live"),Yn.style.left=`${r.left+r.width/2-o.left}px`,M0=n.cloneNode(!0),M0.removeAttribute("id"),M0.style.left=`${s.left+s.width/2-o.left}px`,bt.append(Yn,M0),document.body.appendChild(bt),document.body.classList.add("zhud"),Ll=e,e.style.visibility="hidden")}let g3=!1,Z0=null;function mie(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Xf(){if(!g3||!bt||!Yn)return;const e=parseFloat(bt.style.left)||0,t=parseFloat(bt.style.top)||0,n=e+(parseFloat(bt.style.width)||0)/2,o=Yn.getBoundingClientRect().width,r=ut.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?mie():0,a=s+i+o;Yn.style.left=`${n+a/2-o/2-e}px`,r&&ut.placer(n-a/2+s/2,t)}function gie(){if(y3(),!(!bt||!Yn)){if(g3=!0,typeof ResizeObserver=="function"){Z0=new ResizeObserver(()=>Xf()),Z0.observe(Yn);const e=ut.bloc();e&&Z0.observe(e)}Xf()}}function y3(){Z0?.disconnect(),Z0=null,g3=!1}function yie(){const e=Ll,t=bt;Eie(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${gg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${gg}ms ease`,t.style.opacity="0"),Ll=null,window.setTimeout(()=>{c2(),e&&(e.style.transition="",e.style.opacity="")},gg)}function c2(){y3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Ll&&(Ll.style.visibility=""),Ll=null,bt=null,Yn=null,M0=null}function b3(){return Lo?yc.get(Lo)??null:null}function x3(){const e=b3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function ux(e){if(!si||!Lo||x3())return;const t=b3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(si.style.transition="top .30s cubic-bezier(.42,0,.18,1)",si.offsetWidth):si.style.transition="none",si.style.top=`${r.top}px`)}function fx(e){if(!bt||!Lo||x3())return;const t=b3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(bt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",bt.offsetWidth):bt.style.transition="none",bt.style.top=`${o.top}px`,Xf())}function Y6(){ux(!1),fx(!1)}function X6(e){return e.filter(t=>t==="plein").length}function K6(e,t){ie(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function bie(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function xie(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const vie={diamonds(e){if(!Yn)return;const t=Yn;if(t.classList.contains("dia")){const n=X6(bie(t));K6(t,e),X6(e)>n&&xie(t),Xf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),K6(t,e),t.style.opacity="1",Xf()},170)},entame(e){ut.entamer(e)},time(e){const t=si?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ut.acquire(),_ie()}};function Mie(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function wie(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Aie(){const e=zt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),zt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${$c}ms ${s}`,`top ${$c}ms ${s}`,`font-size ${$c}ms ${s}`,`letter-spacing ${$c}ms ${s}`,`text-indent ${$c}ms ${s}`,`font-weight ${$c}ms ${s}`].join(", "),r.style.left=`${wie(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Cie(){const e=D("tawLives");e&&oo(".heart",e).forEach((t,n)=>{const o=90+n*uie;t.style.transition=[`transform ${H6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${H6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function kie(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=h3+20+i2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Lie(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=lx>0?lx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ei}ms ease`,f.style.backgroundColor=bD;n.style.transition=`background-color ${ei}ms ease, width ${ei}ms ${r}`,n.style.backgroundColor=xD,n.style.width=m3,o.style.transition=[`background-color ${ei*.6}ms ease`,`width ${ei}ms ${r}`,`margin-left ${ei}ms ${r}`].join(", "),o.style.backgroundColor=vD,o.style.width=Hp,o.style.marginLeft=`calc(100% - ${Hp})`}function Eie(){const e=D("tawLives");if(e)for(const t of oo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Sie(){const e=D("tawLives");if(e)for(const t of oo(".heart",e))t.style.transition=[`transform ${ix}ms cubic-bezier(.42,0,.2,1)`,`opacity ${ix*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Pie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${i2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Tie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ei}ms ease`,t.style.opacity="1")}}function uu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of oo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(lu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of oo(".zmorph-title"))o.remove()}let dx=null;function wD(e="taw"){Kf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),dx=o}function Kf(){dx?.remove(),dx=null}let hx=null;function Die(e,t,n){if(v3(),!e||!t||!(t.width>0))return;const o=Bie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),hx=o,n?cie(o):QS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${fie}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Bie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of oo("[id]",t))n.removeAttribute("id");for(const n of oo("button",t))n.remove();return t.className="zover",tq(t),t}function v3(){hx?.remove(),hx=null}function Rie(){a2(),c2(),Kf(),v3(),uu(),document.body.classList.remove("zdefi")}let al=null;const Fie="(orientation: landscape) and (max-height: 500px)";function $ie(e){const t=yc.get(e);if(!t)return;if(M3(),bt){gie();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;al=document.createElement("div"),al.className="zscore-slot",n.insertAdjacentElement("afterend",al);const o=al,r=ut.origine();window.matchMedia(Fie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ut.toEl(o))}function M3(){y3(),al?.remove(),al=null}function Iie(e){if(ax.has(e.key))return;const t=D(e.againButtonId);ax.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function AD(e){const t=yc.get(e),n=ax.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function qie(e,t=1){const n=yc.get(e),o=MD;if(!n||!o)return;Lo=n.key,Iie(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),A3()},r.style.display="none"),Vi("defi"),H.begin(n.key,t),wt.ramasser(n.key,t),H.setPresenter(vie),document.body.classList.add("zdefi"),p3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Zse(n);const l=D(n.section);l&&!cx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),$ie(n.key),requestAnimationFrame(()=>{ux(!0),fx(!0)}),setTimeout(()=>{ux(!1),fx(!1)},430)};if(cx()){i();return}Zf(!0),setTimeout(()=>Zf(!1),mg+480),hie(),wD(),lJ(),Mie();const a=Aie();Cie(),n.key==="parfait"?Pie():kie();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{pie(),s&&(s.style.transition=`opacity ${gD}ms ease`,s.style.opacity="0")},yD),setTimeout(Kf,mg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(uu,320)):setTimeout(uu,120)},mg)}let ef=0;function w3(){ef&&window.clearTimeout(ef),ef=0}function _ie(){w3(),ef=window.setTimeout(()=>{ef=0,A3()},KI)}function Zf(e){document.body.classList.toggle("zbascule",e)}let Yp=!1,px=[];function Oie(){for(const e of px)clearTimeout(e);px=[],Yp=!1}function A3(){if(w3(),!Lo||Yp)return;const e=Lo,t=yc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;d3(),t?.stop(),AD(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(wt.clore(i&&r===0),H.setPresenter(null),p3(),cx()||!lu){Kf(),Z6(e,i,0,r,s),a2(),c2(),uu();return}Yp=!0,Zf(!0),wD(t?.section),Die(n,o,i),Z6(e,i,Ku,r,s),uu(),yie(),px=[window.setTimeout(()=>{e==="parfait"?Tie():Lie()},Ku-ei),window.setTimeout(Sie,Ku-ix),window.setTimeout(()=>Uie(),Ku),window.setTimeout(Kf,Ku+380)]}function Z6(e,t,n,o=0,r=t){const s=yc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-VS):0;a>0?window.setTimeout(()=>ut.evaporate(),a):ut.evaporate()}M3(),Lo=null,zt.resumeFromInjection(t,n,o,r)}function Uie(){Yp=!1,Zf(!1),a2(),v3(),uu()}function Nie(){Oie(),RV(),sx(),zt.arreterSpectateur(),w3(),Zf(!1),d3(),Rie(),ut.kill(),M3(),Lo&&(AD(Lo),Lo=null),H.end(),wt.clore(!1),H.setPresenter(null),p3()}let e8=!1;function Qie(){e8||(e8=!0,EN(),window.addEventListener("resize",Y6),window.addEventListener("scroll",Y6,{passive:!0}),cr(e=>e.key!=="Enter"||!Lo||!x3()?!1:(e.preventDefault(),e.stopPropagation(),A3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const l2=[ZK,hZ,XZ,uee,Xee,Qoe,goe],C3=["home","taw",...l2.map(e=>e.section)],CD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function jie(){for(const e of C3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function u2(){Gie();for(const e of l2)e.stop();H.injecting?zt.suspend():(zt.stop(),ut.kill())}function kD(e){jie(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=CD[e]??"Déclic"}function c1(){Nie(),u2(),kD("home"),Vse()}let tf=0;function Gie(){tf&&window.clearTimeout(tf),tf=0,tr("main").classList.remove("cede")}function zie(){if(tf)return;const e=tr("main");if(H.injecting||document.body.classList.contains("zbascule"))return c1();e.classList.remove("monte"),e.classList.add("cede");const t=yx(e);if(!(t>1))return c1();tf=window.setTimeout(()=>{c1(),e.classList.add("monte")},t)}function Vie(e){u2();for(const t of C3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),zt.preparer({garderTenue:e})}function Jie(e){u2();for(const t of C3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),zt.apercu(e)}function Wie(){zt.stop(),L("taw").classList.remove("show")}function Hie(){L("home").style.display="none",document.title=CD.taw??"Déclic"}function Yie(e){const t=l2.find(n=>n.key===e);t&&(u2(),kD(t.section),t.begin())}function Xie(){Jse({ouvrirVol:Vie,ouvrirApercu:Jie,fermerApercu:Wie,fermerAccueil:Hie}),die(l2,Yie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",zie);const e=tr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Zr=null,yg=null;function Kie(e){if(!QG()||bU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function Zie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function eae(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const LD=30,tae=3;let t8=LD,n8="",o8=null;function nae(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=tae)}function oae(e){if(++t8<LD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...jG(),n,t.width,t.height];if(!nae(o8,o)||MF())return;t8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=eae(t.height,n,i);r=Zie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(o8=o,r!==n8&&(n8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function bg(){if(Zr){Kie(Zr.ctx.canvas);const e=d8(),t=e?performance.now():0;HG(Zr.ctx,Zr.width,Zr.height),e?.("lavis",performance.now()-t),xU(),oae(Zr.ctx)}fq()}function rae(){if(yg)return;const e=L("lavisFond");Zr=bx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,bg()}),Q.largeur=Zr.width,Q.hauteur=Zr.height,By(),document.addEventListener("visibilitychange",()=>{document.hidden||By()}),yg=Wi({step:TG,draw:bg}),yg.start(),bg()}const sae=8,iae=90;function aae(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=sae&&n<=iae?n:0}function cae(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function r8(e=cae()){document.documentElement.classList.toggle("ampute",aae(e)>0)}let s8=!1;function lae(){s8||(s8=!0,r8(),window.addEventListener("resize",()=>r8()))}function uae(){DD(),zt.install(),YK(),uZ(),WZ(),aee(),Wee(),moe(),Ooe(),gk({onLaunch:qie}),zt.features.relics=!0,Qie(),Woe(),rae(),lae(),Xie(),Qre(Jp),c1(),document.documentElement.classList.add("pret"),L7().catch(()=>{})}uae();mx(()=>import("./essai-PaRoqMdp.js"),[],import.meta.url).then(e=>e.installEssai());export{w5 as A,k5 as B,Qe as C,lz as D,S$ as E,uz as F,Sl as G,z1 as H,fae as I,Bx as J,Lc as K,qi as L,fc as M,tb as N,Rx as O,RP as P,dae as Q,Aae as R,ro as S,vae as T,yae as U,mo as V,mae as a,gae as b,k$ as c,L1 as d,H as e,Mae as f,Lae as g,wae as h,xae as i,ie as j,wj as k,bae as l,hae as m,E$ as n,UC as o,pae as p,l2 as q,Cae as r,kae as s,Ha as t,Jp as u,D as v,u as w,fj as x,Eae as y,A3 as z};
