(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const dD="modulepreload",hD=function(e,t){return new URL(e,t).href},l3={},rx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=hD(f,o),f in l3)return;l3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":dD,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},ju=[];function pD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function mD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function er(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&mD(i.target)?!1:e(i),priority:n};return ju.push(s),ju.sort((i,a)=>a.priority-i.priority),()=>{const i=ju.indexOf(s);i>=0&&ju.splice(i,1)}}let u3=!1;function gD(){u3||(u3=!0,document.addEventListener("keydown",e=>{for(const t of ju)if(!(t.section!==null&&!pD(t.section))&&t.handler(e)===!0)return},!0))}function No(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Up(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let xl=null,Zh=null;const V0=new Map;function sx(e){xl=e,V0.clear(),Zh=e===null?null:No(Up(`${e}:depart`))}function f3(){return xl!==null}function qi(e){if(xl===null)return;const t=V0.get(e)??0;V0.set(e,t+1),Zh=No(Up(`${xl}:${e}:${t}`))}function e1(e){if(xl===null)return Math.random;const t=V0.get(e)??0;return V0.set(e,t+1),No(Up(`${xl}:${e}:${t}`))}function $e(){return Zh?Zh():Math.random()}const W6="zephyr:",H6=new Map;function ru(e){try{return localStorage.getItem(W6+e)}catch{return H6.get(e)??null}}function su(e,t){try{localStorage.setItem(W6+e,t)}catch{H6.set(e,t)}}function h0(e){const t=ru(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function e2(e,t){const n=Math.max(0,Math.floor(t));return n<=h0(e)?!1:(su(`best:${e}`,String(n)),!0)}function Y6(e){const t=ru(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function yD(){return Y6("reussis")}function bD(e){su("reussis",JSON.stringify(e))}function xD(){return ru("reussis")!==null}function vD(){return Y6("bandes")}function MD(e){const t=ru(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function wD(e,t){su(`vus:${e}`,JSON.stringify(t))}function AD(){const e=ru("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function CD(e){su("carnet",JSON.stringify(e))}function kD(){const e=ru("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function d3(e){su("jour",JSON.stringify(e))}function LD(e){su("modeTube",e)}const vl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Gf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const ED=.2,$t=3;function X6(e,t){const n=Math.max(0,$t-Math.max(0,Math.floor(t)));return Math.round(e*n/$t)}const _i=$t;function Xa(e,t=_i){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ka(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function os(e){return e.length>=_i}function iu(e){return os(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let bu=null;const cg=new Set;function t2(e,t=null){if(de.active)for(const n of cg)n({signal:e,cible:t})}const Dc=new Map;function h3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!vl.includes(n)||o-t<1||Dc.set(n,Gf(o-t))}xD()?h3(yD(),0):h3(vD(),1);function p3(){bD(Object.fromEntries(Dc))}let n2=!1;const Y={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Dc.get(e)??0},jour(e){n2=e},get duJour(){return n2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<$t},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&bu?.verdict(e),t2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min($t,de.erreurs+Math.max(1,Math.floor(n))),bu?.entame(de.erreurs)),t2(e,t)},ecouter(e){return cg.add(e),()=>cg.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!n2&&de.level>(Dc.get(de.game)??0)&&(Dc.set(de.game,de.level),p3()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Dc.clear(),p3()},setPresenter(e){bu=e},showDiamonds(e){de.active&&bu?.diamonds(e)},showTime(e){if(!de.active)return;bu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=ED;t!==de.chronoBas&&(de.chronoBas=t,t2(t?"chrono-bas":"chrono-repris"))}},K6=["pixele","carte"],SD=5,lg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),ug=()=>Array.from({length:SD},lg),Fr=new Map,Bc=new Map,ta={pixele:[],carte:[]};let Hr=null,Xs={n:0,nuls:0},Gi=null;function _n(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function m3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function PD(e){if(!Array.isArray(e))return lg();const t=_n(e[0]);if(t===0)return lg();const n=_n(e[2]),o=n>0?m3(e[3]):0;return{joues:t,gagnes:Math.min(t,_n(e[1])),n,somme:o,meilleur:n>0?Math.min(m3(e[4]),o/n):0}}function TD(){const e=AD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!vl.includes(i)||!Array.isArray(a))continue;const c=_n(a[0]);c!==0&&Fr.set(i,{ramassees:c,gagnees:Math.min(c,_n(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!vl.includes(i)||!Array.isArray(a))continue;const c=ug().map((u,f)=>PD(a[f]));c.some(u=>u.joues>0)&&Bc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Hr={duree:_n(o[0]),score:_n(o[1]),distance:_n(o[2])});const r=e.vols;if(Array.isArray(r)){const i=_n(r[0]);Xs={n:i,nuls:Math.min(i,_n(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of K6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");ta[i]=[...new Set(c)].slice(-600)}}TD();function cc(){CD({reliques:Object.fromEntries([...Fr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Bc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Hr?{vol:[Hr.duree,Hr.score,Hr.distance]}:{},...Xs.n>0?{vols:[Xs.n,Xs.nuls]}:{},reconnus:ta})}const xt={ramasser(e,t=1){const n=Fr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Fr.set(e,n);let o=null;if(!Y.duJour){const r=Bc.get(e)??ug();Bc.set(e,r),o=r[Gf(t)-1]??null,o&&o.joues++}Gi={jeu:e,cumul:o},cc()},clore(e){const t=Gi;if(Gi=null,!t||!e)return;const n=Fr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),cc()},mesurer(e,t){const n=Gi?.jeu===e?Gi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,cc())},reconnaitre(e,t){Gi?.jeu!==e||ta[e].includes(t)||(ta[e]=[...ta[e],t].slice(-600),cc())},compte(e){return Fr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Bc.get(e)??ug()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Fr.get(e)?.ramassees??0)>0},noterVol(e){Hr={duree:_n(e.duree),score:_n(e.score),distance:_n(e.distance)},Xs.n++,Hr.score===0&&Xs.nuls++,cc()},get vols(){return{...Xs}},get dernierVol(){return Hr},get ramassees(){let e=0;for(const t of Fr.values())e+=t.ramassees;return e},reconnus(e){return ta[e]},oublier(){Fr.clear(),Bc.clear(),Hr=null,Xs={n:0,nuls:0};for(const e of K6)ta[e]=[];Gi=null,cc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Jo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Yn(e,t=document){return Array.from(t.querySelectorAll(e))}function Da(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function ix(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function se(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function g3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function DD(e){return Up(`zephyr:${e}`)}function y3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function o2(e){const t=kD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:y3(t.meilleur),essais:y3(t.essais)}}let Br=null;const ui={get actif(){return Br!==null},armer(e=new Date){Br=g3(e)},quitter(){Br=null},commencer(){if(Br===null)return null;const e=o2(Br);return d3({...e,essais:e.essais+1}),DD(Br)},finir(e){if(Br===null)return!1;const t=o2(Br),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(d3({...t,meilleur:n}),!0)},resultat(e=new Date){return o2(Br??g3(e))}},BD=.5;function RD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*BD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function FD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function t1(e,t,n,o=$e){const r=MD(e),s=RD(t,n,f3()?b3(e):r,o);return f3()&&b3(e).push(n(s)),wD(e,FD(r,n(s))),s}const fg=new Map;function b3(e){let t=fg.get(e);return t||fg.set(e,t=[]),t}function $D(){fg.clear()}const ID=520,qD=460;function ax(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||ID,d=e.clientHeight||qD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let Z6=null;function Oie(e){Z6=e}function e8(){return Z6}const Xn=60,Rc=1e3/Xn,x3=5,_D=600,v3=.01,OD=1e-6;function UD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function ND(e){const t=UD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Rc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<v3*i)return Rc/i;const a=r/Rc,c=Math.round(a);return c>=2&&Math.abs(a-c)<v3*c?Rc*c:r}function Oi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=_D;)s-=r.shift();const h=ND(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Rc+OD);g>x3?(g=x3,o=0):o=Math.max(0,o-g*Rc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function QD(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const dg=new Set;let M3=!1;function w3(){for(const e of dg)e()}function cx(e){return dg.add(e),jD(),()=>dg.delete(e)}function jD(){M3||(M3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&w3()}),window.addEventListener("blur",w3))}const De=7,Et=4,ge=36,on=0,fi=3,t8=.7,J0={largeur:655,hauteur:323,min:.85,max:1.5},ua={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},lx={reaction:12,allure:.8},hg={garde:40},Ze={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},n1={attente:300,descente:800,lecture:700},ot={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},n8=58,ux=460,rn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},A3={pas:30,devant:40},C3=.35,GD=1.6,zD=6,mh=70,VD=55,JD=1.4,Id={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},o8=6,dn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},re={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Vt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},zi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},pg=5,WD=1500,HD=2400,YD=1e3,XD=1300,KD=1.2,ZD=.82,eB=1200,r8=1200,tB=60,nB=60,oB=8,rB=80,cn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},s8=26,o1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],i8={devant:.55,teinte:.87},Ve={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},a8="500",sB=46,iB=.78,c8="0.022em",J="#16160F",Xe="#FBFBF9",aB="#0F6435",fx="#962F11",cB="#006467",ki="#9468BF",Li="#12649A",au="#008A8E",Ba="#44A766",Ra="#BB8D0C",Np=1.9,Pr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},gr={...Pr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},cu="#AF484D",di={large:.9,encre:.25,opacite:.6},Qp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},k3=14.4,lB=240,uB=2700,mg={jusqua:25,ecart:.15,voisins:2},fB=25,nn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},cr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},r1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Gn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Ks={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},r2={bouffees:3,ecart:6},He={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},qt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},dx=22,Nn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ke="#9A9A90",hx=360,p0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},dB=1800,hB=2700,Ut={dur:hx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ye={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},ke={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},it={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Vn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},pB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},mB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Pt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},mn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Nt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Tt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},fn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Kr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},oe={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},l8={a:360,garde:40},wt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},L3={debut:1.85,echelon:.8,fondu:.3},be={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:L3,cadre:{debut:L3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Ml={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},rs={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},gB={irregulier:.45,lent:1.6},Ne={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},m0={bouchee:.35,pouls:.012,poulsMax:1.2},Co={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Ar={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},gh={braise:.25,fil:3,grainMin:1.5,grainMax:6},rt={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Ar.reforme*Ar.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Kt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},yB=42,mo={evenements:3,pentes:.4,douceur:11,droit:yB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},so={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},ys={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},ss={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},u8={fondu:.4,etiquette:{vient:.25,part:.6}},Ui={avant:2.2,depart:{verre:1.4,lignes:.25,efface:{de:.25,en:1.1},etoiles:{ligne:9,max:320,allume:.12,onde:.6,vol:1.9,r:.8,halo:2.4,calme:.75},carte:{de:.3,ecrase:.85,ecraseA:.35,flou:26}}},ae={prime:240,parait:2.1,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},qe={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function zf(e,t=$e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function zt(e){return zf(e.slice())}function bB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[$e()*e.length|0]}function ko(e,t){return e+($e()*(t-e+1)|0)}function Jn(e,t){return e+$e()*(t-e)}const xB=Math.PI*2,f8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],s1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function d8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function h8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return d8();const o=s1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function p8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function vB(e){const t=s1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=s1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=f8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function px(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function jp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=f8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function gg(e,t,n,o=0){p8(h8(t,n),e,e),o%60===0&&vB(e)}function MB(e,t,n){const o=new Float64Array(9);return p8(h8(t,-n),e,o),o}function E3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const s2=(()=>{const e=Kt.couture.forme,t=1-e,n=[];for(let o=0;o<Kt.points;o++){const r=o/Kt.points*xB;n.push(s1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function wB(e){return e<.25?0:e<.55?1:2}function AB(e,t){const n=[[],[],[]],o=s2.length;let r=E3(e,s2[o-1]);for(let s=0;s<o;s++){const i=E3(e,s2[s]);i[2]>0&&r[2]>0&&n[wB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const Fc=Ui,m8=1/60,S3=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function g8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function CB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function y8(e){return CB(e,e.pas*m8).s-q.profondeur}function b8(e,t=!1){if(e<0)return{verre:1,lignes:1};const n=e*m8,{verre:o,efface:r}=Fc.depart;if(t){const i=1-S3((n-r.de)/r.en);return{verre:i,lignes:i}}const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s),lignes:1-S3(n/Fc.depart.lignes)}}const x8=Math.max(Fc.depart.efface.de+Fc.depart.efface.en,Fc.depart.verre,Fc.depart.lignes),P3=1,T3=5;function Or(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const kB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],LB=(e,t)=>(e%t+t)%t;function EB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[LB(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&kB.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<P3;M++){const v=(M+.25+.5*Or(e,c,g,M))/P3,A=.06+.05*Or(e,c,g,M+7),w=.12+.2*Or(e,c,g,M+3),k=y(v)+(c+.5-y(v))*w*2,E=b(v)+(.5-b(v))*w*2;s.push(y(v-A),b(v-A),k,E,y(v+A),b(v+A))}for(let M=0;M<T3;M++){const v=(M+Or(e,c,g+30,M))/T3,A=y(v),w=b(v),k=c+.5-A,E=.5-w,C=Math.hypot(k,E)||1,T=(Or(e,c,g+40,M)-.5)*1.1,S=Math.cos(T),P=Math.sin(T),$=(k*S-E*P)/C,R=(k*P+E*S)/C,F=.06+.12*Or(e,c,g+50,M);i.push(A,w,A+$*F,w+R*F);for(const I of[.4,.7]){const B=A+$*F*I,U=w+R*F*I;for(const O of[-.7,.7]){const V=Math.cos(O),H=Math.sin(O);i.push(B,U,B+($*V-R*H)*F*.35,U+($*H+R*V)*F*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const mx=Math.PI/2,gx=Math.PI/4,v8=e=>mo.douceur*Math.abs(e)/mx;function SB(e){return e.k==="g"?v8(e.a):e.a>0?so.bosseLong:so.plongeLong}function M8(e){return(e.a>0?so.bosse+so.fond:-8)*Math.PI/180}const qd=12;function w8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ae.droit/mo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=v8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ae.relief,a=(t?i.long:SB(s))/qd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:M8(s);for(let u=0;u<qd;u++){const f=c*(Math.sin(Math.PI*(u+1)/qd)-Math.sin(Math.PI*u/qd));n.push({len:a,dth:0,dps:f/a})}}}return n}function PB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of w8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function yx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return PB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function A8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const TB=()=>[gx,mx];function C8(e){const t=TB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function k8(e){const t={k:"p",a:e()<so.bosses?1:-1};return t.a=M8(t),t}const L8=e=>e()<mo.pentes?k8(e):C8(e);function DB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function D3(e,t,n){const o=t?.evenements??mo.evenements,r=i=>t&&i>0?t.droit:mo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(L8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=k8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=C8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!A8(yx(s,.5,!0)))return s}return DB(s),s}const yg=e=>e.k==="g"?`g${Math.round(e.a/gx)}`:e.a>0?"m":"d";function B3(e){return e.v.map(yg).join(",")}const xu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),yh=(e,t)=>e[Math.floor(t()*e.length)];function i2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function R3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const F3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function BB(e,t,n){switch(e){case"miroir":{const o=xu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>yg(t.v[s])!==yg(t.v[s+1]));if(!o.length)return null;const r=yh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(i2(t,Math.floor(n()*t.v.length)),t);case"plus":return R3(t,Math.floor(n()*(t.v.length+1)),L8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=xu(t,"g");if(!o.length)return null;const r=t.v[yh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?gx:mx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=xu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=xu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())i2(t,r);return t}case"deplacee":{const o=xu(t,"p");if(!o.length||t.v.length<2)return null;const r=yh(o,n),s=t.v[r];i2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return R3(t,i,s),t}}}const RB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function FB(e,t){const n=new Set([B3(e)]),o=[],r=zf([...F3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:yh(F3,t),a=BB(i,RB(e),t);if(!a)continue;const c=B3(a);n.has(c)||A8(yx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const _d=.05;function $B(e){const t=w8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/_d)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*_d<=a+f;i++){const p=Math.max(0,i*_d-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:_d,longueur:n}}function E8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function bg(e,t){return E8(e.caps,e.ds,t)}function i1(e,t){return E8(e.pentes,e.ds,t)}const S8=Math.PI/180,a2=.05;function IB(e,t){return i1(e,t)-so.fond*S8}function qB(e,t){const n=q.vitesse,o=so.allureFond*n,r=so.gravite*Math.sin(so.fond*S8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=so.plancher*n,a=so.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function _B(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/a2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+qB(a,IB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*a2<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:a2,pas:u}}function wl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,a1=Math.PI*2,Zr=(e,t)=>(e%t+t)%t,Gp=(e,t,n)=>Math.max(t,Math.min(n,e));function OB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function $3(e,t=!1,n=0,o=null){const r=o?D3(e,mo.retenir,o):D3(e),s=FB(r,e).map(h=>h.chemin),i=zf([r,...s],e),a=$B(r),c=q.entree+a.longueur,u=_B(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=wl(u,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:d8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:u,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(P8(d)),Vf(d),d}function hi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function lc(e,t,n){const o=hi(e,t);return!!o&&o.trous[Zr(Math.floor(n),q.cases)]===1}function P8(e){return Zr(-Math.PI/2+e.roulis-e.tour,a1)/(a1/q.cases)}function T8(e){return(e.avance+q.profondeur)/q.longueur}function D8(e){return e.avance+q.profondeur-q.entree}function UB(e,t){const n=q.densite,o=GB(n),r=jB(n),s=JB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=I3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:I3(e,u)*f});const d=QB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const NB=.7;function QB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function jB(e){return(.08+.22*e)*q.epars}function GB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function zB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||VB(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=Zr(i-t+r,o)-r,c=Zr(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function I3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?Zr(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function VB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function JB(e){return Gp(Math.round(1.6-1.2*(e-.5)),0,3)}function WB(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-mo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=wl(e.allure,r-q.profondeur),i=OB(s);e.motifs.length||UB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=q.immobile-q.prevenance&&zB(e,u.c);const f=a.motif.type==="epars"?i*NB:i;if(e.sure+=Gp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=Zr(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[Zr(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=Zr(c+b,n);e.ouvertes.some(v=>v.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function B8(e,t){const n=hi(e,t);n&&(n.givre=EB(t,n.trous,hi(e,t-1)?.trous??null,hi(e,t+1)?.trous??null))}function Vf(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(WB(e,e.suivante)),e.suivante++,B8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function HB(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),zp(t,e.avance)}function bx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function zp(e,t){t>e.avance&&(e.avance=t,Vf(e))}function YB(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const lr=1-q.boule,XB=Math.round(Ar.duree/_),KB=e=>{const t=Gp(e,0,1);return t*t*(3-2*t)};function ZB(e,t){const n=-Math.PI/2+t*_;e.elan={x:lr*Math.cos(n),y:lr*Math.sin(n),vx:t*lr*Math.sin(n),vy:-t*lr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function xg(e){const t=Ar,n=KB((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-lr-e.y)*n}}function eR(e,t){const n=Ar;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<lr)return;const r=e.x/o,s=e.y/o;e.x=r*lr,e.y=s*lr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const tR=.03;function nR(e,t){const n=xg(t),o=Math.max(1,Math.round(_/Ar.pas));for(let i=0;i<o;i++)eR(t,_/o);t.pas++;const r=xg(t),s=Math.hypot(r.x,r.y);if(e.roulis=Zr(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,a1)-Math.PI,s>lr-tR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=jp(e.vitesse,-i,e.roulis)}t.pas>=XB&&(e.elan=null,e.roulis=0)}function oR(e){if(!e.elan)return lr;const t=xg(e.elan);return Math.hypot(t.x,t.y)}function R8(e){return e.elan?e.elan.w:jp(e.vitesse,e.vitesseTour,e.roulis)}function rR(e,t){t.pas++,e.avance=Math.max(e.avance,y8(t)),Vf(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,gg(e.balle,jp(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie++}function sR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Ui.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=wl(e.allure,n)*_;bx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),zp(e,n),e.vitesse=wl(e.allure,e.avance)}function iR(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Ui.avant,e.avance+q.profondeur);e.arret??=g8(t,wl(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,y8(e.arret)),Vf(e)}const q3=Math.ceil(q.grace*q.vitesse*so.plafond*_/q.longueur)+2;function aR(e,t){for(let n=t-1;n<=t+q3;n++)hi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+q3+1;n++)B8(e,n)}function cR(e,t){const n=Gp(t,-1,1);if(e.age++,e.arret){rR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?ss.arret:ss.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=wl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,Vf(e),!e.elan&&e.avance+q.profondeur>=e.fin-Ui.avant){e.arret=g8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*a1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(gg(e.balle,r.w,_,e.age),nR(e,r)):(e.roulis+=(YB(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),gg(e.balle,jp(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=T8(e),c=Math.floor(a),u=a-c,f=P8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(lc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(aR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!lc(e,c,d))return;const m=q.tolerance;h<m&&!lc(e,c,d-1)||h>1-m&&!lc(e,c,d+1)||u<m&&!lc(e,c-1,d)||u>1-m&&!lc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function xx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:c1(Oe.fils.bleue),rouge:c1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function c1(e){return Math.round(e*oe.montee/_)}const l1=c1(1)-1;function F8(e){return Math.min(l1,c1(e))}function lR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(F8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function uR(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:F8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function $8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const fR=["tn","dl","sv"];function vx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function u1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-l8.garde*Xn}function Mx(e){return vx(e)||u1(e)}function dR(e,t){const n=fR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function hR(e,t=!1){const[n,o]=t?[Id.premierMin,Id.premierMax]:[Id.ecartMin,Id.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Jf(e,t,n=$e){qi("evenement");const o=dR(t,n),r=hR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Wf="(hover: none) and (pointer: coarse)";let c2=null;function lu(){return c2===null&&(c2=typeof matchMedia=="function"&&matchMedia(Wf).matches),c2}function vg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(J0.max,Math.max(J0.min,n)):1}function I8(e){return lu()?t8*vg(e,J0.largeur):1}function pR(e,t){return lu()?t8*vg(e,J0.largeur)*vg(t,J0.hauteur):1}function mR(){return lu()?XD:YD}function gR(e){return lu()?1+2*e/fi:1}const ao=3,wx=4,l=q8();function q8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ao,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:eB,motesRejetees:[],ondes:[],braise:null,braiseTimer:WD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:l8.a*Xn,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:xx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Jf(e,null),e}function Vp(){l.birdX=l.width/3,l.birdY=l.height*.5}function yR(){const{width:e,height:t}=l;Object.assign(l,q8()),l.width=e,l.height=t,Vp(),l.currentSpeed=l.targetSpeed=2.4*I8(e)}function z(e,t,n){return e<t?t:e>n?n:e}function f1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function Mg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function Ax(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function Cx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function _8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function xa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function bs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,on,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-on]}),s}function Hf(e,t){return bs(e,t).map(n=>n.rect)}function O8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const U8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function W0(){return l.flightFrames/Xn}function N8(e){return l.flightFrames>=U8[e]*Xn}const d1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Uie=Math.max(...Object.values(U8),...d1.paliers.map(e=>e.a+d1.montee))*Xn;function bR(e){let t=1;for(const n of d1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/d1.montee);t+=(n.vitesse-t)*o}return t}const Mo=e=>e*Math.PI/180,wg=[[Mo(-60),0,Mo(60)],[0,Mo(120),Mo(240)],[Mo(90),Mo(180),Mo(270)],[0,Mo(75),Mo(165)],[0,Mo(100),Mo(195)]],xR=Math.PI*(3-Math.sqrt(5)),vR=7,_3=4;function h1(e){const t=l.fuseTurn++,n=wg[t%wg.length],o=t%vR*xR,r=N8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%_3===_3-1}}function Ag(e){return e.dirs??wg[0]}function MR(e,t){const n=t-e;return Math.abs(n)<p0.seuil?t:e+n*(n<0?p0.entree:p0.sortie)}function O3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const wR=1.4;function AR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-wR*Math.max(-1,Math.min(1,n)),ouv:Math.min(O3(e%197),O3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function CR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Jp=.4;function U3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function kR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(pg-2));return Ks.premier+(Ks.plafond-Ks.premier)*t}function N3(e,t,n){const o=kR(n),r=o>=e?Ks.montee:Ks.retour;return(e+(o-e)*(r<=0?1:U3(t/r)))*(1-U3((t-Ks.tenue)/Ks.effacement))}function LR(){return l.mult!==l.traineeMult?(l.traineeDe=N3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,N3(l.traineeDe,l.traineeAge,l.traineeMult)}const Q8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),ER=Q8(Ke),SR=Q8(ki);function PR(e){return e<=0?Ke:`rgb(${kx(e).join(",")})`}function kx(e){const t=Math.max(0,Math.min(1,e));return ER.map((n,o)=>Math.round(n+((SR[o]??n)-n)*t))}function j8(e,t){return`rgba(${kx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function G8(e,t){return e*(1+(Ks.encre/Jp-1)*Math.max(0,Math.min(1,t)))}function TR(e=0){return[-11,.75*e]}const DR={haut:[-3,-10],bas:[-3,10]};function Wp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function BR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Yf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Xe,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Xe,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function RR(e){e.strokeStyle=Xe,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const z8=800,FR=1.3,$R=8,IR=46,V8=54,J8=36;function Q3(e){const t=z(e,0,1);return t*t*(3-2*t)}function l2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ne(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=ee.dur-l.bouT-ee.ondeImplo,t=Q3(e/ee.vitIn),n=Q3((l.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function Lx(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>$R&&l.bouChocs.shift()}function _R(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=l2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=l2(e,i+u),h=l2(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function g0(e,t,n,o,r,s,i){l.bouParts.length>=z8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function H0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);g0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;g0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;g0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function j3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;g0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function OR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);g0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function W8(){return ee.dur-l.bouT}function H8(){const e=W8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function Ex(){const e=W8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*z(.5+.5*t,0,1)}function UR(){if(l.bouOnde>=0&&l.bouOnde<ee.ondeImplo)return;const e=H8(),t=z((l.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*FR*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Ex(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=z8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function NR(){const e=l.currentSpeed*l.slowMul,t=Ex();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Sx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:V8})}}function QR(){return l.bouTroph.filter(e=>!e.lache)}function Px(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=V8}}function jR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function GR(){const e=qR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(OR(),UR()),NR(),jR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<IR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>ee.ondeImplo+ee.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>J8&&(l.bouPop=-1)}function zR(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const VR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Al=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function pi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Tx=e=>Math.max(0,Math.min(1,e)),p1=(e,t)=>(e%t+t)%t,m1=[228,233,246],JR=[174,185,224],WR=[185,166,204],is=375,HR=[.05,.15],Cg={retard:30,duree:300},Fa={alea:No(Tt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function YR(e){return pi((e-.3)/.6)}function Xf(){return Fa.presence*Tt.charge}function XR(e,t){return e<0?0:e<t.monte?pi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function bh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*XR(e.age-o.d,o));return n}function Hp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function G3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Hp(e)}function KR(e,t){const n=is*.27,o=is*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const v=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+v*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function ZR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:is*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=KR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Tt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Hp(s)}function eF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:is*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Hp(o)}function tF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Tt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Hp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:is*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function nF(e,t,n,o=!1){const r=Fa;r.presence=YR(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Cg.retard+Cg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ne(),c=i(),u=i(),f=i();if(!o&&c<Tt.lointains/3600*s){const d=eF(i,t,n);r.eclairs.push(a?G3(d):d)}if(!o&&r.calme>Tt.ecart&&u<Tt.eclairs/3600*s*s*1.6){const d=ZR(i,t,f<Tt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(G3(d));else{r.eclairs.push(d);const h=Math.round(Tt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(tF(i,d,t))}}}function oF(){let e=0;for(const t of Fa.traits){const n=(t-Cg.retard)/60;n>0&&(e+=.6*pi(n/.8)*(1-pi((n-1.5)/3.5)))}return Tt.pluie*(.8*Fa.presence+Math.min(1,e))}function rF(){return Fa.eclairs.length>0}function sF(e,t){const n=[];if(e<=0)return n;for(const o of Fa.eclairs){const r=bh(o)*Tt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*pi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function iF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Dx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function aF(e){return 1-Dx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const $c=3;function cF(e,t,n){const o=No(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(is/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Tx(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=p1(h,r),v=p1(h+1,r),A=a[p*r+M]+(a[p*r+v]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+v]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function u2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([cF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Tx((u/i-.5)*2.4+.5)}}function lF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=is*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=pi(a)*Math.min(1,.45+.75*r),u=1-pi((i-o)/120),f=pi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function uF(e){return{corps:u2(e.graine,e.periode,260,5),detail:u2(e.graine+7,e.periode,70,4),bord:u2(e.graine+13,e.periode,340,3)}}let Od=null,z3=!1;function fF(){if(Od||z3)return Od;const e=[];for(const t of Dx){const n=Math.ceil(is*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/$c),r=Math.ceil(n/$c),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return z3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=uF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=lF(t,f,h*$c,d*$c),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Od=e,Od}let uc=null;function Y8(e,t){if(uc&&uc.W===e&&uc.H===t)return uc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/$c),a.height=Math.ceil(t/$c);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(uc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},uc)}function X8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function K8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let V3=[];function dF(e,t,n){const o=Al(n),r=V3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),eC(i,t.width,t.height,n),V3[e]={cle:o,toile:s},s):null}let J3=null,vu=null,Ud=0;const hF=.5/255;function kg(e,t,n,o,r,s){if(!o.length)return;const i=Y8(t,n);if(i){if(J3!==o){J3=o,vu=null,Ud=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?WR:JR;Ud=Math.min(1,Ud+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);vu=X8(vu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let v=0;v<=6;v++)M.addColorStop(v/6,Al(m,p*Math.pow(1-v/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}vu&&Ud*s>=hF&&K8(e,i.c,t,n,vu,s)}}function pF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),Z8(e,t,n,o,r,s,i,a)}function Z8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-p1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function eC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Al(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function mF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=fF(),u=Y8(t,n);if(!c||!u)return;const f=n/is,d=-(1-Fa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:v}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=v+d*.6,k=y.r*f;h=X8(h,{x0:M-k,y0:w-k,x1:M+k,y1:w+k});const E=p.createRadialGradient(M,w,0,M,w,k);for(let C=0;C<=6;C++)E.addColorStop(C/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-C/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,w-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Dx.forEach((y,b)=>{const M=c[b],v=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=dF(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-p1(A,v);E<t;E+=v)e.drawImage(w,E,d,v,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,Z8(g,t,n,M.sombre,v,M.haut*f,A,d),g.globalAlpha=1),pF(u.bx,t,n,M.clair,v,M.haut*f,A,d);const k=u.bx;k.globalCompositeOperation="source-in",k.drawImage(u.a,0,0),eC(k,u.b.width,u.b.height,m1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&K8(e,u.d,t,n,h)}function gF(e){const t=bh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*bh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*bh(e,n=>!!n.premier)+3*t),avance:e.age<0?Tx((e.age+5)/5):1}}const tC=[[9,.05],[4,.13],[1.5,.9]];function nC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of tC)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Al(r,0)),d.addColorStop(1,Al(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,v]=h[b];if(v>i)break;y?e.lineTo(M,v):(e.moveTo(M,v),y=!0)}e.stroke()}}}let W3=new WeakMap;function H3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=tC[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),nC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function oC(e,t,n,o,r,s,i){const a=Math.min(1,Tt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=gF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?VR(m1,r,.25):m1;if(e.save(),e.translate(f.x-(s-f.defile0)*HR[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;nC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${Al(y)}|${b}|${g}`;let v=W3.get(f);(!v||v.cle!==M)&&(v={cle:M,tronc:H3(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:H3(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},W3.set(f,v));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,k]of[[v.branches,p],[v.tronc,h]])!w||k<.01||(e.globalAlpha=k,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const g1={actif:!1};function rC(){return g1.actif&&l.lives<=1}const Mu=.17,f2=.43,Ds=.83,y0=e=>Math.max(0,Math.min(1,e)),yt=e=>{const t=y0(e);return t*t*(3-2*t)},Y3=e=>{const t=y0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function yF(e){const t=yt(e/Mu),n=y0((e-Mu)/(Ds-Mu)),o=.8*yt((e-Mu)/(f2-Mu))+.2*yt((e-Ds)/((1-Ds)*.7)),r=1-yt((e-Ds)/((1-Ds)*.6)),s=y0((e-f2)/(Ds-f2)),i=y0((e-Ds)/(1-Ds)),c=-.3*t*(1-Y3(n*3))+3*Math.PI*Y3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function Bx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function bF(e,t,n,o,r,s){if(r<=0||r>=1||ne())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*yt(r);e.save(),e.strokeStyle=Ke,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=cr,Lo=26,Gt=Lo,Yr=G.detache+G.elan,Ic=G.hisse+G.coups*G.coup,Ei=Ic+G.pose,sC=Ei+G.formation,Wo=sC+G.tient,iC=Wo+G.retrait,el=iC,na=el+G.fane,Zs={mue:Ei,mueFin:sC,lache:Wo,retraitFin:iC,vol:Wo+G.reprise,feuille:na,fin:na+G.feuille},xF=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ye=(e,t)=>e[t];function vF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function aC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-yt((n-.5)/.5),u:n}}const MF=e=>yt((e-Ei)/G.efface);function wF(e){return e<Wo||e>=Zs.vol?0:-3*Math.sin(Math.PI*(e-Wo)/G.reprise)}function X3(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Gt),qy:new Float32Array(Gt),qxAvant:new Float32Array(Gt),qyAvant:new Float32Array(Gt),nee:!1,chute:null,glisse:0}}function cC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function AF(e,t,n,o){const{poids:r,bas0:s,haut:i}=cC(e.e,o),a=r/G.raideur,c=k=>{const E=xF[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=Ic){const k=t>=el?i+G.descend*yt((t-el)/G.fane):i;return{x:n/3,y:k,k:G.raideur,ecrase:0,effort:0}}const u=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-u*G.coup)/G.coup,d=c(u),h=c(u+1),p=k=>k>0&&k<G.coups?G.cede*e.e:0,m=d.y+p(u),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,v,A=0,w=0;if(f<.2)A=yt(f/.2),b=m+g*A,M=d.x,v=G.raideur*.85;else if(f<.74){const k=(f-.2)/.54;w=Math.sin(Math.PI*k),A=1-yt(k/.3);const E=yt(k);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,v=G.raideur*1.5}else b=y+(h.y+p(u+1)-y)*yt((f-.74)/.26),M=h.x,v=G.raideur*.8;return{x:M,y:b-r/v,k:v,ecrase:A,effort:w}}function CF(e,t,n,o){const{L:r,poids:s}=cC(e.e,n),i=t>=G.accroche&&t<Wo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Ei){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function kF(e,t){return e<G.arret?t*yt((e-Yr)/(G.arret-Yr)):e<Wo?t-7:Math.max(.01,(t-7)*(1-yt((e-Wo)/G.retrait)))}function LF(e,t,n,o,r,s){if(t<G.accroche||t>=Wo)return null;if(t<Ei){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*yt((t-Ei)/G.formation)]}function EF(e,t,n,o,r,s){if(t<Yr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=G.queue*e.e,d=kF(t,f)/(Gt-1),h=LF(e,t,n,o,r,s);for(let p=1;p<Gt;p++){const m=(ye(i,p)-ye(c,p))*.985,g=(ye(a,p)-ye(u,p))*.985;c[p]=ye(i,p),u[p]=ye(a,p),i[p]=ye(i,p)+m,a[p]=ye(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Gt-7;g<Gt;g++){const y=(g-(Gt-8))/7;i[g]=ye(i,g)+z((p-ye(i,g))*.05,-3,3)*y,a[g]=ye(a,g)+z((m-ye(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Gt-1]=h[0],a[Gt-1]=h[1];else for(let p=1;p<Gt-1;p++)i[p]=ye(i,p)+(ye(i,p-1)+ye(i,p+1)-2*ye(i,p))*.3,a[p]=ye(a,p)+(ye(a,p-1)+ye(a,p+1)-2*ye(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Gt-1;m++){const g=ye(i,m+1)-ye(i,m),y=ye(a,m+1)-ye(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,v=m+1===Gt-1&&h?0:1,A=M+v;if(!A)continue;const w=(b-d)/b/A;i[m]=ye(i,m)+g*w*M,a[m]=ye(a,m)+y*w*M,i[m+1]=ye(i,m+1)-g*w*v,a[m+1]=ye(a,m+1)-y*w*v}if(!(t<Wo))for(let p=1;p<Gt;p++){const m=ye(i,p)-ye(i,p-1),g=ye(a,p)-ye(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ye(i,p-1)+m/y*d,a[p]=ye(a,p-1)+g/y*d)}}function K3(e,t,n){const o=z((t-Yr)/(G.arret-Yr),0,1),r=n-G.tenue*e.e;return vF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function lC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=ye(e.qx,Gt-1),e.by=ye(e.qy,Gt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Yr){const g=yt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=K3(e,o,n),[b,M]=K3(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const v=e.large0*(1+G.gonfle);e.largeur=v+(G.largeur-v)*yt((o-Yr)/(G.arret-Yr))}else if(o<na){const g=AF(e,o,t,n);r=g.ecrase,s=g.effort,CF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=aC(o-na,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<Wo,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=yt((o-el)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=el&&o<na&&(e.largeur=G.largeur*(1-.12*f));const d=z((o-G.hisse)/(Ic-G.hisse),0,1)*G.coute;if(o<el?e.terni=d:o<na?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<na){const g=-Math.atan2(ye(e.qx,4)-ye(e.qx,0),Math.max(1,ye(e.qy,4)-ye(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=Ic?yt((o-Ic)/(Ei-Ic)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;EF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Yr&&e.y>=G.largeur*.75&&(e.relais=o)}function SF(e,t,n){return e.t<Ei?[e.vuX,e.vuY]:[t/3,n/2+wF(e.t)]}const pt=cr;function Lg(e,t,n){return Math.max(t,Math.min(n,e))}function Eg(e){const t=Lg(e,0,1);return t*t*(3-2*t)}function Z3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const PF=pt.dessous-pt.detache-pt.elan;function d2(e,t,n,o){const r=Lg((e-pt.elan)/PF,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=Z3(i,a,c,u,s),[h,p]=Z3(i,a,c,u,Math.max(0,s-.03)),m=Lg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*Eg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function TF(e,t,n,o){if(e<pt.elan){const m=Eg(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return d2(e,t,n,o);const s=d2(r,t,n,o),i=d2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,u=Math.min(e,c)-r,f=Eg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=aC(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function DF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function BF(e,t){if(ne())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=X3(l.width-30,-20,pt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=X3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Lc=null;function RF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function uC(e){return e.dernier?TF(e.age,e.cx,e.cy,e.porte):DF(e)}function fC(){const e=l.sauveur,t=e?uC(e):null;if(!e||!t){Lc?.remove(),Lc=null;return}Lc??=RF(),Lc.style.height=`${e.bas}px`;const n=Lc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function FF(){const e=l.sauveur;e&&(e.age++,uC(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||lC(t,l.width,l.height),t.t>Zs.feuille&&(t.glisse+=r1.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Zs.fin&&(l.porteur=null)),(Lc||l.sauveur)&&fC()}function $F(){l.sauveur=null,l.porteur=null,fC()}const Y0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],e5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function IF(e){let t=e5[0]?.parts??{};for(const n of e5)e>=n.a&&(t=n.parts);return t}function qF(e,t){const n=Y0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of Y0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function t5(e,t){const n=Y0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of Y0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const h2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",n5=e=>e==="porte"||e==="serie";function Yp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function dC(e){return Math.max(0,e-Et)/2}function _F(e,t){return Math.max(0,e)*fi*lx.allure+dC(t)}function OF(e,t){return Math.max(0,e-dC(t))/(fi*lx.allure)}function UF(e){return e==="haut"?"bas":"haut"}function Sg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function NF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Ze.apres||n)return!1;l.dernierFendu=!0;const o=$e()<.5?"haut":"bas",r=t===1?Jn(Ze.distMin,Ze.distMax):Jn(Ze.foncerMin,Ze.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function QF(e,t){if(e.x-t.dist<=l.birdX+Et+Ze.gardeFonce)return!1;const n=e.x-t.dist-Ze.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function jF(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ze.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=OF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Et-c*Yp())}return r}function o5(e,t){return t.sens===-1&&!QF(e,t)&&(t.sens=1,t.dist=Jn(Ze.distMin,Ze.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,jF(e,t)),t.dist>=Ze.reculMin)}function GF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Sg(t.t/Ze.recul))*t.dist}function r5(e){return e.x>l.birdX+Et+Ze.garde}function s5(){return!l.injecting&&l.tnPhase==="none"}function zF(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ze.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ze.eclatVie})}}function VF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=UF(t.cote),t.etat="fini",zF(e,t.cote)}function JF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?Ze.declicFonce:Ze.declic;if(t.x+o/2>l.width*r)continue;s5()&&r5(t)&&o5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Ze.presage)continue;s5()&&r5(t)&&o5(t,n)?VF(t,n,e):n.etat="fini"}else{const o=Sg(n.t/Ze.recul);n.t=Math.min(Ze.recul,n.t+l.slowMul),t.x+=(Sg(n.t/Ze.recul)-o)*n.dist*(n.sens??1),n.t>=Ze.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const Pg=["dot","square","diamond","bar"];function hC(e,t){const n=Pg[$e()*Pg.length|0];if(n==="bar"){const o=Jn(22,50),r=Jn(8,16);return $e()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function WF(e=!1){const t=8+Math.min(8,l.progress*.015)+$e()*12,n=22,o=hC(n+$e()*(l.height-2*n),t);XF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function HF(e,t){const{width:n,height:o}=l,r=Yp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=l.birdX-Et)continue;const y=GF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Et))/r,c=s?Math.max(0,i+(s.w??ge)-(l.birdX-Et))/r:0,u=a-Math.max(lx.reaction,c),f=s?s.cy??o/2:l.birdY,d=_F(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function Tg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function pC(e){return!e.dead&&!e.bouncy&&Pg.includes(e.t)}function YF(e,t,n){const o=hg.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function XF(e,t){const[n,o,r,s]=xa(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!YF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Et,g+y/2+i+Et])}const c=W0()<mg.jusqua?KF():[];if(!a.length&&!c.length)return;const u=l.height,f=mg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=Tg(d,t,u-t,[...a,...h])??Tg(d,t,u-t,a);p!==null&&(e.y=p)}function KF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<mg.voisins;t--){const n=l.obs[t];!n||!pC(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function Dg(e,t){const[n,o]=HF(e,t),r=$e(),s=l.width,i=l.obs.filter(u=>{if(!pC(u))return!1;const[f,,d]=xa(u);return d>s-hg.garde&&f<s+ge+hg.garde}),a=i.map(u=>{const[,f,,d]=xa(u);return[f-e-Et,d+e+Et]}),c=Tg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=xa(u);if(d<=c-e-Et||f>=c+e+Et)continue;const h=c-e-Et-d,p=c+e+Et-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function ZF(e=null){const t=z(l.currentGap+($e()-.5)*20,60,180),o=Dg(t/2,t/2+8),r={t:"couloir",x:l.width,w:ge,cy:o,gap:t},s=NF(r,e);return l.obs.push(r),s}function e$(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Jn(50,100),m=h/2+20,g=f===null?Dg(h/2,m+o):z(f+($e()<.5?-1:1)*Jn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=lB,l.serieCD=uB;return}let r=130-Math.min(70,l.progress*.05)-$e()*55;r=z(r,40,130);const i=r/2+20,a=Dg(r/2,i+o);l.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const mC=2;function gC(){const e=z(yC(40),50,110),t=Math.max(40,e-60);return Jn(t,e)}function yC(e){return(l.width-(l.birdX+e))/Yp()-mC}function i5(e,t){return Math.max(1,Math.min(Jn(45,90),bC(e,t)))}function bC(e,t){const n=Yp()+Math.max(0,-t);return(e-(l.birdX+40))/n-mC}function xC(e){const t=Math.max(1,bC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function vC(e,t){const n=e+$e()*(l.height-2*e);return t?t.hauteur(n,e):n}function xh(e="simple",t){const{dirs:o}=h1("bomb");l.obs.push({t:"bomb",x:l.width,y:vC(22,t),life:0,fuse:t?t.meche():gC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function vh(e="simple",t){const{dirs:o}=h1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:vC(30,t),life:0,fuse:t?t.meche():gC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function a5(e=!1){l.obs.push({t:"heart",x:l.width,y:22+$e()*(l.height-44),s:e?k3*nn.taille:k3,...e?{rare:!0,battu:0}:{}})}function t$(){const e=ge+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const p2=.02,n$=.03*nn.part;function o$(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=W0()+fB),W0()<l.coeurApres}function r$(){qi("decor");const e=$e(),t=o$();if(e<p2)return l.lives<ao&&!t?a5():l.lives===ao&&e<n$&&N8("coeurRare")?a5(!0):u5(l5(e/p2));u5(l5(MC(e,p2,1)))}function MC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const c5=3;function l5(e){const t=IF(W0()),n=t5(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return h2(n)&&l.mursDus.length<c5&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=n5(n)&&!r(n)?n:null,u}const s=u=>h2(u)&&l.couloirCD>0||n5(u)&&l.porteCD>0||r(u);if(!s(n))return n;h2(n)?l.mursDus.length<c5&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of Y0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=qF(n,t);return t5(MC(e,a,c),i)}function u5(e){switch(e){case"flottant":case"retour":return WF(e==="retour");case"porte":case"serie":return e$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=ZF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return xh("simple");case"gigogne":return xh("gigogne");case"muette":return xh("muette");case"carree":return vh("simple");case"carreeGigogne":return vh("gigogne");case"carreeMuette":return vh("muette")}}function s$(e){const{tn:t}=l;if(!t)return;qi("afflux");const n=26,o=n+$e()*(l.height-2*n),r=hC(o,e*Jn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=($e()<.5?-1:1)*Jn(.42,.84),c=Math.atan2(i,s)+a,u=Jn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function Bg(e){return e.trem!==void 0}function Rx(e,t=Pr){const n=Bg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function wC(e,t=Pr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Mh(e,t=Ra,n=Pr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ke.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function AC(e,t=Pr,n=Ra){for(const o of Rx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const i$=Math.max(Pr.terniT,gr.terniT);function a$(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<i$&&t.terni++}const c$=[1,1.5,2];let Xp=1;function Nie(){return Xp}function Qie(e){c$.includes(e)&&(Xp=e)}function CC(e){return e*Xp}function l$(e){return e/Math.sqrt(Xp)}let kC=Ne.echos;function u$(){return kC}function jie(e){kC=e}const f$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Rg={...f$};function LC(){return Rg}function Gie(e){Rg={...Rg,...e}}function Ae(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const EC=4,tl=512,no=96,SC=1.5,f5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],d$=7,h$=9.4,PC=.9,TC=1.6,d5=Math.PI*2,Kp=gB;function p$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function m$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const g$=1+Kp.irregulier*(PC+TC),h5=new Map;function y$(e){let t=h5.get(e);if(t)return t;t=new Float32Array(tl*no);const n=f5.map(([s,i],a)=>({m:s,a:i,p:Ae(7,e,a,0)*d5,w:(Ae(7,e,a,1)-.5)*h$})),o=f5.reduce((s,[,i])=>s+i,0),r=Array.from({length:d$},(s,i)=>({th:Ae(7,e,10+i,0)*d5,l:.12+Ae(7,e,10+i,1)*.25,u0:Ae(7,e,10+i,2),ul:.25+Ae(7,e,10+i,3)*.4}));for(let s=0;s<tl;s++){const i=m$(s/tl*4);for(let a=0;a<no;a++){const c=a/(no-1)*SC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*no+a]=1+Kp.irregulier*(PC*u/o+TC*f)}}return h5.set(e,t),t}function b$(e,t,n,o){const r=y$(e),s=p$(t,n)/4*tl,i=Math.min(no-1.001,Math.max(0,o/SC*(no-1))),a=Math.floor(s)%tl,c=(a+1)%tl,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*no+u]+(r[c*no+u]-r[a*no+u])*f,p=r[a*no+u+1]+(r[c*no+u+1]-r[a*no+u+1])*f;return h+(p-h)*d}function x$(e,t,n,o){return Math.min(1,DC(e,t,n,o))**(1/Kp.lent)}function DC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(b$(o,e,t,r/n)*n)}function v$(e,t){return Math.min(1,Math.max(0,e)/(g$*t))**(1/Kp.lent)}const M$=32,X0=4,ze=Math.round(Ne.de/_),w$=Math.round(Ne.fin/_)-ze,ei=(()=>{const e=Ne.accelere,t=Math.max(_,e.fin-ze*_),n=w$*_,o=Math.LN2/e.doublement,r=c=>Ne.elan.part*-Math.expm1(-c/Ne.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*_);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function BC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ei.length-1;for(;o-n>1;){const i=n+o>>1;ei[i]<=t?n=i:o=i}const r=ei[n],s=ei[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function A$(e){const t=e-ze;if(t<=0)return 0;const n=ei.length-1;if(t>=n)return 1;const o=Math.floor(t);return ei[o]+(ei[o+1]-ei[o])*(t-o)}function RC(e){return ze+Math.round(BC(e))}function C$(e){return ze+Math.floor(BC(e)-1e-6)}function yr(){return RC(1)}const FC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function $C(e){return Ne.pas*e/375}function IC(e,t,n,o,r){const s=e>0&&e<n?(Ae(X0,e,t,0)-.5)*Ne.bouge*r:0,i=t>0&&t<o?(Ae(X0,e,t,1)-.5)*Ne.bouge*r:0;return[e*r+s,t*r+i]}function k$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const wu=new Map;function Fx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=wu.get(o);if(r!==void 0)return r;let s=k$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,DC(u-n.x,f-n.y,s,EC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return wu.size>=4&&wu.delete(wu.keys().next().value),wu.set(o,s),s}function p5(e,t,n){const o=Math.min(1,e/Ne.elan.part),r=Ne.proche*e+(1-Ne.proche)*o*Ae(X0,t,n,2);return RC(r)}function $x(e){return wt.point.coeur*e/oe.ecranRef}function m5(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return x$(g*M,y*M,i,EC)}function*qC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ne.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=m5(e,t,u,f,c,n,o,r);if(d>=Ne.morceaux){const h=p5(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,p5(m5(e,t,h,p,1,n,o,r),h,p),1)}}}function L$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Au=new Map,E$=4;function S$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Au.get(o);if(r)return r;const s=$C(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Fx(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=IC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);L$(qC({ny:a,sx:u,sy:f},i,n,c,$x(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Au.size>=E$&&Au.delete(Au.keys().next().value),Au.set(o,h),h}function P$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function T$(e,t,n,o,r,s=!1){const i=S$(n,o,r),a=P$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*D$(e,t,n,o,r,s=2e3){const i=$C(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let C=0;C<=a;C++){C&&C%h===0&&(yield);for(let T=0;T<=c;T++){const[S,P]=IC(C,T,a,c,i);f[C*(c+1)+T]=S,d[C*(c+1)+T]=P}}const p=ze,m=yr()-p,g=Fx(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*qC({ny:c,sx:f,sy:d},a,n,g,$x(t),(C,T,S,P)=>{y[C*c+T]=S,b[C*c+T]=P},Math.max(1,Math.floor(s/(Ne.bloc*c))));const M=new Uint8Array(u),v=Math.min(1,r);let A=p;for(let C=0;C<u;C++){C&&C%s===0&&(yield);const T=Math.floor(C/c),S=C-T*c,P=T*(c+1)+S,$=(T+1)*(c+1)+S,R=(f[P]+f[$]+f[$+1]+f[P+1])/4;(d[P]+d[$]+d[$+1]+d[P+1])/4;const F=y[C];if(b[C]){const I=b[C]===1?v*Ne.envolFin:v;M[C]=Ae(X0,T,S,3)<I?1:0}S===c-1&&Math.abs(R-e/2)<M$+i&&(A=Math.max(A,F))}const w=new Int32Array(m+2);for(let C=0;C<u;C++)w[y[C]-p+1]++;for(let C=1;C<w.length;C++)w[C]+=w[C-1];const k=w.slice(0,m+1),E=new Uint32Array(u);for(let C=0;C<u;C++)E[k[y[C]-p]++]=C;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function _C(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function B$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function R$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-ze+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function F$(e,t){const n=Math.floor(t/e.ny);return Math.floor(Ae(X0,n,t-n*e.ny,4)*4294967296)}function $$(e){if(e<ze)return 0;const t=Math.max(Ne.lisere.min/_,Ne.lisere.part*(yr()-ze));return FC((e-ze)/t)}function OC(e){return e<ze?0:FC((e-ze)/(Ne.zephyr/_))}function I$(e,t){return t>=e.basFini}function q$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;_C(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const nl=(e,t,n)=>Math.max(t,Math.min(n,e)),Cu=(e,t,n)=>e+(t-e)*n,y1=e=>{const t=nl(e,0,1);return t*t*(3-2*t)},xs=Math.round(oe.montee/_),UC=Math.round((oe.montee+oe.effondrement)/_);function _$(e){const t=1-oe.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(oe.accel*o)-1)/(Math.exp(oe.accel)-1)}const g5=(()=>{const t=1-(1-(1-oe.douceur))/2;return oe.accel/(Math.expm1(oe.accel)*t)})(),O$=Math.round(Ne.de/_)*_/oe.montee,NC=1.3;function QC(e,t){const o=NC*(1-t)/((1-O$)*oe.montee)*$a/Math.max(1e-6,e);return nl((o-g5)/(1-g5),0,1)}function jC(e,t){return t*e+(1-t)*_$(e)}function U$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;jC(s,t)<e?n=s:o=s}return(n+o)/2}const $a=oe.effondrement+oe.entree;function N$(){const e=oe.seuil,t=oe.ecranRef,n=Kf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/oe.rMontee),r=Math.log(e.r*n/oe.rMontee)/o,s=oe.montee+$a,i=QC(o,wt.point.coeur/oe.rMontee),a=Math.min(oe.montee+U$(r,i)*$a,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const kt=N$(),Tr=Math.round((oe.montee+$a)/_)+kt.ajout;function vt(e){const t=e*_;if(t<=kt.a)return e;const n=t-kt.a;if(n>=kt.horloge)return e-kt.ajout;const o=kt.duree/kt.horloge,r=Math.PI*n/kt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(kt.a+kt.duree*i/Math.PI)/_}const fc={milieu:kt.milieu,b:kt.a+kt.duree};function Q$(e){const t=vt(e)*_-kt.a;return t>0&&t<kt.duree?Math.sin(Math.PI*t/kt.duree)**2:0}const Za=Math.round((kt.a+kt.horloge/2)/_);function GC(e){const t=vt(e)*_;return 1-y1((t-(kt.milieu-oe.seuil.eteint))/oe.seuil.eteint)}const Fg=Math.round(Ne.de/_);function zC(e){return y1((vt(e)*_-oe.montee)/$a)}function j$(e){const t=vt(e)*_;if(t<oe.montee)return{phase:"montee",part:Math.max(0,t/oe.montee)};const n=t-oe.montee;if(n<oe.effondrement)return{phase:"effondrement",part:n/oe.effondrement};const o=n-oe.effondrement;return o<oe.entree?{phase:"entree",part:o/oe.entree}:{phase:"tube",part:0}}function Ho(e){const t=vt(e)*_;return{montee:nl(t/oe.montee,0,1),effondrement:nl((t-oe.montee)/oe.effondrement,0,1),entree:nl((t-oe.montee-oe.effondrement)/oe.entree,0,1)}}function Kf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function G$(e,t,n){const o=Ho(e).montee,r=t.h/oe.ecranRef,s=oe.rMontee*r,i=Kf(t,n),a=Ho(Fg).montee;let c=e>=Fg?Cu(wt.point.coeur*r,s,((o-a)/(1-a))**NC):0;const u=nl((vt(e)*_-oe.montee)/$a,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*jC(u,QC(g,wt.point.coeur/oe.rMontee)))}const f=y1(A$(e))**2,d=Cu(t.x+t.w*oe.x,t.x+t.w/2,f),h=Cu(t.y+t.h*oe.y,t.y+t.h/2,f),p=yr()*_,m=y1((vt(e)*_-p)/Math.max(_,oe.montee+$a-p));return{x:Cu(d,n.x,m),y:Cu(h,n.y,m),r:c}}const $g=Oe.cadre,z$=(e,t,n)=>Math.max(t,Math.min(n,e)),Nd=(e,t,n)=>e+(t-e)*n,ol=ze,VC=Tr-Math.round($g.avance/_),JC=Tr-1,V$=1.5;function J$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=z$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Nd(d,p,y/g),y0:Nd(h,m,y/g),x1:Nd(d,p,(y+1)/g),y1:Nd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function W$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function H$(e,t,n,o){return e.map((r,s)=>{const i=W$(r);return{...r,tb:Math.min(JC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Ae(5,s,0,1)<Math.min(1,$g.envol*CC($g.densite))}})}function Y$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(JC,Math.max(i.tb,n))}})}function X$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ni=(e,t,n)=>Math.max(t,Math.min(n,e)),K$=(e,t,n)=>e+(t-e)*n,Wt=e=>{const t=Ni(e,0,1);return t*t*(3-2*t)};function Z$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const eI=Z$(.2,.7,.3,1),mi=be.monts,qn=be.zephyr,Ig=mi.traversee+mi.descente,Ix=[0,1,2,3].map(e=>mi.debut+e*mi.ecart),qg=qn.naissanceDebut,_g=qg+qn.naissanceDuree,Og=_g+qn.voyage,WC=Og+qn.deroule,uu=WC+qn.plane,tI=be.ciel.debut+be.ciel.duree,ur=Math.max(Ix[3]+Ig+mi.sechage,be.bandeau.debut+be.bandeau.echelon+be.bandeau.fondu,be.cadre.debut+be.cadre.fondu,uu+.3,tI+be.page.lavage+be.page.retardVrai),nI=Ni(be.reserve.extinction,uu,ur-.3),HC={main:uu},oI=Math.round(ur*60);function b1(e,t){const n=be.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ni((e-n.debut)/n.duree,0,1),a=.7*i+.3*Wt(i);return{y:r+(s-r)*a,e:a}}function rI(e,t){const n=be.ciel;let o=n.debut,r=n.debut+n.duree;if(b1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;b1(i,t).y<e?o=i:r=i}return r}function qx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const x1=Math.PI*2,sI=x1*qx(5,1,2,3),iI=x1*qx(5,4,5,6);function aI(e,t){return be.ciel.ondulation*t*(1/3*Math.sin(x1*e/(60*t)+sI)+2/3*Math.sin(x1*e/(220*t)+iI))}function YC(e){return Wt((e-be.ciel.debut)/be.ciel.duree)}function XC(e){return 1-YC(e)}function cI(e,t,n,o,r){const s=Ix[e];if(t<s)return null;const i=(t-s-Ig)/mi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ni((t-s)/Ig,0,1),u=a*mi.traversee/mi.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Wt(i),seche:!0}}function lI(e,t){return Ni((t-Ix[e])/.5,0,1)}function y5(e,t,n,o){const r=rI(t,n)+(o?be.page.retardVrai:0);return Ni((e-r)/be.page.lavage,0,1)}function Ug(e){return 1-Wt((e-.15)/.4)}const uI=10.5;function fI(e){if(e>=ur)return null;const t=nI,n=1-Wt((e-t)/(.6*(ur-t))),o=1-Wt((e-(t+.3*(ur-t)))/(.7*(ur-t))),r=be.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function dI(e,t,n,o,r=1){if(e<qg)return null;const s=qn.naissanceRayon/uI,i=fI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(qn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<_g){const p=Wt((e-qg)/qn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Wt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:qn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Og){const p=Wt((e-_g)/qn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:K$(s,1,p),peur:qn.peur*(1-p),regard:f(g,y)}}if(e<WC){const p=(e-Og)/qn.deroule,m=Wt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-qn.souffle*r*Math.sin(Math.PI*Ni(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<uu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function hI(e,t,n){const o=Wt((e-.6)/.4);if(o<=0)return null;const r=1-Wt((e-(ur-.3))/.3),s=be.reserve,i=e<uu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=ur?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function pI(e,t,n,o=!1){const r=be.bandeau;return o?n>=r.debut?1:0:eI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function KC(e,t=!1){const n=be.cadre;return t?e>=n.debut?1:0:Wt((e-n.debut)/n.fondu)}function mI(e){return Ni((e-uu)/be.stick,0,1)}function gI(e){return e<be.rampe?0:Wt((e-be.rampe)/(ur-be.rampe))}function yI(e){return 1-Wt((e-(ur-be.pluie))/be.pluie)}function vs(e=l){return e.gcPhase!=="none"}function fa(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function bI(e=l){return e.gcPhase==="montee"&&e.gcT>=Fg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Cr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function tr(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Ng(e=l){return e.gcPhase==="retour"&&tr(e)>=HC.main}const m2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function K0(e){const t=Ho(e),n=_e.zephyr,o=Math.max(m2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,m2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*m2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function xI(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return gI(tr(e));case"effondrement":return 1-Ho(e.gcT).effondrement;default:return 0}}function as(e=l){return e.gcPhase==="retour"?YC(tr(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-zC(e.gcT)}function vI(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=ol+Oe.relais;case"retour":return KC(tr(e),t)<1;default:return!0}}function Cl(e,t=l){return fa(t)||vs(t)&&t.gcPremier.coupe[e]}function MI(e,t=l){const n=t.gcPremier.depart[e];if(!vs(t)||n<0)return null;const o=(t.gcT-n)*_/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function kl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Xe.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Zp(){return Math.min(l.width,l.height)}function Jt(){return Zp()*rn.coeur/ux}function wI(){return Zp()*.174}function _x(){return Zp()*rn.portee/ux}function b5(){return Zp()*rn.rupture/ux}function AI(){return l.currentSpeed*(rn.vit/2.4)}function Ll(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/wI(),0,1);return n+(1-n)*o}function cs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function CI(e,t,n){_8(e,t,n)}function ZC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Qg(e,t){const n=e.w??ge,o=Hf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(ZC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ls(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function x5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*Ll(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,v={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(v.tnS=e.tnS),ls(v)}function kI(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(x5(e,n,(i+a)/2,e.w??ge,a-i,1)),u-c>3&&t.push(x5(e,n,(c+u)/2,e.w??ge,u-c,-1))}function em(){const{braise:e}=l;e&&(gr.tremble>0?e.trem=0:ek())}function ek(){const{braise:e}=l;if(!e)return;const t=gr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ls({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ls({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}AC(e,t,ki),l.braise=null}function LI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ls({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function ec(){const{relic:e}=l;e&&(Pr.tremble>0?e.trem=0:tk())}function tk(){const{relic:e}=l;if(!e)return;const t=Pr,n=e.s*.6-Np/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ls({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ls({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}AC(e),l.relic=null}function EI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Mx(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,ec(),em())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/mh),s=e+Jt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=rn.fond*r*l.slowMul;l.birdX=Math.min(e-De,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,on+De,t-on-De);const d=Math.min(1,l.tnWarn/mh);l.tnScroll=1-(1-C3)*(1-(1-d)*(1-d)),l.tnWarn>=mh&&(l.tn={x:e+Jt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=AI()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,rn.chase)*l.slowMul,n.y=z(n.y,Jt(),t-Jt()),n.ring+=.05*l.slowMul,n.x<-Jt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/VD)),l.tnScroll=1-(1-C3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Jf(l,"tn"))}function SI(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/_x()),c=Math.max(0,rn.force-rn.fond),u=(rn.fond+c*Math.pow(a,rn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,De,n-De),l.birdY=z(l.birdY,on+De,o-on-De),i<Jt()?l.invulnTimer>0||g1.actif?(l.birdX=z(l.birdX-r/i*(Jt()+6),De,n-De),l.birdY=z(l.birdY-s/i*(Jt()+6),on+De,o-on-De),!1):(e(),!0):!1}function v5(e,t,n){_8(e,t,n)}function PI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Cr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=xa(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Cr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Hf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,v,A,w;f>.001?(M=m,v=-1):f<-.001?(M=g,v=1):m<g?(M=m,v=-1):(M=g,v=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(v5(n,v*M,0),o?((n.vx0??0)*v<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&xC(n)):(n.vx0=0,n.plaqX=v,n.plaqY=0,n.plaqT=3)):(v5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=xa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function TI(){const{tn:e}=l;if(!e)return;const t=_x()*1.1,n=Jt(),o=[];for(const r of l.obs){if(r.dead||cs(r))continue;const s=e.x-Ax(r),i=e.y-Cx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){M5(r)&&(Qg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*rn.frag*.06*l.slowMul,(a<b5()||r.fat>=1||M5(r))&&(Qg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){LI(r,o),r.dead=!0;continue}}}else CI(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<b5()){kI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function M5(e){const t=e.w??ge;return e.x+t>l.width||e.x<l.birdX+A3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=A3.pas)}function DI(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(s$(Jt()),l.tnAffluxT=zD):l.tnAffluxT=0}const Qd=()=>{},tc={onDeath:Qd,onLaunch:Qd,onRelicCaptured:Qd,onStake:Qd};function nk(e){Object.assign(tc,e)}const ok={relics:!1};function b0(e){return`Niveau ${e}`}const rk=[1,1.5,2,2.5,3];function Z0(e){return rk[e-1]??1}function El(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const BI=120,sk=BI+350,RI=600,FI=1e3,$I=sk+RI+FI,jd=new WeakMap;function II(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function qI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&jd.set(e,(jd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=b0(t),o.append(r),o.setAttribute("aria-label",n?`${b0(t)} réussi`:b0(t)),!(e instanceof HTMLElement))return;const s=e,i=jd.get(s)??0,a=()=>jd.get(s)===i&&s.isConnected;II(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},sk)})}function _I(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ms(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function nc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=Y.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&qI(o,Y.active?Y.level:null,t)}let jg=-1,v1=-1,ef=-1,Gg=null,qc=ao;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let co=null;const Ia=()=>D("taw")?.querySelector(".g-head h2")??null;function br(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){se(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function OI(){jg=-1,v1=-1,ef=-1,Gg=null,qc=ao,Ux()}function tm(){const e=Math.floor(l.score);e!==jg&&(jg=e,br("tawScore",e));const t=Math.floor(l.souffle);t!==v1&&(v1=t,br("tawSouffle",t));const n=l.avale.rougit>0;n!==Gg&&(Gg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==ef&&(ef=o,Si())}function Si(){const e=Math.max(0,l.lives);e>ao&&(qc=wx),Ms("tawLives",e,qc,qc-ao),Ox(),qc>ao&&e<=ao&&jI()}function Ox(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function ik(){const e=Ia();if(!e)return[];if(co===null){co=e.textContent??"",e.setAttribute("aria-label",co),se(e);for(const t of co){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function zg(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Ox();return;case"lettre":{Le.lettres.add(e.rang),ik()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&br(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,Ia()?.classList.add("parti");return}}function ak(){return[...co??Ia()?.textContent??""].length}function UI(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function NI(){return Le.coeurs}function Zf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function ed(e){if(e.sorte==="lettre"){const t=Ia();if(!t||e.rang<0)return null;if(co!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function QI(e,t=!0){if(!Le.coeurs.delete(e)||(ef=Math.max(0,l.lives),Si(),!t))return;const n=Zf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function w5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function ck(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function Ux(){if(!ck())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Ox(),co!==null){const n=Ia();n&&(n.textContent=co,n.removeAttribute("aria-label")),co=null}for(const n of t){const o=D(n);o&&br(n,o.textContent??"")}for(const n of Le.cases)w5(D(n));Le.cases.clear(),Le.nom&&w5(Ia()),Le.nom=!1}const g2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let y2=!1;function lk(e){if(e===null){if(!y2)return;y2=!1;for(const s of g2)D(s)?.style.removeProperty("opacity");const r=Ia();r&&co!==null&&!ck()&&(r.textContent=co,r.removeAttribute("aria-label"),co=null);return}y2=!0;const t=ik(),n=t.length+g2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),g2.forEach((r,s)=>o(D(r),t.length+s))}function jI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{qc=ao,Si()},{once:!0}))}function GI(){ef=Math.max(0,l.lives),Si();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>ao?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Gu(e){v1=e,br("tawSouffle",e)}function zI(){const e=D("tawSouffle");e&&(Da(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function td(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&Da(t,"bump"))}function uk(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||fa(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!Cl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!Cl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const VI=60;function JI(){const e=Xf(),t=BE(Il(N.heure,{trou:0,defi:N.etats.defi},0,e),e);return{jour:xy(t,RE),gris:xy(t,Jj),nuit:t.nuit,teinte:FE(t.nuit)}}let tf=1;function ws(){return tf}function Nx(e,t=1){const n=e.canvas;tf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-tf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let A5=-1;function WI(e=document.documentElement){const t=JI(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*VI),r=t.nuit>0;if(o===A5&&r===e.classList.contains("nuit"))return;if(A5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);tf=1;return}const s=Il(N.heure,{trou:0,defi:N.etats.defi},0,Xf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),tf=Number((t.teinte*100).toFixed(1))/100}const M1=new Map;function Qx(e,t=ws()){const n=Math.min(1,i8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=M1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,M1.set(o,r)),r}function nm(e,t=ws()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function hn(e,t=ws()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=M1.get(n);return o||(o=`#${nm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,M1.set(n,o)),o}function jx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!Cl("bleue")}function Gx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!Cl("rouge")}function w1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Gd(e,t){return e+Math.random()*(t-e)}function HI(e){if(e<0||e>=it.duree)return 0;if(e<it.montee)return e/it.montee;const t=(e-it.montee)/(it.duree-it.montee);return 1-t*t*(3-2*t)}function YI(e){const t=Math.round(Gd(it.vieMin,it.vieMax)),n=Gd(it.elanMin,it.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Gd(-.15,.15),vie:t,vieMax:t,r:Gd(it.rMin,it.rMax),cote:e}}function rl(e){if(e<0)return 0;const t=Math.min(1,e/it.course);return(1-Math.cos(Math.PI*t))/2}function C5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=it.course&&(r=-1,o=0)):o>=0&&(o++,n=HI(o),o>=it.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-it.tombe)),{presence:n,t:o,pret:t,c:r}}function k5(e,t){if(!(t<0||t>=it.emission))for(let n=0;n<it.debit;n++)l.nueeGrains.push(YI(e))}function XI(){const e=lu(),t=C5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(jx()||w1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=C5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Gx()||w1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,k5("bleue",l.nueeBleueT),k5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=it.frein,s.vy=Math.max(-.35,Math.min(it.erranceMax,s.vy+(Math.random()-.5)*it.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const L5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],KI={bleue:L5(Li),rouge:L5(au)};function oa(e,t=1){const[n,o,r]=nm(KI[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Vg=Ye.coudeTrait,ku=Vg*.9;function b2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function E5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(qa(e,t+(n-t)*i/s,o));return r}function ZI(e,t,n){const o=zx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(b2(e,E5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),oa(t.cote),Vg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));b2(e,E5(t,t.sBas,i,o),oa(t.cote),Vg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=_c(t,i,n),u=_c(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?qa(t,t.sBas,o):[a.x,a.y],h=u?qa(t,t.sHaut,o):[f.x,f.y];let p=oa(t.cote),m=ku;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=oa(t.cote,1-.75*Math.min(1,g)),m=ku+(.5-ku)*Math.min(1,g)}else{const g=gk(t,i,n);g>0&&(p=oa(t.cote,1-.5*g),m=ku+(.6-ku)*g)}b2(e,[d,h],p,m)}}function eq(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)ZI(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=oa(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=oa(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function st(e,t){return e+Math.random()*(t-e)}const et={w:Ye.ref,bord:0,r:Ye.coudeR,cote:Ye.coudeCote,rb:Ye.coinBas,bas:Ye.basLong};function tq(e){Object.assign(et,e)}function nd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function fk(e=et){const t=nd(e);return t.total>0?t.droit/t.total:1}function nq(e=et){const t=nd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function oq(e,t=et){const n=nd(t),o=n.droit+n.arc+n.cote*Ye.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function va(e,t,n=et){const o=nd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function rq(e,t){return va(e,rl(t)).x/et.w}function sq(e,t){return va(e,rl(t)).y}function om(e){l.filetGrains.length<Ye.max&&l.filetGrains.push(e)}function iq(e,t){const n=rq(e,t),o=sq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ye.traineeDebit;s++){const i=Math.round(st(22,46));om({cote:e,u:n,y:o+st(-1,1),vx:r*st(0,.35),vy:st(-.25,.45),vie:i,vieMax:i,r:st(.6,1.5)})}}function aq(e){const t=va(e,1),n=t.x/et.w,o=e==="bleue"?1:-1;for(let r=0;r<Ye.bris;r++){const s=Math.round(st(20,40));om({cote:e,u:n,y:t.y,vx:o*st(.2,1.4),vy:st(-.8,1.4),vie:s,vieMax:s,r:st(.8,1.8)})}}function cq(e){if(uq(e),Math.random()>Ye.fumee)return;const t=Math.round(st(50,95)),n=st(.01,.49);om({cote:e,u:e==="bleue"?n:1-n,y:st(-1,1),vx:st(-.12,.12),vy:st(-.22,.22),vie:t,vieMax:t,r:st(.6,1.7)})}function lq(e,t){const n=et.bord+t;return{u:(e==="bleue"?n:et.w-n)/et.w,y:et.r+Math.random()*et.cote}}function uq(e){if(et.cote<=0||Math.random()>Ye.fumeeCote)return;const t=Math.random()<.5,n=lq(e,t?-st(1,3):st(1,4)),o=Math.round(st(50,95)),r=e==="bleue"?1:-1;om({cote:e,u:n.u,y:n.y,vx:r*(t?-st(.02,.1):st(.05,.3)),vy:st(-.15,.15),vie:o,vieMax:o,r:st(.6,1.7),pale:t?1:Ye.dedans})}function fq(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,rl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ye.coudeTombe),r.a===0&&(r.e=0))}function dq(e){if(l.injecting)return null;const t=MI(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function hq(){const e=ne();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(fq(n,o,r,dq(n)),e)continue;o>0&&iq(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&aq(n),r&&o<0&&cq(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ye.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const S5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),pq={bleue:S5(Li),rouge:S5(au)};function da(e,t){const[n,o,r]=nm(pq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let P5=null,dk=0,Qr=null,A1=!1;function mq(){if(!Qr)return null;const e=Qr.y0-Qr.oy;return{yF:e,r:et.r,haut:e+et.r,bas:e+et.r+et.cote,xG:et.bord-Qr.ox,xD:et.w-et.bord-Qr.ox}}let zd=null;function gq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;dk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Qr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return tq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ye.basLong,(t/2-m-f)/2))}),d}function yq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=gq(e,t,n);if(e!==P5&&(P5=e,zd=e.getContext("2d"),A1=!1),!zd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,A1=!1),zd.setTransform(r,0,0,r,0,0),{c:zd,w:t,h:n,y0:o}}function T5(e,t,n,o){const r=va(t,rl(n)),s=r.x,i=o+r.y,a=rl(n),c=rl(Math.max(0,n-Ye.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=va(t,c+(a-c)*y/u),M=va(t,c+(a-c)*(y+1)/u),v=(y+1)/u;e.strokeStyle=da(t,v<.6?.45*v/.6:.45+(v-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=kr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,da(t,1)),h.addColorStop(.45,da(t,.55)),h.addColorStop(1,da(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function C1(e){const t=l.coudes[e];return t.a>0&&t.e>fk()}function bq(){return!C1("bleue")&&!C1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function D5(e,t,n){const o=l.coudes[t],r=fk();if(!C1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=nq(),c=nd(et),u=(c.droit+c.arc+c.cote*Ye.fonduDepuis)/c.total,f=(A,w,k)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/k)),C=[];for(let T=0;T<=E;T++){const S=va(t,A+(w-A)*T/E);C.push({x:S.x,y:n+S.y})}return C},d=A=>{e.beginPath(),A.forEach((w,k)=>k===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=kr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ye.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=da(t,s),e.lineWidth=Ye.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const v=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<v.length;A++){const w=u+(i-u)*(A+.5)/(v.length-1),k=1-oq(w),E=[v[A],v[A+1]];e.strokeStyle=g(o.a*k),e.lineWidth=Ye.coudeGomme,d(E),e.stroke(),e.strokeStyle=da(t,s*k),e.lineWidth=Ye.coudeTrait,d(E),e.stroke()}}function B5(e,t){if(!e)return;const n=C1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(et.bord+et.r-dk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function R5(){const e=yq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");B5(s,"bleue"),B5(i,"rouge");const a=bq()||fa();if(!(a&&!A1)&&(t.clearRect(0,0,n,o),A1=!a,!a)){D5(t,"bleue",r),D5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ye.grainAlpha*(c.pale??1);t.fillStyle=da(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&T5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&T5(t,"rouge",l.nueeRougeC,r),Qr&&eq(t,Qr.ox,Qr.oy),Nx(t)}}function xq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Jg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,v]=e[b],[A,w]=e[b+1],[k,E]=od(M,v,A,w,s,i),C=Math.hypot(k-s,E-i);C<c&&(c=C,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,v]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(v-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const v=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const k=e[A],E=v[v.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&v.push(k),A===g)break;A=(A+M+n)%n}return v};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function rm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Wg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function nf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function od(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function x2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let v=b;v<=M;v++)for(let A=g;A<=y;A++)c[v*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const vq=[];function hk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:vq}function x0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Mq(e,t,n){const o=e/2,r=t/2;let s=t*Vt.hauteur/2,i=s*Vt.rapport;i>e*Vt.largeur/2&&(i=e*Vt.largeur/2,s=i/Vt.rapport);const a=[];for(let p=2;p<=Vt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Vt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function wq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Aq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const v=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*v,h[1]+(y[1]-h[1])*v]),f.push(M,r)}else if(b<=0){const v=p/(p-b);u.push([h[0]+(y[0]-h[0])*v,h[1]+(y[1]-h[1])*v]),f.push(M)}h=y,p=b}return[u,f]}function F5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const $5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Cq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function kq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Vt.desordre)*t,i+(y+.5+(n()-.5)*Vt.desordre)*t])}const d=Vt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,v=-1/0;for(const[C,T]of f)y=Math.min(y,Math.floor(C/d)),b=Math.min(b,Math.floor(T/d)),M=Math.max(M,Math.floor(C/d)),v=Math.max(v,Math.floor(T/d));const A=M-y+1,w=v-b+1,k=Array.from({length:A*w},()=>[]);f.forEach(([C,T],S)=>{k[(Math.floor(T/d)-b)*A+Math.floor(C/d)-y].push(S)});const E=[];return f.map((C,T)=>{let S=[[r,i],[s,i],[s,a],[r,a]],P=[-1,-1,-1,-1];const $=Math.floor(C[0]/d),R=Math.floor(C[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const U=$+I-y,O=R+B-b;if(U<0||O<0||U>=A||O>=w)continue;const V=k[O*A+U];for(const H of V){const te=f[H];H!==T&&Math.abs(te[0]-C[0])<=d&&Math.abs(te[1]-C[1])<=d&&E.push(H)}}E.sort((I,B)=>I-B);let F=F5(S,C);for(const I of E){const B=f[I];if(S.length<3||Math.hypot(B[0]-C[0],B[1]-C[1])<1e-6)continue;const U=B[0]-C[0],O=B[1]-C[1];U*U+O*O>4*F*(1+1e-9)+1e-6||([S,P]=Aq(S,P,C,B,I),F=F5(S,C))}return{x:C[0],y:C[1],poly:S,nb:P}})};let p=h();for(let y=0;y<Vt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Cq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),v=Math.round(b*100);for(let w=-1;w<=1;w++)for(let k=-1;k<=1;k++){const E=m.get($5(M+w,v+k));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set($5(M,v),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((v,A)=>{const w=g(v);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Lq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function pk(e,t){return Math.max(Vt.passage*e,2*t+1+2*Vt.ploieMin)}const mk=e=>e/2-1,Vd=3;function I5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function Eq(e,t,n,o,r,s,i,a=Vt.voronoi){const c=Mq(e,t,r),u=o==="voronoi"?kq(c,n*a,r):wq(c,e,t,n),f=u.map(Q=>Q.poly.length>=3&&c.dedans(Q.x,Q.y)),d=pk(o==="voronoi"?n*a:n,s),h=(Q,j)=>{const X=u[Q],K=X.nb[j];return K>=0&&!!f[K]&&Lq(X,j)>=d},p=(Q,j)=>{const X=u[Q].nb[j];return X<0||!f[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((Q,j)=>{if(!f[j]||m[j]>=0)return;const X=g.length;let K=0;m[j]=X;for(const W=[j];W.length;K++){const Z=W.pop();u[Z].nb.forEach((le,Ee)=>{h(Z,Ee)&&m[le]<0&&(m[le]=X,W.push(le))})}g.push(K)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,v=-1,A=1/0,w=[[0,0],[0,0]],k=0;if(u.forEach((Q,j)=>{if(!f[j]||m[j]!==y)return;const X=Q.poly.length,K=W=>{const[Z,le]=Q.poly[W],[Ee,Se]=Q.poly[(W+1)%X];return p(j,W)&&le-Se>=Math.abs(Ee-Z)&&le>Se};for(let W=0;W<X;W++){if(!K(W)||K((W-1+X)%X))continue;let Z=W;for(;K((Z+1)%X)&&(Z+1)%X!==W;)Z=(Z+1)%X;const le=Q.poly[W],Ee=Q.poly[(Z+1)%X],Se=le[1]-Ee[1],Pe=mk(n);if(Pe<i+2||Se<2*Pe+2||Math.abs(Ee[0]-le[0])>.6*Se)continue;const nr=Math.min(Math.max(Q.y,Ee[1]+Pe+1),le[1]-Pe-1),Ss=(le[0]+Ee[0])/2+Math.abs(nr-t/2)*3;if(Ss>=A)continue;const Ps=Ts=>[le[0]+(Ee[0]-le[0])*(le[1]-Ts)/Se,Ts],It=Ps(nr-Pe),bn=Ps(nr+Pe),Ce=Math.max(It[0],bn[0])+Pe+1;P(Q.poly,Ce,It[1],bn[1])&&S(j,W,Z,Math.min(It[0],bn[0])-.5,nr-Pe-Vd,nr+Pe+Vd)&&(A=Ss,b=j,M=W,v=Z,w=[It,bn],k=Ce)}}),b<0)return null;{const Q=u[b],j=Q.poly.length;if(v!==M){const X=[];for(let Z=0;Z<j;Z++)(M<=v?Z>M&&Z<=v:Z>M||Z<=v)||X.push(Z);const K=X.map(Z=>Q.poly[Z]),W=X.map(Z=>Z===M?-1:Q.nb[Z]);M=X.indexOf(M),Q.poly=K,Q.nb=W}}const E=new Uint8Array(u.length);E[b]=1;for(const Q=[b];Q.length;){const j=Q.pop();u[j].nb.forEach((K,W)=>{h(j,W)&&!E[K]&&(E[K]=1,Q.push(K))})}u.forEach((Q,j)=>{E[j]||(f[j]=!1)});const C=new Int32Array(u.length).fill(-1),T=[];u.forEach((Q,j)=>{f[j]&&(C[j]=T.length,T.push({x:Q.x,y:Q.y,poly:Q.poly,nb:[]}))});function S(Q,j,X,K,W,Z){for(let le=0;le<u.length;le++){if(!f[le]||m[le]!==y)continue;const Ee=u[le],Se=Ee.poly.length;for(let Pe=0;Pe<Se;Pe++)if(!h(le,Pe)&&!(le===Q&&(j<=X?Pe>=j&&Pe<=X:Pe>=j||Pe<=X))&&I5(Ee.poly[Pe],Ee.poly[(Pe+1)%Se],K,W,Z))return!1}return!0}function P(Q,j,X,K){return[X+s,(X+K)/2,K-s].every(W=>nf(Q,j,W)&&Pq(Q,j,W)>=s)}const $=[];u.forEach((Q,j)=>{if(!f[j])return;const X=C[j];T[X].nb=Q.nb.map((K,W)=>h(j,W)?C[K]:(K>=0&&f[K]&&K>j&&$.push({base:[Q.poly[W],Q.poly[(W+1)%Q.poly.length]],cases:[X,C[K]]}),-1))});const R=[],F=u[b],I=F.poly[M],B=F.poly[(M+1)%F.poly.length];u.forEach((Q,j)=>{f[j]&&Q.poly.forEach((X,K)=>{!p(j,K)||j===b&&K===M||R.push({a:X,b:Q.poly[(K+1)%Q.poly.length],i:C[j],pris:!1})})});const U=(Q,j)=>Math.abs(Q[0]-j[0])<.01&&Math.abs(Q[1]-j[1])<.01,O=[I,B];let V=B,H=[B[0]-I[0],B[1]-I[1]];for(let Q=0;Q<=R.length&&!U(V,I);Q++){let j=null,X=1/0;for(const K of R){if(K.pris||!U(K.a,V))continue;const W=[K.b[0]-K.a[0],K.b[1]-K.a[1]],Z=Math.atan2(H[0]*W[1]-H[1]*W[0],H[0]*W[0]+H[1]*W[1]);Z<X&&(X=Z,j=K)}if(!j)return null;j.pris=!0,O.push(j.b),V=j.b,H=[j.b[0]-j.a[0],j.b[1]-j.a[1]]}if(!U(V,I))return null;O[O.length-1]=I;for(const Q of R)Q.pris||$.push({base:[Q.a,Q.b],cases:[Q.i,Q.i]});const{haut:te,bas:ie}=Jg(O,w),ve=[te,ie].map(Q=>{const[j,X,K]=Q,W=Math.hypot(X[0]-j[0],X[1]-j[1])<Vt.recolle,[Z,le]=W?[X,K]:[j,X];return le&&le[0]-Z[0]<-.5*Math.abs(le[1]-Z[1])?null:Z});if(!ve[0]||!ve[1]||(w=[ve[0],ve[1]],!P(F.poly,k,w[0][1],w[1][1])))return null;{const Q=Math.min(w[0][0],w[1][0])-.5,j=w[0][1]-Vd,X=w[1][1]+Vd;for(let K=1;K<O.length;K++)if(I5(O[K-1],O[K],Q,j,X))return null}return{cases:T,cote:n,entree:C[b],contour:Tq(O,r),bouche:w,xEntree:k,fixes:$,grille:null,creusage:{suite:Vt.suite,porte:Vt.porte}}}function Sq(e,t,n,o,r,s){const i=n,a=mk(n);if(a<r+2)return null;const c=pk(n,o),u=Math.min(t*zi.hauteur/2,e*zi.largeur/2),f=Math.max(2,Math.floor(u/i-zi.coeur)),d=B=>(zi.coeur+B-1)*i,h=[1,zi.premier];for(let B=2;B<=f;B++){const U=h[B-1],O=2*Math.PI*(d(B)+i/2)/U,V=2*d(B)*Math.sin(Math.PI/(2*U));h.push(O>zi.dedouble*i&&V>=c?U*2:U)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,U)=>{const O=h[B];return p[B]+(U%O+O)%O},y=B=>m/h[B],b=e/2,M=t/2,v=2*Math.PI/m,A=Math.PI-v/2,w=B=>A+(B%m+m)%m*v,k=(B,U)=>{const O=w(U);return[b+B*Math.cos(O),M+B*Math.sin(O)]},E=(B,U)=>[b+B*Math.cos(U),M+B*Math.sin(U)],C=(B,U,O)=>{const V=Math.max(2,Math.ceil((O-U)*v*B/4)),H=w(U),te=[k(B,U)];for(let ie=1;ie<V;ie++)te.push(E(B,H+(O-U)*v*ie/V));return te.push(k(B,O)),te},T=d(f+1),S=Math.asin(a/T),P=E(T,Math.PI-S),$=E(T,Math.PI+S),R=()=>{const B=Math.max(1,Math.ceil((v/2-S)*T/4)),U=w(0),O=w(1),V=[k(T,0)];for(let H=1;H<B;H++)V.push(E(T,U+(Math.PI-S-U)*H/B));V.push(P,$);for(let H=1;H<B;H++)V.push(E(T,Math.PI+S+(O-Math.PI-S)*H/B));return V.push(k(T,1)),V},F=[];{const B=d(1),U=y(1),O=Array.from({length:zi.premier},(V,H)=>C(B,H*U,(H+1)*U));F.push({x:b,y:M,poly:O.map(V=>V[0]),nb:O.map((V,H)=>g(1,H)),arcs:O,fin:O.flatMap(V=>V.slice(0,-1))})}for(let B=1;B<=f;B++){const U=h[B],O=y(B),V=d(B),H=d(B+1);for(let te=0;te<U;te++){const ie=te*O,ve=ie+O,Q=[],j=[],X=[];if(B===f){const Ee=B===f&&te===0?R():C(H,ie,ve);Q.push(Ee[0]),j.push(-1),X.push(Ee)}else{const Ee=h[B+1]/U,Se=y(B+1);for(let Pe=0;Pe<Ee;Pe++){const nr=C(H,ie+Pe*Se,ie+(Pe+1)*Se);Q.push(nr[0]),j.push(g(B+1,te*Ee+Pe)),X.push(nr)}}Q.push(k(H,ve)),j.push(g(B,te+1)),X.push(null),Q.push(k(V,ve)),j.push(B===1?0:g(B-1,Math.floor(te*h[B-1]/U))),X.push(C(V,ie,ve).reverse()),Q.push(k(V,ie)),j.push(g(B,te-1)),X.push(null);const K=[];Q.forEach((Ee,Se)=>{const Pe=X[Se];Pe?K.push(...Pe.slice(0,-1)):K.push(Ee)});const W=w(ie)+O*v/2,[Z,le]=E((V+H)/2,W);F.push({x:Z,y:le,poly:Q,nb:j,arcs:X,fin:K})}}const I=[];for(let B=0;B<m;B++){const U=F[g(f,B)].arcs?.[0];I.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:F,cote:n,entree:g(f,0),contour:I,bouche:[$,P],xEntree:Math.max($[0],P[0])+a+1,fixes:[],grille:null}}function Pq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=od(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Tq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Dq(){const e=mq();if(e)return e;const t=l.width,n=l.height,o=Ye.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ge,xD:t+Ge}}let k1=0;const Hg=(e,t,n)=>e+(t-e)*n,Bq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},bt=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Sl=e=>e.cote==="bleue"?-1:1;function Rq(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Fq(e){let t=Pl(e);const n=Wx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Hx(t,n),o++;return Math.max(1,o)}function zx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Ge;const t=l.dlLab,n=l.width+Ge;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function qa(e,t,n){if(t<e.arc){const o=-Math.PI/2+Sl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function _c(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function $q(e,t){return Bq(e.necrose,e.cede,t)}function gk(e,t,n){return t>=ke.jonction||n>=e.cede?0:$q(e,n)*(1-t/ke.jonction*.6)}function Iq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=ke.points,c=l.dlFilD,u=Math.round((o<0?ke.cedeBleue:ke.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-ke.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=qa(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(bt(ke.boutMin,ke.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function qq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Fq(e),l.dlRetrait={bleue:!1,rouge:!1},k1=l.dlS,ne())return;const t=Dq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Iq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function _q(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function sm(e){l.dlGrains.length<ke.grains&&l.dlGrains.push(e)}function q5(e,t,n){sm({k:"fibre",cote:e.cote,x:t-Sl(e),y:n,vx:-Sl(e)*bt(15,65)/60,vy:bt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function yk(e,t,n,o,r){const s=Math.round(bt(30,42));sm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:bt(.6,1.3)})}function Yg(e,t,n,o){sm({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(o?-30:-18,o?30:18)/60,vy:(bt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:bt(.45,1)})}function Oq(e,t,n,o){const r=Math.round(bt(ke.poussiereTientMin,ke.poussiereTientMax)),s=r+36;sm({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(-6,6)/60,vy:(bt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:bt(.5,1.1),tient:r,suit:o})}function Xg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)bk(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*ke.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Sl(e):-Sl(e);s.px=s.x-a*ke.fouet*i*n}}function bk(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+bt(ke.boutVieMin,ke.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function Uq(e,t,n){const o=l.height,r=l.dlS,s=zx(e),i=t.xPente-id(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Hg(rd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Hg(sd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&bk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,Xg(e,n))}function Nq(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(bt(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(bt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+Hg(ke.defaitMin,ke.defaitMax,z(i,0,1))*bt(.85,1)}}function Qq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Ge,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-id(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[rd,sd]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function jq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function Gq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=k1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Ge;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<u&&nf(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Qq(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(jq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<ke.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Oq(e,y+bt(-1.2,1.2),b+bt(-1.2,1.2),a):Yg(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=bt(10,50)/60;yk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function zq(e,t,n){const o=e.pts.length-1,r=Sl(e),s=1/(60*ke.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<ke.sous;f++){for(let d=0;d<=o;d++){if(_c(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*ke.bombe:-r*ke.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,k]=h.ph;g+=ke.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=ke.tordY*Math.sin(9.1*u+k)}const b=p?ke.amortiChute:ke.amorti,M=(h.x-h.px)*b,v=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=v+(ke.g+y)*i}for(let d=0;d<ke.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*gk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,v=(M-g)/M*ke.raideur;h===0&&a?(m.x-=y*v,m.y-=b*v):(p.x+=y*v/2,p.y+=b*v/2,m.x-=y*v/2,m.y-=b*v/2)}for(let h=1;h<=o;h++){const p=me(e,h);_c(e,h,t)?[p.x,p.y]=qa(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(_c(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*ke.lisse,g=((d.y+p.y)/2-h.y)*ke.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);_c(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function Vq(e,t,n){const o=zx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Rq(t/Math.max(1,ke.decolle*l.dlFilD)),e.sHaut>=e.long&&Xg(e,t)):n?Uq(e,n,t):Xg(e,t),e.lache<0)){const[s,i]=qa(e,e.sHaut,o);if(e.sHaut>0&&q5(e,s,i),e.sBas<e.long){const[a,c]=qa(e,e.sBas,o);q5(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&Nq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(zq(e,t,o),e.cote==="rouge"&&n&&Gq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*ke.jonction));yk(e,s.x,s.y,bt(-18,18)/60,bt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Yg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Yg(e,c,u,!0)}}function Jq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function Wq(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)Vq(r,e,t);l.dlFils=l.dlFils.filter(r=>!Jq(r,e));const n=l.dlS-k1;k1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const im=6,xk=Math.PI/6,_5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function wh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function O5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function U5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function vk(e,t,n,o,r){const s=O5(e,t,n),i=O5(e,t,o),a=U5(e,t,n),c=U5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let v=0;v<=b;v++){const A=v/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Vx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const Hq=Math.PI/9;function L1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Vx(e[a-n],e[a],e[a+n]),s>Hq))break}return r}function N5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Vx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=wh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(L1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(L1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...vk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function Q5(e,t,n=im){const o=wh(e),r=wh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,L1(a,c,-1,u),L1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=wh(a),h=vk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const j5=()=>!1;function Yq(e,t=im,n=!1,o=xk,r=j5,s=j5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!_5(c,a))&&i.push(a)}if(n){for(;i.length>2&&_5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return N5([d,...h,d],t,o,r,s)}return i.length<3?i:N5(i,t,o,r,s)}const Xq=.12,G5=.14;function z5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function Mk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function Kq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Zq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=Kq(Mk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-G5,Math.min(G5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*Xq}}}const Ge=.75,Yo=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function _a(){return re.boule+.75}function e_(e){return Math.max(0,(e-2*_a()-1)/2)}function t_(e,t,n){let o=Math.max(5,Math.floor(t*re.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*re.largeur,r*re.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-re.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ge,xPente:Math.min(u-n,Math.max(n,e*re.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function V5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=x0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-re.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ge,xPente:Math.min(f-n.cote,Math.max(n.cote,e*re.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const n_=["rectangle","grille","voronoi","rond"];function o_(e,t=$e){const n=n_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*r_(e,t,n,o,r){if(o==="rond"){const i=Sq(e,t,n,_a(),De,r);if(i)return{plan:V5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Eq(e,t,n,o,r,_a(),De);if(a)return{plan:V5(e,t,a),forme:a};yield}const s=t_(e,t,n);return{plan:s,forme:xq(s)}}let wk=null;function zie(e){wk=e}function rd(e,t,n){return n>=e.xBouche?null:Ak(e,n,t/2-e.demi,e.milieu-e.g)}function sd(e,t,n){return n>=e.xBouche?null:Ak(e,n,t/2+e.demi,e.milieu+e.g)}function id(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function Ak(e,t,n,o){const r=id(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const sl=e=>1<<e;function Jx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function J5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Jx(e,s))e.ouvert[s]&sl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Oa(e,t){const n=e.cases[t];return[n.x,n.y]}function s_(e,t){return Jx(e,t).filter(([,n])=>e.ouvert[t]&sl(n)).length}function i_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const C=t()<o?f.length-1:Math.floor(t()*f.length),T=f[C],S=Jx(e,T).filter(([R])=>!u[R]);if(!S.length){f.splice(C,1);continue}const[P,$]=S[Math.floor(t()*S.length)];c[T]=c[T]|sl($),c[P]=c[P]|sl(s[P].nb.indexOf(T)),u[P]=1,f.push(P)}const d=J5({cases:s,ouvert:c},i),h=Array.from({length:a},(C,T)=>T).filter(C=>C!==i&&s_({cases:s,ouvert:c},C)===1).sort((C,T)=>d[T]-d[C]),p=h[Math.floor(h.length*r)]??a-1,m=J5({cases:s,ouvert:c},p),g=Wg(e.contour.map(C=>C.base),e.contour.map(C=>C.rebours)),[y,b,M,v]=x0(g),A={x0:y,y0:b,x1:M,y1:v},w=Jg(g,e.bouche);let k=e.cote;s.forEach((C,T)=>{C.poly.forEach((S,P)=>{if(!(c[T]&sl(P)))return;const $=C.poly[(P+1)%C.poly.length];k=Math.min(k,Math.hypot($[0]-S[0],$[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:e_(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:x2(s.map(C=>x0(C.fin??C.poly)),A,e.cote,0),seauxMurs:x2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=u_(E,e.fixes,t),E.joints=a_(E.murs,g),e.grille||(E.contour=l_(e.contour,E.joints),E.enroule=Jg(Wg(E.contour.map(C=>C.base),E.contour.map(C=>C.rebours)),e.bouche)),E.seauxMurs=x2(E.murs.map(C=>x0(C.base)),A,e.cote,2*_a()+E.ploie),E}function a_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=od(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function c_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function Ck(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function l_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function u_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Oa(e,e.entree),[d,h]=Oa(e,e.sortie),p=[],m=(g,y,b)=>{const[M,v]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-u,v-f)<=Math.hypot(A-u,w-f)?b:[...b].reverse(),[C,T]=E[0],[S,P]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(C-d,T-h)<=Math.hypot(S-d,P-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&sl(M))return;const v=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[v,A];m(y,b,v[0]<A[0]||v[0]===A[0]&&v[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Ua(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),v=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=T=>{const S=Math.pow(Math.sin(Math.PI*T),1.3),P=Math.sin(Math.PI*T+o*.03+t*6);return r*n*S*(.8*v+.2*P)},w=[];if(e.length===2){for(let T=0;T<=s;T++){const S=T/s,P=A(S);w.push([i+f*S+p*P,a+d*S+m*P])}return w}const k=[0];for(let T=1;T<e.length;T++){const[S,P]=e[T-1],[$,R]=e[T];k.push(k[T-1]+Math.hypot($-S,R-P))}const E=k[k.length-1];let C=1;for(let T=0;T<=s;T++){const S=T/s,P=S*E;for(;C<e.length-1&&k[C]<P;)C++;const[$,R]=e[C-1],[F,I]=e[C],B=Math.hypot(F-$,I-R)||1,U=T===s?1:(P-k[C-1])/B,O=A(S);w.push([$+(F-$)*U-(I-R)/B*O,R+(I-R)*U+(F-$)/B*O])}return w}function ad(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-re.mouDebut)/(1-re.mouDebut),0,1),1.2)}function kk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function W5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=kk(e,t,s,i,a,c);u&&o(u)}}function Lk(e){return Math.ceil(rm(e)/4)}function f_(e,t,n,o,r){const s=_a(),i=e.ploie,a=hk(e.seauxMurs,t.x,t.y);for(const c of e.contour)W5(t,s,Ua(c.base,c.graine,n,o,i,Lk(c.base)),r);for(const c of a){const u=e.murs[c];W5(t,s,Ua(u.base,u.graine,n,o,i),r)}d_(e,t,s)}function d_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=od(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=nf(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function h_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*re.elan)*(1-re.frottement),i.vy=(i.vy+o*re.elan)*(1-re.frottement);const a=Math.hypot(i.vx,i.vy);a>re.vMax&&(i.vx*=re.vMax/a,i.vy*=re.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,f_(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+re.rebond)*d*u,i.vy-=(1+re.rebond)*d*f)});return i}function Ma(e){return e.cote*.42}function p_(e,t,n){const[o,r]=Oa(e,e.sortie);return Math.hypot(t-o,n-r)<Ma(e)}function E1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Ua(u.base,u.graine,t,n,o,Lk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(Ck(e,g[0],g[1])||Vx(p[p.length-2],g,m[1])<=xk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=Q5(s[f],s[u]);continue}const[y,b]=Q5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Ek(e,t,n){return Wg(E1(e,t,n),e.contour.map(o=>o.rebours))}function Sk(e,t,n){const o=re.sortie,r=Ma(e);if(n<o.effaceFin){const[a,c]=Oa(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Yo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function am(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return m_(h)}function m_(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function g_(e,t,n){return t+n>=e.xGoulot}function y_(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Yo(Math.min(1,e/re.paniqueMonte))}return 0}function b_(e){return e.xEntree-_a()+.5}function Pk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=rd(e,t,f+m),y=sd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function Wx(e,t){const n=e/(re.arriveeMax-re.freinage/2);return Math.max(.5,t,n)}function Hx(e,t){const n=Math.max(.5,t),o=n*re.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function cd(e){const t=1-l.dlS/Pl(e);return z((t-.45)/.5,0,1)}function Tk(e,t){return Yo((e-.1-.6*t)/.3)}function x_(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,un=null,ec(),em()}let un=null;function v_(){const e=l.width,t=l.height;if(un&&(un.W!==e||un.H!==t)&&(un=null),!un){const n=e1("formeDedale"),o=wk??o_(l.dlForme,n),r=e1("dedale");un={W:e,H:t,forme:o,rng:r,essais:r_(e,t,Dk(re.cases),o,r),trace:null}}if(!un.trace){const n=un.essais.next();return n.done&&(un.trace=n.value),!1}return!0}function Dk(e){return e[Math.min(l.dlCompte,e.length-1)]}function M_(){const e=v_(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<re.blanc||!e||!un?.trace)return;const{plan:o,forme:r}=un.trace;l.dlForme=un.forme,l.dlPlan=o,l.dlLab=i_(r,un.rng),un=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=Pl(o),l.dlXG=-Ge,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(Dk(re.chrono)*60),l.dlChrono=l.dlChronoMax,qq(o)}function Pl(e){return l.width+Ge-e.xPente+id(e)+10}function ld(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,_q(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Jf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=n8,l.invulnTimer=90)}function w_(e){(l.dlBoule>0||A_(l.dlS,Wx(Pl(e),l.currentSpeed))<=re.mue+re.roulade||g_(e,l.birdX-l.dlS,De))&&Bk()}function A_(e,t){let n=0;for(;e>0&&n<1e4;)e=Hx(e,t),n++;return n}function Bk(){const e=l.dlBoule+1/re.mue;l.dlBoule=e>1-1e-9?1:e}function C_(){return De+(_a()-De)*l.dlBoule}function k_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:rd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:sd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function L_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*re.elan)*(1-re.frottement),c.vy=(c.vy+i*re.elan)*(1-re.frottement);const u=Math.hypot(c.vx,c.vy);u>re.vMax&&(c.vx*=re.vMax/u,c.vy*=re.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+re.rebond)*p*d,c.vy-=(1+re.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,v,A]of k_(e,t,n,o,c.x,a)){const w=kk(c,a,b,M,v,A);w&&f(w)}const[h,p]=Pk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function E_(e,t,n,o){const r=l.birdX,s=l.birdY;w_(e);const i=C_();if(l.dlBoule>0){const a=o>1?1/o:1,c=L_(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=am(l.dlRot,c.x-r,c.y-s,re.boule);return}if(o>.001){const a=fi*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=Pk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function S_(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Mx(l)&&(l.dlTimer--,l.dlTimer<=0&&x_());return}if(l.dlPeurT++,l.dlPhase==="calme"){M_();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){ld(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Hx(l.dlS,Wx(Pl(o),l.currentSpeed));const i=1-l.dlS/Pl(o);l.dlXG=-Ge+(b_(o)+Ge)*i,E_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/re.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){Bk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=h_(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,ad(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=am(l.dlRot,u.x-a,u.y-c,re.boule),p_(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*re.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Oa(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Yo((s/re.porte-.05)/.4),s>=re.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,B_(r));return}if(l.dlPhase==="teleporte"){R_(r,s);return}P_(s)}function P_(e){const t=cr;if(e===t.detache&&(rC()||(l.lives--,l.lives>0&&l.coups++),BF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){Yx(e),e>=t.finPartie&&(l.lives=0,Si(),ld(!1),tc.onDeath());return}e>=t.detache&&!ne()&&l.porteur?T_(e):D_(e)}function T_(e){const t=cr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)lC(n,o,r);if(e<t.accroche){Yx(e);return}const[s,i]=SF(n,o,r);e>t.accroche&&(l.dlRot=am(l.dlRot,s-l.birdX,i-l.birdY,re.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+re.boule*3?0:1,e>=Zs.mue&&(l.dlBoule=Math.max(0,1-(e-Zs.mue)/t.formation)),e>=Zs.mueFin&&(l.lookX=0,l.lookY=-1),e>=Zs.vol&&ld(!0)}function D_(e){const t=cr.repli;if(e<t.remonte){Yx(e);return}l.dlEchelle=1,Vp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&ld(!0)}function Yx(e){e<=re.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+re.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function B_(e){const t=ad(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...E1(e,t,n).map((r,s)=>z5(r,e.contour[s].chute)),...e.murs.map(r=>z5(Ua(r.base,r.graine,t,n,o,10),r.graine))]}function R_(e,t){const n=re.sortie,o=Sk(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ge+.5}:null;for(const a of l.dlDebris)Zq(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=Ma(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=am(l.dlRot,c-l.birdX,0,re.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&ld(!0)}const cm=-1,Rk=-2,H5=new WeakMap;function Pi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function F_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Jd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function $_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=od(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function I_(e,t){const n=t[0],o=t[t.length-1],r=F_(t);for(const a of hk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(Jd(u,n)&&Jd(f,o)||Jd(u,o)&&Jd(f,n))return a}let s=Rk,i=.05;return e.contour.forEach((a,c)=>{const u=$_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function q_(e,t){const n=rm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Fk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Pi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function $k(e,t,n,o){const r=Fk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Ik(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function qk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function Y5(e,t,n){const o=Pi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const __=.7;function X5(e,t,n){const o=Pi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>__*Math.abs(i-r)}function ud(e){const t=H5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(rm(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?cm:I_(e,Pi(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],v)=>{const[A,w]=p[(v+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=x0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=$k(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:q_(Pi(u,h[1].k),1.5),yc:h[1].y})}),H5.set(e,a),a}function fd(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-re.effondre):0}function K5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return cd(e)>0;case"jeu":case"porte":return!0;case"effondre":return fd()===0;default:return!1}}function lm(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Yo(cd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Yo(fd()/(mn.retombee*60));default:return 0}}function O_(){const e=l.dlLab,t=lm();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=ud(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||nf(u,f-n,d)||nf(u,f-n,d-h))}}const Wd=0,Kg=1,zu=2,il=3,rr=mn.gouttes*2,U_=169,Z5=1.2,N_=.035;function _k(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Ok=(()=>{const e=_k(53);return Array.from({length:rr},()=>({l:4+e()*5,v:e()}))})();function Q_(){return{lab:null,alea:_k(4321),x:new Float32Array(rr),y:new Float32Array(rr),al:new Float32Array(rr),mode:new Uint8Array(rr).fill(il),dir:new Int8Array(rr),cible:new Float32Array(rr),ici:new Int16Array(rr),bord:new Int16Array(rr)}}function Uk(e){return Math.min(rr,Math.round(mn.gouttes*e.cases.length/U_))}function Nk(e,t,n,o){return Ua(e.base,e.graine,t,n,o,e.n)}function Qk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Nk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],v=h[b+1][1];return M+(v-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,v]=h[g];if(y<=t==M<=t)continue;const A=b+(v-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:Ik(h,t)}function jk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(Y5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==cm)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return Y5(f,p,d)?{i:u,k:p,passe:!0}:null}function j_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(X5(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const v=jk(e,t,y.i,y.k,g);if(!v)return null;const A=e.cases[v.i];if(X5(A,v.k,g))return null;v.passe&&b++;const w=t.bords[v.i]?.[v.k];if(w===cm)return{d:b,ligne:Pi(A,v.k)};if(w===Rk)return null;y=v}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=G_(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const e4=1.5;function G_(e,t){const[n,o]=qk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-e4){a=d;continue}a=f===h?u:u+(d-u)*(i-e4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function t4(e){e.lab=null,e.mode.fill(il),e.al.fill(0)}function z_(e){const t=l.dlLab;if(!t){e.lab&&t4(e);return}e.lab!==t&&(t4(e),e.lab=t);const n=lm(),o=fd()>0,r=ud(t),{cases:s}=t,i=Uk(t),a=ad(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>Qk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Ok[p].v*.8)*mn.chute;if(m===il){if(n<=0||o||e.alea()>N_)continue;const M=Math.floor(e.alea()*s.length),v=r.gauche[M],A=r.droite[M]-v,w=Math.min(3,A/4),k=v+w+e.alea()*(A-2*w),E=Fk(s[M],k)[0];if(!E)continue;const C=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(C>=0?h(C,k,E.y):E.y)+2,e.mode[p]=Wd,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?il:Wd;continue}if(m===Wd){const M=e.x[p];let v=e.y[p]+y;const A=$k(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=zu;else{const w=r.bords[b]?.[A.k];if(w>=0){const k=h(w,M,A.y)-Z5;if(v>=k){v=k;const E=j_(t,r,b,A.k,e.alea);E?(e.mode[p]=Kg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=zu}}else v>=A.y&&(w===cm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=zu)}e.y[p]=v,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Kg){const M=e.dir[p],v=e.x[p]+M*mn.glisse;let A=b,w=e.bord[p],k=!1;for(let E=0;E<32;E++){const[C,T]=qk(Pi(s[A],w));if(M<0?v>=C:v<T)break;const S=jk(t,r,A,w,M);if(!S){k=!0;break}A=S.i,w=S.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=v,k)e.mode[p]=zu;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,v,Ik(Pi(s[A],w),v))-Z5);const C=e.cible[p];(M>0?v>=C:v<=C)&&(e.mode[p]=Wd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=il)}}}function V_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?cd(e):1,s:t?l.dlS:0,tau:fd(),mol:ad(),q:l.dlJeuT,reduit:ne()}}const n4=14;function J_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*rm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function W_(e,t){const n=ud(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Tk(t.f,a.rang);d>.001&&i.push(J_(a.base,d));continue}const c=Nk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=n4*(1-Math.exp(-u/n4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Gk=5;function H_(e,t,n,o){const r=ud(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:Qk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+mn.respire*.35*Math.sin(n*.021+i*1.7),p=mn.brumeHaut*e.cote*h*(1-o/Gk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function Y_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Ek(e,t.mol,t.q)]}const xn=16,v2=8,M2=4;let $r=null;function X_(e,t){if(!$r){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;$r={c:n,x:o}}return($r.c.width!==e||$r.c.height!==t)&&($r.c.width=e,$r.c.height=t),$r.x}function Lu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function K_(e,t){const n=l.dlLab,o=l.dlPlan,r=lm();if(!n||!o||r<=.001)return;const s=ud(n),i=V_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Ek(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const R of y?[y]:Y_(n,i))Lu(e,[R],m,g),e.fill();e.globalAlpha=1;const b=c>0?Yo(c/(mn.retombee*60)):0,M=u?1:1+(mn.resserre-1)*(1-r),v=mn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/mn.flou,k=Math.ceil((h+2*xn)*w),E=Math.ceil((p+2*xn)*w),C=X_(k,E);if(!C||!$r)return;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.globalAlpha=1,C.clearRect(0,0,k,E),C.setTransform(w,0,0,w,(xn-f)*w,(xn-d)*w);const T=s.droit||c>0?null:y??n.tour;T&&(C.save(),Lu(C,[T]),C.clip()),C.strokeStyle="#000",C.fillStyle="#000",C.lineCap="butt",C.lineJoin="round";const{couches:S,debout:P}=W_(n,i);for(let R=0;R<v2;R++){const F=(R+1)*v/v2;C.globalAlpha=.04+.42*(1-R/v2),C.lineWidth=F,Lu(C,S,0,F/2),C.stroke()}for(let R=0;R<M2;R++){const F=(R+1)*v*.5/M2;C.globalAlpha=(.06+.5*(1-R/M2))*mn.debout,C.lineWidth=F,Lu(C,P,-F/2,0),C.stroke()}for(let R=0;R<Gk;R++)C.globalAlpha=mn.brume*.24*(a?r:1),Lu(C,H_(n,i,t.image,R)),C.fill();T&&C.restore();const $=C.createLinearGradient(0,d,0,d+p);t.teintes.forEach((R,F)=>$.addColorStop(F/Math.max(1,t.teintes.length-1),R)),C.globalCompositeOperation="source-in",C.globalAlpha=1,C.fillStyle=$,C.fillRect(f-xn,d-xn,h+2*xn,p+2*xn),e.globalAlpha=A,e.drawImage($r.c,0,0,(h+2*xn)*w,(p+2*xn)*w,m+f-xn+i.s,g+d-xn,h+2*xn,p+2*xn),e.globalAlpha=1}function Z_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=fd()>0?1:lm();if(a<=0)return;const c=Uk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===il||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=Ok[p].l;e.moveTo(g,y),t.mode[p]===Kg?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===zu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(mn.encreGouttes*a*d/f),e.stroke())}}const w2=2026,eO=7e3,tO=2200,Hd=1500,o4=10,al=.4,nO=2,oO=8e6;function rO(e,t,n){return n*al+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function sO(e,t,n){const o=e*2*t*(1+2*al),r=Math.min(nO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(oO/o)):r}function*iO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*al),i=sO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=No(w2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=qe.fond,c.fillRect(0,0,r,s);const d=(b,M,v,A,w)=>{for(const k of[0,-s,s])if(!(k&&(M+k+v<=0||M+k-v>=s)))for(const E of[-r,0,r]){const C=c.createRadialGradient(b+E,M+k,0,b+E,M+k,v);C.addColorStop(0,`rgba(${A},${w})`),C.addColorStop(1,`rgba(${A},0)`),c.fillStyle=C,c.fillRect(b+E-v,M+k-v,2*v,2*v)}},h=b=>rO(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?qe.nebuleuses[0]:qe.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?qe.lueurs[0]:qe.lueurs[1],.07),b%o4===o4-1&&(yield)}for(let b=0;b<eO;b++){const M=u()*r,v=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?qe.etoiles[0]:qe.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,v,u()<.94?.8:1.5,u()<.94?.8:1.5),b%Hd===Hd-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,qe.poussiere,.5)}yield;for(let b=0;b<tO;b++){c.fillStyle=`rgba(${qe.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%Hd===Hd-1&&(yield)}const p=r*.3,m=n*al+n*.22,g=n*.07;aO(c,r,s,{x:p,y:m,r:g},No(w2+1)),yield,cO(c,p,m,g,i,No(w2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*al,densite:i}:null}function aO(e,t,n,o,r){const s=qe.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?qe.etoiles[0]:qe.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function cO(e,t,n,o,r,s){const i=qe.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=qe.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=qe.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,k]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-k)*o,(w-k)*o,2*k*o,2*k*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(w)*k*o,C=Math.sin(w)*k*o,T=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,C,T,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,T*.35),h.beginPath(),h.arc(E,C,T*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,C,T*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const v=10;M.fillStyle="#000",M.globalAlpha=1/v;for(let A=0;A<v;A++){const w=i.terminateur+i.flou*(A/(v-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Ir=qe.filantes;function lO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Ir.periode),r=Math.max(0,Ir.periode-Ir.duree),s=o*Ir.periode+Ae(8,o,0,0)*r,i=(e-s)/Ir.duree;if(i<0||i>1)return null;const a=Ae(8,o,1,0)<.5?-1:1,c=.25+Ae(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Ir.course*t,h=a>0?t*(.08+Ae(8,o,3,0)*.55):t*(.37+Ae(8,o,3,0)*.55),p=n*(.06+Ae(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=Ir.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function uO(e,t,n,o,r,s){const i=lO(t,r,s);if(!i||i.eclat<=.01)return;const a=qe.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Ir.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Ir.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Zg=375,fO=(e,t,n)=>e+(t-e)*n,dO=(e,t)=>(e%t+t)%t,S1=4;function zk(){return{debut:ze,fin:yr()}}const hO=Array.from({length:S1},zk);function Xx(e){return hO[e]??zk()}function pO(e,t){const{debut:n,fin:o}=Xx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function mO(e,t){return t>=Xx(e).fin}function Vk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function gO(e,t,n,o,r){return r.vit[e]*(n.d0+Vk(o,t))/n.s0}function yO(e,t,n){const o=e.cretes[t],r=dO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return fO(o[s],o[s+1],r-s)}function bO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Dr(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function cl(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Jk(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,u=e+q.profondeur,f=D8({avance:e}),d=bg(c,f),h=i1(c,f),p=Math.max(o,Math.min(r,Math.floor(u/n))),m=M=>M*n+n/2-q.entree,g=M=>mo.courbe*(bg(c,m(M))-d),y=M=>mo.courbe*(i1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(u-p*n),i[b(p)]=-y(p)*(u-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const u=c*n-e,f=Math.max(q.proche,u),d=Math.min(q.loin,u+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:u,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Kx(e,t){const n=D8(e),o=-(bg(e.table,n)/(Math.PI/2)*t.w*mo.glisse),r=i1(e.table,n)/(Math.PI/4)*t.h*mo.leve*mo.glisse,s=al*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function um(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=oR(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function xO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ft=(e,t)=>`rgba(${e.join(",")},${t})`,r4=4,s4=.03,Eu=3,vO=.012,Vu=(e,t)=>(e%t+t)%t,us=10.5,Zx=.4,Wk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],ev=Wk(J),ra=Wk(Xe),MO=ev.map((e,t)=>Math.round(e+(ra[t]-e)*.42)),wO=ev.map((e,t)=>Math.round(e+(ra[t]-e)*.21));function tv(e,t,n,o,r){const s=ne(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Kt.ecrase,1+Kt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(J);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,ft(MO,.85*Kt.volume)),u.addColorStop(.45,ft(wO,.5*Kt.volume)),u.addColorStop(1,ft(ev,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?MB(r.balle,r.w,_*Kt.flou*y):r.balle,M=Kt.couture.force*(y?.4:1)/(f>1?1.25:1);AB(b,o).forEach((v,A)=>{if(v.length){e.lineWidth=Kt.couture.large*o*[.55,.8,1][A],e.strokeStyle=ft(ra,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<v.length;w+=4)e.moveTo(v[w],v[w+1]),e.lineTo(v[w+2],v[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,ft(q.sombre,0)),u.addColorStop(1,ft(q.sombre,.85*Kt.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,ft(q.lumiere,.55*Kt.verre)),u.addColorStop(1,ft(q.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,ft(ra,.35*Kt.reflet)),u.addColorStop(1,ft(ra,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,ft(ra,.9*Kt.reflet)),u.addColorStop(1,ft(ra,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Zx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function AO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=px(e.roulis),s=T8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Kt.cahots*t*Math.sin(Math.PI*i),c=Kt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function CO(e,t,n){return new DOMMatrix().translateSelf(t.x+Vu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function kO(){return q.voile*q.paroi.voile}function ey(e,t,n,o){const r=b8(t.sortie,ne());if(r.verre<=0)return;const s=Math.min(1,r.lignes/r.verre),i=t,a=Dr(n),{cx:c,cy:u,f}=a,d=q.cases,h=q.longueur,p=Math.PI*2/d,m=o?.rogne??n,g=q.paroi,y=g.lignes;e.save(),e.globalAlpha*=r.verre,e.beginPath(),e.rect(m.x,m.y,m.w,m.h),e.clip();const b=(C,T,S,P=1)=>c+f*(P*Math.cos(C)+S)/T,M=(C,T,S,P=1)=>u-f*(P*Math.sin(C)+S)/T,v=[],A=Jk(i.avance,i);for(const C of A){const{k:T,z0:S,z1:P,fondu:$}=C;if(o&&f/P>o.rayonMax)continue;const[R,F]=cl(C,S),[I,B]=cl(C,P),U=hi(i,T),O=hi(i,T-1),V=W=>!!U&&U.trous[Vu(W,d)]===1,H=W=>!!O&&O.trous[Vu(W,d)]===1,te=W=>{const Z=W*p+i.tour,le=Z+p;e.moveTo(b(Z,S,R),M(Z,S,F)),e.lineTo(b(le,S,R),M(le,S,F)),e.lineTo(b(le,P,I),M(le,P,B)),e.lineTo(b(Z,P,I),M(Z,P,B)),e.closePath()};e.beginPath();for(let W=0;W<d;W++)V(W)||te(W);e.fillStyle=ft(q.verre,kO()*$),e.fill();const ie=Math.pow(Math.max(0,1-S/q.loin),y.fuite)*$;if(ie*s>.01){const W=le=>{e.beginPath();for(let Ee=0;Ee<y.n;Ee++){const Se=i.tour+(Ee+.5)*Math.PI*2/y.n+le;V(Math.floor(Vu(Se-i.tour,Math.PI*2)/p))||(e.moveTo(b(Se,S,R),M(Se,S,F)),e.lineTo(b(Se,P,I),M(Se,P,B)))}},Z=Math.max(y.fine,Math.min(y.epaisse,y.largeur/S));W(0),e.lineWidth=Z,e.strokeStyle=ft(q.clair,y.force*ie*s),e.stroke(),W(y.filet.ecart),e.lineWidth=Math.max(y.fine*.7,Z*y.filet.largeur),e.strokeStyle=ft(q.clair,y.filet.force*ie*s),e.stroke()}const ve=T*h-i.avance,Q=(S+P)/2;if(U?.givre&&ve>q.proche&&Q<q.givre){const W=Math.min(1,(q.givre-Q)/2)*$,Z=1/ve,le=1/(ve+h),Ee=(C.xb-C.xa)/h,Se=(C.yb-C.ya)/h,Pe=C.xa-Ee*C.za,nr=C.ya-Se*C.za,Ss=(Ce,Ts)=>c+f*Ee+f*(Math.cos(Ce*p+i.tour)+Pe)*(Z+(le-Z)*Ts),Ps=(Ce,Ts)=>u-f*Se-f*(Math.sin(Ce*p+i.tour)+nr)*(Z+(le-Z)*Ts),{pointes:It,cristaux:bn}=U.givre;e.beginPath();for(let Ce=0;Ce+5<It.length;Ce+=6)e.moveTo(Ss(It[Ce],It[Ce+1]),Ps(It[Ce],It[Ce+1])),e.lineTo(Ss(It[Ce+2],It[Ce+3]),Ps(It[Ce+2],It[Ce+3])),e.lineTo(Ss(It[Ce+4],It[Ce+5]),Ps(It[Ce+4],It[Ce+5])),e.closePath();e.fillStyle=ft(q.pointe,.18*W),e.fill(),e.lineWidth=.8,e.strokeStyle=ft(q.pointeTrait,.6*W),e.stroke(),e.beginPath();for(let Ce=0;Ce+3<bn.length;Ce+=4)e.moveTo(Ss(bn[Ce],bn[Ce+1]),Ps(bn[Ce],bn[Ce+1])),e.lineTo(Ss(bn[Ce+2],bn[Ce+3]),Ps(bn[Ce+2],bn[Ce+3]));if(e.strokeStyle=ft(q.cristal,.85*W),e.stroke(),Q>.5){const[Ce,Ts]=cl(C,Q);for(let $d=0;$d<d;$d++)V($d)&&v.push([T,$d,Q,Ce,Ts])}}const j=Vu(T,g.joint)===0,X=W=>{e.beginPath();for(let Z=0;Z<d;Z++){const le=Z*p+i.tour;!W&&V(Z)!==V(Z-1)&&(e.moveTo(b(le,S,R),M(le,S,F)),e.lineTo(b(le,P,I),M(le,P,B))),(W?!(V(Z)&&H(Z)):V(Z)!==H(Z))&&(e.moveTo(b(le,S,R),M(le,S,F)),e.lineTo(b(le+p,S,R),M(le+p,S,F)))}},K=Math.max(.3,Math.min(2.4,1.4/S));for(const W of j?[!1,!0]:[!1]){const Z=W?g.jointForce:1;X(W),e.lineWidth=(W?K*.6:K)+1.4,e.strokeStyle=ft(q.clair,q.lisere*Z*$),e.stroke(),e.lineWidth=W?K*.6:K,e.strokeStyle=ft(q.sombre,.95*Z*$),e.stroke()}}if(v.length&&!ne()){const C=i.age*_,T=Array.from({length:r4*Eu},()=>[]);let S=0,P=0;const $=(F,I,B,U)=>{const O=Math.max(q.proche,I);U.push(b(F,O,S,B),M(F,O,P,B))};for(const[F,I,B,U,O]of v){S=U,P=O;const V=(I+.5)*p+i.tour,H=Math.pow(Math.max(0,1-B/q.loin),1.2)*.45*q.brume;for(let te=0;te<q.filets;te++){const ie=Or(F,I,20,te),ve=Or(F,I,21,te),Q=Or(F,I,22,te),j=(C*.42+te/q.filets+Q)%1,X=.42*Math.sin(Math.PI*j)*H*Math.min(1,B/3);if(X<vO)continue;const K=Math.max(.8,Math.min(3.5,5/B))*(.6+ve),W=[];for(const Ee of[Math.max(0,j-.05),j])if(Ee<.72){const Se=yt(Ee/.72);$(V+(ie-.5)*p*5*(1-Se),B+(ve*1.6-.3)*h*5*(1-Se),.97,W)}else{const Se=(Ee-.72)/.28;$(V+(Q-.5)*p*.8*Se,B+(Q-.5)*h*Se,1+Se*.9,W)}if(Math.hypot(W[2]-W[0],W[3]-W[1])<1)continue;const Z=Math.min(r4-1,Math.floor(X/s4)),le=Math.min(Eu-1,Math.floor(K/1.4));T[Z*Eu+le].push(...W)}}e.lineCap="round",e.strokeStyle=ft(q.brumeTeinte,1);const R=e.globalAlpha;T.forEach((F,I)=>{if(F.length){e.globalAlpha=R*(Math.floor(I/Eu)+.5)*s4,e.lineWidth=(I%Eu+.5)*1.4,e.beginPath();for(let B=0;B+3<F.length;B+=4)e.moveTo(F[B],F[B+1]),e.lineTo(F[B+2],F[B+3]);e.stroke()}}),e.globalAlpha=R,e.lineCap="butt"}const w=um(i,a),k=xO(i,ne()),E=e.globalAlpha;if(e.globalAlpha=E*k,k>0&&(o?.zephyr??!0)){const C=ne(),T=AO(i,w.r,C||i.chute>=0),S=w.x+T.x,P=w.y+T.y,$=w.r,R=()=>tv(e,S,P,$,{balle:i.balle,w:R8(i),contact:px(i.roulis),lisere:i.eclair>0?fx:Xe});o?.balle?o.balle(e,S,P,$,R):R()}e.globalAlpha=E,e.restore()}const of=Math.PI*2,Hk=(e,t,n)=>Math.max(t,Math.min(n,e)),ty=e=>{const t=Hk(e,0,1);return t*t*(3-2*t)};function LO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Yk(e,t,n,o=!1){const r=Dr(n);return G$(o?Math.min(e,UC):e,t,{x:r.cx,y:r.cy})}function EO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Dr(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Tr)*_;return{...a,couvre:!0,decal:i4(e,n,o),ciel:c}}case"retour":return{...a,decal:i4(e,n,o)};default:{const c=Ho(e.gcT),u=Yk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-ty((u.r-.85*d)/(.25*d)))*GC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Kf(t,i),couvre:f>=1||u.r>0&&LO(u,t),fondu:f,anneau:Math.min(1,Ml.anneau*h*(1+r)),largeur:wt.point.contour*t.h/oe.ecranRef,fil:Ml.fil*(1-ty(c.entree/.6))}}}}function i4(e,t,n){const o=e.gcTube,r=o?Kx(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Tr)*_*q.derive)+r.x,y:r.y}}function Xk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Ml.pluie;return ty((e.gcT*_-t)/(n-t))}case"retour":return yI(Math.max(0,e.gcRetour)*_);default:return 1}}function nv(e=l){return e.gcPhase!=="none"}const Su=3;function SO(e=l,t=null){const n=o=>Math.round(Hk(o,0,1)*8)*Su;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Su]:mO(S1-1,e.gcT)?[3*Su]:[];case"tube":case"choix":return[Su];case"retour":return[2*Su,n(XC(Math.max(0,e.gcRetour)*_))];default:return[]}}const Kk=[1024,512,256,128,64];let xr=null,Ju=null,P1="",Tl=[],Ah="",Ec=null;function ov(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(CO(e,{x:0,y:0},r)))}function*PO(e,t,n){const o=[];let r=null;for(const s of Kk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);ov(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,of),a.fill(),r=i,o.unshift(i),yield}Zk(Tl),Tl=o}function Zk(e){for(const t of e)t.width=0}function TO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==P1&&(P1=r,Ah="",Ec=null,Ju=iO(e,t.w,t.h,o)),Ju){const a=Ju.next();a.done&&(xr=a.value,Ju=null);return}if(!xr||!n.sphere)return;const s=Kf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Ah&&(Ah=i,Ec=PO(xr,n.fond,s)),Ec&&Ec.next().done&&(Ec=null)}function DO(){xr=null,Ju=null,P1="",Zk(Tl),Tl=[],Ah="",Ec=null}function BO(e,t,n,o,r=0){if(l.gcPhase==="none")return P1&&DO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=EO(l,s,i,ne(),r);return a&&TO(e,s,a),a}function rv(e,t,n,o,r,s,i,a){xr?(ov(xr,n,o,t.fond,t.decal),e.fillStyle=xr.motif):e.fillStyle=qe.fond,e.fillRect(r,s,i,a)}function RO(e,t,n){e.fillStyle=qe.fond,e.fillRect(0,0,t,n)}function FO(e,t,n,o){const r=t.sphere;rv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&uO(e,t.ciel,0,0,n,o)}function $O(e,t,n,o){rv(e,t,t.fond,1,0,0,n,o)}function IO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Tl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Kk[0]&&!Tl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,of),xr&&!c?(ov(xr,s,t.echelle,t.fond,t.decal),e.fillStyle=xr.motif):e.fillStyle=qe.fond,e.fill()}if(t.anneau>.004&&qO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Ml.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,of),e.lineWidth=Ml.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,rv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function qO(e,t,n,o){const[r,s,i]=Ml.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,of),e.arc(t.x,t.y,t.r,0,of,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const a4=Math.PI*2,Ch=(e,t,n)=>Math.max(t,Math.min(n,e)),c4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],kh=(e,t=1)=>`rgba(${Math.round(Ch(e[0],0,255))},${Math.round(Ch(e[1],0,255))},${Math.round(Ch(e[2],0,255))},${t})`,en=4,A2=3;function _O(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=a4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+a4*qx(e,c,31,7))}),r*be.monts.ondulation*o}function OO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-en;f<=t+en;f+=en){const d=f+o.dec;c.push(o.crete(d)+_O(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-en,n+20),c.forEach((h,p)=>e.lineTo(-en+p*en,h+f)),d&&(e.lineTo(t+en,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=be.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<A2;h++){const p=1-(h+1)/A2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(A2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=be.monts.perleLarg*s,d=be.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=kh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&be.monts.granulation>0&&(e.globalAlpha=be.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function UO(e,t,n,o,r,s,i,a,c){const u=e.globalAlpha;if(a){const k=XC(o);if(k<=0)return;e.globalAlpha=u*k,c(e),e.globalAlpha=u;return}const f=n/375,d=b1(o,n),h=be.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=k=>{const E=[];for(let C=-en;C<=t+en;C+=en)E.push(d.y+aI(C,f)+k);return E},y=(k,E)=>{if(e.beginPath(),k.forEach((C,T)=>e.lineTo(-en+T*en,C)),E)for(let C=E.length-1;C>=0;C--)e.lineTo(-en+C*en,E[C]);else e.lineTo(t+en,n+2),e.lineTo(-en,n+2);e.closePath()},b=c4(r,s,Ch(d.y/n,0,1)),M=c4(b,i,-.6),v=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,kh(M,0)),A.addColorStop(1,kh(M,1)),e.fillStyle=A,y(g(-p-m),v),e.fill();const w=g(0);e.fillStyle=kh(M),y(v,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const l4=Math.PI*2,NO=(e,t,n)=>Math.max(t,Math.min(n,e)),dc=e=>{const t=NO(e,0,1);return t*t*(3-2*t)},Yd=oe.montee+oe.effondrement+oe.entree;function QO(e,t=!1){const n=vt(e)*_,o=oe.montee,r=Ho(e).montee,s=Q$(e),i=n>=0&&n<Yd,a=1-dc((n-fc.b)/Math.max(.05,Yd-fc.b)),c=dc((n-o)/Math.max(.1,fc.milieu-o)),u=(.25*dc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-GC(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=Yd-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=oe.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:dt.allonge*dc((n-(fc.milieu-y))/y)*(1-dc((n-fc.milieu)/Math.max(.1,Yd-fc.milieu))),angle:g?dt.tours*l4*dc(m):0,vit:g?dt.tours*l4*6*m*(1-m)/dt.tourDuree:0}}function jO(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function GO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function zO(){return{x:0,y:0,w:N.largeur,h:N.hauteur}}function VO(){return{x:N.origine.x,y:N.origine.y,w:l.width,h:l.height}}function fu(e=l.gcT,t=ne()){const n=N.origine,o=`${e}|${+t}|${N.largeur}|${N.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Pu.get(o);if(r)return r;const s=Yk(e,zO(),VO(),t);return Pu.size>=JO&&Pu.delete(Pu.keys().next().value),Pu.set(o,s),s}const JO=8,Pu=new Map;function Dl(e=l.gcT,t=ne()){const n=fu(e,t);return{x:n.x-N.origine.x,y:n.y-N.origine.y,r:n.r}}const WO=2;function ti(){return{x:-N.origine.x,y:-N.origine.y,w:N.largeur,h:N.hauteur}}function eL(){const e=Dr({x:0,y:0,w:l.width,h:l.height});return Kf(ti(),{x:e.cx,y:e.cy})}function sv(e=ne()){return{sphere:t=>Dl(t,e),rFin:eL(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function HO(){const e=N.origine;return`${N.largeur}|${N.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const YO=Math.PI*2,hc=qe.fondRgb.join(","),XO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function iv(e=l,t=ne()){if(!XO(e))return null;const n=QO(e.gcT,t),o=LC(),r=Math.max(0,Math.min(1,(n.t-oe.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const T1={copie:0,pose:0,appels:0};function fm(e,t,n){T1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),T1.appels++}const u4=new WeakMap;function tL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=u4.get(t);n||(n=document.createElement("canvas"),u4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),T1.copie+=n.width*n.height,n):null}function nL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const oL=()=>(N.hauteur||375)/oe.ecranRef;function rL(e,t,n,o,r,s,i){const a=oL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=tL(e);if(!c)return;const u=c.height/n,f=N.hauteur||n,d=s.ondule*a,h=jO(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),nL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),fm(e.canvas,c.width,M))}e.restore()}const f4=new WeakMap;function sL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=f4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},f4.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),nL(u,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),u.globalAlpha=.24*(1-1/(dt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=dt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),T1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),fm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function d4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function KO(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=oL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${hc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${hc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${hc},0)`),e.fillStyle=a,d4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${hc},${i})`),c.addColorStop(.6,`rgba(${hc},${.6*i})`),c.addColorStop(1,`rgba(${hc},0)`),e.fillStyle=c,d4(e,t,n,o,a)}}function ZO(e,t,n,o,r){!o||!r||o.r<=0||(rL(e,t,n,o,0,r,!1),sL(e,t,n,o,r))}function eU(e,t,n){const o=iv();if(!o||!LC().surLeVol)return;const r=fu();if(r.r<=0)return;const s=N.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,rL(e,t,n,i,s.y,o,!0),sL(e,t,n,i,o),e.restore()}let Wu=!1;function tU(){return Wu}function nU(e=document.body){const t=iv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-YO*dt.tours)<1e-4){Wu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Wu=!1);return}const o=fu(),r=N.largeur,s=N.hauteur,i=GO(n,o.x,o.y,r,s);Wu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Wu=!0}let ny=null,Lh=null;function h4(){ny=null,Lh=null}const oU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function rU(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Lh&&h4(),null;const s=l.gcDefile;Lh!==s&&(h4(),Lh=s);const i=l.gcT,a=n();ny??={d0:t-Vk(s,i),s0:e/Zg};const c=ny,u=e/Zg,f=Array.from({length:S1},(h,p)=>gO(p,i,c,s,a)*u),d=i>=Xx(S1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-oU(pO(p,i)):1)}}const sU="nom-juste",fs=1200,Bl=1e3,iL=Math.round(Ne.de*Xn),aL=Math.round(wt.duree*Xn)-iL,Js=[0,1,2].map(e=>wt.calme+e*(wt.onde.fin+wt.entre)-(e===2?wt.point.monte:0));function cL(e){for(let t=0;t<Js.length-1;t++)if(e<Js[t]+wt.onde.fin)return Js[t];return Js[Js.length-1]}function iU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-cL(t)}const p4=Math.atan(Math.PI)/Math.PI,aU=1/(Math.sin(Math.PI*p4)*Math.exp(-p4));function cU(e,t,n){const o=wt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Eh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=wt.onde.queue||t<=0)return 0;const o=e.creux*aU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function lU(e,t,n=wt.onde.couture){const o=[],r=Math.max(0,e.R-wt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Eh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Eh(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Eh(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const v0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Js[1]+wt.onde.fin;function uU(e,t=wt.point.coeurAcoup){const n=wt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*v0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*v0(e/n.monte):t+(1-t)*v0((e-n.monte)/n.retombe)}function fU(e,t,n=!1){const o=wt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<iL?aL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=v0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*v0(s/o.grandit),c=cL(s),u=c===Js[Js.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*uU(s-c,u)}}function lL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const dU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function hU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=ys,s=r.disperse*(1-r.ecart),i=dU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}const pU="Esquive et retiens le chemin.";function uL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:Ae(11,o,1,0),v:Ae(11,o,2,0),allume:Ae(11,o,3,0),depart:Ae(11,o,4,0),phase:Ae(11,o,5,0)*Math.PI*2,taille:Ae(11,o,6,0)}))}function av(){const e=ys,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function mU(e,t=!1){const n=ys,o=e*_,r=av();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function C2(e,t,n,o,r,s,i=ys.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}function gU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(i,a,c,u=!0)=>{const f=Math.round(Math.max(0,Math.min(1,c))*100)/100,d=f>0?a:u&&i.textContent||"",h=`${d}|${f}`;r.get(i)!==h&&(r.set(i,h),i.textContent!==d&&(i.textContent=d),i.style.opacity=String(f),i.style.visibility=f>0?"":"hidden")};return{annonce(i){s(n,pU,i??0,i!==null)},etiquette(i,a){s(o,i,a)},mesurerAnnonce(i){return lL(n,i)},retirer(){t.remove()}}}function fL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function m4(e,t){return t(No(e.graine))}function dL(e){return 1+e.chutes+e.refaits}function yU(e,t){const n=dL(t);if(n<=1)return e;const o=zf(e.traces.map((r,s)=>s),No((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function hL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function bU(e,t,n=!1){return!e||n?1:Math.min(1,hL(e,t)/u8.fondu)}function pL(e){return!e||e.depuis<0}function xU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=hL(e,t),{vient:r,part:s}=u8.etiquette,i=av().lu,a=`Essai ${dL(e)}`;if(o>=i+s)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=i?1:1-(o-i)/s;return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const g4=e=>`${e} fois`;function vU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${g4(e.chutes)} · Tube refait ${g4(e.refaits)}`}const MU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],wU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function cv(e){return e.etape==="meme"?wU:MU}function y4(e,t){const n=ss.couleurs;return e==="meme"&&t?n[t]:n[e]}function AU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function mL(e){return e!=="retenir"}function lv(e){return e!=="esquiver"}const CU=1/60,kU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function LU(e,t,n,o=!1){const r=ss,s=((n-e.debut)*CU-t*r.entre)/r.allume;return o?s>=0?1:0:kU(s)}const dm=(e,t,n)=>Math.max(t,Math.min(n,e)),sa=(e,t,n)=>e+(t-e)*n,rf=e=>{const t=dm(e,0,1);return t*t*(3-2*t)},k2=Math.PI*2,EU=(e,t)=>(e%t+t)%t,Na=xs+Math.round(_e.zephyr.spirale*oe.effondrement/_);function gL(e){return 1-(1-dm((vt(e)-Na)/(vt(Tr)-Na),0,1))**2}function SU(e){const t=Ho(e).effondrement,n=_e.zephyr;return rf((t-n.rouleDe)/n.rouleEn)}function L2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function yL(e){const t=Dr(e);return{...um({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function PU(e,t){const n=t.sphere(e),o=yL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/us,s:n}}function TU(e,t,n){const o=_e.zephyr,r=yL(n.cadre).r/us,s=rf((vt(e)-Na)*_/o.retrecit),i=n.sphere(xs).r,a=i>0&&n.rFin>i&&t.r>0?dm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return sa(sa(1,o.fond,s),r,rf((a-.25)/.75))}function bL(e,t){const n=_e.zephyr,o=t.sphere(Na),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=EU(Math.PI/2-i,k2)+k2*n.tours,u=DU,f=Math.min(n.prise,u),[d,h]=xL(f,u,u);let p=2*k2*Ar.elan/Ar.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const DU=Math.max(.1,(vt(Tr)-vt(Na))*_);function xL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function BU(e,t){const n=dm((vt(t)-vt(Na))*_,0,e.duree),[o,r]=xL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function b4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function uv(e,t,n,o=!1){const r=Ho(e);if(e<xs||r.entree>=1)return null;const s=_e.zephyr,i=SU(e);if(o){const F=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:OC(e),regard:1,alpha:1-r.entree,croise:!0,sx:F.x,sy:F.y}}const a=gL(e),c=n.sphere(e),u=rf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=bL(t,n),d=PU(e,n),h=sa(s.plat,1,a),p=sa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+BU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=TU(e,c,n),M=rf(a/s.borneEn),v=s.marge*b+1,A=n.cadre,w=F=>sa(Math.min(Math.max(0,F),v),v,M),k=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),C=A.y+w(t.y-A.y),T=A.y+A.h-w(A.y+A.h-t.y);let S=p;if(c.x>k&&c.x<E&&c.y>C&&c.y<T){const F=b4(c,g,y,k,E,C,T),I=n.sphere(Na),B=Math.min(Math.max(0,t.x-A.x),v),U=Math.min(Math.max(0,A.x+A.w-t.x),v),O=Math.min(Math.max(0,t.y-A.y),v),V=Math.min(Math.max(0,A.y+A.h-t.y),v),H=b4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-U,A.y+O,A.y+A.h-V),te=sa(Math.max(1,f.d0/H),1,M);S=Math.max(0,L2(p,-1e9,F*te,s.borneDouce*M))}const P=L2(c.x+g*S,k,E,s.borneDouce*M),$=L2(c.y+y*S,C,T,s.borneDouce*M),R=sa(1,s.regardTube,r.entree);return{x:P,y:$,echelle:b,roule:i,lisere:u,regard:R,alpha:1,croise:!1,sx:c.x,sy:c.y}}const RU={beta:0,el:ae.regard};function vL(e){return{beta:ae.tour.cote*e,el:ae.regard*(1-e)}}const hm=(e,t,n)=>Math.max(t,Math.min(n,e)),Oc=e=>{const t=hm(e,0,1);return t*t*(3-2*t)};function FU(e,t=!1){const n=e.traces.map(o=>yx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const fv=e=>e.sortie<0?-1/0:e.sortie*_,dv=ae.parait+ae.couche+ae.coucheEn;function $U(e,t=!1){const n=fv(e);return t?n>=dv?1:0:Oc((n-ae.parait-ae.couche)/ae.coucheEn)}const IU=.12;function qU(e,t,n=!1){const o=fv(e);if(n)return o>=dv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-ae.parait;return i<0?{part:0,alpha:0,marques:0}:{part:Oc((i-.1)/ae.ecrit),alpha:1,marques:Oc(i/ae.vient)}}const r=o-ae.parait-IU-(t-1)*ae.decale,s=Oc(r/ae.vient);return{part:Oc((r-ae.vient*.6)/ae.ecrit),alpha:s,marques:s}}function _U(e){return fv(e)>=dv}function x4(e,t,n,o=RU){return ML(o)(e,t,n)}function ML(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function Uc(e){const t=ae.carte,n=e.y+ae.haut+t.dessus,o=Math.max(t.hMin,e.h-ae.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const v4=new WeakMap,OU=24;function UU(e,t,n,o=0){let r=v4.get(e);r||v4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=vL(o);let c=1/0;const u=e.pts.map((d,h)=>{const p=e.sols[h],m=x4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const v of d)for(const A of[v.z,p]){const w=x4(v,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*ae.carte.remplit/Math.max(y-g,1),n*ae.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:u};return r.size>=OU&&r.clear(),r.set(s,f),f}function wL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Oc(e.bascule*_/ae.carte.bascule))-e.glisse}function dd(e,t,n){const o=ae.carte,r=Uc(n),s=t-wL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,u=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),u=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=UU(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[v,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:u,angle:f,trace:d,s:c,ax:i+y-v*M,ay:a+b-A*M,e:M}}function AL(e){const t=ae.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function CL(e,t,n){const o=e.pts[t],r=e.sols[t],s=ML(vL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function NU(e,t,n,o){const r=dd(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const hv=e=>e.pts.length;function pv(e,t){const n=hm(Math.round(t),0,hv(e)-1);e.de=wL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function M4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===hv(e)-1&&t<0;e.glisse=n?t*ae.carte.resiste:t}function QU(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>ae.carte.seuil||Math.abs(t)>ae.carte.vite?n<0?1:-1:0;pv(e,e.ici+o)}function D1(e,t,n=e.pan){e.zoom=hm(t,ae.zoomMin,ae.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function jU(e,t){const n=hm(e.zoom*t,ae.zoomMin,ae.zoomMax),o=n/e.zoom;D1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function GU(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function zU(e){D1(e,1)}function kL(e,t=e.ici){e.verdict>=0||t<0||t>=hv(e)||(e.coche=e.coche===t?-1:t)}function LL(e){return e.verdict<0&&e.coche>=0}function EL(e){return LL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&pv(e,e.choisi),!0):!1}const VU="Quel tunnel as-tu parcouru ?",JU="Juste, c’était celui-là.",WU="Non : c’était celui en vert.";function HU(e){return e.verdict<0?"":As(e)?JU:e.cache?"":WU}function As(e){return e.choisi>=0&&e.choisi===e.iVrai}function YU(e,t){pv(e,e.ici+t)}function XU(e){e.verdict>=0||(e.coche>=0?EL(e):kL(e))}function KU(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=ae.carte.bascule&&(e.bascule=-1)}function ZU(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/ae.encre)}function SL(e){return e.verdict>=0&&(!e.cache||As(e))}function eN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&SL(e)?1:.45,faux:t===e.choisi&&!As(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const Bo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function tN(e,t,n){const o=e-t<Bo.memoire,r=e-n<Bo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const nN=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],jr=[];let or=null,w4=!1;function oN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function rN(){or||(or=document.createElement("canvas"),or.className="etincelles",or.setAttribute("aria-hidden","true"),document.body.appendChild(or));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(or.width!==Math.round(t*e)||or.height!==Math.round(n*e))&&(or.width=Math.round(t*e),or.height=Math.round(n*e));const o=or.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function sN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Zt(e,t){return e+Math.random()*(t-e)}function pn(e,t){const[n,o,r]=PL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function PL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function iN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Bo.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,pn(o,.85*r)),u.addColorStop(.35,pn(o,.35*r)),u.addColorStop(1,pn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Bo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,pn(o,.45*r)),h.addColorStop(1,pn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,pn(o,.9*r)),p.addColorStop(1,pn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function aN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Zt(-.4,.4),n+Zt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function A4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function cN(e,t,n,o){const r=n?1:-1,s=Math.floor(Bo.debit*o+Math.random());for(let i=0;i<s&&jr.length<Bo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?Zt(30,48):c==="gerbe"?Zt(16,26):Zt(Bo.vieMin,Bo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;jr.push({x:e,y:t,vx:d?Zt(-.4,.9)*r:Zt(1.2,3.4)*r*f,vy:d?h*Zt(1.1,2.3)*f:Zt(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&jr.length<Bo.max+8){const i=Math.round(Zt(34,56));jr.push({x:e,y:t-1,vx:Zt(.15,.35)*r,vy:Zt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function lN(e){e.lineCap="round";const t=[];for(let n=jr.length-1;n>=0;n--){const o=jr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Zt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){jr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=A4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(Zt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Zt(-.5,.5),vy:o.vy*.5+Zt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=A4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)jr.length<Bo.max+12&&jr.push(n);e.globalAlpha=1}function TL(e){requestAnimationFrame(TL);const t=rN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of nN){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&sN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Bo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=tN(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;iN(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(aN(t,u,f,o.meche),cN(u,f,o.bout==="droite",o.meche))}lN(t)}function uN(){w4||oN()||typeof requestAnimationFrame!="function"||(w4=!0,requestAnimationFrame(TL))}function fN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function DL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function mv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function dN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function BL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function hN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:DL(r,i).trim(),boite:c,st:i})}return t}function pm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:DL(n,i),boite:s,st:i}}function RL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=hN(e);if(!n.length)return null;const o=Math.min(...n.map(P=>P.boite.left)),r=Math.max(...n.map(P=>P.boite.right)),s=Math.min(...n.map(P=>P.boite.top)),i=Math.max(...n.map(P=>P.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const P of[y,M.canvas])P.width=f,P.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:P,boite:$,st:R}of n){M.font=mv(R),"letterSpacing"in M&&(M.letterSpacing=dN(R)),M.fillStyle=R.color;const F=M.measureText(P),I=parseFloat(R.fontSize)||16;M.fillText(P,$.left,BL(F,I,$.top,$.height))}const v=M.getImageData(0,0,f,d).data,A=[],w=[];let k=1/0,E=-1/0,C=1/0,T=-1/0;for(let P=0;P<d;P++)for(let $=0;$<f;$++)(v[(P*f+$)*4+3]??0)<=8||(A.push($),w.push(P),P<k&&(k=P),P>E&&(E=P),$<C&&(C=$),$>T&&(T=$));if(!A.length)return null;const S=fN(n.map(({boite:P})=>({haut:(P.top-p)*a,bas:(P.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:v,xs:A,ys:w,haut:k,bas:E,gauche:C,droite:T,lignes:S}}function FL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Rl=Oe.fil;function pN(e,t,n,o,r,s,i,a,c,u){const f=Rl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function mN(e){const t=Rl.effrite;return t.de+e/Math.max(1,Rl.points-1)*t.duree}function gN(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Rl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<mN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function C4(e){return e.manges.every(Boolean)}function $L(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Rl.minceEn));return e.larg*(1+(Rl.mince-1)*n)}const IL=Math.PI*2;function gv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Qi(e){return Math.abs(gv(e))}function oc(e){if(gv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function yv(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function bv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function yN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function qL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function xv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*IL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function B1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function bN(e){return l$(_e.pas)*e}function _L(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(IL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function xN(e,t,n,o){const{parts:r}=_L(n,o);return xv(e,t,n,Math.max(yv(n),3*r))}function OL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function UL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function vN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const MN=1e-6;function wN(e,t){const n=t.length/2,o=gv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<MN)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],v=f(m,g),A=f(b,M);if(v>=0&&h.push(m,g),v>=0!=A>=0){const w=v/(v-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const AN=1e-6,CN=64;function oy(e,t,n,o){const[r,s,i,a]=qL(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of OL(r,s,i,a,c,u,o)){const h=wN(d,e);h.length&&Qi(h)>AN&&f.push(h)}if(f.length>=n||c*u>=CN)return f;c++,u++}}function kN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function k4(e,t,n,o){if(vN(e))return oy(e,t,n,o);const[r,s]=bv(e),i=Math.max(n,Math.round(kN(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(Qi(e)/Math.PI)/t));return UL(r,s,e,i,a,o)}function L4(e,t,n,o,r){const{parts:s,anneaux:i}=_L(n,o);return UL(e,t,xN(e,t,n,o),s,i,r)}function mm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function LN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||mm(e)&&!e.ar}function EN(e){return mm(e)&&!!e.ar||e.t==="heart"}const vv=2;function R1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function hd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function pd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function SN(e,t,n,o){return PN(e,t,bN(n),o).map(oc)}function PN(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return L4(e.x,r,(e.s??0)*.5,n,o);if(mm(e)&&!e.ar)return k4(NL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of bs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...OL(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??ge,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...oy(f,n,s.forme,o),...oy(d,n,s.forme,o)]}case"bomb":return L4(e.x,r,hd(e),n,o);case"bombsq":{const i=pd(e),a=B1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return k4(a,n,s.carre,o)}default:return[]}}function NL(e){return oc(QL(e))}function QL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return xv(e.x,t,n*.5,yv(n*.5));case"square":return B1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return B1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function TN(e,t){const n=e.y??0;if(mm(e))return[QL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of bs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=jL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=hd(e);return[xv(e.x,n,o,yv(o))]}case"bombsq":{const o=pd(e);return[B1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function jL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const E4=24,DN=22,ry=[12,21],GL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ry.join(" ")}${GL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function zL(e,t,n,o){const r=o/E4,s=a=>t+(a[0]-E4/2)*r,i=a=>n+(a[1]-DN/2)*r;e.moveTo(s(ry),i(ry));for(const[a,c,u]of GL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Mv=1.2;function sf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function md(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(J.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function VL(e,t,n,o,r,s,i=Qp.lavis,a=di.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,sf(r,i.centre)),f.addColorStop(.75,sf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),zL(e,t,n,o),e.fill(),e.globalAlpha=u*s*di.opacite,e.strokeStyle=md(r,di.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const BN=(e,t,n)=>e+(t-e)*n,RN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function vo(e,t,n,o,r,s,i){const a=Co.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Co.obstacle:1),c=(r()-.5)*2*Co.ecart,u=Co.loin*s*(.4+.6*r()),f=(r()-.5)*2*Co.tourne,d=n*_/Co.grandit,h=i===void 0?1:Co.grain*BN(Co.petit,1,RN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function JL(e){return!1}function WL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Co.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function FN(e,t){return 0}function S4(e,t){return 0}function Kn(e){return e/oe.ecranRef}const ni=_e.obstacles;function gi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function du(e,t){if(e.t==="couloir")return bs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function HL(e,t,n){return du(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function $N(e,t){let n=1/0;for(const[o,r,s,i]of du(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function P4(e,t,n){let o=n?1/0:-1/0;for(const r of du(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function IN(e,t,n){return du(e,n).every(o=>o[2]<=t)}function Cs(){const e=Dl(ze,!1),t=N.origine,n=N.largeur||l.width,o=N.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Fx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function gd(e,t,n){return Qa(e,t+e.ox,n+e.oy)}function Qa(e,t,n){return T$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const sy=3;let Xd=null;function qN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Xd&&Xd.cle===o)return Xd.t;const r=Math.max(1,Math.ceil(n/sy)),s=[];for(let a=0;a<=r;a++)s.push(gd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return Xd={cle:o,t:i},i}function T4(){return l.gcPhase!=="montee"||l.gcT<ze?!1:l.gcT>=qN(Cs())}function _N(e,t,n){const o=[];for(const[r,s,i,a]of du(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/sy)),p=Math.max(1,Math.ceil((d-u)/sy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function ON(e,t){let n=1/0;for(const[r,s,i,a]of du(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Ne.proche*v$(n-$x(t.H),t.dmax);return C$(o)}function UN(e,t,n=l.gcT,o=!1,r=0){const s=ON(e,t);if(s>n+r)return s;const i=_N(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=gd(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Nc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:gi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??gi(e):gi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function YL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ne()?Nc(e,"palit",o,o,n):LN(e)?Nc(e,"fendu",o,-1,n):EN(e)&&!(e.t==="heart"&&e.rare)?Nc(e,"entier",o,-1,n):Nc(e,"palit",o,o,n)}function XL(e){if((e.t==="bomb"||e.t==="bombsq")&&R1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function NN(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||XL(o),!o.gc)){if(!HL(o,e,t)){o.dead=!0;continue}o.gc=YL(o,n,!1)}}function QN(e,t,n){XL(e),t.x0=e.x,t.y0=gi(e);for(const o of SN(e,l.height,Kn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function KL(){return 1-(1-ws())*as()}function iy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function jN(e){return e.t==="gate"?(e.flash??0)>0?Ba:Ke:J}function ay(e,t){const n=Dl(l.gcT,!1);return n.r>ni.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-ni.margeSphere}function ZL(e,t,n,o,r,s,i=0){const a=l.height,c=eE(t,-o,-r),u=i?c:yN(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=bv(u),h=KL();return l.gcPremier.pieces.push({sorte:"eclat",p:vo(f+N.origine.x,d+N.origine.y,n,{sorte:"obstacle"},s,Kn(a),Qi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:iy(jN(e),h),terne:iy(Ke,h),trait:i}),!0}function GN(e,t,n,o,r){const s=KL(),i=iy(cu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:vo(n+N.origine.x,o+N.origine.y,t,{sorte:"obstacle"},r,Kn(l.height)),rang:-1,larg:(e.s??0)*Mv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:di.large})}function zN(e){const[t,n,o,r]=qL(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function eE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function VN(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Cs();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Nc(c,"palit",t,t);else if(HL(c,n,o)&&IN(c,n,o))c.gc=YL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-gi(c);if(u.px=c.x,u.py=gi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Cr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=UN(c,a,t,!m,m?_e.fleches/_:0);m?g-t<=_e.fleches/_&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(_e.fleches/_)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=P4(c,o,u.sorte==="entier"),p=s&&($N(c,o)<ni.pres||f>0&&h<ni.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*_>=Oe.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*_>=ni.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&QN(c,u,e);const m=c.x-u.x0,g=gi(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=eE(M.poly,m,g),[w,k]=bv(A);if(M.tb===1/0&&t>=u.tb&&(b||gd(a,w,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(ay(w,k))M.avale=t;else{const E=ZL(c,A,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=ni.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!JN(c,u,t,f,d,e)&&f>0&&P4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Cr(c))&&(c.flash=(c.flash??0)-1)}function JN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Mv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(ay(e.x,i)?t.avale=n:(GN(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=NL(e);return zN(a)?(ay(e.x,i)?t.avale=n:(ZL(e,a,n,o,r,s,e.ar?vv:0),t.cache=n+Oe.relais),!0):!1}function WN(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Nc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function HN(){for(const e of l.obs)e.gc&&(Cr(e)?e.dead=!0:delete e.gc)}function YN(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function wv(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/ni.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Oe.palit)):1}function XN(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/ni.avale))}function tE(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const af=(e,t,n)=>Math.max(t,Math.min(n,e)),Qc=(e,t,n)=>e+(t-e)*n,Av=e=>{const t=af(e,0,1);return t*t*(3-2*t)},KN=Math.PI*2,Sh=6,wa=.001,cf=.999,ZN=ze,ll=vt(Za),nE=vt(Tr)+rt.reforme/_,eQ=Math.ceil(Tr+rt.reforme/_);function cy(e,t=!1){return 0}function tQ(e){const t=vt(e);return t<ll?t>=yr()?1:0:(1-af((t-ll)/(nE-ll),0,1))**2}function D4(e,t=!1){return t?0:e>=Za?1:0}function oE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const rE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=rt.boite,r=rt.pas,{queue:s,bec:i}=rt.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=af((d-s)/(i-s),0,1),m=af(rt.hasard*Ae(Sh,u,f,0)+(1-rt.hasard)*p,.001,.999),g=oE(ZN,Za,b=>tQ(b)>=m),y=ll+(1-Math.sqrt(m))*(nE-ll);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=us,tr:y,an:KN*Ae(Sh,u,f,1),loin:rt.loin+rt.plusLoin*Ae(Sh,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of rE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function nQ(e){return[]}const sE=[0,1].map(e=>{const t=rt.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:rt.oeilDe+rt.oeilEn*Ae(Sh,100+e,o,r)});return n});function Cv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const oi=2/rt.oeil;function oQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=us,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,v=1-M;a.push([v*v*m[0]+2*v*M*g[0]+M*M*y[0],v*v*m[1]+2*v*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function rQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function sQ(e,t=!1){return[]}function kv(e){const t=Ho(e).effondrement;return Av((t-_e.zephyr.rouleDe-rt.detacheApres)/rt.detacheEn)}function iQ(e){const t=rt.rentre/_;return Av((vt(e)-(ll-t))/t)}const ly=oE(xs,Za,e=>kv(e)>0);function aQ(e,t){const n=Za-ly+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=uv(ly+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function cQ(e,t){const n=af(t-ly,0,e.long.length-1);return e.long[Math.floor(n)]}function lQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Qc(e.xs[r],e.xs[s],i),y:Qc(e.ys[r],e.ys[s],i)}}const gm=e=>3.5*(1+.75*e);function uQ(e,t,n,o){const r=kv(e),s=iQ(e);if(r<=.01||s>=cf)return null;const i=cQ(o,e),a=us*t.echelle,c=gm(t.peur)*t.echelle,u=rt.chevauche,f=1-Av(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=lQ(o,m),[y,b]=n[h];return{x:Qc(Qc(g.x,y,f),t.x,s),y:Qc(Qc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function B4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const iE=2*Te.aller+Te.tenue,fQ=Math.max(iE,Te.retard+1);function dQ(e){return e<0||e>=iE?0:e<Te.aller?B4(e/Te.aller):e<Te.aller+Te.tenue?1:1-B4((e-Te.aller-Te.tenue)/Te.aller)}function hQ(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function F1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=dQ(s),[a,c]=hQ(r);return[e+(a-e)*i,t+(c-t)*i]}function aE(e){return e<0?Li:au}const pQ=9;function mQ(e){l.smoke.push({x:l.birdX+e*pQ,y:l.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function R4(e,t){return e<0?-1:(e===Te.retard&&mQ(t),e+1>=fQ?-1:e+1)}function gQ(){if(l.apercu)return;const e=jx()||w1(l.pretBleu,l.slowGauge,l.slowActive),t=Gx()||w1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:R4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:R4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Lv(){return l.gcPhase==="montee"&&l.gcT>=ze}const lf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),uy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function cE(){return 1-(1-ws())*as()}function lE(e,t,n,o,r,s,i,a){const c=o/2,u=oc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:vo(t+N.origine.x,n+N.origine.y,r,{sorte:"vol"},a,Kn(l.height),Qi(u)),poly:u,v:0,encre:s,terne:i})}function F4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const $4=new Map;function uE(e){const t=$4.get(e);if(t)return t;const n=gh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;F4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:F4(c,u,e)})}const s={pas:n,c:r};return $4.set(e,s),s}function yQ(e,t,n=l.gcT,o=Cs(),r=Math.random){const{pas:s,c:i}=uE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ne(),f=lf(ki),d=uy(lf(Ke),cE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;gd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&lE(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function fE(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function bQ(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!fE(e,n,t))return!1;return!0}function xQ(e){return e.porte?lf(Ba):e.pouvoir!==void 0?lf(aE(e.pouvoir)):kx(e.glycine??0)}function vQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%gh.fil!==0)return;const s=t.fil!==void 0?Uv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=xQ(t),a=t.pouvoir!==void 0||!!t.porte;lE(e,t.x,t.y,Math.max(gh.grainMin,Math.min(gh.grainMax,s)),n,a?i:uy(i,o),uy(lf(Ke),o),r)}let Tu=new Uint8Array(64);function MQ(e,t=l.gcT,n=Cs(),o=Math.random){const r=l.smoke;if(!r.length)return;Tu.length<r.length&&(Tu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=gd(n,d.x,d.y)<=t?1:0;Tu[f]=h,s+=h}if(!s)return;const i=ne(),a=cE(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Tu[f]===1;if(h&&!i&&vQ(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>Tu[d]!==1)}const wQ=m0.bouchee/_;function AQ(e=Math.random){l.gcPremier=xx(),l.gcPremier.heuresEclats=lR(e),l.gcPremier.bandeau=uR(ak(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,wx,e),CQ(l.gcPremier)}function CQ(e){const t=Cs(),n=ks(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Qa(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>l1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=ed(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(pm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Zf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Qa(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>l1?1/0:u}}function dE(){l.gcPremier=xx()}function kQ(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?LQ(t,n,e):l.gcPhase==="effondrement"&&UQ(t,n,e),l.gcPhase==="montee"&&jQ(t),FQ(t,n),Lv()&&MQ(t,n),QQ(t,n),$Q(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of gN(s,n))BQ(t,s,a,i,n,e)}t.fils.some(C4)&&(t.fils=t.fils.filter(s=>!C4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+wQ>=n&&(o[r++]=i)}o.length=r}function LQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=TQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Fl(e,s)||fy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Fl(e,s)&&ed(s)&&fy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&I4(e,t,n,"tawFerveur")}else I4(e,t,n,"tawPauseBtn")}EQ(e,t,n),SQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&pE(e,t,o);for(const o of e.heuresEclats)o===t&&RQ(e,t,n)}function EQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=ed(i),f=u?pm(u.n,u.i)?.boite:null,d=ks();c=f&&f.width>0?Qa(Cs(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Fl(e,i)&&fy(e,t,n,i)}}}function SQ(e,t,n){if(e.heuresCoeurs.size)for(const o of $8(Math.max(0,l.lives),Ev(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Zf(o)?.getBoundingClientRect(),i=ks();r=s&&s.width>0?Qa(Cs(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&hE(e,t,n,o)}}function I4(e,t,n,o){const r={sorte:"case",id:o};if(!Fl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of gE(r,ks())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:vo(i,a,t,{sorte:"bandeau"},n,Kn(l.height))})}}}function ks(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function PQ(){return fu(l.gcT,!1)}function Ev(e){const t=new Set(NI());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function TQ(e,t,n){const o=$8(Math.max(0,l.lives),Ev(e));return o.length?(hE(e,t,n,o[0]),!0):!1}function hE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Zf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=ks();e.pieces.push({sorte:"coeur",p:vo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Kn(l.height)),rang:o,larg:s.width,couleur:yE(getComputedStyle(r).color)??cu})}function fy(e,t,n,o){const r=ed(o);e.aCacher.push({piece:o,des:t});const s=r?pm(r.n,r.i):null;if(!s)return;const i=ks(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:vo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Kn(l.height)),ch:s.ch,police:mv(s.st),couleur:uf(Ti(s.st.color)??Wn(J)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function pE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<Oe.fil.vide)return;const f=ks(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(pN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,PQ(),Kn(N.hauteur),n==="bleue"?Li:au,N.largeur>0?DQ(Cs()):void 0))}const DQ=e=>(t,n)=>Math.min(l1,Qa(e,t,n));function BQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=$L(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:vo(a,c,r,{sorte:"cadre"},s,t.s,Qi(b)),poly:oc(b),v:0,encre:Ti(t.couleur)??Wn(t.couleur),terne:Wn(Ke)})}function q4(e,t){return Cr(e)||!!e.gc&&t>=e.gc.tb}function RQ(e,t,n){const o=Oe.eclats,r=ge/o.mur,s=o.bout*r,i=Kn(l.height),a=[],c=v=>v>o.marge&&v<l.width-o.marge;for(const v of l.obs)if(!(v.t!=="couloir"||v.dead||cs(v)||q4(v,t)))for(const A of bs(v,l.height)){const[w,k,E,C]=A.rect;(c(w)||c(E))&&C-k>=2*s&&a.push({sorte:"pan",o:v,r:A.rect})}for(const v of l.obs)v.t!=="bomb"&&v.t!=="bombsq"||v.dead||cs(v)||v.bouncy||v.libre||q4(v,t)||!c(v.x)||a.push({sorte:"bombe",o:v});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[v,A,w,k]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(v)&&(E||!c(w))?v:w)-m,h=A+s+n()*Math.max(1,k-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*Ll(f.x)-(f.vx0??0))*l.slowMul;const v=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=hd(f);d=f.x+Math.cos(A)*w-m,h=v+Math.sin(A)*w}else{const A=pd(f),w=Math.floor(n()*4),k=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:k),h=v+(w===2?-A:w===3?A:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=oc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=ws();e.pieces.push({sorte:"eclat",p:vo(y+N.origine.x,b+N.origine.y,t,{sorte:"bordDeMur"},n,i,Qi(g)),poly:g.map((v,A)=>v-(A%2?b:y)),v:Oe.elan*m,encre:ul(Wn(J),M),terne:ul(Wn(Ke),M)})}function FQ(e,t){const n=nQ();if(Lv()&&rt.actif,!n.length||ne())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const C=uv(t,{x:l.birdX,y:l.birdY},sv(!1));if(!C)return;r=C.x,s=C.y,i=C.echelle,a=C.roule}const c=hu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=oQ(a,c.queue),g=as(),y=1-(1-ws())*g,b=ul(Wn(J),y),M=ul(Wn(Ke),y),v=Ti(kl(kr(),g))??Wn(J),A=uf(ul(v,y)),w=Kn(l.height),k=(C,T)=>{const S=C*h,P=T*p;return[r+S*f-P*d,s+S*d+P*f]},E=C=>{if(!rQ(C.x,C.y,m))return;const[T,S]=k(C.x,C.y),P=T+N.origine.x,$=S+N.origine.y,R=C.s*i/2,F=oc([-R,-R,R,-R,R,R,-R,R]);let I=0;const B=()=>Ae(6,C.i,50,I++);e.pieces.push({sorte:"miette",p:vo(P,$,t,{sorte:"zephyr"},B,w,Qi(F)),poly:F,encre:b,terne:M,lisere:A})};for(const C of n)e.noirZephyr.has(C.i)||E(C)}function $Q(e,t,n){const o=mE(t);if(!(!o||ne()))for(const r of o.segs)r.vole&&r.tb===t&&qQ(e,t,n,r,o)}function mE(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<ol-1)return null;const n=l.gcCadre,o=N.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=IQ(n,e)}function IQ(e,t){const n=N.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:V$),c=e?.encre??(s&&Ti(s.borderTopColor))??Wn(J),u=ul(Wn(Ke),ws()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=ks(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=J$(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Cs();d=H$(g,(b,M)=>Qa(y,b,M),ol,VC),e&&(d=Y$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function qQ(e,t,n,o,r){const s=oc(X$(o,r.largeur));e.pieces.push({sorte:"eclat",p:vo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Kn(l.height),Qi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function _Q(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Fl(e,t){return UI(t)||e.aCacher.some(n=>_Q(n.piece,t))}function _4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function O4(e,t,n){const o=pm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:mv(o.st),couleur:uf(Ti(o.st.color)??Wn(J)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function gE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=ed(e),o=n?O4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Zf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",..._4(o,t),rang:e.rang,larg:o.width,couleur:yE(getComputedStyle(n).color)??cu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=O4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",..._4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:uf(Ti(r.borderTopColor)??Wn(J)),barres:uf(Ti(r.color)??Wn(J))}]}default:return[]}}function OQ(e=Math.random){tm();const t=l.gcPremier,n=ks(),o=[],r=d=>{if(Fl(t,d))return;const h=gE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=ak();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:xs+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*oe.effondrement/_),fait:!1}))}function UQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||pE(e,t,r.cote);continue}if(!Fl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:vo(i,a,t,{sorte:"bandeau"},n,Kn(l.height))})}}}}function NQ(){for(const e of l.gcPremier.restes)e.fait=!0}function QQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(zg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function jQ(e){const t=Math.max(0,l.lives);for(const n of Ev(e))n>=t&&GQ(e,n,!1)}function GQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):QI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Ti(e){return PL(e)}function yE(e){const t=Ti(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Wn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function ul(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function uf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const bE=["montee","effondrement","entree","tube","choix","retour"],Io=e=>bE.indexOf(e),zQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function VQ(){if(!vs()){if(l.gcOuverture>=0){++l.gcOuverture>=aL&&WQ();return}!l.gcGarde&&u1(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&ec()),l.flightFrames>=l.gcA&&!vx(l)&&JQ()}}function JQ(){vs()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&ec())}function WQ(){vs()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=fL(Math.floor(e1("tube")()*2**32)),l.gcTube=ym(),l.gcTube.avance=ME(xs),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,AQ(),ec())}function ym(){const e=l.gcEssais??(l.gcEssais=fL(Math.floor(e1("tube")()*4294967296)));let n=m4(e,o=>$3(o,g1.actif,Ar.duree));if(ff()==="retenir"){const o=n.chemin;n=m4({graine:(e.graine^1540483477)>>>0},r=>$3(r,g1.actif,Ar.duree,o))}return mL(ff())||bx(n),n}function ff(){return l.gcQuestion?.mode??null}function Sv(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=AU(o,e,l.gcT);if(l.gcQuestion=r,!!r.mode)if(t&&LD(r.mode),n.attend=!1,r.mode==="retenir"){const s=ym();HB(n,s),s.attend=!1,l.gcTube=s}else mL(r.mode)||bx(n)}const HQ={effondrement:xs,entree:UC,tube:Tr};function YQ(e){l.gcPhase=e;const t=HQ[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{NN(),OQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&em(),l.relic&&l.relic.trem===void 0&&ec(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Px(.4));break}case"entree":WN(),NQ();for(const n of zQ)zg({sorte:"case",id:n});zg({sorte:"nom"});break;case"tube":{dE(),YN();const n=l.gcTube??(l.gcTube=ym());if(zp(n,0),n.peur=_e.zephyr.peurTube,l.gcQuestion=null,!ne()){const o={x:l.birdX,y:l.birdY};ZB(n,bL(o,sv(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&lv(ff())&&(l.gcChoix=FU(yU(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Vp(),Ux(),D("tawStick")?.classList.add("on");break}}function xE(e){D("taw")?.classList.toggle("cadre-casse",e)}function vE(){return D("taw")?.querySelector(".g-cadre")??null}let jc=-1;function XQ(e){const t=vE();if(e>=1){jc>=0&&t?.style.removeProperty("border-color"),jc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==jc&&(jc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function dy(){const e=ne();l.gcPhase==="retour"&&XQ(KC(tr(),e)),xE(vI(l,e))}function KQ(){xE(!1),jc>=0&&vE()?.style.removeProperty("border-color"),jc=-1}function Gc(e){for(;Io(l.gcPhase)<Io(e);)YQ(bE[Io(l.gcPhase)+1])}function ZQ(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return As(e)?t>=ae.encre+fs/1e3:t>=ys.disperse}function U4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=ym(),D("tawStick")?.classList.add("on"))}function ej(){bm();const e=o8*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const tj=xs;function ME(e){return(vt(e)+1-vt(Tr))*q.vitesse*_}function nj(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>tj||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function oj(){const e=l.gcChoix;if(lv(ff())&&(!e||!As(e)))return;const t=ae.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function rj(e){if(!vs())return;l.gcT++,nj(),Io(l.gcPhase)<Io("tube")&&(Gc(j$(l.gcT).phase),kQ(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(zp(l.gcTube,ME(l.gcT)),l.gcTube.peur=K0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?U4(!1):(cR(t,e),t.sortie>=0&&Gc("choix"),!lv(ff())&&t.sortie*_>=x8&&Gc("retour"),l.gcChoix&&KU(l.gcChoix),ZQ()&&(As(l.gcChoix)?Gc("retour"):U4(!0)))),l.gcPhase==="retour"){const n=Ng();if(++l.gcRetour,!n&&Ng()&&oj(),l.gcRetour>=oI){ej();return}}dy()}function sj(e){if(!(!vs()||Io(l.gcPhase)>=Io(e))){if(e==="choix"){Gc("tube"),dy(),Sv("deux",!1),iR(l.gcTube);return}Gc(e),mE(),dy()}}const ij=3;function Vie(){!vs()||Io(l.gcPhase)>Io("tube")||(Io(l.gcPhase)<Io("tube")&&sj("tube"),Sv("deux",!1),sR(l.gcTube,ij))}function bm(){HN(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,dE(),Ux(),lk(null),D("tawStick")?.style.removeProperty("opacity"),KQ();for(const e of hy)e()}const hy=[];function yd(e){hy.includes(e)||hy.push(e)}const py=Math.PI*2,Ph=()=>(N.hauteur||oe.ecranRef)/oe.ecranRef;function wE(e){const t=fu(0,e);return{x:t.x,y:t.y}}function aj(e,t){const n=N.largeur,o=N.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Pv(e){if(e)return null;const t=iU(l);if(t<0||!N.largeur||!N.hauteur)return null;const n=wE(e),o=aj(n.x,n.y),r=cU(t,o,Ph());return r?{o:r,x:n.x,y:n.y,anneaux:lU(r,o)}:null}function E2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const N4=new WeakMap;function cj(e){let t=N4.get(e);return t||(t=document.createElement("canvas"),N4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function AE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,py),o>0&&e.arc(t,n,o,0,py,!0)}function Q4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),AE(e,r,s,a,u),e.clip();for(const[v,A,w,k]of c){const E=Math.max(v,g),C=Math.max(A,y),T=Math.min(w,b),S=Math.min(k,M);if(T-E<.5||S-C<.5)continue;const P=r+(E-r)/h,$=s+(C-s)/h;e.drawImage(t,P*p,$*m,(T-E)/h*p,(S-C)/h*m,E,C,T-E,S-C),fm(e.canvas,(T-E)*p,(S-C)*m)}e.restore()}function CE(e,t,n,o,r,s,i){if(!s.length)return;const a=tL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Q4(e,a,t,n,o,r,g,0,E2(o,r,g.a,g.b,t,n))}e.restore();return}const c=cj(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=E2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Q4(c,a,t,n,o,r,m,m.a,E2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",AE(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),fm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function lj(e,t,n,o){const r=wt.point,s=fU(l,Ph(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,py);const i=Math.min(1,s.coeur/(r.coeur*Ph()));e.lineWidth=2*r.contour*Ph()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function uj(e,t,n,o=ne()){if(l.gcOuverture<0)return;const r=Pv(o);r&&CE(e,t,n,r.x,r.y,r.anneaux,!1)}function fj(e,t,n){if(l.gcOuverture<0)return;const o=Pv(ne());if(!o)return;const r=N.origine;CE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const dj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",M0=new Map;function j4(){for(const e of M0.keys())e.style.removeProperty("translate");M0.clear()}function hj(){const e=l.gcOuverture>=0?Pv(ne()):null,t=e?D("lavisFond"):null;if(!e||!t){M0.size&&j4();return}const n=t.getBoundingClientRect();for(const o of Yn(dj)){let r=M0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},M0.set(o,r),yd(j4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Eh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function pj(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ne(),n=wE(t);lj(e,n.x-N.origine.x,n.y-N.origine.y,t)}const mj=60,gj=5e3;let Tv="",my=null,Sc=null,fr=null,tt=null,Dv=null,df=null,Bv="",$l=-1/0,gy=-1/0,Aa=null,hf=!1,G4=0,z4=0,V4=!1;const lo=[],zc=[];function yy(){tt&&(tt.width=0),tt=null,Dv=null,df=null,Bv="",fr=null,Sc=null,Tv="",my=null,$l=-1/0,gy=-1/0,Aa=null,lo.length=0,zc.length=0}const yj=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function bj(){return yj()&&l.gcT>=ze-mj?!0:(Tv&&yy(),!1)}const xj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function kE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function J4(e,t,n){tt||(tt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);tt.width=Math.max(1,Math.ceil(e*o)),tt.height=Math.max(1,Math.ceil(t*o));const r=tt.getContext("2d");if(!r){tt=null;return}r.setTransform(o,0,0,o,0,0),Dv=n.peindre(r),df=n.teinte,Bv=kE(df(e/2,t/2)),fr&&q$(fr,n.astres),$l=ze-1,lo.length=0,zc.length=0}const Yt=new Float32Array(8),vj={};function Mj(e,t){const n=fr,{i0:o,i1:r}=R$(n,$l,e);if($l=e,r<=o||!tt)return;const s=tt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Kn(t);for(let a=o;a<r;a++){const c=n.ordre[a];_C(n,c,Yt),s.moveTo(Yt[0],Yt[1]);for(let y=2;y<8;y+=2)s.lineTo(Yt[y],Yt[y+1]);if(s.closePath(),!n.envol[c])continue;B$(n,c,Yt);const u=(Yt[0]+Yt[2]+Yt[4]+Yt[6])/4,f=(Yt[1]+Yt[3]+Yt[5]+Yt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Yt[y]-u,h[y+1]=Yt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=vo(u,f,d,{sorte:"ciel"},No(F$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||lo.push({p:m,poly:h,couleur:kE(df?df(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function wj(e){let t=0;for(const r of lo)r.fin>e?lo[t++]=r:zc.push(r.p);lo.length=t;const n=m0.bouchee/_;let o=0;for(const r of zc)r.tb+r.T>e-n&&(zc[o++]=r);zc.length=o}function Aj(e,t,n,o){V4||(yd(yy),V4=!0);const r=l.gcT;if((my!==l.gcDefile||e!==G4||t!==z4)&&(yy(),my=l.gcDefile,G4=e,z4=t,Tv=`${e}x${t}`),!fr){if(Sc||(Sc=D$(e,t,fu(ze),vj,CC(Ne.envol*Ne.densite),gj)),r>=ze){for(let i=Sc.next();;i=Sc.next())if(i.done){fr=i.value;break}}else if(r!==gy){gy=r;const i=Sc.next();i.done&&(fr=i.value)}}return Aa=r,hf=o,r<ze||!fr?{pouls:0,peint:!1}:r>yr()&&!lo.length?(tt&&(tt.width=0),tt=null,{pouls:S4(),peint:!0}):((!tt&&r<=yr()||tt&&r<$l)&&J4(e,t,n()),!o&&tt&&r>$l&&Mj(Math.min(r,yr()),t),wj(r),{pouls:S4(),peint:!0})}const Cj=[...rs.echos,[0,Co.opacite]],kj={x:0,y:0,e:0,rot:0,u:0,vers:0},pc=new Map;function Lj(e,t,n,o,r){const s=o.e*(1+rs.etire*o.u*o.u)*n,i=o.e*(1-rs.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function W4(e,t,n,o){const r=Aa;let s=0;for(const i of t){if(o&&(r-i.p.tb<rs.echoDes*i.p.T||!JL(i.p)))continue;const a=WL(i.p,r-o*i.p.T,n.x,n.y,kj);a&&(s||e.beginPath(),Lj(e,i.poly,1,a,0),s++)}return s>0}function H4(){return!hf&&tt?tt:null}function Ej(e,t,n,o){const r=Aa??l.gcT;if(RO(e,t,n),tt){const s=e.globalAlpha;hf&&(e.globalAlpha=s*(1-xj((r-ze)/(yr()-ze)))),e.drawImage(tt,0,0,tt.width,tt.height,0,0,t,n),e.globalAlpha=s}return o&&!hf&&lo.length&&Sj(e,o),Dv}function Sj(e,t){for(const s of pc.values())s.length=0;for(const s of lo){let i=pc.get(s.couleur);i||(i=[],pc.set(s.couleur,i)),i.push(s)}for(const[s,i]of pc)i.length||pc.delete(s);const n=Bv||lo[lo.length>>1].couleur,o=e.globalAlpha,r=u$();for(const[s,i]of Cj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){W4(e,lo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of pc)W4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Pj(){return!fr||Aa===null?null:hf?Aa>=yr():I$(fr,Aa)}const Tj={x:0,y:0,e:0,rot:0,u:0,vers:0},pf=[...rs.echos,[0,Co.opacite]],Y4=new WeakMap;function Dj(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(m0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=FN(s.p))}return Math.min(m0.poulsMax,e+o*m0.pouls)}function Bj(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)Uj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Oe.palit;i<=0||(e.globalAlpha=i,S2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Fj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Wt((r-s.p.tb)*_/Oe.efface);if(i<=0)continue;e.globalAlpha=i,S2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}JL(s.p);for(let i=0;i<pf.length;i++){const[a,c]=pf[i];if(a)continue;const u=WL(s.p,r-a*s.p.T,t.x,t.y,Tj);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){$j(i,a>0,s,u,f);continue}e.globalAlpha=c,S2(e,s,u,f)}}Ij(e)}e.restore()}function Rj(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<ol||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Wt((o-ol)/(VC-ol)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Rv=pf.map(()=>[new Map,new Map,new Map]),LE=new WeakMap;function Fj(){for(const e of Rv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function $j(e,t,n,o,r){const s=_j(n),i=Oj(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Rv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&LE.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+rs.etire*o.u*o.u),d=o.e*(1-rs.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,v=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-v*g+o.x+r,M*g+v*m+o.y)}}function Ij(e){for(let t=0;t<pf.length;t++){const n=pf[t][1],o=Rv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=vv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?LE.get(s):void 0;u&&(e.globalAlpha=n*rt.lisereA,e.lineWidth=rt.lisere,e.strokeStyle=u,e.stroke())}}}}function S2(e,t,n,o){const r=n.e*(1+rs.etire*n.u*n.u),s=n.e*(1-rs.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Y4.get(t);i===void 0&&(i=BL(e.measureText(t.ch),t.corps,-t.h/2,t.h),Y4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":VL(e,0,0,t.larg,t.couleur,1,Qp.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const P2=8,X4=new WeakMap,Kd=new Map,qj=512;function _j(e){let t=X4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},X4.set(e,t)),t}function Oj(e,t,n){const o=Math.max(0,Math.min(P2-1,Math.floor(n*P2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Kd.get(s),r===void 0){const i=o/(P2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Kd.size>=qj&&Kd.clear(),Kd.set(s,r)}t.crans[o]=r}return r}function Uj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=$L(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Mt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Lt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Qo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Di(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const fl=1-Nt.part,K4=Math.min(Nt.passage,Nt.part/2),$1={midi:fl/2,crepuscule:fl,minuit:fl+Nt.part/2},Zd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:$1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:$1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Mt(e.haut),bas:Mt(e.bas),encre:Mt(e.encre),soleil:Mt(e.soleil)}));function EE(e){let t=0;for(;t<Zd.length-2&&e>Zd[t+1].h;)t++;const n=Zd[t],o=Zd[t+1],r=Qo((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function bd(e){return e<=fl?0:Math.min(Qo((e-fl)/K4),Qo((1-e)/K4))}const SE=Mt("#EEF1F5"),PE=Mt("#1E2947"),Nj=pe(SE,PE,Nt.haut),Qj=pe(SE,PE,Nt.horizon),TE=Mt("#141A33");function Il(e,t,n,o=0){const r=zj(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:by(r.haut,jj,Tt.fonceHaut*o,Tt.encreCiel),bas:by(r.bas,Gj,Tt.fonceBas*o,Tt.encreCiel),contraste:r.contraste*(1+.15*o)}}const jj=Mt("#0F1426"),Gj=Mt("#232B45"),Z4=Mt(J);function by(e,t,n,o){if(ew(Z4,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;ew(Z4,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function DE(e){return by(e,TE,Tt.nuee,Tt.encreMin)}function BE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,DE(e.haut),aF(t))}}function zj(e,t,n){const o=EE(e),{trou:r}=t;let s=pe(o.haut,Mt("#F2D6CC"),n*Kr.force),i=pe(o.bas,Mt("#F7E4DC"),n*Kr.force*.8),a=pe(o.encre,Mt("#5C1A10"),n*Kr.encre);s=pe(s,Mt("#D9D7CF"),r*.9),i=pe(i,Mt("#E6E4DD"),r*.7),a=pe(a,Mt("#0B0B07"),r);const c=bd(e),u=Pt.contraste*(1+.6*r)*(1-Fv(t))*(1+(Nt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Nj),bas:f(o.bas,i,Qj),encre:f(o.encre,a,TE),soleil:o.soleil,contraste:u,hautJour:s}}function I1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function ew(e,t){const n=I1(e),o=I1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const Vj=EE($1.midi).haut;function xy(e,t){const n=(I1(e.haut)+.05)/(I1(Vj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Nt.suit*(1-tw(o)/tw(t))}function tw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const RE=.28,Jj=.163;function FE(e){return 1-Nt.teinte*Math.min(1,Math.max(0,e))}function kr(){const e=Xf(),t=BE(Il(N.heure,{trou:0,defi:N.etats.defi},0,e),e),n=xy(t,RE)/FE(t.nuit);return Mt(Xe).map(o=>Math.min(255,Math.round(o*n)))}function Wj(e,t){const n=((e+t)/Nt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const go=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function Hj(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Fv(e){const{paliDefi:t,paliDedale:n}=Pt;return e.defi*(t+(n-t)*(e.dedale??0))}const $v=667,xd=375,$E=16,ha=Math.ceil(Math.max($E,he.trait.long)*he.rouge.couchee*1.3)+4,IE=4,Yj=Math.max($E,he.trait.long*1.5)+4;function Xj(e){return 1+he.profondeur*(e-.5)}const Kj=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),vy=10,q1=31,oo=(()=>{const e=Di(q1),t=Di(q1+2);return Array.from({length:Kj},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:Xj(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function Zj(){const e=oo.length,t=Di(q1+1),n=Di(q1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:qE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function qE(e){return he.coups.tous*60*(.5+e())}const N={defile:0,image:0,heure:Pt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Di(Pt.graine+1),allure:Pt.allureCalme,largeur:$v,hauteur:xd,pouvoirs:{bleu:0,rouge:0},pluie:Zj(),couloirs:Q_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function My(e=Date.now()){const t=e/1e3/Pt.duree;wy=Ay!==void 0?Ay:eG()?$1.minuit:null,N.heure=wy??t%1,N.jours=Math.floor(t)%Nt.lunaison}let wy=null,Ay;function Jie(e,t=Date.now()){Ay=e,My(t)}function eG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function _E(e){const{monte:t,tient:n,retombe:o}=Kr;return e<0?0:e<t?Qo(e/t):e<t+n?1:1-Qo((e-t-n)/o)}function tG(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:Y.active||Y.injecting||l.injecting||K5()?1:0,dedale:K5()?1:0}}function nG(){const e=N.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});N.vols.push({x:N.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function oG(e,t){const n=N.hauteur,o=go[e],r=qv(n)[e].pts,s=zE(t+N.defile*o.vit,_v(e,n))/(n/xd);return r[Math.min(r.length-1,Math.round(s/2))].y}function rG(){const e=N,t=Di(Pt.graine+2+l.defisGagnes),n=fn.plan,o=[.7,1,1.4][n],r=e.largeur*fn.depuis,s=Math.ceil((fn.oiseaux-1)/2)*12*o,i=Array.from({length:fn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:oG(n+1,r-m*fn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/($v*(1-fn.depuis)+40+s),u=Math.round(fn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*fn.cime,duree:u,oiseaux:i}}function sG(e,t,n){const o=n-t.rang*fn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Qo(r*3),c=fn.serre+(1-fn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(fn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Qo(o/14)*Qo((e.duree-o)/10)}}function iG(){const e=N;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ne()&&(e.feteAttente=fn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!nv()?rG():e.fete&&++e.fete.age>fn.etale+e.fete.duree&&(e.fete=null)}function aG(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Pt.allureCalme}function cG(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function OE(e,t){return{lx:e+2*ha,ly:t+IE+Yj}}function UE(){const e=Math.min(2,N.largeur*N.hauteur/($v*xd));return Math.min(oo.length,Math.round(he.gouttes*e*(1+oF())))}function lG(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function Cy(e,t){return Qo((e-t*he.tour)/(1-he.tour))}function uG(){const e=N.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:N.largeur+ha+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function NE(e){let t=0;for(const n of N.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function QE(e){const t=he.rideaux.largeur,n=(e+N.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+N.image*7e-4)}function fG(e,t){let o=0;for(let r=0;r<48;r++)o+=QE(e+(r+.5)/48*t);return o/48}function T2(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function jE(){return Math.min(oo.length,Math.ceil(UE()*(1+he.rideaux.part))+vy)}function dG(e){const t=N,n=t.pluie,o=1/(he.fondu*60),r=cG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=lG(t.image),i=.55+.45*H8(),a=(Ex()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=OE(t.largeur,t.hauteur),d=ne();!d&&--n.prochainCoup<=0&&(uG(),n.prochainCoup=qE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-ha)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=UE(),p=fG(-ha,u),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=jE();for(let b=0;b<y;b++){const M=oo[b],v=Cy(t.pouvoirs.bleu,M.tour),A=Cy(t.pouvoirs.rouge,M.tour)*(1-v),w=1-v-A,k=n.x[b]*u-ha,E=n.coups.length?NE(k):0,C=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+he.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),P=1.2+M.v,$=w*C+A*i*P,R=w*(S-T*C)-A*i*c*P,F=w*(1+he.profondeur*(1.2*M.z-.6))+A,I=R+(v*he.bleu.remonte-F*he.emport)*e,B=n.x[b]+I/u,U=n.y[b]+$/f;n.x[b]=B-Math.floor(B),n.y[b]=U-Math.floor(U),n.bleu[b]=v,n.rouge[b]=A,n.couche[b]=$>.01?R/$:0;const O=he.rideaux.part*(QE(n.x[b]*u-ha)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+vy/2-b)/vy))}}function hG(){const e=N;e.image++;const t=1/(Pt.passage*60),n=tG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Kr.monte+Kr.tient+Kr.retombe&&(e.coupAge=-1)),e.allure+=(aG()-e.allure)*Pt.lissage;const o=e.allure*(1-Pt.freinDefi*e.etats.defi);e.defile+=o,e.heure=wy??e.heure+1/(Pt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Nt.lunaison);const r=nv();nF(bd(e.heure),e.largeur,e.defile,r),!ne()&&e.alea()<Pt.vols/3600&&!r&&nG();for(const s of e.vols)s.x-=.35+o*go[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),iG(),dG(o),z_(e.couloirs)}let Rr=null;function Iv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function nw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let eh=null;function qv(e){if(eh&&eh.H===e)return eh.plans;const t=Di(Pt.graine),n=go.map((o,r)=>{const s=Hj(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return eh={H:e,plans:n},n}const pG=14,mG=e=>(30+150*(1-Pt.brume))*(e/375),gG=()=>.06+.3*(1-Pt.brume);function yG(e){return 1+Pt.flou*e.flouMul*.5}function bG(e,t,n){const o=yG(e),r=Iv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])nw(i,a,h,0,n),i.fill();const c=pG,u=mG(n),f=gG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])nw(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function xG(e,t){if(Rr&&Rr.W===e&&Rr.H===t)return Rr;const n=Iv(e,t);if(!n)return null;let o=Rr&&Rr.H===t?Rr.masques:null;if(!o){const r=qv(t);o=[];for(let s=0;s<go.length;s++){const i=bG(go[s],r[s],t);if(!i)return null;o.push(i)}}return Rr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Rr}let th=null;function GE(e){if(th&&th.H===e)return th.m;const t=e/xd,n=qv(e),o={vit:go.map(r=>r.vit),periode:go.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return th={H:e,m:o},o}function _v(e,t){return go[e].periode*(t/xd)}const zE=(e,t)=>(e%t+t)%t;function dl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=_v(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-zE(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Lt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let D2=null;const B2=new WeakMap;function VE(e){if(!B2.has(e)){if(!D2){const t=Iv(160,160);if(!t)return null;const n=Di(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);D2=t[0]}B2.set(e,e.createPattern(D2,"repeat"))}return B2.get(e)??null}const vG=Mt(Li),MG=Mt(au);function JE(e,t,n,o){const r=N.pluie,s=jE(),{lx:i,ly:a}=OE(t,n),c=w=>r.x[w]*i-ha,u=w=>r.y[w]*a-IE,f=(w,k,E=1)=>{const C=c(w),T=u(w);e.moveTo(C,T),e.lineTo(C-r.couche[w]*k*E,T-k)},d=O_(),{x:h,y:p}=N.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,oo[w].l*oo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=Xk();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-Cy(y,oo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:k,epaisseur:E}=T2(w);e.lineWidth=E,e.strokeStyle=Lt(o,k),e.beginPath();for(let C=0;C<s;C++){const T=oo[C];T.plan===w&&b(C)===1&&g(C)&&!m(C)&&f(C,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Lt(o,k*(1-d.k)),e.beginPath();for(let C=0;C<s;C++){const T=oo[C];T.plan===w&&b(C)===1&&g(C)&&m(C)&&f(C,T.l*T.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const k=b(w);if(k<=0||k>=1||!g(w))continue;const E=oo[w],{encre:C,epaisseur:T}=T2(E.plan),S=m(w)?1-(d?.k??0):1;S<=0||(e.lineWidth=T,e.strokeStyle=Lt(o,C*k*S),e.beginPath(),f(w,E.l*E.kz,S),e.stroke())}if(N.pouvoirs.bleu<=0&&N.pouvoirs.rouge<=0)return;const M=pe(o,vG,he.pigment),v=pe(o,MG,he.pigment),A=he.bleu.point;e.strokeStyle=Lt(v,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,oo[w].l);e.stroke(),e.fillStyle=Lt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const k=c(w),E=u(w);e.moveTo(k+A,E),e.arc(k,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const k=r.bleu[w],E=r.rouge[w],C=b(w);if(C<=0||k===0&&E===0||(k===1||E===1)&&C===1)continue;const T=oo[w],S=T2(T.plan),P=1-k-E,$=pe(pe(o,M,k),v,k<1?E/(1-k):0),R=C*(P*S.encre+k*he.bleu.encre+E*he.rouge.encre),F=T.l*(P*T.kz+E);F>.3&&(e.strokeStyle=Lt($,R),e.lineWidth=P*S.epaisseur+k*.7+E*.9,e.beginPath(),f(w,F),e.stroke()),k>0&&(e.fillStyle=Lt($,R),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*k),0,7),e.fill())}}function wG(e,t,n,o){const r=t.k;e.strokeStyle=Lt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=N.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function AG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=sG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Lt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function WE(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/fl));return{sx:e*.72,sy:t*(.42-.22*o+.3*bd(n)),mx:e*.2,my:t*.2}}function CG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function kG(){return!!l.dlLab||nv()||l.gcOuverture>=0}function LG(){const e=ne()?0:_E(N.coupAge),t=Il(N.heure,N.etats,e,Xf());return[...t.bas,...t.encre,255*Fv(N.etats),...SO(l,Pj())]}function EG(e){return e<.7?Qo(e/.7):Qo((1-e)/.3)}function HE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function hl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=HE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Lt(r,.55*Pt.brume*EG(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function SG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),JE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function PG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=HE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),hl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function TG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=go[n],d=N.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const A=lI(n,o);if(A<=0)return;dl(e,t,n,d,h,0,A),hl(e,f,c,u,r,A);return}const p=GE(u),m=u/Zg,g=cI(n,o,c,u,bO(p,n)*m);if(!g)return;if(g.sec){dl(e,t,n,d,h),hl(e,f,c,u,r);return}const y=be.monts,b=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),v={i:n,dec:d,per:_v(n,u),crete:A=>yO(p,n,A/m)*m,perle:M,grain:null};dl(e,t,n,d,b,0,1,A=>OO(A,c,u,{...v,grain:VE(A)},g)),hl(e,f,c,u,r,g.brume)}function YE(e,t,n,o,r,s,i,a){const c=N,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:v}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Lt(g)),A.addColorStop(1,Lt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=bd(c.heure),{sx:k,sy:E,mx:C,my:T}=WE(n,o,c.heure);if(w<.99&&(e.fillStyle=Lt(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Nt.lueur>0){const P=Nt.lueurPortee*p,$=e.createRadialGradient(C,T,6*p,C,T,P);for(let R=0;R<=8;R++)$.addColorStop(R/8,Lt(mf,.55*Nt.lueur*m*Math.pow(1-R/8,2)));e.fillStyle=$,e.fillRect(C-P,T-P,P*2,P*2)}const S=pe(y,b,Math.min(1,v*1.7)*(1-d*.7));return e.fillStyle=Lt(pe(S,mf,m)),CG(e,C,T,16*p,Wj(c.jours,c.heure)),e.fill(),kg(e,n,o,u,p,1),dl(e,t,1,c.defile*.04,pe(y,b,Math.min(1,v*.35)),o*.7),mF(e,n,o,u,DE(g),a,c.defile,c.image),oC(e,u,p,0,y,c.defile,f),A}const R2=8;function DG(e,t,n,o,r,s,i){const a=N,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=bd(a.heure),{sx:y,sy:b,mx:M,my:v}=WE(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,k=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),C=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),mf,c),T=Nt.lueurPortee*m;return{peindre:S=>YE(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,P)=>{const $=(Math.min(R2-1,Math.floor(Math.max(0,P/n)*R2))+.5)/R2;let R=pe(u,f,$);A>0&&Math.hypot(S-y,P-b)<A&&(R=pe(R,k,E));const F=Math.hypot(S-M,P-v);return c>.01&&Nt.lueur>0&&F<T&&(R=pe(R,mf,.55*Nt.lueur*c*Math.pow(1-F/T,2))),F<16*m&&(R=C),R},astres:{sx:y,sy:b,rs:A,mx:M,my:v,rl:w}}}function BG(e,t,n){if(t<1||n<1)return;const o=xG(t,n);if(!o)return;const r=N,s=ne(),{trou:i}=r.etats,a=Fv(r.etats),c=a/Pt.paliDedale,u=s?0:_E(r.coupAge),f=Xf(),d=Il(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=rU(n,r.defile,()=>GE(n),s),M=bj()?Aj(t,n,()=>DG(o,t,n,u?Il(r.heure,r.etats,0,f):d,c,i,f),s):null,v=BO(e,t,n,r.origine,Dj(M?.pouls??0,s));if(v?.couvre){e.save(),FO(e,v,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Tt.defi*r.etats.defi),k=sF(w,A),E=M?.peint?Ej(e,t,n,v?.sphere??null)??e.createLinearGradient(0,0,0,n):YE(e,o,t,n,d,{lueurs:k,attenue:w},{ef:c,et:i},f),C=l.gcPhase==="retour"?tr():null;for(let P=0;P<go.length;P++){const $=go[P];if(C!==null)TG(e,o,P,C,m,g,y,s);else if(!b)dl(e,o,P,r.defile*$.vit,pe(m,g,Math.min(1,y*$.prof))),hl(e,$,t,n,m);else if(!b.parti[P]){const F=pe(m,g,Math.min(1,y*$.prof)),{dec:I,opacite:B}=b,U=H4();dl(e,o,P,I[P],F,0,B[P],null,U),U?PG(e,o,$,m,B[P],U):hl(e,$,t,n,m,B[P])}const R=pe(m,g,Math.min(1,y*($.prof+.25)));for(const F of r.vols)F.plan===P&&wG(e,F,n,R);r.fete&&r.fete.plan===P&&AG(e,r.fete,pe(m,g,Math.min(1,y*($.prof+.25)*fn.encre))),P===0?(kg(e,t,n,k,A,.35),oC(e,k,A,1,m,r.defile,w)):P===1&&kg(e,t,n,k,A,.12)}const T=y/(1-a)*mn.encre;if(K_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:go.map(P=>Lt(pe(m,g,Math.min(1,T*P.prof)))),image:r.image}),!s){const P=pe(pe(m,g,Math.min(1,y*1.8)),m1,.5*iF(k)),$=b?H4():null;$?Xk()<1&&SG(e,o,P,$):JE(e,t,n,P);const R=pe(m,g,Math.min(1,y/(1-a)*1.8));Z_(e,r.couloirs,r.origine.x,r.origine.y,F=>Lt(R,F))}const S=VE(e);if(S&&(e.fillStyle=S,e.fillRect(0,0,t,n)),v){Rj(e,s),Bj(e,v.sphere,s);const P=iv(l,s);KO(e,t,n,v.sphere,P),IO(e,v,t,n,Lt(g)),ZO(e,t,n,v.sphere,P)}if(uj(e,t,n,s),i>.01){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}if(u*Kr.bords>.005){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(150,30,20,0)"),P.addColorStop(1,`rgba(150,30,20,${(.18*u*Kr.bords).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}C!==null&&v&&UO(e,t,n,C,p,m,mf,s,P=>$O(P,v,t,n)),e.restore()}const mf=Mt(Xe),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function hu(){return AR(l.smokeTimer,l.agite,l.penche)}function RG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function FG(e){const[t,n]=TR(e);return[t+Be.recul,n*(1-Be.recul/4)]}function $G(e){const t=hu(),[n,o]=e==="queue"?FG(t.queue):DR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function ow(e,t,n,o,r){const[s,i]=$G(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function IG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),ow("queue",o.queue,Be.vie,Be.eventail,n);const r=RG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);ow(r.de,o.filPointe,i,a,n)}function ql(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Ov(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function XE(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function KE(e){return 1-Ov((ql(e)-XE(e))/Be.bascule.fondu)}function ZE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function qG(e){return Ov(ZE(e))}function _G(){const e=Be.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=XE(n);if(ql(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Uv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,eS(n))-i),a:Jp*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(ql(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function OG(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function UG(e){return N.pluie.coups.length?NE(e+(N.largeur-l.width)/2):0}function NG(){if(ne())return;const e=Be.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?OG(n):ql(n),e.depart),r=UG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=Ov(ZE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Uv(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(ql(e),Be.courbe))*eS(e)*(1-Be.bascule.amincit*(1-KE(e)))}function QG(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function eS(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ql(e),t.depart)*(2*r-1)}function jG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const v=Math.hypot(b,M);v<1e-6?(b=-1,M=0):(b/=v,M/=v);const A=r[m],w=Uv(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Dt=Et;function tS(e,t){const n=Dt;Dt=e;const o=t();return Dt=n,o}function sr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Ax(e),s=Cx(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Dt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Dt=h/n;const p=t();return l.birdX=f,l.birdY=d,Dt=h,p}function nS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return f1(l.birdX,l.birdY,Dt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return f1(l.birdX,l.birdY,Dt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Dt+n)*(Dt+n)}function oS(){const{birdX:e,birdY:t}=l,n=Dt*.7;return[[e,t],[e-Dt,t],[e+Dt,t],[e,t-Dt],[e,t+Dt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Nv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of oS())if(Mg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||Mg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function GG(e){const t=O8(e);for(const[n,o]of oS())if(Mg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Qv(e){return Hf(e,l.height).some(([t,n,o,r])=>f1(l.birdX,l.birdY,Dt,t,n,o-t,r-n))}function rw(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Dt+t)*(Dt+t)}function zG(e,t){return f1(l.birdX,l.birdY,Dt,e.x-t,(e.y??0)-t,t*2,t*2)}function rS(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??ge;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+$e()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+$e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function VG(){qi("ramassable");const e=l.width+22;l.relic={x:e,y:rS(e,13),s:13,bob:0,rot:0}}function JG(){qi("ramassable");const e=l.width+22;l.braise={x:e,y:rS(e,11),s:11,bob:0,rot:0}}const ky={taille:15,pousse:2.4};function WG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<ky.taille}function HG(e){if(!sr(e,()=>nS(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Et+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ls(e),e.vx0=r*ky.pousse,e.vy0=s*ky.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function YG(){if(l.svPhase==="none"){Mx(l)||(l.svTimer--,l.svTimer<=0&&XG());return}l.svT++,l.svPhase==="salve"&&l.svT>=dn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=dn.repit&&(l.svPhase="none",l.svT=0,Jf(l,"sv"))}function XG(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,ec(),em()}function KG(){return l.svPhase==="repit"}function ZG(e){return Math.max(dn.intervalleMin,Math.round(e/dn.cadence))}function ez(){return Math.max(dn.mecheMin,yC(Jn(dn.pres,dn.loin)))}function tz(e){const t=e<dn.carrees,n=t?e/dn.carrees:(e-dn.carrees)/(1-dn.carrees),o=n<dn.gigognes?"gigogne":n<dn.gigognes+dn.muettes?"muette":"simple";return{carree:t,variante:o}}function nz(e,t,n,o,r=dn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function oz(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const sw={meche:ez,hauteur:(e,t)=>nz(e,oz(),t,l.height-t)};function rz(){qi("decor");const{carree:e,variante:t}=tz($e());e?vh(t,sw):xh(t,sw)}function sz(){l.bouOn=!1,l.bouT=0,l.bouPh=0,zR()}function iz(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=ee.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function sS(){Gx()&&iz()}function Ly(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function az(e){return tS(ee.r,()=>sr(e,()=>e.t==="gate"?Nv(e):Qv(e)))}function iS(e){const t=e.w??ge,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Hf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function jv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:cB})}function cz(e){const[t,n]=iS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Lx(Math.atan2(n-l.birdY,t-l.birdX),.75),H0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function lz(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(ZC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function aS(e,t){const[n,o]=iS(e),r=t.length;e.t==="couloir"?Qg(e,t):lz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),j3(a.x,a.y??0),j3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;H0(n,o,s,0,1),Lx(Math.atan2(o-l.birdY,n-l.birdX),1),Sx(n,o,ee.trophMur),jv(ee.ptsMur,n,o)}function uz(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ls(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*ee.r,s=l.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;Lx(Math.atan2(n,t),i?.6:.25),H0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Sx(r,s,ee.trophObjet),jv(ee.ptsObjet,r,s))}function fz(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||cs(t)||Cr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&az(t)&&cz(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=ee.r+Ly(t);r>=s||uz(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function dz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function hz(){const e=QR().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||cs(o)||Cr(o)||!dz(o))continue;if(o.t==="couloir"||o.t==="gate"){tS(t,()=>sr(o,()=>o.t==="gate"?Nv(o):Qv(o)))&&aS(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Ly(o))continue;if(i<t*ee.popDetruit){o.dead=!0,H0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Sx(o.x,o.y??0,ee.trophObjet),jv(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ls(o),o.tnTouche=1;const a=1-i/(t+Ly(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,ee.popRepit),Px(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;H0(l.birdX+Math.cos(r)*ee.r,l.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function pz(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Px(.4)):(l.bouPh+=ee.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/ee.dur),fz(),l.bouT<=0&&(l.bouOn=!1,hz())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&aS(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));GR()}function mz(){l.slowWave=Ut.dur,l.slowGraine=Math.random()}function _l(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function _1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Ut,a=l.height,c=_l(e/i)*_l((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function cS(e){const{veines:t,veineL:n}=Ut,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function lS(){return Ut.dur-l.slowWave}const gz=new Set(["mote","dislo","bcercle","betoile","batt"]);function uS(e,t,n,o){return _l((l.width-e)/n)*_l(t/o)}function yz(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||gz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of bs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=uS(o.x,i,Ut.ecluseAmont,Ut.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=iw(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=xa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:iw(r,i,c)})}return{ecluses:t,cailloux:n}}function iw(e,t,n){const o=n+Ut.caillouPad;return uS(e,t,o*Ut.caillouAmont,o*Ut.caillouAval)}function Ey(e,t,n,o,r){return e<t?_l(1-(t-e)/o):e>n?_l(1-(e-n)/r):1}function Sy(e,t,n){const o=Ut;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Ey(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Ey(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Gv(t,r,n)}}function bz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Ut.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Gv(e,t,n){const o=Ut;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ey(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function fS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Ut,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function xz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Ut,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function vz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Ut,r=xz(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=lS();let p=f;for(let b=0;b<3;b++)p=f-_1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+_1(p,u,h),y=Sy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:fS(cS(p),m,h)*Gv(u,f+y.y-g,e)})}}function Mz(e,t){const{caillouPousse:n,caillouPousseR:o}=Ut;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function wz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Ut,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=lS();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=cS(g.ligne),b=Sy(g.ligne+_1(g.ligne,g.hx,m),g.hx,t),M=bz(h*(u+(f-u)*y)*b.vite,p,b.serre),v=M.u;let A=g.hx+v,w=g.x+v;const k=A>l.width;k&&(A-=l.width,w-=l.width);const C=Sy(g.ligne+_1(g.ligne,A,m),A,t).y-g.hy,T=k?C:Math.max(-2,Math.min(Ut.glisse,C));g.y+=T,g.x=w,g.hx=A,g.hy+=T,g.lum=fS(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,P=g.y-l.birdY,$=S*S+P*P;if(e&&$<d&&$>.01){const R=Math.sqrt($),F=(1-R/r)*s;g.vx+=S/R*F,g.vy+=P/R*F}e&&Mz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Gv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function Az(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=yz();e&&(vz(t),l.slowWave--),wz(e,t)}const dS=Math.PI/180;function qo(e,t=0,n=1){return e<t?t:e>n?n:e}function aw(e){const t=qo(e);return t*t*(3-2*t)}function xm(e=He.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Jt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return qo(1-(o-n)/Math.max(1,r-n))*t.fade}function Cz(e){return He.loin*Math.pow(He.pres/He.loin,qo(e))}function hS(){if(l.apercu)return 0;if(l.tnPhase==="warn")return He.pressent*Math.min(1,l.tnWarn/mh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(He.pressent+(1-He.pressent)*xm())}function pS(e=!1){return e?hS():l.peur.effroi}function kz(e,t,n=!1){const o=pS(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Jt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return mS(e,t,a/u,c/u,o)}function mS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const w0=["Non","!"],O1=.3,gS=5,yS=3.5,bS=dx,dr=3,cw=56,lw=20;function Py(e,t,n,o){return e*(t+n+o*O1)+Math.max(0,e-1)*2*o*O1}function Lz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*O1,i:1}),s+=t+n+3*o*O1;return r}function xS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function uw(e){if(Math.cos(e)<-.9)return!1;const t=bS+xS(e,cw,lw)+He.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=dr+cw/2,s=dr+lw/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function Ez(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*He.eventail*dS;let c=a;if(!uw(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&uw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function Sz(e=Math.random){const{peur:t}=l;t.effroi+=(hS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=xm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Cz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<He.maxi&&Ez(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<He.duree)}}function Pz(e,t,n,o){const r=qo(e.age/He.duree),s=1+He.grossit*e.p,i=He.corps*s,a=t*s+2*gS,c=i+2*yS,u=1-Math.pow(1-r,3),f=aw(e.age/5),d=bS+xS(e.a,a,c)*f+He.elan*e.loin*u;return{x:qo(e.x+Math.cos(e.a)*d,dr+a/2,n-dr-a/2),y:qo(e.y+Math.sin(e.a)*d,dr+c/2,o-dr-c/2),l:a,h:c,corps:i,echelle:f*(1+He.rebond*Math.sin(Math.PI*qo(e.age/11))),rot:e.penche*He.penche*dS*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-aw((r-.6)/.4))}}function Tz(e){return e<=0?0:e<.34?1:e<.67?2:3}function vS(e,t,n,o){const r=He.corps+2*yS,s=t-18-r<dr,i=e+12+n>o-dr;return{x:qo(i?e-12-n/2:e+12+n/2,dr+n/2,o-dr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Dz=gS;function Bz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=qo(r-c-5,0,7);if(u<1.5)return null;const f=a?qo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:qo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function gf(e,t=0,n=1){return e<t?t:e>n?n:e}function F2(e){const t=gf(e);return t*t*(3-2*t)}function Rz(){return l.injecting||l.dlLock?0:xm(qt.portee)}function Fz(e){return qt.videLoin*Math.pow(qt.videPres/qt.videLoin,gf(e))}function $z(e){return qt.cadLoin*Math.pow(qt.cadPres/qt.cadLoin,gf(e))}function Iz(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Jt()*1.5,r-dx),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function qz(){return Math.floor(qt.plafond*l.avale.entree)}function _z(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Rz();o>0&&n.entree===0&&(n.entree=l.souffle);const r=qz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Fz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=qt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/$z(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<qt.maxi&&(n.charge=Math.max(0,n.charge-1),Iz(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<qt.chute)}function Oz(e){const t=gf(e.age/qt.chute),n=Jt()*rn.dessin*.7,o=qt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+qt.tours*2*Math.PI*Math.pow(r,1.2),a=F2(e.age/5)*(1+.3*Math.sin(Math.PI*gf(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=dx+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:qt.corps*(1+qt.grossit*e.q),echelle:a*(1-.85*F2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-F2((t-.82)/.18)}}function MS(e){return`−${e}`}function Uz(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-qt.corps,o),texte:MS(t.perdu)}}function zv(e,t=0,n=1){return e<t?t:e>n?n:e}function wS(){return Jt()*rn.dessin*1.3}function Nz(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=wS()+Nn.plein,o=Math.max(n+1,Nn.portee*Jt());return Math.pow(zv(1-(t-n)/(o-n)),Nn.monte)*e.fade}function Qz(e){const t=l.happe;t.age++;const n=Nz(),o=n>t.e,r=o?Nn.tension:Nn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Nn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=zv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const jz=-3;function Gz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-jz,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Nn.partie)*Math.min(1,y/8);let M=o*Nn.longueur*b;if(M>0){const w=Math.max(0,r-s-Nn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*Nn.pince*f*b*(.4+.6*zv(M/10));return A-=Nn.courbe*M*M/28,a||(A+=Nn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function zz(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Gz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:wS(),age:o.age,reduit:t})}const Vz=9;function Jz(){l.serieAge=0,zI()}function Wz(){l.smoke.push({x:l.birdX-Vz,y:l.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function Hz(){const e=l.serieAge;e<0||(e%r2.ecart===0&&Wz(),l.serieAge=e+1>(r2.bouffees-1)*r2.ecart?-1:e+1)}function Yz(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Xz(e){const t=(e%nn.cadence+nn.cadence)%nn.cadence/nn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Kz(e){return 1+nn.ampleur*Xz(e)}const fw=8;function Zz(e){const t=[];for(const n of[0,nn.anneau*nn.second]){const o=(e-n)/nn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:fw+(nn.rayon-fw)*r,encre:nn.encre*(1-Yz(o)),trait:nn.trait*(1-.6*o)})}return t}const eV=Math.ceil(nn.anneau*(1+nn.second));function AS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const dw=8;function tV(e){const t=e/Gn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:dw+(Gn.rayon-dw)*n,encre:Gn.encre*(1-AS(t)),trait:Gn.trait*(1-.6*t)}}function nV(e){return e<0||e>=Gn.rentre?null:AS(e/Gn.rentre)}function oV(e){return e>=Gn.yeuxApres&&e<Gn.yeuxApres+Gn.yeux}const rV=Math.max(Gn.anneau,eV,Gn.rentre,Gn.yeuxApres+Gn.yeux);function $2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function CS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=r1;if(e<t){const g=$2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*$2(h),a:f*(h<d?1:1-$2((h-d)/(1-d)))}}function sV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function iV(){if(sV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Pc=[];function aV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function kS(){const e=l.coeursPerdus;for(;Pc.length>e.length;)Pc.shift()?.remove();for(;Pc.length<e.length;)Pc.push(aV());e.forEach((t,n)=>{const o=CS(t.age),r=Pc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function cV(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>r1.elan&&(t.glisse+=r1.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>CS(t.age)!==null)}(Pc.length||l.coeursPerdus.length)&&kS()}function Vv(){l.coeursPerdus=[],kS(),$F()}const lV=8;function LS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>lV,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const v=p/2,A=v*v;for(let w=Math.max(0,Math.floor(g-v));w<=Math.min(n-1,Math.ceil(g+v));w++)for(let k=Math.max(0,Math.floor(m-v));k<=Math.min(t-1,Math.ceil(m+v));k++){const E=w*t+k;(k-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const v=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(v/2),k=g-Math.floor(A/2);for(let E=Math.max(0,k);E<Math.min(n,k+A);E++)for(let C=Math.max(0,w);C<Math.min(t,w+v);C++){const T=E*t+C;c(T)&&(a[T]=y,b.push(T))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,v=-1/0;for(const C of h){const T=C%t,S=Math.floor(C/t);m+=T,g+=S,T<y&&(y=T),S<b&&(b=S),T>M&&(M=T),S>v&&(v=S)}const A=h.length||1,w=m/A+.5,k=g/A+.5;let E=0;for(const C of h){const T=Math.hypot(C%t+.5-w,Math.floor(C/t)+.5-k);T>E&&(E=T)}return{pixels:h,cx:w,cy:k,rayon:E+.5,x0:y,y0:b,x1:M,y1:v,long:f[p]??!1}});return{proprio:a,morceaux:d}}function uV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const fV=2;function ES(e,t=1024){const n=fV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function dV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ty(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(dV(e,t,n,o,r)),i.putImageData(a,0,0),s}function SS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Th=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function hV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ve.lancer*(1-Math.exp(-r/Ve.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=Th(1-o/Ve.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(Th(o/.14),Th((1-o)/.45))}}function PS(e){return e*Ve.ecart}function pV(e){return PS(Math.max(0,e-1))+Ve.effrite+Ve.vie[1]}const mV={cote:40,haut:220,bas:20};function I2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const U1=new Set;function gV(){for(const e of U1)e.boucle.stop(),e.cv.remove();U1.clear()}function yV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function TS(e,t,n){if(yV())return!1;const o=RL(e,mV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=LS(a,i,o.ch,f,{forme:"rond",petite:Ve.petite*s,grande:Ve.grande*s},Math.random),h=SS(a,i,f,o);if(!h||!d.length)return!1;const p=ES(d),m=Ty(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,P)=>{const $=S.cx/s,R=S.cy/s,F=uV(S.cy,o.lignes),I=o.lignes[F],B=I?(I.haut+I.bas)/2/s:R,U=(o.gauche+o.droite)/2/s,O=Math.atan2(R-B,$-U)+(Math.random()-.5)*.8,V=Ve.eclat[0]+Math.random()*(Ve.eclat[1]-Ve.eclat[0]),H=Math.max(1.2,2*S.rayon/s),te=Th((H-Ve.petite)/Math.max(.5,Ve.grande-Ve.petite));g.push({b:{x:$,y:R,d:H,depart:PS(F)+Math.random()*Ve.effrite,vie:Ve.vie[0]+Math.random()*(Ve.vie[1]-Ve.vie[0]),ex:Math.cos(O)*V,ey:Math.sin(O)*V,vitesse:Ve.montee*(.7+.6*te)*(.85+.3*Math.random()),balance:Ve.balance*(.5+.5*te)*(.7+.6*Math.random()),rythme:Ve.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[P]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=pn(I2("--muted"),Ve.cerne.gris),M=pn(I2("--bad"),Ve.cerne.faux),v=I2("--surface"),A=pn(v,Ve.reflet),w=pn(v,0),k=pV(o.lignes.length);let E=0;const C=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:P,place:$,faux:R}of g){const F=hV(S,E);if(!F)continue;const I=S.d*F.s/2;if(F.encre>0){r.globalAlpha=F.encre;const V=P.x1-P.x0+1,H=P.y1-P.y0+1,te=V/s*F.s,ie=H/s*F.s;r.drawImage(m,$.x,$.y,V,H,F.x+(P.x0/s-S.x)*F.s,F.y+(P.y0/s-S.y)*F.s,te,ie)}if(y(P)||F.cerne<=0)continue;r.globalAlpha=.9*F.cerne;const B=F.x-.36*I,U=F.y-.4*I,O=r.createRadialGradient(B,U,0,B,U,I*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(F.x,F.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=R?M:b,r.lineWidth=.75,r.beginPath(),r.arc(F.x,F.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=Oi({step(){E+=1e3/Xn;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<k?!0:(T.boucle.stop(),T.cv.remove(),U1.delete(T),!1)},draw:C}),FL(o,n),C(),U1.add(T),T.boucle.start(),!0}let Me=null,DS=null,vm=0,Ws=0,Mm=!1,N1=1,Dy=[],Dh=0;const BS=560,RS=320,bV=BS+RS,FS=1e3;function yf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function xV(e,t){OS(),vm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();DS=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=El(t),s.style.setProperty("--mult-l",`${wV(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),n1.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;yf(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function vV(){return Me}function $S(e,t){Me&&(Me.classList.add("en-paire"),yf(Me,e,t))}function MV(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&$S(t.left+t.width/2,t.top)}function wV(e){return Math.max(El(Math.max(1,e)).length,...rk.map(t=>El(t).length))}function AV(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,yf(Me,n.left+n.width/2,n.top)}function CV(){return DS}function kV(){Me?.classList.add("withmult")}function IS(e){if(Mm){N1=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=El(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!wm()&&(n.offsetWidth,n.classList.add("saut"))}const qS=840;function wm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function LV(e){Jv(),Me&&(Mm=!0,Dy=[setTimeout(()=>Wv(e,!0),n1.descente+n1.lecture)])}function Jv(){for(const e of Dy)clearTimeout(e);Dy=[],Mm=!1,N1=1}function EV(e){_S(e),Jv();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Wv(e),!0)}function Wv(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Dh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==Dh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Mm=!1;const f=N1;N1=1,f>1&&IS(f)};if(wm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Me!==n||r!==Dh)return;const f=Math.min(1,(performance.now()-c)/qS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function SV(){Me?.classList.add("acquis")}function _S(e){vm=Math.max(0,Math.floor(e))}const PV=620;function TV(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=X6(vm,e),r=parseInt(n.textContent??"",10)||0;if(Ws&&cancelAnimationFrame(Ws),Ws=0,wm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),hw(n,{nombre:5,retard:80,teinte:"faux"}),hw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/PV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Ws=a<1?requestAnimationFrame(i):0};Ws=requestAnimationFrame(i)}function DV(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Fn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function hw(e,t={}){if(wm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Fn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Fn.min+Math.pow(Math.random(),1.6)*(Fn.max-Fn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Fn.eclatMin+Math.random()*(Fn.eclatMax-Fn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Fn.monteeMin+Math.random()*(Fn.monteeMax-Fn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Fn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Fn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+Fn.etalement+50)}}function BV(){if(!Me)return;const e=Me;Me=null,TS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},FS)}function OS(){Ws&&cancelAnimationFrame(Ws),Ws=0,Jv(),Dh++,vm=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function RV(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,yf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,yf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},RS)},BS)}const ct={setMult:IS,start:xV,toEl:AV,origine:CV,showMult:kV,porterFerveur:LV,valider:EV,fondre:Wv,miser:_S,entamer:TV,acquire:SV,setValue:DV,bloc:vV,placer:$S,suivre:MV,evaporate:BV,kill:OS,home:RV};function US(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function pw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const NS=e=>Math.min(5,Math.max(1,e));function QS(e){return Gf(Math.round(NS(e.p)))}function jS(e){return e.mode==="ressort"?e.cible:QS(e)}function FV(e,t,n){e.v=t,e.cible=Gf(Math.round(NS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function $V(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Am(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const mw=4;function IV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/mw;for(let i=0;i<mw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Am(e,e.cible),!1):!0}function qV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const _V=1/60;let je=US(),By=null,A0=!1,bf=!1,Ry=1,Cm=0,Fy=[],GS=()=>{},Vc=null,q2=0,gw=0,mc=1,Bs=[],hr=0;function Hv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Yv=()=>Cm*ot.repere,C0=()=>ot.ecart;function OV(e){se(e),Fy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Fy.push({el:n,u:t})}}function UV(){const e=D("tiLuCorps");e&&!Hv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(ot.vibre)}catch{}}function zS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=b0(e)),n&&(n.textContent=El(Z0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${b0(e)}, mise ${El(Z0(e))}`)}function xf(){const e=Yv();for(const n of Fy){const o=qV(n.u,je.p,ot.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/ot.fondu),i=e-o.y*C0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=QS(je);t!==Ry&&(Ry=t,zS(t),UV(),GS(t))}function Bh(){By??=Oi({step:()=>IV(je,_V,ot.raideur,ot.amorti),draw:xf}),By.start()}function $y(e){if(FV(je,e,ot.elan),Hv()){Am(je,je.cible),xf();return}Bh()}function NV(e,t){const n=e-t.getBoundingClientRect().top,o=ot.rayon,r=Math.max(-1,Math.min(1,(Yv()-n)/(o*C0())));return Gf(Math.round(Math.min(5,Math.max(1,je.p+o*Math.asin(r)))))}function QV(e){e.addEventListener("pointerdown",n=>{if(!(!A0||bf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Vc=n.pointerId,je.mode="tire",je.v=0,mc=je.p,q2=gw=n.clientY,Bs=[{t:n.timeStamp,y:n.clientY}],Bh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Vc||je.mode!=="tire")return;const o=n.clientY-q2;for(q2=n.clientY,mc+=o*ot.sensibilite/C0(),je.p=pw(mc,ot.elastique),Bs.push({t:n.timeStamp,y:n.clientY});Bs.length>2&&n.timeStamp-(Bs[0]?.t??0)>100;)Bs.shift()});const t=n=>{if(n.pointerId!==Vc||(Vc=null,je.mode!=="tire"))return;if(Math.abs(n.clientY-gw)<4){$V(je,NV(n.clientY,e)),Hv()?(Am(je,je.cible),xf()):Bh();return}const o=Bs[0],r=Bs[Bs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),$y(s*ot.sensibilite/C0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{A0&&(Cm=e.clientHeight,VS(),xf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!A0||bf)return;je.mode!=="tire"&&(mc=je.p),je.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;mc-=o*ot.molette/C0(),je.p=pw(mc,ot.elastique),Bh(),hr&&clearTimeout(hr),hr=setTimeout(()=>{hr=0,$y(0)},130)},{passive:!1})}let yw=!1;function VS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${ot.largeur}px`),t("--repere",`${Yv()}px`),t("--lu-echelle",String(ot.badge)),t("--cran-echelle",String(ot.cranEchelle)),t("--cran-ms",`${ot.cranMs}ms`),t("--jouer-d",`${ot.bouton}px`),t("--jouer-y",`${Cm*ot.boutonHaut}px`),t("--jouer-bord",`${ot.boutonBord}px`)}function jV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(yw||(yw=!0,QV(t)),GS=e,Cm=t.clientHeight,VS(),OV(n),je=US(1),Ry=1,bf=!1,A0=!0,zS(1),xf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function GV(){hr&&(clearTimeout(hr),hr=0),je.mode==="tire"&&$y(0),bf=!0,Vc=null;const e=jS(je);return D("tiRoulette")?.classList.add("valide"),e}function zV(){return jS(je)}function VV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function JS(){A0=!1,bf=!1,Vc=null,hr&&clearTimeout(hr),hr=0,By?.stop(),Am(je,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=Vn.vitrail,Ie=mB,Bi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Eo=(e,[t,n])=>Bi((e-t)/(n-t)),jo=e=>{const t=Bi(e);return t*t*(3-2*t)},Q1=e=>{const t=Bi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Iy=e=>1-(1-Bi(e))**3;function _2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function JV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Bi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const pa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function WV(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const bw=(1+Math.sqrt(5))/2,HV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-bw,bw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),yi=e=>HV[e],Xv=(()=>{const e=(r,s)=>{const i=yi(r),a=yi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function WS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Tc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Do=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Gr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],j1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],HS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],k0=e=>Gr(e,1/(Math.hypot(...e)||1));function xw(e,t,n,o){const r=Tc(e,t),s=Math.cos(o),i=Math.sin(o);return Do(t,Do(Do(Gr(r,s),Gr(HS(n,r),i)),Gr(n,j1(n,r)*(1-s))))}function qy(e,t){const[n,o,r]=Xv[e],s=[yi(n),yi(o),yi(r)].map(c=>WS(c,t.a)),i=k0(Do(Do(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function YV(e,t,n,o,r,s){const i=Ie.petale,[a,c,u]=Xv[e],[f,d,h]=[yi(a),yi(c),yi(u)].map(O=>WS(O,t.a)),p=(O,V)=>{const H=Gr(Do(O,V),.5);return Gr(H,1+(1/Math.hypot(...H)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,V,H)=>{const te=k0(HS(Tc(V,O),Tc(H,O)));return j1(te,Do(Do(O,V),H))<0?Gr(te,-1):te},v=Math.floor(pa(e+.5)*3)%3,[A,w,k]=v===0?[f,d,h]:v===1?[d,h,f]:[h,f,d],E=k0(Tc(w,A)),C=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*pa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*pa(e+.8)));let T=i.angle*o+C;Math.hypot(...xw(k,A,E,.1))<Math.hypot(...k)&&(T=-T);const S=O=>{const V=Tc(O,A),H=Tc(V,Gr(E,j1(V,E)));return xw(Do(O,Gr(H,i.pointe*s+i.effile*o)),A,E,T)},[P,$,R,F,I,B]=[f,d,h,m,g,y].map(S),U=(O,V,H)=>({pts:[b(O),b(V),b(H)],n:M(O,V,H)});return{faces:[U(P,F,B),U(F,$,I),U(B,I,R),U(F,I,B)],bord:[P,F,$,I,R,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:k0(Do(Do(f,d),h))}}function YS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function vw(e){return 1-(1-jo(Eo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function pu(e,t){const n=vw(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*Q1(Eo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*vw(r)}}function Mw(e,t){if(t<0||t>=fe.casse)return null;const n=pu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function ww(e,t){const n=pu(e,t);return[n.cx,n.cy]}const km=e=>e-fe.pose[0];function _y(e){const t=km(e);if(t<=0)return 0;const n=e-(fe.casse-2*Ie.souffle.periode);return jo(t/Ie.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Ie.souffle.periode))}function XV(e,t){const n=km(t),o=n<=0?0:jo(n/Ie.murmure.entree);let r=0,s=0,i=0;for(const a of Ie.murmure.vagues){const c=a.tour*n+a.ph,u=k0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=j1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Ie.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function KV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function ZV(e,t){const n=o1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function eJ(e,t){const n=fe.escortes,[o,r]=e.p0,s=ZV(n,t),i={...pu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const u=qy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Xv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*u/(n-1),col:s[u]}))}function XS(e,t,n,o){const r=km(o),s=jo((o-t.arrivee)/12),i=.42+.58*Q1(Eo(o,fe.ferme)),a=Iy((o-t.arrivee)/Ie.nait),c=(Ie.petale.min+(1-Ie.petale.min)*_y(o))*s,u=YV(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=XV(u.n,o),m=1+(Ie.souffle.ampl*_y(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Ie.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Ie.retrait*i*a+p*s*n.r*n.sy];if(e){const y=jo(r/Ie.chaos.entree)*s;u.faces.forEach((b,M)=>{const v=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*pa(A))+6.28*pa(A+.3))+.4*Math.sin(r*(.11+.05*pa(A+.7))+6.28*pa(A+.9)),k=Math.max(0,w-Ie.chaos.seuil)/(1-Ie.chaos.seuil)*y*Ie.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let C=E[0]-f[0],T=E[1]-f[1];(M===3||Math.hypot(C,T)<.5)&&(C=f[0]-n.cx,T=f[1]-n.cy);const S=Math.hypot(C,T)||1,P=C/S*k,$=T/S*k;(v?e.dos:e.devant).push({pts:b.pts.flatMap(R=>{const F=g(R);return[F[0]+P,F[1]+$]}),col:t.col,a:Bi(2*a),dos:v})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function tJ(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=pu(t,n);for(const s of e.escortes)n>=s.arrivee&&XS(o,s,r,n);return o}function nJ(e,t,n){const o=fe.casse-1,r=pu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=XS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function oJ(e){const t=Ie.feuille;e.t++;const n=jo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Ie.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function KS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function rJ(e,t){const n=Ie.rond;e.touche&&(e.x-=e.vent*jo(e.t/45));const o=KS(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],k=o[(A+1)%r];o.push([(w[0]+k[0])/2,(w[1]+k[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,v=d*u+g*p;e.spin+=n.rotation*n.spin*(y*v-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function sJ(e,t,n,o){const r=km(n);if(n>=fe.casse||r<=10)return;const s=Ie.miette,i=n-(fe.casse-2*Ie.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Ie.souffle.periode===Ie.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=pu(t,n),u=1+Ie.souffle.ampl*_y(n),f=e.escortes.filter(d=>n>=d.arrivee&&qy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=qy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function iJ(e,t,n,o,r){Number.isFinite(o)&&sJ(e,n,o,r),o===fe.casse&&e.escortes.length&&nJ(e,n,r);for(const i of e.feuilles)oJ(i),e.rond&&rJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Ie.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function aJ(e,t){const n=[];for(const o of e.feuilles){const r=KS(o).flat(),s=JV(o.teinte,o.col,jo(o.t/20));n.push({pts:r,col:s,a:Bi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:WV(o.x,o.y,o.s,o.rot),col:o.col,a:Bi((t.hauteur-6-o.y)/40)});return n}function cJ(e,t,n,o){const r=YS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=ww(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Eo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Eo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=Q1(Eo(t,fe.elan));s.th=n.th+_2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),v=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*v],w=[A[0]-M*4*b-v*6*b,A[1]-v*4*b+M*6*b];let k=w;if(t>=fe.touche[0]){const E=Iy(Eo(t+1,fe.touche));k=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*jo(Eo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=ww(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[u[0],u[1]+Ie.pese/2*f*f],p=b=>r.thTouche+_2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=u[0],m.cy=u[1]+Ie.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),v=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-b/14);let E=c+k*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const C=Q1(Eo(t,fe.raccord));E+=(c-E)*C;const T=a+A*(1-C);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const S=Math.PI/2-E;m.th=S+_2(S,p(f))*.65**b;const P=A*(1-C)/v;m.sx=1+.1*Math.max(0,P)-.05*Math.max(0,-P),m.sy=1-.06*Math.max(0,P)+.04*Math.max(0,-P)}const g={...o.q};if(t<fe.lance[1]){const b=Iy(Eo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=jo(Eo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-jo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const vf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),at=(e,t,n)=>e+(t-e)*n,mt=e=>{const t=vf(e);return t*t*(3-2*t)},Ct=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Jc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(mt(e/n),mt((t-e)/n)),Aw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,lJ=e=>Math.min(Aw((e%197+197)%197),Aw((e%431+431)%431-14)),Lm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function ZS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function e9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function Cw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Du=3,Bu=20,G1=3.5,uJ=Vn.debut,fJ=Vn.arrivee,ds=Vn.vitrail.debut,Mf=ds+Vn.vitrail.duree,dJ=128,t9=e=>e>=Mf?e-(Mf-dJ):e,Kv=e=>e>=ds&&e<Mf;function Em(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function To(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:G1,ext:1,extTours:1,ondule:0,ph:0,...t}}function _s(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function wf(e,t){if(Kv(t))return cJ(e,t-ds,wf(e,ds-1),wf(e,Mf));const n=t9(t),o=Em(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Ct(f,0,10);return _s(o,s,d,at(24,i,mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=To(s,{tours:2.5,R:2.6-.5*Ct(f,0,12)}),o.peur=.3*(1-mt(f/30)),o.reg=Lm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Jc(f,20,6);return _s(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=To(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=mt(f/14);return _s(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=To(s,{tours:at(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=mt((f-9)/5);return o.q={...To([at(h[0],s[0],p),at(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}_s(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=To(s,{tours:1.5,extTours:mt(f/6),R:2.4}),o.peur=at(.9,.2,mt(f/22)),o.reg=[0,-1],o.oG=1-.95*Ct(f,26,33),o.oD=1-.95*Ct(f,29,36),o}if(n<266+Du*Bu){const f=n-266,d=Math.floor(f/Bu),h=f%Bu/Bu,p=d%2?1:-1,m=c-4,g=(m-i)/Du,y=(G1-1.5)/Du,b=mt(h/.6),M=m-g*(d+b);_s(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const v=Ct(h,.6,1);return o.sx=1-.06*v,o.sy=1+.04*v,o.q=To(s,{tours:1.5+y*(d+b),R:at(2.4,2.1,(d+b)/Du)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Du*Bu);return _s(o,s,0,i),o.sx=1+.04*Ct(u,0,6)-.05*Ct(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Ct(u,1,14),o.q=To(s),o.reg=[0,0],o}function hJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=Cw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:uJ,v:0,pose:Em(),fumee:[],rnd:o,vitrail:KV(),chemin:null,rndVerre:Cw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Wc(r),r}function pJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Vn.suitGeste?e.geste:e.geo.centre}function mJ(e){let t=0;for(const n of e.inclins)t+=n.a*Jc(e.v-n.v0,n.d,10);return t}function n9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function gJ(e){const t=Em(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=lJ(n),t.reg=e.regard,e.reduit)return _s(t,r,0,o.tige),t.q=To(r,{tours:G1}),t.rieur=e.content||e.reactions.some(g=>yJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=mJ(e),c=o.tige,u=2.1,f=G1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Ct(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=mt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-mt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Ct(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*vf(y/2)),c+=2*Ct(y,0,8),t.peur=Math.max(t.peur,.75*vf(y/2)*(1-mt((y-4)/18))),u-=.3*Ct(y,2,22);const b=Jc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,at(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Jc(M,50,8),t.douteY=2*mt(M/12))}else if(g.type==="penche"&&y<80){const b=Jc(y,76,16);a+=.22*b;const M=Ct(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Ct(y,34,42)+Ct(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Jc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Ct(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Ct(y,34,52)+Ct(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=at(u,1.8,m),f+=.8*m,t.sx=at(t.sx,.965,m),t.sy=at(t.sy,1.02,m),t.oG=at(t.oG,.72,m),t.oD=at(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<n9(g.type))&&(t.rieur=1),_s(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=To(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function yJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function bJ(e){const t=Em(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=mt(n/8);return t.cx=at(r.cx,i[0],a),t.cy=at(r.cy,i[1],a),t.th=at(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=To(s)),t.reg=Lm(o[0]-t.cx,o[1]-t.cy),t}if(n<Vn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=mt((n-8)/48),f=ZS(i,a,c,o,u),d=e9(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=at(at(Math.PI/2,h,mt((n-8)/10)),0,mt((u-.75)/.25));const p=Ct(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-mt((n-10)/16);return s&&m>0&&(t.q=To(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Wc(e){if(e.mode==="arrivee"){const t=wf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?bJ(e):gJ(e)}function bi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Oy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ca(e,t=.3){return(e.rnd()-.5)*2*t}function Rh(e,t,n,o){bi(e,[t.cx+Ca(e,3),t.cy+12],n+Ca(e),o+Ca(e),{vie:20,r0:2.2,a:.32})}function kw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();bi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function xJ(e,t){if(e.t<ds&&e.t%3===0){const o=Oy(t);bi(e,[o[0],o[1]+Ca(e,1.5)],-.5,0)}if(Kv(e.t))return;const n=t9(e.t);n===150&&bi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Rh(e,t,0,1.3),(n===328||n===332||n===336)&&bi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function vJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Rh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?kw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Rh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Rh(e,t,.2,1),o===76&&kw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&bi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function MJ(e,t){const n=e.retourU;if(n>=9&&n<13&&bi(e,Oy(t),-1.3*Math.cos(t.th)+Ca(e),-1.3*Math.sin(t.th)+Ca(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Oy(t);bi(e,[o[0],o[1]+Ca(e,1.5)],-.6,0)}}function Lw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-ds:1/0;if(t===0&&!e.vitrail.choisi){const n=wf(e.geo,ds-1),o=wf(e.geo,Mf);e.chemin=YS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=eJ(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||iJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function wJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<n9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=pJ(e),o=e.pose,r=n==="joueur"?[0,0]:Lm(n[0]-o.cx,n[1]-o.cy);e.regard=[at(e.regard[0],r[0],.3),at(e.regard[1],r[1],.3)]}function AJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-ds;if(t<Vn.vitrail.ferme[1])return null;const n=Mw(e.chemin,t);if(!n)return null;const o=Mw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function CJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Lw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=fJ?(e.mode="vie",e.regard=[0,0],e.pose=Wc(e)):(e.pose=Wc(e),xJ(e,e.pose)),Lw(e)):e.mode==="vie"?(wJ(e),e.pose=Wc(e),vJ(e,e.pose)):(e.retourU++,e.retourU>=Vn.retour&&(e.mode="fini"),e.pose=Wc(e),e.mode==="retour"&&MJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,o9(e)):e.attente--))}function o9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Wc(e)}function kJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function r9(e,t){e.geste=t,e.gesteDepuis=e.v}function LJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Vn.retour-1;o<0?o9(e):e.attente=o}function EJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Xe,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Xe,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Xe,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function SJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=J,Wp(e,t.queue),e.fill(),EJ(e,t),e.restore()}function PJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const v=M/h,A=ZS(i,u,f,a,v),w=e9(i,u,f,a,Math.min(.999,Math.max(.001,v))),k=Lm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*v)*Math.sin(v*7-o.ph);d.push({x:A[0]+k[0]*E,y:A[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let v=1;v<=M;v++){const A=v/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=vf(1-(c-13)/60,.55,1),y=M=>d[M].helice?at(1.3,2.4,vf((m-1-M)/10)):at(3,2.4,M/h)*at(1,g,Math.sin(Math.PI*M/h)),b=(M,v,A)=>{const w=d[M-1],k=d[M];e.strokeStyle=A,e.lineWidth=v,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const v=d[M];v.helice&&v.devant||b(M,y(M),J)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const v=`rgb(${kr().join(",")})`;e.strokeStyle=v,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=J,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,v);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),J)}}function TJ(e,t){e.fillStyle=Ke;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function DJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=J,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function O2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Qx(t.col),e.fill(),e.globalAlpha=1}}function BJ(e,t){const n=t.pose;TJ(e,t);const o=t.mode==="arrivee"&&Kv(t.t)&&t.chemin?tJ(t.vitrail,t.chemin,t.t-ds):null;if(o)for(const r of o.dos)O2(e,r);if(PJ(e,n,t.geo.K0[1]),SJ(e,n),DJ(e,n),o)for(const r of o.devant)O2(e,r,i8.devant);for(const r of aJ(t.vitrail,t.geo))O2(e,r)}const ri=16,RJ=30,s9=e=>Math.max(ri,Math.min(RJ,Math.floor(e)));let Ht=null,At=null,si=null,Uy=null,Ny=[0,0];function FJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function vd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function i9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function $J(){const e=vd();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function a9(e,t){const n=vd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function c9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?a9(t.left+t.width/2,t.top+t.height/2):null}function z1(e){if(!Ht||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=a9(e.clientX,e.clientY);t&&r9(Ht,t)}function l9(){if(!Ht)return;const e=c9(document.activeElement);e&&r9(Ht,e)}function IJ(e){Ht&&kJ(Ht,e.signal,c9(e.cible))}function qJ(e){if(!At||!si)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=s9(e.top),o=Math.round(e.width+2*ri),r=Math.round(e.height+ri+n),s=`${e.left-ri}px`,i=`${e.top-n}px`;At.style.left!==s&&(At.style.left=s),At.style.top!==i&&(At.style.top=i),(At.width!==Math.round(o*t)||At.height!==Math.round(r*t))&&(At.width=Math.round(o*t),At.height=Math.round(r*t),At.style.width=`${o}px`,At.style.height=`${r}px`),si.setTransform(t,0,0,t,t*ri,t*n)}function _J(){const e=Ht;if(!e)return;const t=vd();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){mu();return}if(si&&At){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};qJ(n);const o=s9(n.top);si.clearRect(-ri,-o,n.width+2*ri,n.height+ri+o),BJ(si,e),Nx(si)}}function OJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=vd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const u9=Oi({step(){Ht&&(Ht.vitrail.rond=Ht.vitrail.feuilles.length?OJ():null,CJ(Ht))},draw:_J});function UJ(){const e=Ht?AJ(Ht):null;return e?{...e,x:e.x-Ny[0],y:e.y-Ny[1]}:null}function NJ(e,t){mu();const[n,o]=i9();Ny=[n,o];const{w:r,h:s}=$J(),i=lu()?Vn.coinTel:Vn.coin,a=vd()?.r.top??125;Ht=hJ({F:[e+n,t+o],K0:[i,.75],tige:Vn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:FJ()}),l.spectateur=!0,At=document.createElement("canvas"),At.className="zspectateur",At.setAttribute("aria-hidden","true"),document.body.appendChild(At),si=At.getContext("2d"),Uy=Y.ecouter(IJ),document.addEventListener("pointerdown",z1,{capture:!0,passive:!0}),document.addEventListener("pointermove",z1,{capture:!0,passive:!0}),document.addEventListener("keydown",l9,{capture:!0}),u9.start()}function QJ(e,t,n){if(!Ht)return;if(!(n>0)){mu();return}const[o,r]=i9();LJ(Ht,[e+o,t+r],n/1e3*60)}function mu(){u9.stop(),Uy?.(),Uy=null,document.removeEventListener("pointerdown",z1,{capture:!0}),document.removeEventListener("pointermove",z1,{capture:!0}),document.removeEventListener("keydown",l9,{capture:!0}),At?.remove(),At=null,si=null,Ht=null,l.spectateur=!1}const tn=pB;function Ew(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const U2=e=>Math.abs(e)<.001?0:e;function N2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=U2(t.bx*tn.amorti),t.by=U2(t.by*tn.amorti),t.bs=U2(t.bs*tn.amorti))}function jJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=tn.amorti,n.by*=tn.amorti,n.bs*=tn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function GJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*tn.biais*Math.abs(m)*i,f+=h*g*tn.biais*Math.abs(m)*i,[u,f]}function zJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<tn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+tn.epaisseur+o.s*.5;if(a>=c+tn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=GJ(d,h,u,f,a,c),g=Ew(o);g.bx+=p*tn.prise,g.by+=m*tn.prise,g.bs+=z((p*-f+m*u)*tn.prise*tn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(tn.sortieMax,c-a);if(r!==null){const m=Ew(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const Af=e=>{const t=z(e,0,1);return t*t*(3-2*t)},Qy=e=>1-(1-z(e,0,1))**3;function VJ(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const f9=2.5*cn.depassement;function JJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(cn.etalement*z(o,0,1))}function WJ(e){const t=cn.elan*cn.trajet/(3+f9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function HJ(e,t,n){const o=e.arc;if(!o)return;const r=z(t/cn.trajet,0,1),s=VJ(r,f9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Qy(r);const u=o.r0+(e.spin??.08)*cn.trajet*.6*Qy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*Af((r-.6)/.4)}function d9(e){return 1-Af(e/cn.trajet)}function jy(e){const t=(e+3)/cn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:cn.tache*Qy(t),pigment:cn.pigment*.32*(1-Af(t*.9-.1)),eclat:1-Af(t*1.5)}}const h9=e=>e+cn.diffusion;function YJ(e,t){const n=cn.diffusion*.35;return Af((e-(t-n))/n)}function XJ(e){const t=e/cn.bondPas;return t<=0||t>=1?1:1+cn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let wn=[],ia=null,L0=null;function KJ(){const e=new URLSearchParams(location.search).get("defi");return vl.find(t=>t===e)??null}function Wie(e){L0=e}function p9(){wn=[],ia=null,L0=KJ()}function ZJ(){qi("sac"),wn=zt(vl);const e=wn[wn.length-1];if(wn.length>1&&e===ia){const t=$e()*(wn.length-1)|0;wn[wn.length-1]=wn[t],wn[t]=e}}function eW(){return wn.length||ZJ(),L0?(ia=L0,L0=null,wn=wn.filter(e=>e!==ia),ia):(ia=wn.pop(),ia)}const Gy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let to=null,En=null,On=null,In=null,Ro=null,Xt=null;const m9=1.2,g9=1.4;let V1=2.4,zy=0,y9=0,Vy=!1,b9={x:0,y:0};function tW(){En=null}function nW(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Fh(e,t){return`${a8} ${e}px ${t}`}function Jy(e){try{e.letterSpacing=c8}catch{}}function oW(e,t,n,o){try{const r=nW(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,sB));Jy(i),i.font=Fh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*iB);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Fh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Jy(i),i.font=Fh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let v=1;v<d;v+=y)for(let A=1;A<f;A+=y)h[(v*f+A)*4+3]>120&&b.push([A-f/2,v-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function x9(){return o1[Math.random()*o1.length|0]}function rW(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,b9={x:e.x,y:e.y},l.shards=[])}function sW(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Hf(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:x9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function iW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??x9()})}}function aW(){if(!to)return;const e=z(l.shards.length,170,460),t=oW(l.injName,to.w,to.h,e);if(!t||!t.points.length){l.shards=[];return}V1=Math.max(1.6,t.step*.68),En={cx:to.cx,cy:to.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{On=document.createElement("canvas"),On.width=Math.round(t.pw*m9*n),On.height=Math.round(t.ph*g9*n),In=On.getContext("2d"),Ro=document.createElement("canvas"),Ro.width=On.width,Ro.height=On.height,Xt=Ro.getContext("2d")}catch{On=null,In=null,Ro=null,Xt=null}iW(l.shards,t.points.length,l.width,l.height,b9);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=to.cx+m[0],p.ty=to.cy+m[1],p.keep=!0,p.cf=p.col??J,p.depart=JJ(m[0],c,Math.random()),p.pose=p.depart+cn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-to.cy,d.x-to.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}zy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Vy=C9(),y9=h9(zy)+(Vy?0:cn.bondPas)}const Q2=new Map;function Sw(e,t){const n=`${e}${t?"+":""}`;if(Q2.has(n))return Q2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return Q2.set(n,o),o}function v9(e,t,n,o){Jy(e),e.font=Fh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=J,e.fillText(t.txt,n,o)}function cW(e){if(En){if(l.injPhase==="mot"){lW(e,En);return}l.injPhase==="tirage"&&(e.save(),v9(e,En,En.cx,En.cy),e.restore())}}function lW(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=jy(n-h.pose);if(p.pigment<=.005)continue;const m=Sw(h.cf??J,!1);if(!m)continue;const g=V1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Sw("#000000",!0);if(!Xt||!Ro||!In||!On||!o)return;const r=window.devicePixelRatio||1,s=t.pw*m9,i=t.ph*g9,a=t.cx-s/2,c=t.cy-i/2,u=h9(zy);In.setTransform(1,0,0,1,0,0),In.clearRect(0,0,On.width,On.height),In.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=V1*jy(n-h.pose).rayon;p<=0||In.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=YJ(n,u);f>0&&(In.globalAlpha=f,In.fillStyle="#000",In.fillRect(0,0,s,i),In.globalAlpha=1),Xt.setTransform(1,0,0,1,0,0),Xt.globalCompositeOperation="source-over",Xt.clearRect(0,0,Ro.width,Ro.height),Xt.setTransform(r,0,0,r,0,0);const d=Vy?1:XJ(n-u);Xt.translate(s/2,i/2),Xt.scale(d,d),v9(Xt,t,0,0),Xt.globalCompositeOperation="destination-in",Xt.setTransform(1,0,0,1,0,0),Xt.drawImage(On,0,0),Xt.globalCompositeOperation="source-over",e.drawImage(Ro,a,c,s,i)}function M9(){D("tiScoreSlot")?.classList.remove("on"),JS(),l.tapArm=!1}function uW(){D("tawInject")?.classList.add("on")}function fW(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function dW(){M9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}to={cx:r,cy:s,w:n,h:o}}let ka=0,pl=0,Cf=!1;const hW=n1.attente;function w9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function pW(e,t,n){return Math.floor(w9(e,t)*Z0(n))}function A9(){ka&&clearTimeout(ka),pl&&clearTimeout(pl),ka=0,pl=0}function C9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function k9(){ka&&clearTimeout(ka),ka=0,!(Cf||!l.injecting)&&(Cf=!0,D("tiScoreSlot")?.classList.add("on"),tc.onStake(Math.floor(l.souffle),Math.max(1,l.mult),Z0(zV())))}function mW(e){Cf&&ct.setMult(Z0(e))}function gW(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(jV(mW),A9(),Cf=!1,l.tapArm=!0,ka=setTimeout(k9,hW))}function Pw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function yW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Tw(e){const t=UJ();t&&zJ(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?d9(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function bW(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/oB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=nB&&(l.relic=null,sW(),NJ(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)Pw(n,.994,e,t),N2(n);if(Tw(null),l.injT>=rB){dW();const n=eW();l.chosenKey=n,l.injName=Gy[n].toUpperCase(),aW(),M9(),uW(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){yW(o,n),N2(o);continue}const r=o.depart??0;if(n<r){Pw(o,.95,e,t),N2(o);continue}o.arc||WJ(o),HJ(o,n-r,V1),jJ(o,d9(n-r)),o.a=jy(n-(o.pose??0)).eclat}Tw(n),n>=y9&&(l.shards=[],On=null,In=null,Ro=null,Xt=null,to=null,gW())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<s8),l.injPhase!=="tirage"}function xW(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=GV();k9(),l.mise=pW(l.souffle,l.mult,e);const t=ct.valider(l.mise),n=l.chosenKey,o=()=>{if(pl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){pl=setTimeout(o,400);return}tc.onLaunch(n,e)}},r=C9()?0:ot.lancer+(t?qS:0);return r>0?pl=setTimeout(o,r):o(),!0}function L9(){A9(),JS(),Cf=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,to=null,En=null,On=null,In=null,Ro=null,Xt=null}function vW(){const e=D("tawCanvas");if(!En||!e)return null;try{const t=e.getBoundingClientRect();return{txt:En.txt,fs:En.fs,fam:En.fam,weight:a8,track:c8,x:t.left+En.cx,y:t.top+En.cy}}catch{return null}}const Je={active:!1,dx:0,dy:0,cote:0},kf=Math.PI/180;function E9(e,t){const n=e*kf,o=t*kf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function S9(e,t){const n=t*kf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function P9(e){return{pitch:Math.atan2(e.y,e.z)/kf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/kf}}function Wy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Hy(e){const t=(Math.abs(e)-ua.mort)/ua.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ua.courbe)}function MW(e,t){let n=Hy(Wy(e.roll,t.roll)),o=Hy(Wy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function T9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function D9(){return(Math.round(T9())%360+360)%360}const Ol=new Map;let Dw=null,aa=[],Bw=0;function B9(){Ol.clear(),aa=[],Je.dx=0,Je.dy=0,Je.cote=0}function wW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function $h(e){D("taw")?.classList.toggle("prise",e)}function AW(e,t,n=performance.now()){if(e===null||t===null)return;const o=D9(),r=P9(S9(E9(e,t),o));o!==Dw&&(Dw=o,aa=[],Je.dx=0,Je.dy=0,Je.cote=0,$h(!1));let s=Ol.get(o);if(!s){if(aa.length||(Bw=n,$h(!0)),aa.push(r),n-Bw<ua.prise){Rw();return}s=wW(aa),Ol.set(o,s),aa=[],$h(!1)}const i=MW(r,s);Je.dx+=(i.dx-Je.dx)*ua.lissage,Je.dy+=(i.dy-Je.dy)*ua.lissage,Je.cote+=(Hy(Wy(r.roll,s.roll))-Je.cote)*ua.lissage,Math.abs(Je.dx)<.02&&(Je.dx=0),Math.abs(Je.dy)<.02&&(Je.dy=0),Math.abs(Je.cote)<.02&&(Je.cote=0),Rw()}function Rw(){Je.active||(Je.active=!0,D("taw")?.classList.add("tilt"))}let Fw=!1,$w=!1,Vi=null;const J1=new Set;function Iw(){$w||($w=!0,window.addEventListener("deviceorientation",CW))}function CW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(J1.size){const n=P9(S9(E9(e.beta,e.gamma),T9()));for(const o of J1)o(n,t)}AW(e.beta,e.gamma,t)}function W1(){if(Vi)return Vi;if(typeof matchMedia!="function"||!matchMedia(Wf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Iw(),Vi=Promise.resolve(!0),Vi):(Vi=t.call(e).then(n=>(n==="granted"&&Iw(),n==="granted")).catch(()=>(Vi=null,!1)),Vi)}function R9(e){return J1.add(e),()=>J1.delete(e)}function kW(e){Ol.clear(),Ol.set(D9(),{...e}),aa=[],$h(!1)}function F9(){return Ol.size>0}function LW(){if(Fw||(Fw=!0,!matchMedia(Wf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){W1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||W1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Cn={u:!1,d:!1,l:!1,r:!1},kn={active:!1,dx:0,dy:0};function EW(){let e=0,t=0,n=0;const o=Cn.l||Cn.r||Cn.u||Cn.d;return kn.active?(e=kn.dx,t=kn.dy,n=e):o||!Je.active?(Cn.l&&(e-=1),Cn.r&&(e+=1),Cn.u&&(t-=1),Cn.d&&(t+=1),n=e):(e=Je.dx,t=Je.dy,n=Je.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Sm(){Cn.u=!1,Cn.d=!1,Cn.l=!1,Cn.r=!1,kn.active=!1,kn.dx=0,kn.dy=0}function qw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let _w=!1;function SW(e){_w||(_w=!0,er(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return sS(),t.preventDefault(),!0;const n=qw(t);return n?(Cn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=qw(t);n&&(Cn[n]=!1)}),cx(Sm),LW(),TW(),PW(e),DW(e))}function PW(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function TW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(kn.dx=0,kn.dy=0):(kn.dx=u/d,kn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}kn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,kn.active=!1,kn.dx=0,kn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function DW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():sS()})}function gc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:rC()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(iV(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,td(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:fx})),l.lives<=0?(tc.onDeath(),!0):!1)}function BW(){const e=Math.floor(l.souffle);l.souffle=0,Gu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:fx}),l.mult>1&&(l.mult=1,td(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,tc.onDeath()}function RW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*bR(W0())*I8(l.width)*xI(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function FW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*Ll(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function $W(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*Ll(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<on+s?(a=2*(on+s)-a,r<0&&(r=-r)):a>t-on-s&&(a=2*(t-on-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||cs(u)||Cr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??ge;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,k=a-d[1],E=d[3]-a,C=Math.min(A,w,k,E);C===A?(b=-1,M=0,i=d[0]-s):C===w?(b=1,M=0,i=d[2]+s):C===k?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const v=o*b+r*M;v<0&&(o-=2*v*b,r-=2*v*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&xC(e)}const Os={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function IW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Os.ecart+0,y:l.birdY+t*Os.ecart+o,vx:e*Os.elan,vy:t*Os.elan,life:Os.vie,maxLife:Os.vie,r0:2,a:.26,glycine:n})}function Ow(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=EW();S_(e,t,n);const r=!l.apercu&&!l.dlLock&&(!fa()||Ng())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const v=e/n,A=t/n,w=fi*(l.injecting?.45:1)*Math.min(1,n),k=v<0?gR(l.currentSpeed*l.slowMul):1,E=l.birdX,C=l.birdY;l.birdX=z(l.birdX+v*w*k,De,l.width-De),l.birdY=z(l.birdY+A*w,on+De,l.height-on-De),s=(l.birdX-E)/(fi*k),i=(l.birdY-C)/fi}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=CR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=LR();r&&l.smokeTimer%Os.tous===0&&s<-.35&&IW(1,0,c),NG(),_G();for(const v of l.smoke)v.vx===void 0?v.x-=Be.derive:(v.x+=v.vx-(v.derive??Os.derive),v.y+=v.vy??0,v.vx*=.9,v.vy=(v.vy??0)*.9),v.life--;l.smoke=l.smoke.filter(v=>v.life>0),IG(r,i,c),Az(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/hx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!Cl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/dB)),!l.injecting&&!l.dlLock&&!Cl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/hB)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?p0.relique:l.slowActive?p0.ralenti:1;if(l.frein=MR(l.frein,u),l.slowMul=l.frein*l.bouVit,RW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(EI(),SI(BW))return!1;YG(),VQ(),rj(o)}tm(),uk();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const v=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(GD-1)*v*l.tn.fade}const d=f*l.bouVit*pR(l.width,l.height)*(l.apercu?ZD:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),DI();const h=l.progress+mR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*KD),g=!l.injecting&&!vx(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!T4());g&&!u1(l)&&ok.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=tB&&(VG(),l.relicTimer=r8)),y&&l.mult<pg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(JG(),l.braiseTimer=HD)),l.spawnTimer<=0&&(!l.injecting&&t$()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!KG()&&!fa()&&!T4()&&(l.svPhase==="salve"?rz():r$()),l.spawnTimer=l.svPhase==="salve"?ZG(m):m));for(const v of l.obs)if(v.pvx=v.x,v.pvy=v.t==="couloir"||v.t==="gate"?v.cy??0:v.y??0,v.ar&&!v.tnFree)FW(v);else if(v.bouncy)$W(v);else if(v.libre){const A=(v.plaqT??0)>0?l.tnScroll:Ll(v.x);v.x+=((v.vx0??0)-l.currentSpeed*A)*l.slowMul,v.y=(v.y??0)+(v.vy0??0)*l.slowMul,v.vx0=(v.vx0??0)*.988,v.vy0=(v.vy0??0)*.988,v.tnR=(v.tnR??0)+(v.om??0)*l.slowMul,v.om=(v.om??0)*.995,v.t==="dislo"&&(v.rotA=(v.rotA??0)+(v.omA??0)*l.slowMul,v.rotB=(v.rotB??0)+(v.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(v.t==="couloir"?l.tnScroll:Ll(v.x)),w=0;v.vx0&&(A+=v.vx0,v.vx0*=.93,Math.abs(v.vx0)<.05&&(v.vx0=0)),v.vy0&&(w=v.vy0,v.vy0*=.93,Math.abs(v.vy0)<.05&&(v.vy0=0)),v.x+=A*l.slowMul,v.y=(v.y??0)+w*l.slowMul}if(JF(),TI(),PI(),pz(),bI()&&VN(),l.obs=l.obs.filter(v=>v.dead?!1:v.ar&&!v.tnFree?v.phase!=="done":v.x>-80&&v.x<l.width+80),!l.injecting&&!fa()){for(const v of l.obs)if(!(v.dead||v.inerte||cs(v)||Cr(v))){if(v.t==="gate"){if(sr(v,()=>Nv(v))&&gc())return!1;const A=v.cy??0,w=v.gap??0,k=v.w??ge;if((v.flash??0)>0&&(v.flash=(v.flash??0)-1),!v.scored&&v.x+k/2<=l.birdX)if(v.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,v.flash=16,l.floats.push({x:v.x+k/2,y:A,t:`+${E}`,life:42,col:Ba}),v.series&&(v.series.ok>=0&&v.series.ok++,v.sLast&&v.series.ok===v.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:v.x+k/2,y:A-22,t:"+50",life:60,col:Ba}),Jz()))}else v.series&&(v.series.ok=-1)}else if(v.t==="batt"){if(sr(v,()=>GG(v))&&gc())return!1}else if(v.t==="couloir"){if(sr(v,()=>Qv(v))&&gc())return!1;!v.passe&&v.x+(v.w??ge)<=l.birdX&&(v.passe=!0,l.couloirsPassed++)}else if(v.t==="bomb"){if(v.life=(v.life??0)+1,sr(v,()=>rw(v,7))&&gc())return!1;if(v.life>=(v.fuse??0)){v.dead=!0;const A=[4,3,4];Ag(v).map((k,E)=>[(A[E]??4)*Math.cos(k),(A[E]??4)*Math.sin(k)]).forEach((k,E)=>{v.nested&&E===1?l.obs.push({t:"bomb",x:v.x,y:v.y??0,life:0,fuse:i5(v.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...h1("bomb")}):l.obs.push({t:"dot",x:v.x,y:v.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(v.t==="bombsq"){if(v.life=(v.life??0)+1,sr(v,()=>zG(v,8))&&gc())return!1;if(v.life>=(v.fuse??0)){v.dead=!0;const A=[8.5,6,8.5];Ag(v).map((k,E)=>[(A[E]??8.5)*Math.cos(k),(A[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(v.nested&&E===1){l.obs.push({t:"bombsq",x:v.x,y:v.y??0,life:0,fuse:i5(v.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...h1("bombsq")});return}l.obs.push({t:"dot",x:v.x,y:v.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(v.t==="heart"){if(v.rare&&(v.battu=(v.battu??0)+1),sr(v,()=>rw(v,(v.s??0)*.5))){v.dead=!0;const A=l.lives<(v.rare?wx:ao);A&&l.lives++,l.apercu||(l.cueillette={x:v.x,y:v.y??0,s:v.s??0,age:0,...v.rare?{rare:!0}:{}},A&&GI())}}else if(WG(v))HG(v);else if(sr(v,()=>nS(v))&&gc())return!1}}for(const v of l.floats)v.y-=.6,v.life--;l.floats=l.floats.filter(v=>v.life>0),cV(),FF(),l.cueillette&&++l.cueillette.age>=rV&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!fa()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const v=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=v,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(Lv()&&yQ(b,v)||b.noir)bQ(b)&&(l.braise=null);else if(Bg(b))b.trem=(b.trem??0)+1,b.rot+=gr.vrille*b.trem/Math.max(1,gr.tremble),b.trem>=gr.tremble&&ek();else{const A=l.birdX-b.x,w=l.birdY-b.y,k=Et+b.s*.7;A*A+w*w<k*k&&(l.braise=null,l.mult=Math.min(pg,l.mult+1),td(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:ki}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(Bg(M))M.trem=(M.trem??0)+1,M.trem>=Pr.tremble&&tk();else{const v=l.birdX-M.x,A=l.birdY-M.y,w=Et+M.s*.7;v*v+A*A<w*w&&l.dlPhase==="none"&&!vs()&&!u1(l)&&tc.onRelicCaptured()}return a$(),XI(),gQ(),Hz(),Sz(),_z(ne()),Qz(ne()),hq(),Wq(),bW()}let Uw=null,ca=null,Nw=!1;function Qw(e,t){t!==Nw&&(Nw=t,e?.classList.toggle("plie",t))}function qW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Uw&&(Uw=e,ca=e.getContext("2d")),!ca)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return ca.setTransform(s,0,0,s,0,0),ca.clearRect(0,0,o.width,o.height),ca.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Us(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Zv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function jw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Yy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[jw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(jw(e,t,o)),r}function ir(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function _W(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Zv(e);return Yy(e,r,0,r[r.length-1]*t)}function Gw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function zw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:ir([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function OW(e,t,n,o,r,s,i){const a=Math.min(o+Ge,t.boite.x1+r),c=id(e),u=[];for(let k=s;k<a;k+=3)u.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&u.push(k+r);u.push(a),u.sort((k,E)=>k-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const k of u){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...zw(h,r,d),...Gw(h,r,a).slice(1)),g.push(...zw(p,r,d),...Gw(p,r,a).slice(1));break}k>f-d||(m.push([k,rd(e,n,E)]),g.push([k,sd(e,n,E)]))}const M=e.xPente-c+r,v=k=>k>=im?k:0,A=v(z(M-s,0,i)),w=v(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function UW(e,t,n,o,r,s,i){const a=u=>Ck(t,u[0]-r,u[1]),c=t.grille?void 0:u=>c_(t,u[0]-r,u[1]);return Yq(NW(OW(e,t,n,o,r,s,i)),im,!0,void 0,a,c)}function NW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...ir(i,[0,-1],[1,0],o),...s(t,e.nH),...ir(a,[1,0],[0,1],r),...ir(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...ir(c,[-1,0],[0,-1],o),ir(i,[0,-1],[1,0],o)[0]]}function QW(e,t,n){const o=-Ge,r=e+Ge,s=-Ge,i=t+Ge,a=Math.max(0,n-Ge),c=[[o,t/2],...ir([o,s],[0,-1],[1,0],a),...ir([r,s],[1,0],[0,1],a),[r,t/2]],u=Zv(c),f=u[u.length-1];return c.push(...ir([r,i],[0,1],[-1,0],a),...ir([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ge-a+Math.PI*a/2}}function jW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=QW(t,n,o),c=Zv(s),u=c[c.length-1],f=(1-r)*a,d=[Yy(s,c,f,i-f),Yy(s,c,i+f,u-f)];for(const h of d)Us(e,h)}function GW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Qw(t,!1);return}e.style.display="block";const r=qW(e,t);if(!r||!ca)return;Qw(t,!0);const s=ca,{width:i,height:a}=l;s.strokeStyle=J,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=ad(),h=o.ploie,p=Math.max(0,r.rayon-Ge);if(c==="arrivee"){const m=ne(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Us(s,UW(n,o,a,i,l.dlS,g,p));const y=m?1:cd(n);for(const b of o.murs){const M=Tk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,Us(s,_W(b.base,m?1:M).map(([v,A])=>[v+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of E1(o,d,f))Us(s,m);for(const m of o.murs)Us(s,Ua(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Us(s,Mk(g));const m=re.sortie;Vw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...E1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ua(g.base,g.graine,d,f,h,10),g.graine])];if(u-re.effondre<zW)for(const[g,y]of m)Us(s,$9(g,y));l.lives>0&&u>=cr.recadre&&Vw(s,i,a,r.rayon,(u-cr.recadre)/(cr.recadreFin-cr.recadre));return}}const zW=120;function Vw(e,t,n,o,r){const s=Yo(r/.45),i=Yo((r-.4)/.45),a=Math.max(0,o-Ge);if(i<=0&&s>0){const c=(t/2+Ge-a)*s;for(const u of[-Ge,n+Ge])Us(e,[[t/2-c,u],[t/2+c,u]])}i>0&&jW(e,t,n,o,i)}function $9(e,t){const n=Math.max(0,l.dlT-re.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function VW(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){HW(e,t);return}let[o,r]=Oa(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ne()||!m?1:z(cd(m)*1.5,0,1)}else n==="porte"?i=Yo((l.dlT/re.porte-.35)/.65):n==="effondre"&&([o,r]=$9([[o,r]],.5)[0]);if(s<=.01)return;const a=Ma(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?J:Xe,p=h===J?Xe:J;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Xe,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=J,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const JW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function WW(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ke,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function HW(e,t){const n=l.dlT,o=re.sortie,r=ne(),s=Sk(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Yo(n/30):.7;WW(e,s.x,s.y,s.r,s.tourne,f,J,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...YW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ma(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=J,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ma(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=Ma(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ke;for(const d of JW){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ke,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function YW(e){const[t,n]=Oa(e,e.sortie);return{x:t,y:n}}const XW=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function KW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=J,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=J,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ke;const i=a=>r[a];for(const[a,c,u]of XW){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Xy=cr,Ky=Zs,vn=(e,t)=>e[t];function ZW(e,t){return di.large*(1-t*(1-z((1-e)/.2,.35,1)))}const nh=new Float32Array(Lo),oh=new Float32Array(Lo);function eH(e,t,n){const o=t.t;if(o>=Ky.retraitFin)return;const r=vn(t.qx,0),s=vn(t.qy,0),i=vn(t.qx,Lo-1),a=vn(t.qy,Lo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Xy.accroche?1:yt((o-Ky.lache)/8);for(let p=0;p<Lo;p++){const m=p/(Lo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);nh[p]=vn(t.qx,p)+u*g,oh[p]=vn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Lo-1,p+1),b=vn(nh,y)-vn(nh,g),M=vn(oh,y)-vn(oh,g),v=Math.hypot(b,M)||1,A=m*ZW(p/(Lo-1),d)/2;return[vn(nh,p)-M/v*A,vn(oh,p)+b/v*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Lo;p++)e.lineTo(...h(p,1));for(let p=Lo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function tH(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function I9(e,t,n,o){if(t.t<Xy.accroche||t.t>=Ky.mue+Xy.efface)return;e.save(),e.globalAlpha*=1-MF(t.t);const r=vn(t.qx,0)-t.vuX,s=vn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])tH(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,di.large,o);e.restore()}function nH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,eH(e,t,n),I9(e,t,!1,n),e.restore())}function oH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,I9(e,t,!0,n),e.restore())}function rH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let u=o/2;u<r.height;u+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(u)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,u-r.height/2]);return c}const rh=new Map;function sH(e){const t=`${e.police}|${e.texte}`;let n=rh.get(t);return n||(n=uL(rH(e.texte,e.police,e.corps,Math.max(2,e.corps*ys.pas))),rh.size>8&&rh.clear(),rh.set(t,n)),n}const Jw=(e,t)=>(e%t+t)%t,yc=8;function q9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=ys,a=sH(t);if(!a.length)return;const c=Array.from({length:yc},()=>new Path2D),u=Array.from({length:yc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=hU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,v=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40,A=y+(M-y)*h,w=h>0?o.x+Jw(v+r.dx*h-o.x,o.w):v,k=h>0?o.y+Jw(A+r.dy*h-o.y,o.h):A,E=.85+.15*Math.sin(n*5+d.phase),C=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+E*p)*m,S=Math.min(yc-1,Math.floor(T*yc));if(!(S<=0)&&(u[S].moveTo(w+C,k),u[S].arc(w,k,C,0,Math.PI*2),p>.05)){const P=i.eclat.halo*p;c[S].moveTo(w+P,k),c[S].arc(w,k,P,0,Math.PI*2)}}const f=qe.etoiles[0];for(let d=1;d<yc;d++){const h=(d+.5)/yc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(u[d])}}let Hu=null,Yu=null;function iH(e,t,n){const o=Kx(e,t);return{x:(ne()?0:-n*_*q.derive)+o.x,y:o.y}}function aH(e,t,n,o,r){if(ne())return;const s=av(),i=t.age*_,a=Math.round(s.lu/_),c=iH(t,n,t.age);(t.age<a||Yu?.tube!==t)&&(Yu={tube:t,...c}),!(i<s.lu)&&(Hu?.tube!==t&&(Hu={tube:t,texte:r()}),Hu.texte&&q9(e,Hu.texte,i-s.lu,o,{dx:c.x-Yu.x,dy:c.y-Yu.y}))}function cH(){Hu=null,Yu=null}let Ih=null;function lH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=cv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*ss.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*ss.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:uL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function uH(e,t){const n=Math.round(t.h*ss.corps),o=`${e}|${n}`;return Ih?.cle!==o&&(Ih={cle:o,texte:lH(e,n)}),Ih.texte}let H1=[],$n=null;function fH(){return H1}const Ww=(e,t)=>(e%t+t)%t,Ru=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},bc=8;function dH(e,t,n,o,r,s){if(H1=[],!n){$n=null;return}const i=ys,a=ss,c=ne(),u=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=Kx(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};u<f||!$n?$n={tube:t,x:h.x,y:h.y,dx:0,dy:0}:$n.tube!==t?Object.assign($n,{tube:t,x:h.x,y:h.y}):($n.dx+=h.x-$n.x,$n.dy+=h.y-$n.y,$n.x=h.x,$n.y=h.y);const{dx:p,dy:m}=$n,g=uH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=cv(n),v=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Dr(r),k=M.map((P,$)=>LU(n,$,o,c)),E=Array.from({length:bc},()=>new Path2D),C=Array.from({length:bc},()=>new Path2D);g.etoiles.forEach((P,$)=>{const R=k[g.ligne[$]];if(R<=0)return;const F=c?R:Ru((R-P.allume*.75)/.25);let I=0;if(u>=f){const W=i.disperse*(1-i.ecart);I=c?1:Ru((u-f-P.depart*i.disperse*i.ecart)/W)}if(F<=.01)return;const B=1-I,U=C2(v+P.tx,A+P.ty,v,y,w.cx,w.cy,a.fuite),O=s.x+P.u*s.w,V=s.y+P.v*s.h,H=U.x+(O-U.x)*I+Math.sin(I*Math.PI)*(P.v-.5)*40,te=U.y+(V-U.y)*I,ie=I>0?s.x+Ww(H+p*I-s.x,s.w):H,ve=I>0?s.y+Ww(te+m*I-s.y,s.h):te,Q=.85+.15*Math.sin(u*5+P.phase),j=i.etoile.r*(.6+.8*P.taille)*I+i.eclat.r*U.s*B,X=(i.etoile.force*I+Q*B)*F,K=Math.min(bc-1,Math.floor(X*bc));if(!(K<=0)&&(C[K].moveTo(ie+j,ve),C[K].arc(ie,ve,j,0,Math.PI*2),B>.05)){const W=i.eclat.halo*U.s*B;E[K].moveTo(ie+W,ve),E[K].arc(ie,ve,W,0,Math.PI*2)}});const T=pH(n),S=T&&u>=f?mH(qe.etoiles[0],y4(T,n.precedent),Ru((u-f)/a.teinte)):qe.etoiles[0];for(let P=1;P<bc;P++){const $=(P+.5)/bc;e.fillStyle=`rgba(${S},${($*i.eclat.force).toFixed(3)})`,e.fill(E[P]),e.fillStyle=`rgba(${S},${$.toFixed(3)})`,e.fill(C[P])}u>=f+i.disperse||M.forEach((P,$)=>{if(!P.reponse)return;const R=k[$];if(R<=0)return;const F=g.lignes[$],I=C2(v+F.g-a.ecart*b,A+F.y,v,y,w.cx,w.cy,a.fuite),B=C2(v+F.d,A+F.y,v,y,w.cx,w.cy,a.fuite),U=P.reponse===T;let O=R,V=1;if(u>=f){const W=(u-f)/i.disperse;U?(V=1+1.2*Math.sin(Math.min(1,W*2)*Math.PI*.5),O*=1-Ru((W-.4)/.6)):O*=1-Ru(W*3)}const H=c?1:1+.12*Math.sin(u*Math.PI*2*a.etoile.bat+$),te=Math.max(2.5,a.etoile.r*b*I.s)*H*V,ie=Math.max(8,a.etoile.halo*b*I.s)*H*V,ve=y4(P.reponse,n.precedent);O>.01&&hH(e,I.x,I.y,te,ie,ve,O);const Q=b*a.interligne*Math.min(I.s,B.s),j=a.cible,X=Math.min(I.x-ie,B.x)-j,K=Math.max(B.x,I.x+ie)+j;H1.push({reponse:P.reponse,texte:P.texte,x:I.x,y:I.y,r:te,boite:{x:X,y:(I.y+B.y)/2-Q/2,w:K-X,h:Q},ouverte:R>=1&&!n.mode})})}function hH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=ss.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const u=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-u,n),e.lineTo(t+u,n),e.moveTo(t,n-u),e.lineTo(t,n+u),e.stroke(),e.fillStyle=`rgba(${qe.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function pH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function mH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function gH(){Ih=null,H1=[],$n=null}const Fo=Ui.depart.etoiles,E0=Math.PI*2,Hw=(e,t)=>(e%t+t)%t,Ns=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Hi=12;function yH(e,t,n=t){const{cx:o,cy:r,f:s}=Dr(t),i=q.cases,a=E0/i,c=q.paroi.lignes,u=[],f=(p,m)=>p>=n.x&&p<=n.x+n.w&&m>=n.y&&m<=n.y+n.h,d=(p,m,g)=>o+s*(Math.cos(p)+g)/m,h=(p,m,g)=>r-s*(Math.sin(p)+g)/m;for(const p of Jk(e.avance,e)){const{k:m,z0:g,z1:y,fondu:b}=p,M=hi(e,m),v=w=>!!M&&M.trous[Hw(w,i)]===1,A=Math.pow(Math.max(0,1-g/q.loin),c.fuite)*b;if(!(A<=.02))for(let w=0;w<c.n;w++){const k=e.tour+(w+.5)*E0/c.n;if(v(Math.floor(Hw(k-e.tour,E0)/a)))continue;const[E,C]=cl(p,g),[T,S]=cl(p,y),P=Math.hypot(d(k,y,T)-d(k,g,E),h(k,y,S)-h(k,g,C)),$=Math.max(1,Math.round(P/Fo.ligne));for(let R=0;R<$;R++){const F=(R+Ae(Hi,m,w,R))/$,I=1/(1/g+(1/y-1/g)*F),[B,U]=cl(p,I),O=d(k,I,B),V=h(k,I,U);f(O,V)&&u.push({x:O,y:V,force:A})}}}return u}function bH(e,t,n){let o=e.map((s,i)=>({...s,i}));if(o.length>Fo.max){const s=Fo.max/o.length;o=o.filter(i=>Ae(Hi,i.i,7,0)<s).slice(0,Fo.max)}let r=1;for(const s of o)r=Math.max(r,Math.hypot(s.x-t.x,s.y-t.y));return o.map(s=>{const i=s.i,a=Math.hypot(s.x-t.x,s.y-t.y);return{x0:s.x,y0:s.y,x1:n.x+Ae(Hi,i,8,0)*n.w,y1:n.y+Ae(Hi,i,9,0)*n.h,depart:Fo.allume+Fo.onde*Math.min(1,a/r*.85+.15*Ae(Hi,i,11,0)),force:.35+.65*Math.min(1,s.force*2),taille:Ae(Hi,i,12,0),phase:Ae(Hi,i,13,0)*E0}})}let Fu=null;function xH(e,t,n=t){const o=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}`;if(Fu&&Fu.tube===e&&Fu.cle===o)return Fu.etoiles;const r=um(e,Dr(t)),s=bH(yH(e,t,n),r,n);return Fu={tube:e,cle:o,etoiles:s},s}function vH(e,t){if(t<0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const n=Ns((t-e.depart)/Fo.vol),o=1-n,r=Math.sin(n*Math.PI)*(e.phase/E0-.5)*60,s=e.x1-e.x0,i=e.y1-e.y0,a=Math.hypot(s,i)||1,c=.85+.15*Math.sin(t*3+e.phase);return{x:e.x0+s*n-i/a*r,y:e.y0+i*n+s/a*r,r:Fo.r*(.7+.8*e.taille)*(.9+.3*o),alpha:Ns(t/Fo.allume)*e.force*(Fo.calme+(1-Fo.calme)*o)*c,eclat:o}}const Yw=Ui.depart.carte.de,MH=ae.parait;function wH(e,t=!1){if(e<0||t)return-1;const n=e*_;return Math.max(0,Math.min(1,(n-Yw)/(MH-Yw)))}function AH(e,t,n,o){const r=Ui.depart.carte,s=Math.max(0,Math.min(1,e)),i=2*t.r,a=Ns(s),c=i+(n.w-i)*a,u=1-(1-r.ecrase)*Math.sin(Math.PI*Math.min(1,s/(2*r.ecraseA))),f=Math.min(n.h,i+(n.h-i)*a*(s<2*r.ecraseA?u:1)),d=Math.min(c,f)/2;return{cx:t.x+(n.x+n.w/2-t.x)*a,cy:t.y+(n.y+n.h/2-t.y)*a,w:c,h:f,rayon:Math.min(d,d+(o-d)*Ns((s-.2)/.7)),balle:1-Ns((s-.2)/.45),fond:Ns((s-.05)/.5),bord:Ns((s-.75)/.25),flou:r.flou*(1-Ns((s-.5)/.5))}}const Xw=Math.PI*2,{trait:Xu,juste:Kw,faux:Zw}=ae.couleurs;function eA(e,t,n,o,r,s,i,a=1,c=1,u=1,f=!0){const d=t.pts[n],h=t.sols[n],p=CL(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],h);w?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*ae.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=ae.filsPas){const k=d[w];if(k.z-h<.4)continue;const[E,C]=p(k,h),[T,S]=p(k,k.z);e.moveTo(E,C),e.lineTo(T,S)}e.globalAlpha=g*ae.fils*c,e.lineWidth=ae.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],d[w].z);w?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*ae.trainee*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*u,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,e.beginPath(),e.arc(y,b,r*1.6,0,Xw),e.fillStyle=qe.fond,e.fill(),e.lineWidth=1.3,e.stroke();const M=d[m-1],[v,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(v,A,r*1.2,0,Xw),e.fillStyle=o,e.fill(),e.globalAlpha=g}function CH(e,t,n){const o=e.pts[t],r=o[o.length-1];return CL(e,t,n)(r,r.z)}function S0(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[kH,LH,EH]=qe.fondRgb,_9=`rgba(${kH},${LH},${EH},${ae.carte.fond})`;function Zy(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=ae.carte,c=e.globalAlpha;for(let u=t.pts.length-1;u>=0;u--){const f=dd(t,u,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(u):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=eN(t,u),p=s?s(u,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(be.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=Uc(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),S0(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=_9,e.fill();const M=h.tenu,v=M&&t.verdict>=0?h.faux?Zw:Kw:null;e.strokeStyle=v??Xu,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,eA(e,t,u,h.faux?Zw:Xu,2.2,d.part,f,m,g,y),u===t.iVrai&&SL(t)&&(e.globalAlpha=b*f.trace,eA(e,t,u,Kw,3,ZU(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);A>0&&(PH(e,AL(f),M,v??Xu,A),SH(e,u+1,f,v??Xu,A)),e.restore()}e.globalAlpha=c}function SH(e,t,n,o,r){const s=ae.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function PH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:ae.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,S0(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const $u=8;function tA(e,t,n,o=n){if(t.sortie<0)return;const r=t.sortie*_,s=Ui.depart.etoiles,i=xH(t,n,o);if(!i.length)return;const a=Array.from({length:$u},()=>[]);for(const f of i){const d=vH(f,r),h=Math.min($u-1,Math.floor(d.alpha*$u));h<=0||a[h].push(d.x,d.y,d.r,d.eclat>.05?s.halo*d.eclat:0)}const c=qe.etoiles[0],u=(f,d)=>{e.beginPath();for(let h=0;h+3<f.length;h+=4){const p=d?f[h+3]:f[h+2];p<=0||(e.moveTo(f[h]+p,f[h+1]),e.arc(f[h],f[h+1],p,0,Math.PI*2))}e.fill()};for(let f=1;f<$u;f++){const d=a[f];if(!d.length)continue;const h=(f+.5)/$u;e.fillStyle=`rgba(${c},${(h*.22).toFixed(3)})`,u(d,!0),e.fillStyle=`rgba(${c},${h.toFixed(3)})`,u(d,!1)}}const j2=6;function TH(e,t,n,o,r,s=!1){const i=wH(t.sortie,s);if(i<0||i>=1)return;const a=um(t,Dr(o)),c=dd(n,0,r),u=ae.carte,f=AH(i,a,c.boite,u.rayon*c.s),d={x:f.cx-f.w/2,y:f.cy-f.h/2,w:f.w,h:f.h},h=e.globalAlpha;if(e.save(),f.fond>0){const p=1-Math.pow(1-f.fond,1/j2);e.fillStyle=_9,e.globalAlpha=h*p;for(let m=0;m<j2;m++){const g=f.flou*(.5-m/(j2-1)),y={x:d.x-g,y:d.y-g,w:d.w+2*g,h:d.h+2*g};y.w<=0||y.h<=0||(S0(e,y,Math.max(0,Math.min(f.rayon+g,Math.min(y.w,y.h)/2))),e.fill())}}if(f.balle>0){e.save(),S0(e,d,f.rayon),e.clip(),e.globalAlpha=h*f.balle,e.translate(f.cx,f.cy);const p=Math.min(f.w,f.h)/(2*a.r);e.scale(p,p),tv(e,0,0,a.r,{balle:t.balle,w:R8(t),contact:px(t.roulis),lisere:Xe,liseA:Math.max(0,1-i/.15)}),e.restore()}f.bord>0&&(S0(e,d,f.rayon),e.globalAlpha=h*f.bord*u.bord,e.strokeStyle=Xu,e.lineWidth=1,e.stroke()),e.restore(),e.globalAlpha=h}let Ku=null;function O9(e,t,n,o,r=!1){r||t.verdict<0||(Ku?.ch!==t&&(Ku={ch:t,texte:o()}),Ku.texte&&q9(e,Ku.texte,t.verdict*_,n,void 0,t.cache&&!As(t)))}function DH(){Ku=null}const BH=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},RH=8,FH=350,$H=.0015;function Rs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function IH(e){const t=Rs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Rs("div","tc-tete"),o=Rs("div","tc-textes"),r=Rs("p","tc-question",VU),s=Rs("p","tc-verdict");s.setAttribute("role","status");const i=Rs("p","tc-aide");o.append(r,s,i);const a=Rs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Rs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let u=null;c.addEventListener("click",()=>{u&&kL(u)}),a.addEventListener("click",()=>{u&&EL(u)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,v=""){u=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=As(g),k=A?g.verdict*_:-1,E=ne(),C=A?E?Math.max(0,1-k/ys.disperse):0:1;m(r,C);const T=ae.question,S=A?E?k>=T.verdictDe?1:0:BH((k-T.verdictDe)/T.verdictEn):0,P=HU(g);d(s,P,()=>{s.textContent=P}),m(s,S);const $=A?v:"";d(i,$,()=>{i.textContent=$}),m(i,S);const R=LL(g);d(a,`${A},${R},${M}`,()=>{h(a,M&&!A),a.disabled=!R});const F=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,B=AL(dd(g,g.ici,y)),U=I?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${F},${A},${w},${U}`,()=>{c.setAttribute("aria-checked",String(F)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return lL(r,g)},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,se(t),t.remove()}}}function qH(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},u=m=>{const g=Uc(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[v,A]=u(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-v,cy:M.y-A},s&&(s.glisse=!0),M4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,k]=u(y),E=r.z0*A.d/Math.max(r.d0,1);D1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-k-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,v=m.clientY-s.y;if(Math.hypot(M,v)>RH&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){D1(g,g.zoom,{x:s.px+M,y:s.py+v});return}if(s.sens??=Math.abs(v)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){M4(g,M/Uc(y).ecart);return}GU(g,(s.dernierY-m.clientY)/(Uc(y).h*ae.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const k=Math.max(1,performance.now()-g.t)/1e3;QU(y,(m.clientX-g.x)/Uc(b).ecart/k);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[v,A]=a(m.clientX,m.clientY);if(!NU(y,b,v,A))return;const w=performance.now();w-i<FH?(zU(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),jU(g,Math.exp(-m.deltaY*$H)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const U9=.05;function Y1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of rE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+U9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function N9(e,t,n,o,r=U9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=sE[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-oi/2)*o-r,c+(d.v-oi/2)*o-r,oi*o+2*r,oi*o+2*r)}}e.clip()}function _H(e,t,n,o,r){if(t.echelle<=.01)return;const s=gm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>wa){e.beginPath();for(const c of sE[n])c.h<=r||e.rect(t.x+(c.u-oi/2)*s-.1,t.y+(c.v-oi/2)*s-.1,oi*s+.2,oi*s+.2);e.clip()}e.fillStyle=Xe,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=J,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=J,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function Q9(e,t,n,o,r,s,i,a=!1){const c=sQ(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=J,e.fill(),e.globalAlpha*=rt.lisereA,e.lineWidth=rt.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let qh=null;function OH(e,t,n){const o=`${e.x}|${e.y}|${n}`;return qh?.cle!==o&&(qh={cle:o,ch:aQ(e,t)}),qh.ch}yd(()=>{qh=null});let Pn=null,zr=null,Hc=null,eb=null,P0=null;const Yi=(e,t)=>({x:0,y:0,w:e,h:t});function j9(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const G9=()=>j9().y;function z9(e,t){const{x:n,y:o}=j9();return{x:n,y:0,w:e,h:t+o}}const Ul=(e,t)=>{const n=G9();return{x:0,y:-n,w:e,h:t+n}};function V9(){const e=l.gcTube,t=!!e&&e.sortie>=0&&!!l.gcChoix&&!ne(),n={rogne:ti(),rayonMax:1/0,zephyr:!t,lueur:1};return l.gcT<eQ&&!ne()?{...n,balle:UH}:n}function UH(e,t,n,o,r){const s=l.gcT,i=o/us;Q9(e,s,t,n,i,l.height,Xe);const a=cy(s);if(!(a>=cf)){if(a<=wa){r();return}e.save(),Y1(e,a,t,n,i),r(),e.restore()}}let Mn=null;function NH(){const e=D("cassureFond"),t=N.largeur,n=N.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Mn||Mn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Mn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Mn.l!==t||Mn.h!==n||Mn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Mn.l=t,Mn.h=n,Mn.dpr=o);const{ctx:r}=Mn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function J9(){Mn&&(Mn.canvas.width=0,Mn.canvas.height=0,Mn=null)}function QH(e,t){const n=l.gcTube,o=l.gcPhase,r=ne(),s=!r&&!!n&&n.sortie>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(b8(n.sortie,r).verre>0||s||n.sortie*_<x8)||o==="retour"&&s&&!!l.gcChoix&&!jH();if(!n||!i){J9();return}const a=NH();if(!a)return;if(a.translate(N.origine.x,N.origine.y),o==="effondrement"||o==="entree"){GH(a,e,t);return}if(o==="retour"){const u=eM(tr()),f=ti();a.save(),a.beginPath(),a.rect(f.x,u,f.w,f.y+f.h-u),a.clip(),tA(a,n,Yi(e,t),f),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*bU(l.gcEssais,l.gcT,r),l.gcQuestion&&dH(a,n,l.gcQuestion,l.gcT,Yi(e,t),ti()),ey(a,n,Yi(e,t),V9()),r||tA(a,n,Yi(e,t),ti()),l.gcChoix&&TH(a,n,l.gcChoix,Yi(e,t),Ul(e,t),r),!l.gcQuestion&&pL(l.gcEssais)&&aH(a,n,Yi(e,t),ti(),()=>{const u=D("tawCanvas");return zr&&u?zr.mesurerAnnonce(u):null}),a.globalAlpha=c}yd(J9);function jH(){const e=ti();return eM(tr())>=e.y+e.h}function GH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Yi(t,n),i=e.globalAlpha;if(ne()){const P=Ho(r).entree;if(P<=0)return;e.globalAlpha=i*P,ey(e,o,s,V9()),e.globalAlpha=i;return}const a=zC(r);if(a<zH)return;const c=Dl(r,!1),u=Dl(Math.max(xs,r-WO),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=Dr(s),d=c.r/eL(),h=ti(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(P,$)=>[f.cx+(P-c.x)/d,f.cy+($-c.y)/d],[M,v]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),ey(e,o,s,{rogne:{x:M,y:v,w:A-M,h:w-v},rayonMax:u.r/d*(1+VH),zephyr:!1,lueur:gL(r)}),e.restore();const k=h.x-u.x,E=h.x+h.w-u.x,C=h.y-u.y,T=h.y+h.h-u.y;Math.max(Math.hypot(k,C),Math.hypot(E,C),Math.hypot(k,T),Math.hypot(E,T))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const zH=.01,VH=.05;function eM(e){const t=D("lavisFond")?.clientHeight||l.height;return b1(e,t).y-N.origine.y}function JH(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=tr();if(ne()){Zy(e,o,Ul(t,n),Ug(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=N.origine.y,c=Ul(t,n),u=y5(r,a+c.y+ae.haut/2,i,!1);if(u<1&&l.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-u),O9(e,o,c,W9),e.globalAlpha=f}Zy(e,o,c,1,!1,(f,d)=>y5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function WH(e,t){const n=l.gcChoix;if(!n)return null;const o=dd(n,n.iVrai,Ul(e,t)),[r,s]=CH(n,n.iVrai,o);return{x:r,y:s}}let Xi={masque:"",stick:"",bandeau:""};function HH(e,t,n){if(l.gcPhase!=="retour")return;const o=tr(),r=ne(),s=l.gcChoix,i=D("tawCanvas");if(Pn&&s&&i){const u=eM(o),f=be.page.masque,d=r?Ug(o)<=0:u-f>=n,h=G9();Pn.poser(s,z9(t,n),d?0:r?Math.round(Ug(o)*100)/100:1,!1);const p=r||d||u+h<=0?"":`linear-gradient(to bottom, transparent ${(u+h-f).toFixed(1)}px, #000 ${(u+h).toFixed(1)}px)`;p!==Xi.masque&&(Xi.masque=p,Pn.racine.style.maskImage=p,Pn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==Xi.bandeau&&(Xi.bandeau=a,lk((u,f)=>pI(u,f,o,r)));const c=(r?o>=HC.main?1:0:mI(o)).toFixed(2);if(c!==Xi.stick){Xi.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function YH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Ul(t,n),s=l.gcChoix,i=ne();if(ZH(),KH(pL(l.gcEssais)?!l.gcQuestion&&!s?mU(o.age,i):0:null,xU(l.gcEssais,l.gcT,i)),!s)return Pn?.cacher(),!0;const a=$U(o,i);O9(e,s,r,W9,i),Zy(e,s,r,1,i,null,u=>qU(o,u,i));const c=D("tawCanvas");return c&&eY(c).poser(s,z9(t,n),a,_h(),XH(s)),!0}function XH(e){const t=l.gcEssais;return!t||e.verdict<0||!As(e)?"":vU(t)}function W9(){const e=D("tawCanvas");return Pn&&e?Pn.mesurerQuestion(e):null}function KH(e,t){if(!(!zr&&(e??0)<=0&&t.alpha<=0)){if(!zr){const n=D("tawStage");if(!n)return;zr=gU(n)}zr.annonce(e),zr.etiquette(t.texte,t.alpha)}}function ZH(){const e=l.gcQuestion,t=fH(),n=D("tawCanvas");if(!e||!n||!t.length&&!Hc)return;if(!Hc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Hc={racine:u,boutons:new Map,ecrit:""}}const o=Hc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",cv(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),Sv(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function eY(e){return Pn||(Pn=IH(D("tawStage")??e.parentElement??document.body),eb=qH(e,()=>({ch:l.gcChoix,b:Ul(l.width,l.height),ouvert:_h()})),P0=t=>{const n=l.gcChoix;if(!(!n||!_h())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")YU(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||XU(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",P0,!0),Pn.racine.addEventListener("click",t=>{_h()||(t.preventDefault(),t.stopPropagation())},!0),Pn)}function _h(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&_U(l.gcTube)}function tY(){Pn?.retirer(),Pn=null,Hc?.racine.remove(),Hc=null,zr?.retirer(),zr=null,cH(),DH(),gH(),eb?.(),eb=null,P0&&window.removeEventListener("keydown",P0,!0),P0=null}function nY(){tY(),Xi={masque:"",stick:"",bandeau:""}}yd(nY);let x,Oh=null;function Ao(e){return Oh??e}function oY(e){x=e}let nA=!1,oA=!1;function rY(e,t){if(e===nA&&t===oA)return;nA=e,oA=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function X1(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function sY(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;X1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;X1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function H9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function Y9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);H9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function X9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);H9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function tb(e,t){x.fillStyle=e;for(let n=0;n<4;n++)Y9(t,n);x.fillStyle=md(e,.35);for(let n=0;n<4;n++)X9(t,n)}function iY(e,t,n){x.fillStyle=e,Y9(t,n),x.fillStyle=md(e,.35),X9(t,n)}function K9(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function aY(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function nb(e,t){if(e.muet)return;const n=Ag(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*ml;x.save(),x.globalAlpha=o,x.strokeStyle=J,x.fillStyle=J,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*aY(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;x.beginPath(),x.moveTo(c,u),x.lineTo(f,d),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(f,d),x.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),x.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function sh(e){return e==="mote"?Ra:ki}function cY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Np/2)}function Z9(e,t,n,o,r,s=Qp.lavis){VL(x,e,t,n,o,r,s)}function eP(e){const{couleur:t,alpha:n}=Mh(e*Pr.terniT,cu);return{couleur:t,alpha:n,queue:md(t,di.encre),alphaQueue:n*di.opacite}}function lY(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=eP(e.terni);nH(x,e,t,n)}function uY(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=eP(e.terni);oH(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,Z9(0,0,e.largeur,t,e.a*n),x.restore())}function ob(e){const t=e.y??0;if(e.t==="bomb"){const o=hd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=pd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function fY(e){const t=e.gc,n=wv(e),o=l.gcT,r=e.x-t.x0,s=gi(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?Ba:Ao(Ke):Ao(J),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&rA(a.poly,r,s);x.fill();for(let a=i?La:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||tP(XN(u))!==a||(c||x.beginPath(),rA(u.poly,r,s),c++);c&&(x.globalAlpha=n*a/La,x.fill())}x.globalAlpha=n,ml=n*tE(e),(e.t==="bomb"||e.t==="bombsq")&&ml>0&&nb(e,ob(e)),ml=1,x.globalAlpha=1}const La=8;function tP(e){return Math.max(0,Math.min(La,Math.round(e*La)))}function rA(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let ml=1,Zu=1;function rb(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?Ba:Ao(Ke);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),tb(hn(sh("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Mh(e.terni,hn(ki),gr),o=n?n.couleur:hn(sh("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Mh(e.terni,hn(ki),gr),o=n?n.couleur:hn(sh("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?iY(o,s,e.branche):tb(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:hn(sh("mote")),alpha:1}:Mh(e.terni,hn(Ra)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=Np,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=Ao(Ke);const n=O8(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=Ao(J);for(const{cote:n,rect:o}of bs(e,l.height)){const[r,s,i,a]=o,c=jL(e,n);x.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=Ao(J),x.strokeStyle=Ao(J),x.lineWidth=2;const n=hd(e);x.beginPath(),x.arc(e.x,t,n,0,7),R1(e)?x.stroke():x.fill(),nb(e,ob(e));return}if(e.t==="bombsq"){x.fillStyle=Ao(J),x.strokeStyle=Ao(J),x.lineWidth=2;const n=pd(e);X1(e.x-n,t-n,n*2,n*2,3),R1(e)?x.stroke():x.fill(),nb(e,ob(e));return}if(e.t==="heart"){const n=e.rare?Ra:cu,o=e.rare&&!ne()?Kz(e.battu??0):1,r=(e.s??0)*Mv*o;Z9(e.x,t,r,n,1,Qp.cueilli),e.rare&&(x.globalAlpha=.75*Zu,x.strokeStyle=md(n,.35),x.lineWidth=.8,x.beginPath(),zL(x,e.x,t,r+nn.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=Ao(J),x.strokeStyle=Ao(J),x.lineWidth=2,sY(e)}function dY(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function sA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*dY(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;x.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}x.closePath()}const iA=new WeakMap;function hY(e){const t=Jt()*rn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*rn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=J;const i=t*JD+_x()*rn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(iA.get(e)??0)+1;iA.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,sA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,sA(e.x,e.y,t*d,.22,n*.9),x.fill(),x.globalAlpha=1}function aA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=Xe,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=J,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=J,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function nP(e,t,n=1){aA(2,-5,e,t,n),aA(2,5,e,t,n)}function pY(){x.strokeStyle=Xe,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function cA(e,t,n,o,r,s,i,a,c,u,f){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=c,x.strokeStyle=J,x.lineWidth=1,x.lineJoin="round",x.fillStyle=sf(Xe,He.papier),X1(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Bz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(x.fillStyle=Xe,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=tM(r),x.fillStyle=J,x.textAlign="left",x.textBaseline="middle";const b=x.measureText(w0[0]).width,M=x.measureText(w0[1]).width,v=-Py(s,b,M,r)/2;for(const A of Lz(s,b,M,r))x.fillText(w0[A.i],v+A.x,.5);x.restore()}function tM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function mY(){if(l.apercu)return;const{bulles:e}=l.peur,t=ne(),n=t?Tz(xm()):0;if(t?n===0:e.length===0)return;x.save(),x.font=tM(He.corps);const o=x.measureText(w0[0]).width,r=x.measureText(w0[1]).width;if(t){const s=Py(n,o,r,He.corps)+2*Dz,i=vS(l.birdX,l.birdY,s,l.width);cA(i.x,i.y,s,i.h,He.corps,n,0,1,1,i.tx,i.ty)}else{const s=Py(1,o,r,He.corps);for(const i of e){const a=Pz(i,s,l.width,l.height);cA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function lA(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=tM(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=Xe,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=J,x.fillText(e,0,.5),x.restore()}function gY(){if(!l.apercu){if(ne()){const e=Uz(vS(l.birdX,l.birdY,0,l.width).h);e&&lA(e.texte,e.x,e.y,qt.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Oz(e);lA(MS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function yY(){const e=l.cueillette;if(!e||ne())return;const t=nV(e.age);t!==null&&rb({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ra:cu,o=tV(e.age);for(const r of e.rare?Zz(e.age):o?[o]:[])x.strokeStyle=sf(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(l.birdX,l.birdY,r.r,0,7),x.stroke()}const xc=[2,80,87],Uh=[40,171,186],bY=[74,145,159],Lf=()=>nm(bY),sb=[1,99,111],uA=[24,102,113],oP=[15,109,122],xY=[171,211,235],vY=[3,79,88],gn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,MY=18;function sn(e,t){const n=1/(ws()||1),o=Math.min(255,(xc[0]+(Uh[0]-xc[0])*e)*n),r=Math.min(255,(xc[1]+(Uh[1]-xc[1])*e)*n),s=Math.min(255,(xc[2]+(Uh[2]-xc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function nM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ii(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?_R(u,r,s):[0,0],h=e*(1+t*(.5+.5*nM(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function K1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ai(e,t=!0){const n=e.length,o=K1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=K1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function fA(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*nM(u-n*1.7,t*1.4))*o,0,1),d=K1(e,a===0?i-1:a-1,a),h=K1(e,a,c),p=e[a];x.strokeStyle=sn(f,r*(.42+.58*f)),x.lineWidth=s*(.55+.95*f),x.beginPath(),x.moveTo(d[0],d[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let G2=null;function wY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function AY(){if(l.bouOn){const e=l.bouPh,t=ee.r,n=ee.dur-l.bouT-(ne()?0:ee.ondeImplo),o=z(n/MY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=ee.endWin){const v=l.bouT/ee.endWin,A=3+Math.round(v*15),w=.92-.62*(1-v)*(1-v);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*v*v,a=(1-v)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(c,u);const f=Math.sin(e*.21)*.22;x.rotate(f),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const d=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,gn(Lf(),0)),h.addColorStop(.66,gn(Lf(),(.06*r).toFixed(3))),h.addColorStop(.88,gn(sb,(.18*r).toFixed(3))),h.addColorStop(1,gn(sb,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,d,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ii(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);x.fillStyle=sn(.06,.2*r),ai(y),ai(ii(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const b=ii(t*p,.3+a,e*.85+.6,m,g,f),M=ii(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);x.fillStyle=sn(.22,.42*r),ai(b),ai(M,!1),x.fill("evenodd"),fA(b,e*.85,m,i,r,1.1),fA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let v=0;v<22;v++){const A=v/22*6.2832+m*.8,w=.5+.5*nM(A,e*.7+v*.13),k=(.86+.04*Math.sin(e*.9+v))*t,E=k+(.1+.12*w)*t,C=.16*Math.sin(e*.6+v*1.7),T=z(w*i,0,1);x.strokeStyle=sn(T,(.1+.3*T)*r),x.lineWidth=.4+.5*w,x.beginPath(),x.moveTo(Math.cos(A)*k,Math.sin(A)*k);const S=A+C,P=(k+E)/2;x.quadraticCurveTo(Math.cos(S)*P,Math.sin(S)*P,Math.cos(A+C*.4)*E,Math.sin(A+C*.4)*E),x.stroke()}G2??=wY();for(const v of G2){v.a+=v.v*(1+.4*Math.sin(e*.5+v.ph));const A=v.r+.07*Math.sin(e*1.3+v.ph*2),w=z((A-.76)/.4,0,1)*i;x.fillStyle=sn(w,(.22+.55*w)*r),x.beginPath(),x.arc(Math.cos(v.a)*A*t,Math.sin(v.a)*A*t,v.s,0,7),x.fill()}x.restore()}else G2=null;BY(),FY(),$Y(),qY()}function CY(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ne()?.85+.15*Math.sin(l.bouPh*1.6):1;x.fillStyle=gn(Lf(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,gn(uA,0)),r.addColorStop(1,gn(uA,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const kY={bleue:Li,rouge:au};function LY(){if(!ne())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=sf(hn(kY[e.cote]),Number((it.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function EY(){if(!l.bouOn||l.bouFond<.02)return null;const e=x.createRadialGradient(l.birdX,l.birdY,ee.r*.8,l.birdX,l.birdY,ee.chaleurR);return e.addColorStop(0,gn(Uh,.95)),e.addColorStop(.25,gn(Lf(),.8)),e.addColorStop(.6,gn(sb,.35)),e.addColorStop(1,gn(oP,0)),e}function SY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function PY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function TY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function DY(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/ee.fisDur,0,1),o=e.w??ge,r=TY(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of bs(e,l.height)){const[i,a,c,u]=s;x.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=sn(h,p),x.lineWidth=d,x.beginPath(),f.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function BY(){if(l.bouOnde<0||!l.bouOn||ne())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=ee.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",l.bouOnde<ee.ondeImplo){const a=l.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ai(ii(f,.08,s*.9,s*.3)),x.strokeStyle=sn(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const d=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,gn(xY,(.85*d).toFixed(3))),h.addColorStop(.5,gn(Lf(),(.45*d).toFixed(3))),h.addColorStop(1,gn(oP,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(l.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;ai(ii(u,.1,s*.9,s*.3)),x.fillStyle=sn(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=sn(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const f=1-Math.pow(1-a*.82,3);ai(ii(i+(r-i)*f,.14,s*1.1+2,-s*.4)),x.strokeStyle=sn(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function RY(e,t){if(e===0){K9(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function FY(){if(l.bouTroph.length){x.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),RY(e.forme,e.s),x.globalAlpha=t,x.fillStyle=J,x.fill(),x.fillStyle=sn(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function $Y(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=sn(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=Ke):(x.globalAlpha=1,x.fillStyle=sn(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function IY(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?gn(vY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function qY(){if(l.bouPop<0)return;const e=l.bouPop/J8,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(l.bouPopR*1.05-ee.r)*t;x.save(),x.translate(l.bouPopX,l.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=sn(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),ai(ii(n,.2,l.bouPop*.2,l.bouPop*.05)),x.strokeStyle=sn(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function _Y(){const{braise:e}=l;if(!e)return;x.save();const t=hn(ki);x.fillStyle=t;const n=e.noir?[]:Rx(e,gr);for(const r of n)x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1;const o=e.trem!==void 0&&!ne()?wC(e.trem,gr):{dx:0,dy:0};if(x.translate(e.x+o.dx,e.y+o.dy),x.rotate(e.rot),e.noir){const{pas:r,c:s}=uE(e.s),i=r/2+.05;x.beginPath(),s.forEach((a,c)=>{fE(e,c)||x.rect(a.x-i,a.y-i,2*i,2*i)}),x.clip()}tb(t,e.s),x.restore()}function OY(){const{relic:e}=l;if(!e)return;x.save();const t=hn(Ra);if(!l.injecting){x.fillStyle=t;for(const r of Rx(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!ne()?wC(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=cY(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=Np,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function UY(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=hn(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=hn(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function NY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function QY(){if(l.shards.length){x.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of NY(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?Qx(e.col):J,x.fill(),x.restore()}}x.restore()}}function jY(){if(l.pulses.length){x.save(),x.strokeStyle=J,x.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/s8;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(l.width/2,l.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function GY(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let z2=!1;function zY(){x.globalAlpha=1;for(const e of jG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>j8(i.glycine??0,i.life/i.maxLife*KE(i)*G8(Jp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],c)=>c?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function VY(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=$$(l.gcT);if(t<=.01)return;const n=kl(kr(),as()),o=Ne.lisere.largeur;for(let r=La;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||cs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?tP(wv(a)):La)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&R1(a))!==s)){for(const u of TN(a,l.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)x.lineTo(u[f],u[f+1]);x.closePath(),i++}}i&&(x.globalAlpha=Ne.lisere.force*t*r/La,x.lineWidth=s?vv+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function rP(e){if(l.apercu||l.spectateur)return;if(x.globalAlpha=l.injPhase==="blink"?e?1:.2:1,x.fillStyle=J,x.strokeStyle=J,x.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){x.globalAlpha=1;return}if(JY()||HY()){x.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!z2){z2=!0,x.save(),x.translate(l.birdX,l.birdY),x.scale(t,t),x.translate(-l.birdX,-l.birdY),rP(e),x.restore(),z2=!1;return}const n=y_();if(l.dlBoule>0||n>0){oX(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const v=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/v)%2===1}const r=l.rebuildT>0?1-l.rebuildT/n8:1;if(l.rebuildT>0){x.save(),x.fillStyle=J;for(let v=0;v<11;v++){const A=v*.5712+r*.9,w=(1-r)*(30+v*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+v*7%5*.5;x.save(),x.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),x.rotate(A+r*3),K9(0,0,k),x.fill(),x.restore()}x.restore()}x.save(),x.translate(l.birdX,l.birdY);const s=hu();if(x.rotate(s.rot),x.scale(s.sx,s.sy),l.rebuildT>0){const v=r-1,w=.55+.45*(1+2.70158*v*v*v+1.70158*v*v);x.scale(w,w),x.globalAlpha*=Math.min(1,r*1.9)}const i=ne(),a=l.gcPhase==="montee"?sP(l.gcT,i):0,c=l.gcPhase==="montee"?oM(l.gcT,i):0,u=l.gcPremier,f=l.gcT-Oe.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?v=>(u.noirZephyr.get(v)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(v,A)=>(u.noirYeux.get(100*v+A)??1/0)<=f:void 0,g=a>wa||d;g&&(x.save(),Y1(x,a,0,0,1,h));const y=zz(s.rot,i);y?(x.beginPath(),BR(s.queue).forEach((v,A)=>{const[w,k]=y(v);A?x.lineTo(w,k):x.moveTo(w,k)}),x.closePath()):Wp(x,s.queue),o?x.stroke():x.fill();const b=l.gcPhase==="montee"&&i?OC(l.gcT):0;if(b>.004&&!o){const v=x.globalAlpha;x.globalAlpha=v*b,x.lineWidth=Zx,x.strokeStyle=kl(kr(),as()),x.stroke(),x.globalAlpha=v,x.strokeStyle=J,x.lineWidth=1.5}g&&x.restore();const M=c>wa||p;if(M){x.save();const v=l.gcPhase==="montee"?K0(l.gcT):0;N9(x,c,Cv(v),gm(v),void 0,m)}if(l.stunTimer>0)x.strokeStyle=J,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{l.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const v=l.cueillette!==null&&oV(l.cueillette.age),A=l.gcPhase==="montee",w=A?K0(l.gcT):pS(i);if(v)pY();else if(w>.01){const k=A?iP(Dl(l.gcT,i),l.birdX,l.birdY,1,w):kz(...F1(l.lookX,l.lookY),i),E=y?(C,T)=>{const[S,P]=y([C,T],Nn.yeux);return[S-C,P-T]}:void 0;Yf(x,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:He.yeux),k,E)}else{const[k,E]=F1(l.lookX,l.lookY);nP(k,E,s.ouv)}}M&&x.restore(),x.restore(),x.globalAlpha=1}function sP(e,t){return e<Za?cy(Math.max(0,e-Oe.relais),t):cy(e,t)}function oM(e,t){return e<Za?D4(Math.max(0,e-Oe.relais),t):D4(e,t)}function JY(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ne(),t={x:l.birdX,y:l.birdY},n=sv(e),o=uv(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&V2(o,0,o.alpha*(1-o.roule)),o.roule>0&&V2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=kl(kr(),as());Q9(x,r,o.x,o.y,o.echelle,l.height,s);const i=kv(r)>.01;return V2(o,o.roule,o.alpha,sP(r,!1),i),i&&WY(o,t,n),!0}function WY(e,t,n){const o=l.gcT,r=K0(o),s=hu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Cv(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=OH(t,n,HO()),p=uQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=oM(o,!1);m>=cf||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>_H(x,g,y,r,m)),x.restore())}function HY(){if(l.gcPhase!=="retour")return!1;const e=tr(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ne()?hI(e,t,n):dI(e,WH(l.width,l.height)??t,t,n);return o&&YY(o),!0}function YY(e){const t=hu();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),Wp(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,Bx(x,e.roule,us,t.queue)}x.fillStyle=J,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*be.reserve.filLarg)/n,x.strokeStyle=J,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=kr();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=F1(l.lookX,l.lookY);nP(r,s,t.ouv)}else Yf(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function V2(e,t,n,o=0,r=!1){if(o>=cf)return;const s=hu(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>wa;a&&(x.save(),Y1(x,o)),x.fillStyle=J,Bx(x,t,us,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=Zx/e.echelle,x.strokeStyle=kl(kr(),as()),x.stroke(),x.globalAlpha=n),a&&x.restore();const c=e.croise||!l.gcTube?0:Ho(l.gcT).entree,u=K0(l.gcT),f=e.croise?0:oM(l.gcT,!1);c<1&&!r&&f<cf&&(x.globalAlpha=n*(1-c),f>wa&&(x.save(),N9(x,f,Cv(u),gm(u))),Yf(x,Math.max(s.ouv,Math.min(1,u*3)),u,iP({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>wa&&x.restore()),x.restore(),c>0&&l.gcTube&&(x.save(),x.globalAlpha=n*c,a&&Y1(x,o,e.x,e.y,e.echelle),tv(x,e.x,e.y,us*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:kl(kr(),as()),liseA:e.lisere}),x.restore())}function iP(e,t,n,o,r){const[s,i]=F1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return mS(s,i,a/u*o,c/u*o,r)}function ih(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const XY=[-2.05,-1.35,-.7,-.05,.6,1.25],KY=[-1.75,-.85,.25],ZY=10,eX=8,tX=60;function nX(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;x.save(),x.strokeStyle=J,x.lineCap="round",x.lineWidth=1,XY.forEach((s,i)=>{if((Math.floor(o/eX)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,KY.forEach((s,i)=>{const a=tX,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;x.globalAlpha=n*(1-c/a),x.fillStyle=Xe,x.beginPath(),x.moveTo(d,h-3),x.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),x.quadraticCurveTo(d-1.6,h-.6,d,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function oX(e,t){const n=re.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=yF(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(ih(p*1.3)-.5)*2.4*h,g=l.birdY-c+(ih(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/ZY),b=ih(y)*Math.PI*2,M=.55+.45*ih(y+71),v=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),k=d*(1-.18*A);if(bF(x,m,g,u,r,l.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(w,k),x.rotate(u),x.fillStyle=J,Bx(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const E=1-.45*s;x.scale(E,E),Yf(x,1-o,h,v),x.restore()}x.restore(),nX(m,g,h),a>0&&KW(x,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function Pm(){const{width:e,height:t}=l;if(x.clearRect(0,0,e,t),QH(e,t),YH(x,e,t)){R5();return}JH(x,e,t),CY(e,t),IY(),LY(),mY();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(x.globalAlpha=.2),VY();const o=EY();for(const r of l.obs){if(r.dead||cs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){fY(r);continue}r.gc&&(Zu=wv(r),ml=Zu*tE(r),x.globalAlpha=Zu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Ax(r),c=Cx(r),u=r.tnS??1;x.save(),x.translate(a,c),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-c)}rb(r);const i=r.bouChaud??0;if(i>0||o&&SY(r)&&PY(r)){const a=x.globalAlpha;i>0?(Oh=sn(i,1),x.globalAlpha=a*i):(Oh=o,x.globalAlpha=a*l.bouFond),rb(r),Oh=null,x.globalAlpha=a}r.bouFis&&DY(r),s&&x.restore(),r.gc&&(Zu=1,ml=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of l.eclatsFente)x.globalAlpha=z(r.life/Ze.eclatVie,0,1),x.fillStyle=J,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,l.tn&&hY(l.tn),l.slowActive&&(x.globalAlpha=.06,x.fillStyle=hn(Li),x.fillRect(0,0,e,t),x.globalAlpha=1),l.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),rY(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),UY(),_Y(),OY(),cW(x),QY(),jY(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of l.floats)x.globalAlpha=z(r.life/42,0,1),x.fillStyle=r.col||aB,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",zY();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?Ba:r.pouvoir===void 0?PR(i):hn(aE(r.pouvoir));const a=r.bulle?qG(r):1,c=r.life/r.maxLife*a*G8(r.a??Jp,i);if(r.bulle){const u=QG(c,s),f=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,j8(i,h));x.globalAlpha=1,x.fillStyle=f,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=c,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}GY(l.slowMotes,hn(Li)),VW(x),lY(),yY(),gY(),eU(x,e,t),rP(n),uY(),AY(),R5(),fj(x,e,t),hj(),GW(),Nx(x,as()),pj(x),HH(x,e,t)}const dA=24,hA=8;function rX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+dA,c=n-De-dA;for(let u=t*.2;u<=t*.4;u+=hA)for(let f=a;f<=c;f+=hA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,sX(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function sX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of bs({...e,x:t},r))a=Math.min(a,iX(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/fi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function iX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let Ji=null,pA=null;function aP(){if(Ji)return Ji;const e=L("tawCanvas");return Ji=ax(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,De,t-De),l.birdY=z(l.birdY,on+De,n-on-De)}),oY(Ji.ctx),l.width=Ji.width,l.height=Ji.height,Ji}const cP=QD(()=>lP());function aX(){const e=e8(),t=e?performance.now():0;Pm(),e?.("vol",performance.now()-t)}function xo(){return pA??=Oi({step:cP.pas,draw:aX}),pA}const mA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function lP(){if(!l.apercu)return Ow();const e=mA.map(n=>l[n]),t=Ow();return mA.forEach((n,o)=>{l[n]=e[o]}),t}const cX=40;function lX(e){aM({garderTenue:!0},!0),Tm(),l.apercu=!0,e&&uX(e(l.width,l.height)),xo().start()}function uX({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+cX)/t),Pm()}function fX(e){if(!l.apercu)return;const t=rX(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function dX({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,gP(),(ui.actif||sM!==null)&&(Jf(l,null),p9()),(!e||!F9())&&B9(),iM(),tm())}function rM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function uP(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",xo().stop(),Sm(),D("tawPauseOverlay")?.classList.add("on"),rM(!0))}function fP(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),rM(!1),xo().start())}function ib(){l.injecting||l.apercu||(l.phase==="play"?uP():l.phase==="paused"&&fP())}function Hie(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",xo().stop(),Sm(),!0)}function Yie(){l.phase==="paused"&&(l.phase="play",xo().start())}function Xie(){return l.phase!=="paused"||(l.phase="play",lP(),Pm(),l.phase!=="play")?!1:l.injecting?(xo().start(),!1):(l.phase="paused",!0)}function Kie(e){cP.regler(e)}let sM=null;function Zie(e){sM=e}function hX(){l.apercu||jx()&&(l.slowActive=!0,l.slowTimer=hx,mz())}let Nh=0;const pX=["left","top","width","height"];function dP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function hP(e){for(const t of pX)e.style.removeProperty(t)}function Z1(){Nh&&window.clearTimeout(Nh),Nh=0;const e=L("tawStage");e.classList.remove("part","revient"),hP(e)}function mX(){Z1();const e=L("tawStage"),t=()=>{Z1(),e.classList.remove("show"),Tm()};if(!dP(e))return t();e.classList.add("part");const n=ix(e);if(!(n>1))return t();Nh=window.setTimeout(t,n)}let Qh=0;function T0(){Qh&&window.clearTimeout(Qh),Qh=0;const e=L("tawResult");e.classList.remove("part"),hP(e)}function gX(){T0();const e=L("tawResult"),t=e.classList.contains("show")&&dP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=ix(e);return n>1?(Qh=window.setTimeout(T0,n),!0):(T0(),!1)}const pP="distance",mP="duree",gA={libre:"Vol terminé",jour:"Vol du jour"};function yX(){l.phase="over",l.live=!1,xo().stop(),Vv(),bm(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,ui.actif){const n=ui.finir(e);Jo("#tawResult .g-over-title").textContent=gA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ui.resultat().meilleur}`)}else{const n=e2("zephyr",e);e2(pP,l.progress);const o=Math.floor(l.dureePas/Xn);e2(mP,o),xt.noterVol({duree:o,score:e,distance:l.progress}),Jo("#tawResult .g-over-title").textContent=gA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${h0("zephyr")}`)}mX(),T0(),L("tawResult").classList.add("show")}function Tm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function iM(){D("tawStick")?.classList.add("on")}function bX(){xo().stop(),mu(),Vv(),bm(),sx(null),Y.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Sm(),Z1(),T0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),Tm()}function gP(){const e=ui.commencer();sx(e??sM),Y.jour(e!==null),$D()}function xX(){sx(null)}function aM({garderTenue:e=!1}={},t=!1){const n=gX();Z1();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=aP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),mu(),Vv(),bm(),t?xX():gP(),yR(),sz(),OI(),L9(),p9(),l.phase="play",l.live=!0,(!e||!F9())&&B9(),br("tawScore",0),br("tawSouffle",0),td(!1),Si(),uk(),iM(),D("tawPauseOverlay")?.classList.remove("on"),rM(!1)}function yP(){xo().start()}function bP(e={}){aM(e),yP()}function vX(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function MX(){tW(),Pm()}function wX(){xo().stop(),l.phase="suspended"}function AX(e,t=0,n=0,o=e){fW(),D("tiScoreSlot")?.classList.remove("on"),L9();const r=o?X6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Si(),l.relicTimer=r8,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Vp(),QJ(l.birdX,l.birdY,t);const i=Math.round(o8*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),iM(),xo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,xo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,td(!1)),!o){Gu(0),br("tawScore",Math.floor(l.score)),Si(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Gu(r),m&&ct.suivre(m);const g=t>0?Math.max(200,t-bV):1500,y=performance.now(),b=M=>{const v=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-v,3);br("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(ct.setValue(w),Gu(w),m&&ct.suivre(m),v<1){requestAnimationFrame(b);return}br("tawScore",p),ct.setValue(0),Gu(0),ct.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let yA=!1;function CX(){if(yA)return;yA=!0,aP(),nk({onDeath:yX,onRelicCaptured:rW,onStake:(t,n,o)=>{Tm(),ct.start(t,n),requestAnimationFrame(()=>ct.toEl("tiScoreSlot")),n>1?ct.porterFerveur(w9(t,n)):ct.setMult(o)}}),SW({togglePause:ib,activateSlow:hX,fireTirage:xW}),L("tawAgainBtn").addEventListener("click",()=>bP());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),ib()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),fP())}),cx(()=>{l.phase==="play"&&uP()}),tm()}function kX(e){l.gaugesHeld=e}const Qt={install:CX,start:bP,preparer:aM,envol:yP,placeDeDepart:vX,apercu:lX,choisirDepart:fX,finApercu:dX,stop:bX,suspend:wX,togglePause:ib,resumeFromInjection:AX,arreterSpectateur:mu,holdGauges:kX,nameInfo:vW,hideName:MX,features:ok};function Tn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function ab(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function LX(e,t,n){return n?!!(Tn(e)===n||t.some(o=>Tn(o)===n)||n.length>=4&&(ab(n,Tn(e))<=2||t.some(o=>{const r=Tn(o);return r.length>=4&&ab(n,r)<=2}))):!1}function EX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function xP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const SX=5,PX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ji(e){return Math.max(1,Math.min(SX,e|0))}function TX(e,t){e&&(t!=null&&(e.textContent=String(t)),Da(e,"juice-pop"))}function DX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function cM(e){return e?.querySelector(":scope > .juice-combo")??null}function Md(e,t,n=!1){if(!e)return;let o=cM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ji(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Da(o,"bump"),n&&Da(o,"shake")}function vP(e,t){cM(e)?.classList.toggle("warn",t)}function rc(e){const t=cM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function BX(e){if(Y.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function sc(e){const t=e.combo??0,n=ji(t);if(e.scoreEl&&e.scoreValue!=null&&TX(e.scoreEl,e.scoreValue),e.host&&Md(e.host,t,e.perfect??!1),Y.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&DX(o,r,s);const i=PX.find(a=>a.at===t);i&&BX(i.label)}let J2=null;function MP(){return J2??=rx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw J2=null,e}),J2}const RX=`[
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
]`,FX=`{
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
}`,$X=`{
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
`,ar=JSON.parse(RX),IX=JSON.parse(FX),qX=JSON.parse($X);function wP(e){return IX[e]??null}function _X(e){return qX[e]??null}function e0(e){return e!==""&&e!=="—"}function OX(e){return e0(e)?e.split(" et "):[]}const bA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function UX(e,t){return bA[e.kind]===bA[t.kind]}function xA(e,t){return Tn(e.title)===t||e.accepted.some(n=>Tn(n)===t)}function NX(e,t,n){return LX(e.title,e.accepted,t)?xA(e,t)?!0:!n.some(o=>o!==e&&xA(o,t)):!1}function ic(e,t){L(e).addEventListener("click",()=>{Y.active||t()})}const ep=new Set;function AP(e){return ep.add(e),()=>ep.delete(e)}function eae(e){for(const t of ep)e?t.figer():t.rendre()}function tae(){for(const e of[...ep])e.ecouler()}function wd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}Y.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return AP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const W2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],QX=["1","2","3","4","5","6","7","8","9","0"],jX=["W","X","C","V","B","N","'","-"],lM="⌫",vA="123",GX="ABC";function zX(e,t){return t===lM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function vc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===lM&&n.setAttribute("aria-label","Effacer"),n}function ah(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function CP(e,t){const n=ah(W2[0].map(c=>vc(c))),o=vc(vA,"large");e.append(n,ah(W2[1].map(c=>vc(c))),ah([...jX.map(c=>vc(c)),vc(lM,"large")]),ah([o,vc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?QX:W2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?GX:vA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=zX(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Wf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const VX="(orientation: landscape) and (max-height: 500px)",vr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},kP=42,JX=24,gl=e=>Math.min(1,Math.max(0,e)),cb=e=>e*e*(3-2*e),LP=e=>1-(1-e)**3;function ma(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function EP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function SP(){return matchMedia(VX).matches}function WX(e,t,n,o=vr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return gl((e-t*s)/r)}function HX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,kP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function PP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function TP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function uM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function YX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function DP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/vr.duree):Math.max(n,t-c/vr.retour)},i=Oi({step(){return s(1e3/Xn),t!==n},draw:r}),a=c=>{n=c,EP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){SP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*vr.retour):0,pas(c){s(c),r()}}}function XX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ma(e,s,1)*t,y:ma(e,s,2)*n,rayon:n*.5+ma(e,s,4)*n*.45,retard:ma(e,s,3)*.32}))}function KX(e,t){const{style:n}=e.el;if(t<=0){BP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-cb(gl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(vr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),uM(n);return}n.filter=`blur(${(cb(gl(t*1.7))*vr.flou).toFixed(2)}px)`,TP(n,PP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*LP(gl((t-o.retard)/.62))}))))}function BP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),uM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function RP(e,t){let n=[];return DP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=HX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:XX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>KX(r,WX(o,s,n.length)))},rendre(){for(const o of n)BP(o),o.eau.remove();n=[]}})}function ZX(e,t,n=JX){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ma(f,d,7)*.4)*a,p=r+(f+.3+ma(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function eK(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function tK(e,t){let n=null,o=[];return DP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=ZX(r,eK(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,kP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+ma(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-vr.ecart);n.style.opacity=(1-cb(gl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(vr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),TP(n.style,PP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*LP(gl((r-i.d*vr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),uM(n.style),delete n.dataset.eau),n=null,o=[]}})}const tp=new WeakMap;function FP(e){const t=tp.get(e);t!==void 0&&clearTimeout(t),tp.delete(e)}function $P(e){FP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Dm(e,t=!1){FP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!SP()||EP()){e.classList.remove("part"),se(e);return}e.classList.add("part"),tp.set(e,setTimeout(()=>{tp.delete(e),e.classList.remove("part"),se(e)},vr.listePart))}const nK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function oK(e,t,n,o=Math.random){const r=nK,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const v=a(M,b,u.w,u.h);v<y&&(y=v,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const ch=2e4,IP=45e3,MA=4e3,wA=.45,rK=2400,sK=2600,iK=3800,aK=2e3,cK=2400,lK=[0,.2,.4,.55,.7];let Bm=!1,Ki=[],Xo=null,D0=0,Xr=0,Hn=!1,B0=0,qr=0,R0=3,np=0,_o=!1,pr=0,op=!0,fM=0,We=!1,ci=[],rp=0,Qs=0,lb=[],Rm=[],Ef=0,js=[];const sp=new Set,ja=RP(()=>L("stage"),()=>js.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function uK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function fK(){const e=We?lK[Math.min(4,Math.max(0,Y.level-1))]:Math.min(1,fM/8);return{cap:wA-(wA-.2)*e,start:MA+(8e3-MA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function dK(){if(We){const t=ar.filter(n=>n.tier===Y.level);return t1("pixele",t.length?t:ar,n=>n.title)}Ki.length||(Ki=zt(ar.map((t,n)=>n)));let e=Ki.pop();return Xo&&ar[e].title===Xo.title&&Ki.length&&(Ki.unshift(e),e=Ki.pop()),ar[e]}function hK(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=oK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const pK=/[a-z0-9\u00c0-\u024f]/i;function qP(e){return pK.test(e)}function mK(e){const t=[...e].map(qP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=zt(n.filter(i=>!o(i)));return r.concat(s)}function gK(e,t){return t>0&&e>=t?1:0}function yK(e){lb=[...e].map(n=>({ch:n,letter:qP(n)})),Rm=mK(e),Ef=0;const t=L("amask");t.style.setProperty("--mask-n",String(lb.length)),t.classList.remove("rate")}function ub(){const e=new Set(Rm.slice(0,Ef)),t=L("amask");se(t),lb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function bK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),sp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);sp.add(a)})}function _P(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function dM(){for(const e of sp)clearInterval(e);sp.clear()}function xK(e){const t=document.createElement("span");t.className="flag";const n=_X(e);return n?(t.innerHTML=n,t):(MP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function vK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=wP(e.val)??"";else if(e.kind==="pays")t.append(...OX(e.val).map(xK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?xP(n):n}return t}function F0(){Xo=dK();const e=Xo;cancelAnimationFrame(Xr),Hn=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",Ga(),ja.oublier(),t.focus(),yK(e.title),ub();const n=EX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(e0),r=[];n.forEach((y,b)=>{const M=n.length>1?rK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:sK}),e0(e.year)&&r.push({kind:"year",val:e.year,at:iK}),e0(e.studio)&&r.push({kind:"studio",val:e.studio,at:aK}),wP(e.title)&&r.push({kind:"motif",val:e.title,at:cK}),e0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=ch-6e3,a=zt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),dM();const c=L("stage");se(c),js=[{kind:"categorie",val:xP(e.kind),at:0},...a].map(y=>{const b=vK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),hK(js);const f=fK(),d=We?0:Math.floor(Rm.length*f.cap);let h=!1;D0=performance.now();let p=0,m=D0;const g=y=>{if(Qs){m=y,Xr=requestAnimationFrame(g);return}const b=y-D0,M=Math.min(1,b/ch),v=ja.enCours();v||(p+=y-m),m=y;let A=0;We?A=OP(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(vP(w,Hn&&(We?A:M)>.82&&qr>=2),!v)if(b>=ch-f.finalWin){if(!h){h=!0;for(const C of js)C.shown=!0,C.gone=!1,C.el.classList.add("in"),C.kind==="year"&&_P(C.el,C.val)}}else for(const C of js)!C.shown&&p>=C.at&&(C.shown=!0,C.el.classList.add("in"),C.hideAt=p+uK(C.kind)*f.flashMul,C.kind==="year"&&bK(C.el,C.val)),C.shown&&!C.gone&&p>=C.hideAt&&(C.gone=!0,C.el.classList.remove("in"));const k=p-f.start,E=We?gK(js.filter(C=>C.shown).length,js.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(ch-f.start))));if(E>Ef&&(Ef=E,ub()),We?A>=1:M>=1){Nl(!1);return}Hn&&(Xr=requestAnimationFrame(g))};Xr=requestAnimationFrame(g)}function OP(e){const t=Math.min(1,(e-rp)/IP);return L("timebar").style.width=`${100-t*100}%`,Y.showTime(1-t),t}function UP(e){!Qs&&OP(e)>=1||(Xr=requestAnimationFrame(UP))}function AA(){if(pr=0,We&&Y.ecoule){_o=!0,L("go").disabled=!0,hb();return}F0()}function Nl(e){if(!Xo)return;const t=Xo;Hn=!1,cancelAnimationFrame(Xr);const n=e&&ja.enCours();Ga(e);const o=e?0:ja.retourRestant();Y.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(xt.reconnaitre("pixele",t.title),xt.mesurer("pixele",Math.round(performance.now()-D0)));const r=L("score").parentElement;vP(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||We,e||(L("go").textContent="Suivant"),dM();for(const a of n?[]:js)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&_P(a.el,a.val);if(Ef=Rm.length,ub(),L("amask").classList.toggle("rate",!e),We||(L("timebar").style.width="0%"),e){qr++;const c=100*(We?1:ji(qr));B0+=c,fM++,qr>np&&(np=qr),sc({scoreEl:L("score"),scoreValue:B0,gain:c,host:r,combo:qr,perfect:!0}),L("result").className="result bad",se(L("result")),We&&(ci.push(!0),db(),os(ci)&&(_o=!0,L("go").disabled=!0,hb())),_o||(pr=setTimeout(AA,o+Bl))}else qr=0,rc(r),R0--,Ms("aLives",R0,We?$t:3),L("result").className="result bad",se(L("result")),We?(ci.push(!1),db(),s=os(ci)||Y.ecoule,s||(pr=setTimeout(AA,o+fs))):s=R0<=0;L("score").textContent=String(B0),L("streak").textContent=String(qr),We&&!_o&&!s&&(Xr=requestAnimationFrame(UP)),s&&(_o=!0,L("go").disabled=!0,pr=setTimeout(()=>{pr=0,hb()},o+fs))}function fb(e){if(!Hn||!Xo)return;const t=Tn(e);if(t){if(NX(Xo,t,ar)){Nl(!0);return}Nl(!1)}}let xi=[],So=-1;function Ga(e=!1){Dm(L("sug")),xi=[],So=-1,e||ja.fermer()}function NP(){const e=L("sug");se(e),xi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===So&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function MK(){const e=Tn(L("answer").value),t=Xo;if(!Hn||!t||e.length<1){Ga();return}if(xi=ar.filter(n=>UX(n,t)&&Tn(n.title).includes(e)).slice(0,6),!xi.length){Ga();return}So=-1,NP(),$P(L("sug")),ja.ouvrir()}function CA(e){const t=xi[e];t&&(L("answer").value=t.title,Ga(!0),fb(t.title))}function db(){const e=D("aRemain");if(!e)return;if(!We){e.style.display="none";return}const t=Xa(ci);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function hb(){_o=!0,Hn=!1,cancelAnimationFrame(Xr),L("go").disabled=!0,L("answer").disabled=!0;const e=We&&!Y.ecoule&&iu(ci);nc("aOver",e);const t=L("aOverSub");se(t),We?(Y.report(e),L("aOverScore").textContent=`${ci.filter(Boolean).length} / ${_i}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${B0}`,t.style.display="",t.append(`Série max ${np}`)),We||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function QP(){pr&&clearTimeout(pr),pr=0}function jP(){QP(),We=Y.active,ci=[],B0=0,qr=0,fM=0,R0=We?$t:3,np=0,_o=!1,L("score").textContent="0",L("streak").textContent="0",Md(L("score").parentElement,0),Ms("aLives",R0,We?$t:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,Ki=[],Hn=!1,L("result").textContent="",L("result").className="result",db()}function pb(){Bm=!0,jP(),op=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",rp=performance.now(),F0()}function wK(){Bm=!0,op=!0,jP(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function AK(){QP(),Bm=!1,Hn=!1,cancelAnimationFrame(Xr),dM(),Ga(),Dm(L("sug"),!0),ja.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let kA=!1;function CK(){if(kA)return;kA=!0;const e=L("answer");e.addEventListener("input",MK),CP(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&CA(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{_o||op||pr||(Hn?e.value.trim()?fb(e.value):Nl(!1):F0())}),L("aGoBtn").addEventListener("click",pb),ic("aOverAgain",pb),er(t=>{if(!Bm)return!1;if(pr)return t.key==="Enter";if(_o)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(op)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),So+=t.key==="ArrowDown"?1:-1,So<0&&(So=xi.length-1),So>=xi.length&&(So=0),e.value=xi[So].title,NP(),!0):t.key==="Escape"?(Ga(),!0):t.key!=="Enter"?!1:n&&So>=0?(t.preventDefault(),CA(So),!0):Hn?(e.value.trim()?fb(e.value):F0(),!0):(F0(),!0)},{section:"game",allowWhileTyping:!0})}function kK(){_o||!Hn||!Xo||Nl(!1)}function LK(){_o||!Hn||!Xo||Nl(!0)}AP({figer(){We&&!Qs&&(Qs=performance.now())},rendre(){if(!Qs)return;const e=performance.now()-Qs;Qs=0,D0+=e,rp+=e},ecouler(){if(!We)return;Qs=0,rp=performance.now()-IP-1}});const EK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:wK,stop:AK,begin:pb,passer:kK,reussir:LK},Ad=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],SK=Ad.length,hM=3,GP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],mb=GP.length,PK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],LA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},TK=4e4;let t0=0,ga=1,ip=hM,la=0,lt=!1,li=[],Go=2,Hs=2,Ea=[],hs=[],Oo=0,ut="idle",zP=0;const ap=new Set;function pM(e,t){const n=setTimeout(()=>{ap.delete(n),e()},t);ap.add(n)}function gu(){for(const e of ap)clearTimeout(e);ap.clear()}const Fm=wd({fillId:"mtimeFill",duration:TK,onExpire:()=>{!lt||ut==="over"||bb(!1)}}),VP=e=>GP[Math.min(e,mb)-1];function DK(e){const t=VP(e)[2];return e<=mb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-mb)))}const EA=e=>25*e;function BK(e){const t=Y.level,n=PK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function RK(e){return zf([...Array(Ad.length).keys()]).slice(0,e)}const H2=e=>`var(${Ad[e].jeton})`;function gb(){const e=L("mhud");se(e);const t=Xa(li);if(lt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ka(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ms("mLives",ip,lt?$t:hM),lt&&Y.showDiamonds(t)}function FK(){const e=L("mgrid");se(e),e.style.gridTemplateColumns=`repeat(${Hs},1fr)`,e.style.width=LA[Hs]??LA[4];for(let t=0;t<Go;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ut==="recall"&&(Oo=t,Ri())}),e.appendChild(n)}}function Ri(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ut==="observe"){t.style.backgroundColor=H2(Ea[n]);return}if(ut==="reveal"){t.style.backgroundColor=H2(Ea[n]),hs[n]===Ea[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=hs[n];t.style.backgroundColor=r>=0?H2(r):"transparent",ut==="recall"&&n===Oo&&t.classList.add("m-cur")})}function $K(){const e=L("mswatches");se(e),Ad.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>HP(n)),e.appendChild(o)})}function JP(e){for(const t of Yn("#mswatches button"))t.disabled=e}function yb(){gu();const e=lt?BK(Math.min(li.length,2)):VP(ga);Go=Math.min(e[0],SK),Hs=e[1],Ea=RK(Go),hs=new Array(Go).fill(-1),Oo=0,ut="idle",FK(),gb(),Ri(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),se(L("mbanner")),pM(WP,950)}function WP(){if(L("mstartBtn").classList.add("hidden"),ut="observe",zP=performance.now(),Ri(),se(L("mbanner")),lt){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}pM($m,DK(ga))}function SA(){ut==="observe"&&(L("mstartBtn").classList.add("hidden"),$m())}function $m(){ut="recall",hs=new Array(Go).fill(-1),Oo=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,JP(!1),se(L("mbanner")),Ri()}function HP(e){ut==="recall"&&(hs[Oo]=e,Oo=Math.min(Go-1,Oo+1),Ri())}function cp(){if(ut!=="recall")return;ut="reveal",L("mvalidBtn").disabled=!0,JP(!0);let e=0;for(let r=0;r<Go;r++)hs[r]===Ea[r]&&e++;Ri();const t=e===Go;t&&xt.mesurer("memoire",Math.round(performance.now()-zP));const n=Ea.findIndex((r,s)=>hs[s]!==r);Y.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){t0++;const r=EA(ga)*e*(lt?1:ji(t0));la+=r,L("mtotal").textContent=String(la),sc({scoreEl:L("mtotal"),scoreValue:la,gain:r,host:o,combo:t0,perfect:!0})}else t0=0,la+=EA(ga)*e,L("mtotal").textContent=String(la),rc(o),ip--,gb();if(lt&&(li.push(t),gb()),!t){const r=L("mbanner");se(r);const s=document.createElement("b");s.textContent=`${e}/${Go}`,r.append(s," cases")}lt&&os(li)&&Fm.pause(),pM(()=>{if(lt){if(os(li)){bb(iu(li));return}ga++,yb();return}if(ip<=0){bb(!1);return}t&&ga++,yb()},t?Bl:fs)}function bb(e){gu(),Fm.stop(),ut="over",lt||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),se(L("mbanner"))),nc("mresult",e),lt?(Y.report(e),L("mgain").textContent=`${li.filter(Boolean).length} / ${_i}`):L("mgain").textContent=`Total ${la} points`,L("mroundName").textContent="",lt||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function YP(){gu(),lt=Y.active,li=[],ga=lt?5:1,ip=lt?$t:hM,la=0,t0=0,Md(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",lt),L("mresult").classList.remove("show"),$K(),L("mswatches").classList.remove("hidden"),yb(),Fm.start(lt)}function IK(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function qK(){gu(),Fm.stop(),ut="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),se(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function XP(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",YP()}let PA=!1;function _K(){PA||(PA=!0,L("mstartBtn").addEventListener("click",()=>{lt?SA():WP()}),L("mvalidBtn").addEventListener("click",cp),ic("mnextBtn",YP),L("mGoBtn").addEventListener("click",XP),er(e=>{if(lt&&ut==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),SA(),!0;if(ut!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Go/Hs);let o=Math.floor(Oo/Hs),r=Oo%Hs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Hs-1,r+1));const s=o*Hs+r;return s<Go&&(Oo=s),Ri(),!0}if(t==="Enter")return e.preventDefault(),cp(),!0;if(t==="Backspace")return e.preventDefault(),hs[Oo]=-1,Ri(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Ad.length&&(e.preventDefault(),HP(n-1)),!0}return!1},{section:"memoire"}))}function OK(){!lt||ut==="over"||ut==="reveal"||(gu(),L("mstartBtn").classList.add("hidden"),ut!=="recall"&&$m(),cp())}function UK(){!lt||ut==="over"||ut==="reveal"||(gu(),L("mstartBtn").classList.add("hidden"),ut!=="recall"&&$m(),hs=[...Ea],cp())}const NK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:IK,stop:qK,begin:XP,passer:OK,reussir:UK};let Y2=null;function KP(){return Y2??=rx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Y2=null,e}),Y2}function QK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const jK=1.5,GK=1.04;function zK(e){const[t,n,o,r]=e,s=mM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function mM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*jK,Math.max(t,n)*GK)}const VK=.1,JK=.1,TA=new WeakMap;function ZP(e){let t=TA.get(e);return t||(t=WK(e.d),TA.set(e,t)),t}function WK(e){const t=HK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*VK),r=DA(o.map(c=>c.boite)),s=KK(r),i=mM(r)*JK,a=t.filter(c=>o.includes(c)||ZK(c.boite,s)||eZ(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:DA(a.map(c=>c.boite))}}function HK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:XK(f),aire:YK(f)})}return t}function YK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function XK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function DA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function KK(e){const[t,n,o,r]=e,s=mM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function ZK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function eZ(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const e7=["contour","drapeau","capitale"],t7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),tZ=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function nZ(e){return e7.filter(t=>!(t==="capitale"&&t7.has(e.fr))&&!(t==="drapeau"&&tZ.has(e.fr)))}function oZ(){const e=new URLSearchParams(location.search).get("forme");return e7.find(t=>t===e)??null}function rZ(e,t=$e){const n=nZ(e),o=oZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function sZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return t7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const BA=2,iZ=4;function aZ(e,t,n){const o=Tn(e);if(!o)return null;const r=t.find(c=>Tn(c.fr)===o);if(r)return r;if(o.length<iZ)return null;const s=c=>ab(o,Tn(c.fr));if(n&&s(n)<=BA)return n;let i=null,a=BA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const gM=[1e3,750,500,300,150],cZ=45e3,RA="http://www.w3.org/2000/svg";let n0=0,an=null,es=0,ln=!1,Ql=0,$0=0,yM=[],FA=null,jl=3,ya=0,yo=!1,Fe=!1,za=[],Lr=!1,n7=0,uo=[],lp=new Map,o7={},xb=0;const up=new Set;function fp(e,t){const n=setTimeout(()=>{up.delete(n),e()},t);up.add(n)}function r7(){for(const e of up)clearTimeout(e);up.clear()}const bM=wd({fillId:"ctimeFill",duration:cZ,onExpire:()=>lZ()});function lZ(){!Fe||yo||!an||(ln=!0,yo=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Fi(),xM(an.fr,!0,!0),rc(Jo("#carte .g-hud")),fp(()=>{Lr||qm()},fs))}function vb(){return Jo("#carte .g-hud")}function Im(){L("cHudTotal").textContent=String(Ql),L("ctotal").textContent=String(Ql),Ms("cLives",jl,Fe?$t:3)}function s7(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=Xa(za);e.textContent=Ka(t),e.style.display="block",Y.showDiamonds(t)}function uZ(e){return aZ(e,uo,an)}function xM(e,t,n=!1){const o=L("cmask");se(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Vr=[],Po=-1,i7=null;const Cd=tK(()=>L("cshape").querySelector("svg"),()=>i7),kd=RP(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Fi(e=!1){Dm(L("csug")),Vr=[],Po=-1,!e&&(Cd.fermer(),kd.fermer())}function a7(){const e=L("csug");se(e),Vr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Po&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function fZ(){const e=Tn(L("canswer").value);if(!Fe||ln||e.length<1){Fi();return}if(Vr=uo.filter(t=>Tn(t.fr).includes(e)).slice(0,6),!Vr.length){Fi();return}Po=-1,a7(),$P(L("csug")),Cd.ouvrir(),kd.ouvrir()}function Iu(e){if(!Fe||ln)return;const t=uZ(e);t&&vM(t===an)}function vM(e){Fi(e),ln=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?hp(!0,gM[es]):(jl--,Im(),hp(!1,0))}function dZ(){const e=lp.get(Y.level)??[];return t1("carte",e.length?e:uo,t=>t.fr)}function c7(){const e=L("cstages");se(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=es&&(r.className="on"),e.appendChild(r)}const t=L("chint");se(t);const n=document.createElement("b");n.textContent=String(gM[es]),t.append(n," pts en jeu")}function hZ(e){const t=yM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function $A(e){const t=L("cchoices");se(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>xZ(n,o)),t.appendChild(o)}}function pZ(){if(!an)return;const e=an;if(Fe){const o=lp.get(e.tier)??[];let r=zt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=zt(uo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}$A(zt([e,...r]));return}const t=ya<=6?4:ya<=9?5:6;let n;if(ya<=3)n=zt((lp.get(e.tier)??[]).filter(o=>o!==e));else{let o=zt(uo.filter(r=>r!==e&&r.cont===e.cont));if(ya>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(zt(uo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(zt(uo.filter(o=>o!==e&&!n.includes(o))))),$A(zt([e,...n.slice(0,t-1)]))}function mZ(e){const t=ZP(e),[n,o,r,s]=t.vb;i7=t.vb;let i;if(Fe)i=zK(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");se(a);const c=document.createElementNS(RA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(RA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function gZ(e){const t=L("cshape");se(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o7[e.fr]??"")}`,t.appendChild(n)}function yZ(e){const t=L("cshape");se(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function bZ(e,t){Cd.oublier(),kd.oublier(),t==="drapeau"?gZ(e):t==="capitale"?yZ(e):mZ(e)}function l7(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=$0<yM.length?"":"hidden")}function dp(){if(ln=!1,es=0,$0=0,ya++,Fe)an=dZ();else do an=bB(uo);while(uo.length>1&&an.fr===FA);const e=an;FA=e.fr;const t=rZ(e);if(yM=sZ(e,t),bZ(e,t),n7=performance.now(),se(L("cclues")),c7(),Fe){xM(e.fr,!1),Fi(),se(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,fp(()=>{!Lr&&Fe&&!ln&&o.focus()},60)}else pZ();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),l7(),L("cnextBtn").textContent="Suivant",Im()}function u7(){if(!(es>=4)){for(es++,c7();$0<es;)hZ($0),$0++;l7()}}function xZ(e,t){if(!ln){if(e===an){ln=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;hp(!0,gM[es]);return}t.classList.add("wrong"),t.disabled=!0,jl--,Im(),jl<=0||es>=4?(ln=!0,hp(!1,0)):u7()}}function hp(e,t){if(!an)return;const n=an,o=e?0:Math.max(Cd.retourRestant(),kd.retourRestant());if(Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&(xt.reconnaitre("carte",n.fr),xt.mesurer("carte",Math.round(performance.now()-n7))),!Fe&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&xM(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(n0++,r=t*ji(n0)):n0=0,Ql+=r,Im(),e?sc({scoreEl:L("cHudTotal"),scoreValue:Ql,gain:r,host:vb(),combo:Fe?0:n0,perfect:!0}):rc(vb()),Fe){za.push(e),s7(),yo=os(za),fp(()=>{Lr||(yo?qm():dp())},o+(e?Bl:fs));return}if(e){fp(()=>{Lr||dp()},o+Bl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(sU);const s=L("cgain");se(s),s.className="pts",jl<=0&&(yo=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function qm(){bM.stop(),r7(),Fe||L("cresult").classList.remove("show");const e=Fe&&!Y.ecoule&&iu(za);nc("cOver",e),Fe?(Y.report(e),L("cOverScore").textContent=`${za.filter(Boolean).length} / ${_i}`,se(L("cOverSub"))):(L("cOverScore").textContent=`Total ${Ql} points`,L("cOverSub").textContent=`${ya} pays affrontés`),L("cOver").classList.add("show")}function Mb(){Fe=Y.active,za=[],Lr=!1,jl=Fe?$t:3,Ql=0,ya=0,yo=!1,n0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Fe),L("cTotalWrap").style.display=Fe?"none":"",Fi();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,se(L("cmask")),s7(),Md(vb(),0),dp(),bM.start(Fe)}function f7(){return Promise.all([KP(),MP()]).then(([e,t])=>{uo.length||(uo=e,lp=QK(e),o7=t)})}function d7(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",uo.length){Mb();return}const e=++xb;Fe=Y.active,za=[],an=null,yo=!1,Lr=!1,ln=!0,f7().then(()=>{e===xb&&!Lr&&!yo&&Mb()},()=>{})}function vZ(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function MZ(){ln=!0,Lr=!0,xb++,Fi(),Dm(L("csug"),!0),Cd.oublier(),kd.oublier(),bM.stop(),r7(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let IA=!1;function wZ(){if(IA)return;IA=!0;const e=L("canswer");e.addEventListener("input",fZ),CP(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Po+=t.key==="ArrowDown"?1:-1,Po<0&&(Po=Vr.length-1),Po>=Vr.length&&(Po=0),e.value=Vr[Po].fr,a7();return}if(t.key==="Escape"){Fi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Lr||ln))){if(o&&Po>=0){const r=Vr[Po];e.value=r.fr,Iu(r.fr);return}Iu(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Vr[Number(n.dataset.i)];o&&(e.value=o.fr,Iu(o.fr))}),L("cgo").addEventListener("click",()=>{Fe&&Iu(e.value)}),L("cmoreBtn").addEventListener("click",()=>{ln||u7()}),L("cnextBtn").addEventListener("click",()=>{yo?qm():dp()}),ic("cOverAgain",Mb),L("cGoBtn").addEventListener("click",d7),er(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Fe||Lr||ln||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Iu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function AZ(){if(!(!Fe||yo)){if(!an){yo=!0,qm();return}ln||vM(!1)}}function CZ(){!Fe||yo||!an||ln||vM(!0)}const kZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:vZ,stop:MZ,begin:d7,passer:AZ,reussir:CZ},I0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],h7=e=>`var(${e.jeton})`,p7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];p7.map(e=>e.tries);const m7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],LZ=75e3;let o0=0,pp=0,mp=0,Rt=3,$i=5,Sa=6,wb=!1,gp=[],Uo=[],zn=[],Rn=!1,Gl=0,_m=!1,Sn=0,yp=3,ps=!1,Bt=!1,Pa=!1;const qA=e=>$e()*e|0,Om=wd({fillId:"ktimeFill",duration:LZ,onExpire:()=>{!Bt||ps||(Rn=!0,Pa=!1,ps=!0,rc(Jo("#code .g-hud")),MM(),AM())}});function MM(){const e=D("kRemain");if(!e)return;if(!Bt){e.style.display="none",e.textContent="";return}const t=Xa(ps?[Pa]:[],1);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function Ab(){L("kHudTotal").textContent=String(Gl),L("ktotal").textContent=String(Gl);const e=D("kHudTotalWrap"),t=D("kLives");if(Bt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ms("kLives",yp,3)}function EZ(){if(wb)return Array.from({length:Rt},()=>qA($i));const e=Array.from({length:$i},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=qA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Rt)}function SZ(e){let t=0;const n=new Array(I0.length).fill(0),o=new Array(I0.length).fill(0);for(let s=0;s<Rt;s++)e[s]===gp[s]?t++:(n[gp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<I0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Sf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=I0[e];n.style.backgroundColor=h7(o),n.setAttribute("aria-label",o.name)}return n}function PZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Rt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function TZ(){return Rt<=3?38:Rt===4?36:Rt===5?34:30}function DZ(){return Rt<=4?10:9}function _A(e){for(let t=0;t<Rt;t++){const n=zn[t],o=n!=null?Sf(n):Sf(-1,"slot");t===Sn&&o.classList.add("sel"),o.addEventListener("click",()=>{Rn||(Sn=t,Ld())}),e.appendChild(o)}}function Ld(){const e=L("kboard");se(e),Bt?(e.style.setProperty("--kpeg",`${TZ()}px`),e.style.setProperty("--kgap",`${DZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(Sa)),t.style.setProperty("--k-long",String(Rt)),t.style.setProperty("--k-couleurs",String($i));for(let o=0;o<Sa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Uo.length){const a=Uo[o];r.classList.add("done");for(const c of a.g)i.appendChild(Sf(c));r.appendChild(i),r.appendChild(PZ(a.fb.ex,a.fb.co))}else if(o===Uo.length&&!Rn)r.classList.add("active"),_A(i),r.appendChild(i);else{for(let a=0;a<Rt;a++)i.appendChild(Sf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(se(n),!Rn&&Uo.length<Sa){const o=document.createElement("div");o.className="k-pegs",_A(o),n.appendChild(o)}L("kokBtn").disabled=Rn||zn.includes(null)||zn.length!==Rt}function BZ(){const e=L("kpalette");se(e);for(let t=0;t<$i;t++){const n=I0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=h7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>g7(t)),e.appendChild(o)}}function OA(){for(let e=0;e<Rt;e++)if(zn[e]==null)return e;return-1}function g7(e){if(Rn||e>=$i||((Sn<0||Sn>=Rt)&&(Sn=OA()),Sn<0))return;zn[Sn]=e;const t=OA();t>=0&&(Sn=t),Ld()}function UA(){if(!Rn){if(zn[Sn]!=null)zn[Sn]=null;else for(let e=Sn-1;e>=0;e--)if(zn[e]!=null){zn[e]=null,Sn=e;break}Ld()}}function NA(){if(Rn||zn.includes(null))return;const e=zn.map(o=>o),t=SZ(e);Uo.push({g:e,fb:t});const n=t.ex===Rt;zn=new Array(Rt).fill(null),Sn=0,(n||Uo.length>=Sa)&&wM(n),Ld()}function y7(){const e=Bt?p7[Math.min(4,Math.max(0,Y.level-1))]:m7[pp];Rt=e.len,$i=e.colors,Sa=e.tries,wb=e.repeats,!Bt&&mp>0&&(Sa=Math.max(7,Sa-mp)),gp=EZ(),Uo=[],zn=new Array(Rt).fill(null),Sn=0,Rn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(se(t),!Bt){const n=document.createElement("b");n.textContent=String(Rt);const o=document.createElement("b");o.textContent=String($i),t.append(n," cases · ",o,wb?" couleurs · répétitions":" couleurs · sans répétition")}BZ(),Ld(),Om.start(Bt)}function wM(e){Om.stop(),Rn=!0,Y.signaler(e?"manche-gagnee":"manche-ratee",null,$t),e&&xt.mesurer("code",Uo.length),Bt||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(Uo.length-1)*120):0;e?(o0++,t*=Bt?1:ji(o0)):o0=0,Gl+=t,Ab();const n=Jo("#code .g-hud");if(e?sc({scoreEl:L("kHudTotal"),scoreValue:Gl,gain:t,host:n,combo:Bt?0:o0,perfect:!0}):rc(n),Bt){Pa=e,ps=!0,MM(),AM();return}L("kverdict").textContent=e?`résolu en ${Uo.length} essai${Uo.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");se(o);for(const s of gp)o.appendChild(Sf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(yp--,Ab()),e&&(pp<m7.length-1?pp++:mp++),yp<=0&&(ps=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function AM(){Om.stop(),Bt||L("kresult").classList.remove("show"),nc("kOver",Pa),Bt?(Y.report(Pa),L("kOverScore").textContent=`${Pa?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${Gl} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function b7(){Bt=Y.active,Pa=!1,pp=0,mp=0,Gl=0,yp=3,ps=!1,_m=!0,o0=0,L("kPlayArea").classList.toggle("kdefi",Bt),L("kOver").classList.remove("show"),Md(Jo("#code .g-hud"),0),MM(),Ab(),y7()}function x7(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",b7(),L("kTotalWrap").style.display=Bt?"none":""}function RZ(){_m=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function FZ(){_m=!1,Rn=!0,Om.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let QA=!1;function $Z(){QA||(QA=!0,L("keraseBtn").addEventListener("click",UA),L("kokBtn").addEventListener("click",NA),L("knextBtn").addEventListener("click",()=>{ps?AM():y7()}),ic("kOverAgain",b7),L("kGoBtn").addEventListener("click",x7),er(e=>!_m||Rn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=$i?(g7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),UA(),!0):e.key==="Enter"?(NA(),!0):!1,{section:"code"}))}function IZ(){!Bt||Rn||ps||wM(!1)}function qZ(){!Bt||Rn||ps||wM(!0)}const _Z={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:RZ,stop:FZ,begin:x7,passer:IZ,reussir:qZ},OZ=["+","−","×","÷"],UZ=3,X2=["calcul","voles","symboles"],CM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],NZ=CM.length;function Um(e){return CM[v7(e)-1]}function v7(e){return Math.min(NZ,Math.max(1,Math.floor(e)||1))}function QZ(e,t="calcul"){const n=Um(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function jZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const M7=Math.max(...CM.map(e=>String(jZ(e)).length));function Fs(e,t){return ko(Math.min(e,t),Math.max(e,t))}function Cb(e,t){const n=Um(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Fs(o,n.addMax-o),s=Fs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Fs(Math.min(2*o,n.addMax),n.addMax),s=Fs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Fs(n.tableMin,n.tableMax),s=Fs(n.multMin,n.multMax);return ko(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Fs(n.tableMin,n.tableMax),s=Fs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function w7(){let e=[];return()=>(e.length===0&&(e=zt(OZ)),e.pop())}function GZ(e){return`${e.a} ${e.op} ${e.b}`}const zZ=400,VZ=200;function A7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const K2=e=>String(e).split("").map(Number);function JZ(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(A7(u,t,f)===d&&++o>1)return o}return o}function jA(e,t){const n=t.map((o,r)=>[e,r]);return zt(n).slice(0,Math.max(1,t.length-1))}function GA(e,t){const n=[K2(e.a),K2(e.b),K2(e.answer)],o=[jA(0,n[0]),jA(1,n[1])],r=zt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),JZ(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function WZ(e,t){const n=Um(e).trous;for(let o=0;o<zZ;o++){const r=o<VZ?n:ko(1,n),s=GA(Cb(e,t),r);if(s)return s}for(;;){const o=GA(Cb(e,t),1);if(o)return o}}function HZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const C7=["rond","triangle","carre","etoile"],zA=["+","−","×"],VA=999,YZ=400;function JA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=A7(n,o,t[e.symboles[r+1]])}),n}function XZ(e,t,n){const o=Array.from({length:e},()=>ko(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][ko(0,2)]];for(let b=1;b<e;b++){const M=ko(0,b-1),v=zA[ko(0,2)],A=ko(0,1)?[b,M]:[M,b],w=JA({symboles:A,ops:[v]},o);if(!(w>=1)||w>VA)return null;i.push({symboles:A,ops:[v],resultat:w})}const a=(b,M,v)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!v||A.ops[0]===v)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[ko(0,f.length-1)],p=zA.filter(b=>!a(d,h,b)),m=p[ko(0,p.length-1)],g={symboles:ko(0,1)?[d,h]:[h,d],ops:[m]},y=JA(g,o);return!(y>=0)||y>VA?null:{valeurs:o,formes:zt(C7).slice(0,e),indices:i,question:g,reponse:y}}function KZ(e){const t=Um(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,C7.length);r>=2;r--)for(let s=0;s<YZ;s++){const i=XZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const ZZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function eee(e){const t=o=>o.symboles.map((r,s)=>ZZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function tee(e,t,n){switch(e){case"calcul":{const o=Cb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=WZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=KZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function nee(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function kM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function oee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function ree(e){switch(e.epreuve){case"calcul":return GZ(e.calcul);case"voles":return HZ(e.voles);case"symboles":return eee(e.symboles)}}const see=" ";function Mr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Pf(e,t,n=!1){const o=Mr(e||see,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function k7(e,t,n){const o=n?Pf(e.reponse,n,!0):Pf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(L7)),o}const L7=M7,qu="http://www.w3.org/2000/svg";function E7(e){const t=document.createElementNS(qu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(qu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(qu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(qu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(qu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function S7(e){const t=Mr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function iee(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=S7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(Pf(String(a),n));else{const f=t[u];r.append(Pf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(Mr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Mr(" = ","co-op"))}),r}function WA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(E7(e.formes[o]));const s=t.ops[r];s&&n.append(Mr(s,"co-op"))}),n}function aee(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(WA(o,a),Mr("=","co-op"),Mr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(k7(e,t,n)),r.append(WA(o,o.question),Mr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(E7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function cee(e,t,n,o){switch(se(e),t.epreuve){case"calcul":{const r=t.calcul,s=S7(`${r.a}${r.b}`.length+6+L7);s.append(String(r.a),Mr(` ${r.op} `,"co-op"),String(r.b),Mr(" = ","co-op"),k7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(iee(t.voles,n,o));return;case"symboles":e.appendChild(aee(t,n,o))}}function lee(e,t,n){if(se(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Pf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const uee=120,HA=700,fee=75e3;let r0=0,jt=!1,Va=1,Nm=0,Tf=3,_t=!1,Ja=[],kb=0,nt=null,Ko=!1,Qm=null,Lb=0,P7=w7(),mr="",Eb=0,LM=0;const bp=new Set;function jm(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);return bp.add(n),n}function Ed(){for(const e of bp)clearTimeout(e);bp.clear(),vi=null,s0=null}const Gm=wd({duration:fee,onExpire:()=>{jt&&Sd(!1)}});function Df(){return L("co_frame")}function T7(){Df().classList.remove("on")}function EM(){if(!nt)return;const e=Df();cee(e,nt,mr,Qm),e.setAttribute("aria-label",ree(nt)),e.classList.add("on")}function D7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function B7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let vi=null,s0=null,R7=0,F7=0,SM=0;function $7(e,t=e){_t||(B7(e,!1,t>0?e/t:1),vi&&clearTimeout(vi),R7=t,F7=Date.now()+e,vi=jm(()=>{jt&&Sd(!1)},e))}function dee(){vi&&(clearTimeout(vi),SM=Math.max(0,F7-Date.now())),vi=null}const hee=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function pee(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");se(e);for(const t of hee){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Sb(t)),e.appendChild(n)}xp("")}function xp(e){mr=e,lee(L("co_entry"),jt?nt:null,e),nt&&Df().classList.contains("on")&&EM()}function Sb(e){if(!(!jt||Ko||!nt)){if(LM=performance.now(),e==="⏎"){kM(nt,mr)&&PM();return}if(e==="⌫")xp(mr.slice(0,-1));else if(mr.length<nee(nt,M7))xp(mr+e);else return;mee()}}function mee(){if(s0&&clearTimeout(s0),s0=null,!nt||!kM(nt,mr)){!vi&&!_t&&jt&&!Ko&&$7(Math.max(SM,1),R7);return}dee(),B7(HA,!0),s0=jm(PM,HA)}function PM(){!jt||Ko||!nt||Sd(oee(nt,mr))}function TM(e){L("co_ask").textContent=e}function gee(){const e=D("co_remain");if(!e)return;if(!_t){e.style.display="none";return}const t=Xa(Ja);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function DM(){Ms("co_lives",Tf,_t?$t:3),gee()}function I7(){if(!jt)return;Ed();const e=X2[_t?Math.min(Ja.length,X2.length-1):Lb%X2.length];Lb++;const t=tee(e??"calcul",Va,P7);nt=null,Ko=!1,Qm=null,T7(),TM(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),_t||D7(),jm(()=>yee(t),uee)}function yee(e){jt&&(nt=e,Eb=performance.now(),LM=Eb,SM=0,pee(),EM(),$7(QZ(Va,e.epreuve)))}function bee(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&nt&&(t.textContent=`${mr||"—"} → ${nt.reponse}`)}function Sd(e){if(!(!jt||Ko)){Ko=!0,Ed(),D7(),Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&xt.mesurer("compte",Math.round(LM-Eb)),nt&&(Qm=e?"juste":"faux",bee(e),EM());for(const t of Yn("#co_keys .co-key"))t.style.pointerEvents="none";if(TM(""),e){r0++;const t=Va*(_t?1:ji(r0));Nm+=t,_t||kb++,sc({gain:t,anchor:L("co_stage"),combo:r0,perfect:!0})}else r0=0,Tf--;_t&&Ja.push(e),DM(),_t||(Va=v7(1+Math.floor(kb/UZ))),jm(()=>{if(!jt)return;(_t?os(Ja)||Y.ecoule:Tf<=0)?xee():I7()},e?Bl:fs)}}function xee(){jt=!1,Gm.stop(),Ed(),_t||L("co_zone").classList.remove("show");const e=_t&&!Y.ecoule&&iu(Ja);nc("co_result",e),_t?(Y.report(e),L("co_finalScore").textContent=`${Ja.filter(Boolean).length} / ${_i}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${Nm}`,L("co_finalLevel").textContent=`Niveau ${Va}`),L("co_result").classList.add("show")}function q7(){T7(),se(Df()),Df().removeAttribute("aria-label"),TM(""),xp(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),se(L("co_keys"))}function Pb(){_t=Y.active,Ja=[],kb=0,Va=_t?Y.level:1,Nm=0,Tf=_t?$t:3,jt=!0,r0=0,nt=null,Ko=!1,Qm=null,Lb=0,P7=w7(),q7(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),DM(),Gm.start(_t),I7()}function vee(){jt=!1,Gm.stop(),Ed(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),q7(),Va=1,Nm=0,Tf=3,DM()}function Mee(){jt=!1,Gm.stop(),Ed(),L("co_result").classList.remove("show")}let YA=!1;function wee(){YA||(YA=!0,L("co_goBtn").addEventListener("click",Pb),ic("co_againBtn",Pb),er(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):jt&&!Ko&&nt&&kM(nt,mr)?(e.preventDefault(),PM(),!0):!1:!jt||Ko||!nt?!1:e.key==="Backspace"?(e.preventDefault(),Sb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Sb(e.key),!0):!1,{section:"compte"}))}function Aee(){!jt||Ko||!nt||Sd(!1)}function Cee(){!jt||Ko||!nt||Sd(!0)}const kee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:vee,stop:Mee,begin:Pb,passer:Aee,reussir:Cee},Lee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Eee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,See=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Pee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Tee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Dee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Bee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Ree=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Fee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,$ee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Iee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,qee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",_ee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,Oee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Uee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Nee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Qee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",jee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,Gee=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,zee=""+new URL("per-C3XGuirF.svg",import.meta.url).href,Vee=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Jee=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,Wee=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,Hee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Yee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Xee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Kee=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Zee=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,ete=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,tte=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,nte=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,ote=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,rte=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,ste=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,ite=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,ate=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,cte=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,lte=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,ute=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,fte=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,dte=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,hte=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,pte=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,mte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,gte=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,yte=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,bte=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,xte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,vte=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Mte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,wte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Ate=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Cte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,kte=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Lte=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Ete=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Ste=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Pte=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Tte=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Dte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Bte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Rte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Fte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,$te=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Ite=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,qte=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,_te=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,Ote=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Ute=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Nte=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Qte=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,jte=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Gte=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,zte=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Vte=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Jte=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Wte=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Hte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Yte=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Xte=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Kte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Zte=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,ene=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,tne=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,nne=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,one=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,rne=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,sne=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,ine=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,ane=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,cne=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,lne=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,une=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,fne=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,dne=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,hne=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,pne=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,mne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,gne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,yne=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,bne=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,xne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,vne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Mne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,wne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Ane=Object.assign({"../assets/constellations/and.svg":Lee,"../assets/constellations/aql.svg":Eee,"../assets/constellations/aur.svg":See,"../assets/constellations/boo.svg":Pee,"../assets/constellations/cas.svg":Tee,"../assets/constellations/cep.svg":Dee,"../assets/constellations/cma.svg":Bee,"../assets/constellations/crb.svg":Ree,"../assets/constellations/cru.svg":Fee,"../assets/constellations/crv.svg":$ee,"../assets/constellations/cyg.svg":Iee,"../assets/constellations/del.svg":qee,"../assets/constellations/dra.svg":_ee,"../assets/constellations/gem.svg":Oee,"../assets/constellations/her.svg":Uee,"../assets/constellations/leo.svg":Nee,"../assets/constellations/lyr.svg":Qee,"../assets/constellations/ori.svg":jee,"../assets/constellations/peg.svg":Gee,"../assets/constellations/per.svg":zee,"../assets/constellations/sco.svg":Vee,"../assets/constellations/sgr.svg":Jee,"../assets/constellations/tau.svg":Wee,"../assets/constellations/uma.svg":Hee,"../assets/constellations/umi.svg":Yee,"../assets/monuments/aboussimbel.webp":Xee,"../assets/monuments/alhambra.webp":Kee,"../assets/monuments/angkor.webp":Zee,"../assets/monuments/arc.webp":ete,"../assets/monuments/basile.webp":tte,"../assets/monuments/bigben.webp":nte,"../assets/monuments/borobudur.webp":ote,"../assets/monuments/brandebourg.webp":rte,"../assets/monuments/carcassonne.webp":ste,"../assets/monuments/chambord.webp":ite,"../assets/monuments/chichen.webp":ate,"../assets/monuments/citeinterdite.webp":cte,"../assets/monuments/colisee.webp":lte,"../assets/monuments/djenne.webp":ute,"../assets/monuments/eiffel.webp":fte,"../assets/monuments/gizeh.webp":dte,"../assets/monuments/goldengate.webp":hte,"../assets/monuments/himeji.webp":pte,"../assets/monuments/liberte.webp":mte,"../assets/monuments/machupicchu.webp":gte,"../assets/monuments/moais.webp":yte,"../assets/monuments/msm.webp":bte,"../assets/monuments/muraille.webp":xte,"../assets/monuments/neuschwanstein.webp":vte,"../assets/monuments/notredame.webp":Mte,"../assets/monuments/pantheon.webp":wte,"../assets/monuments/parthenon.webp":Ate,"../assets/monuments/persepolis.webp":Cte,"../assets/monuments/petra.webp":kte,"../assets/monuments/pise.webp":Lte,"../assets/monuments/pontcharles.webp":Ete,"../assets/monuments/pontdugard.webp":Ste,"../assets/monuments/potala.webp":Pte,"../assets/monuments/sagrada.webp":Tte,"../assets/monuments/saintesophie.webp":Dte,"../assets/monuments/shwedagon.webp":Bte,"../assets/monuments/stonehenge.webp":Rte,"../assets/monuments/tajmahal.webp":Fte,"../assets/monuments/templeduciel.webp":$te,"../assets/monuments/towerbridge.webp":Ite,"../assets/portraits/bach.webp":qte,"../assets/portraits/balzac.webp":_te,"../assets/portraits/baudelaire.webp":Ote,"../assets/portraits/beethoven.webp":Ute,"../assets/portraits/berlioz.webp":Nte,"../assets/portraits/bernhardt.webp":Qte,"../assets/portraits/catherine2.webp":jte,"../assets/portraits/chopin.webp":Gte,"../assets/portraits/curie.webp":zte,"../assets/portraits/darwin.webp":Vte,"../assets/portraits/dumas.webp":Jte,"../assets/portraits/eiffel.webp":Wte,"../assets/portraits/einstein.webp":Hte,"../assets/portraits/elisabeth1.webp":Yte,"../assets/portraits/freud.webp":Xte,"../assets/portraits/galilee.webp":Kte,"../assets/portraits/hugo.webp":Zte,"../assets/portraits/lavoisier.webp":ene,"../assets/portraits/lincoln.webp":tne,"../assets/portraits/liszt.webp":nne,"../assets/portraits/louis14.webp":one,"../assets/portraits/lovelace.webp":rne,"../assets/portraits/marie-antoinette.webp":sne,"../assets/portraits/marx.webp":ine,"../assets/portraits/mendeleiev.webp":ane,"../assets/portraits/mozart.webp":cne,"../assets/portraits/napoleon.webp":lne,"../assets/portraits/newton.webp":une,"../assets/portraits/nightingale.webp":fne,"../assets/portraits/pasteur.webp":dne,"../assets/portraits/rembrandt.webp":hne,"../assets/portraits/rousseau.webp":pne,"../assets/portraits/sand.webp":mne,"../assets/portraits/shakespeare.webp":gne,"../assets/portraits/sissi.webp":yne,"../assets/portraits/tesla.webp":bne,"../assets/portraits/tolstoi.webp":xne,"../assets/portraits/van-gogh.webp":vne,"../assets/portraits/verne.webp":Mne,"../assets/portraits/voltaire.webp":wne}),Cne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},kne=(()=>{const e={};for(const[t,n]of Object.entries(Ane)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Lne(e){const t=Cne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Ene(e){const t=Lne(e);return t?kne[t]??null:null}function Sne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const _7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Pne(e,t,n=_7){const o=Tne(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return t1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return t1("pansophie",a.length?a:i,c=>c.id)}function Tne(){const e=new URLSearchParams(location.search).get("famille");return _7.find(t=>t.famille===e)?.famille??null}function Dne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor($e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Bne=3,Rne=5,Fne=45e3;let Ls=!1,Dn=!1,zl=1,Pd=3,BM=0,i0=0,Vl=[],Tb=0,Jl=null,Wa=!1,Db=null,O7=0;const vp=new Set;function $ne(e,t){const n=setTimeout(()=>{vp.delete(n),e()},t);vp.add(n)}function Td(){for(const e of vp)clearTimeout(e);vp.clear()}const yu=wd({duration:Fne,onExpire:()=>{Ls&&!Wa&&Dd(null)}});function Ine(){const e=L("pa_remain");if(!Dn){e.style.display="none";return}const t=Xa(Vl);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function RM(){Ms("pa_lives",Pd,Dn?$t:3),Ine()}function FM(){return Yn("#pa_props .pa-prop")}function U7(e){const t=e?Ene(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Sne(e.famille)}function N7(){if(!Ls)return;Td();const e=Pne(zl,Db);Jl=e,Db=e.famille,Wa=!1,L("pa_question").textContent=e.question,U7(e);const t=L("pa_props");se(t),Dne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Dd(r)),t.append(r)}),O7=performance.now(),yu.resume()}function Dd(e){if(!Ls||Wa||!Jl)return;Wa=!0,yu.pause();const t=Jl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of FM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(Y.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&xt.mesurer("pansophie",Math.round(performance.now()-O7)),n){i0++;const r=zl*(Dn?1:ji(i0));BM+=r,Dn||Tb++,sc({gain:r,anchor:L("pa_lecture"),combo:i0,perfect:!0})}else i0=0,Pd--;Dn&&Vl.push(n),RM(),Dn||(zl=Math.min(Rne,1+Math.floor(Tb/Bne))),$ne(qne,n?Bl:fs)}function qne(){if(!Ls||!Wa)return;(Dn?os(Vl)||Y.ecoule:Pd<=0)?_ne():N7()}function _ne(){Ls=!1,yu.stop(),Td();const e=Dn&&!Y.ecoule&&iu(Vl);nc("pa_result",e),Dn?(Y.report(e),L("pa_finalScore").textContent=`${Vl.filter(Boolean).length} / ${_i}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${BM}`,L("pa_finalLevel").textContent=`Niveau ${zl}`),L("pa_result").classList.add("show")}function Q7(){L("pa_question").textContent="",se(L("pa_props")),U7(null)}function Bb(){Td(),Dn=Y.active,zl=Dn?Y.level:1,Pd=Dn?$t:3,BM=0,i0=0,Vl=[],Tb=0,Jl=null,Wa=!1,Db=null,Ls=!0,Q7(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),RM(),yu.start(Dn),N7()}function One(){Ls=!1,yu.stop(),Td(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),Q7(),zl=1,Pd=3,Dn=!1,RM()}function Une(){Ls=!1,yu.stop(),Td(),L("pa_result").classList.remove("show")}function Nne(){Dd(null)}function Qne(){if(!Jl)return;const e=FM().find(t=>t.textContent===Jl?.bonne)??null;e&&Dd(e)}let XA=!1;function jne(){XA||(XA=!0,L("pa_goBtn").addEventListener("click",Bb),ic("pa_againBtn",Bb),er(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!Ls||Wa||!/^[1-4]$/.test(e.key))return!1;const t=FM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Dd(t),!0):!1},{section:"pansophie"}))}const Gne={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:One,stop:Une,begin:Bb,passer:Nne,reussir:Qne},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},zne=-Math.SQRT1_2,Vne=-Math.SQRT1_2,a0=we.vitesse*we.duree+1;function Jne(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<a0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,v=b*a+M*c,A=b*b+M*M-e.R*e.R;if(v<0&&A>-.001){const w=v*v-A;if(w>0){const k=-v-Math.sqrt(w);k>1e-6&&k<g&&(g=k,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=a0){g=a0-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(a0);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*w+c*k;a-=2*E*w,c-=2*E*k,u.coups.push({s:f,ang:Math.atan2(k,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function j7(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Jne(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Wne(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function G7(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function z7(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function V7(e,t){const n=G7(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of z7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>a0)continue;const u=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(u<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Hne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of V7(e,t)){for(let m=0;m<r;m++)c[m]=Wne(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let v=f*Math.pow(i,Math.min(y.b,b.b));v*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*zne+y.uy*Vne;if(v*=1-we.reflets*.5*A,A>.15){const w=we.filet;n(!0,d*.9,Math.min(1,we.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,v,y.x,y.y,b.x,b.y)}}}function Yne(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of V7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function Xne(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Kne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/we.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,k,E,C,T)=>{h[w]=k-t/2,p[w]=E-t/2,m[w]=C,g[w]=T},b=(w,k,E,C)=>y(w,k+s*Math.cos(C),E+s*Math.sin(C),-Math.cos(C),-Math.sin(C)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let k=w*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(w,s+k,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+k/s):E===2?y(w,o,s+k,-1,0):E===3?b(w,o-s,r-s,k/s):E===4?y(w,o-s-k,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+k/s):E===6?y(w,0,r-s-k,1,0):b(w,s,s,Math.PI+k/s)}const v=(w,k,E)=>w<s?-c*(s-w)/s:w>k-s?E+c*(w-(k-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const k=w.x+t/2,E=w.y+t/2,C=w.cote===0?v(k,o,i):w.cote===1?i+c+v(E,r,a):w.cote===2?i+a+2*c+v(o-k,o,i):2*i+a+3*c+v(r-E,r,a);return(Math.round(C/u*f)%f+f)%f}}}const _u=1e3/240;function Zne(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/_u),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of z7(e))if(Number.isFinite(w.delai))for(let k=0;k<w.nb;k++){const E=w.amp0*Math.pow(we.decroit,k),C=w.delai+k*w.ecart;for(const T of e.rais)for(const S of T.bords){const P=C+S.s/we.vitesse;if(P>=we.duree)break;const $=Math.round(P/_u)*o,R=t.indice(S),F=E*G7(P)*Math.pow(a,S.b);for(let I=-u;I<=u;I++){const B=$+(R+I+o)%o;i[B]=i[B]+F*f[I+u]}}}const d=_u/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,v=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let S=0;S<o;S++){const P=y[S],$=(y[(S+o-1)%o]-2*P+y[(S+1)%o])/(r*r);b[S]=(2*P-g[S]*(1-m)+d*d*(h*$-p*p*P))/(1+m)+i[(w-1)*o+S]*d}const k=Math.min(1,Math.max(0,(we.duree-w*_u)/n.fin)),E=k*k*(3-2*k),C=w%2===0;for(let S=0;S<o;S++){const P=b[S]*E;Math.abs(P)>A&&(A=Math.abs(P)),C&&(v[w/2*o+S]=P)}const T=g;g=y,y=b,b=T}for(let w=0;w<v.length;w++)v[w]=v[w]/A*n.creux;return{n:o,pas:_u*2,lignes:M,table:v}}function eoe(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let q0=0,jh=!1;function J7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function $M(){jh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function W7(){q0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(q0),q0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),$M()}function H7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let lh=null;function Y7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(lh?.cle===i)return lh;const a=Kne(e,r,s);return lh={cle:i,contour:a,ondulation:Zne(n??j7(e),a)},lh}function toe(){if(J7())return;const e=H7();e&&Y7(e.scene,e.cadre)}function noe(){if(W7(),J7())return!1;const e=H7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=j7(e.scene),{contour:p,ondulation:m}=Y7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,v=getComputedStyle(o),A=v.borderTopColor,w=parseFloat(v.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),jh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const C=()=>{d.beginPath();for(let R=0;R<p.n;R++){const F=g[R],I=p.x[R]+p.nx[R]*F,B=p.y[R]+p.ny[R]*F;R===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},T=new Map,S=(R,F,I,B,U,O,V)=>{if(I<.004)return;const H=Math.min(1,Math.round(I*48)/48);if(H<=0)return;const te=`${R?1:0}|${F.toFixed(2)}|${H}`;let ie=T.get(te);ie||(ie={papier:R,w:F,a:H,pts:[]},T.set(te,ie)),ie.pts.push(B,U,O,V)},P=performance.now(),$=()=>{const R=performance.now()-P;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),R>=we.duree){q0=0,n.classList.remove("sur-echo"),$M();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),jh&&(eoe(m,R,g),C(),d.clip()),T.clear(),Hne(h,R,S),d.lineCap="butt",d.lineJoin="round";for(const te of T.values()){d.strokeStyle=te.papier?pn(k,te.a):pn(b,te.a),d.lineWidth=te.w,d.beginPath();const ie=te.pts;let ve=NaN,Q=NaN;for(let j=0;j<ie.length;j+=4)(ie[j]!==ve||ie[j+1]!==Q)&&d.moveTo(ie[j],ie[j+1]),ve=ie[j+2],Q=ie[j+3],d.lineTo(ve,Q);d.stroke()}d.restore(),jh&&(C(),d.strokeStyle=pn(A,1),d.lineWidth=w,d.stroke());const F=n.getBoundingClientRect(),I=F.width/s.width||1,B=(F.left+F.width/2-r.left)*c-u,U=(F.top+F.height/2-r.top)*c-f,O=(F.width-M*I)/2*c,V=Yne(h,R),H=we.contour;d.beginPath();for(let te=0;te<=H;te++){const ie=-Math.PI+2*Math.PI*te/H,ve=O-Xne(V,ie)*I;te===0?d.moveTo(B+ve*Math.cos(ie),U+ve*Math.sin(ie)):d.lineTo(B+ve*Math.cos(ie),U+ve*Math.sin(ie))}d.closePath(),d.strokeStyle=pn(b,1),d.lineWidth=M*I*c,d.stroke(),q0=requestAnimationFrame($)};return $(),!0}const ooe=[[2e3,3200],[3400,5e3],[5200,6800]],KA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Mp="A",ms=0,wr="idle";function Er(e){wr=e,L("pstage").dataset.phase=e}let ZA=0,Wl=3,ts=0,Ot=!1,c0=1,Zi=0,Gh=0,Ha=[],Rb=[];const wp=new Set;function IM(e,t){const n=setTimeout(()=>{wp.delete(n),e()},t);wp.add(n)}let zh=null;function X7(e,t){qM(),zh=setInterval(e,t)}function qM(){zh!==null&&(clearInterval(zh),zh=null)}function Es(){for(const e of wp)clearTimeout(e);wp.clear(),qM()}function roe(){if(Ot){const e=KA[Y.level-1]??KA[0],t=Rb[Math.min(Rb.length-1,ts)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ts<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ts<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function soe(){const e=D("pRemain");if(!e)return;if(!Ot){e.style.display="none",e.textContent="";return}const t=Xa(Ha);e.textContent=Ka(t),e.style.display="",Y.showDiamonds(t)}function _M(){L("pHudRounds").textContent=String(ts);const e=D("pHudRoundsWrap");e&&(e.style.display=Ot?"none":""),Ms("pLives",Wl,Ot?$t:3),soe()}function K7(){noe()||Da(L("pwave"),"go")}function ioe(){Da(L("psquare"),"pulse")}function yl(e){return(e/1e3).toFixed(2).replace(".",",")}function OM(){Es(),Er("countdown");const e=roe();Mp=e.blind?"B":"A",c0=e.mul,Zi=e.tol,ms=e.lo+Math.floor($e()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Ot?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),X7(()=>{t--,t>=1?(L("pnum").textContent=String(t),toe()):(qM(),aoe())},Ot?1e3:760)}function aoe(){Er("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Mp==="A"?yl(0):"",K7();const e=Date.now();Mp==="A"&&X7(()=>{const t=Date.now()-e;t<ms&&(L("pnum").textContent=yl(t))},40),IM(coe,ms)}function coe(){Es(),Er("wait"),Mp==="A"&&(L("pnum").textContent=yl(ms)),ioe(),IM(()=>{L("pnum").textContent="",Er("ready")},600)}function e6(){if(wr==="ready")Er("running"),L("pnum").textContent="",K7(),ZA=Date.now();else if(wr==="running")Er("result"),UM(Date.now()-ZA);else return!1;return!0}function loe(e,t){const n=L("prows");se(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function uoe(e,t,n,o){const r=L("prows");se(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${yl(ms)} s · toi ${yl(n)} s · écart ${i}${yl(Math.abs(o))} s${a}`,r.append(s,c)}function UM(e){Es();const t=e-ms,n=Math.abs(t)/ms;let o,r="";if(Zi>0){const i=Math.abs(t);i<=Zi*.2?(o="Parfait",r="good"):i<=Zi*.4?(o="Excellent",r="good"):i<=Zi*.7?o="Bien":i<=Zi?o="Presque":o="Loin"}else n<=.04*c0?(o="Parfait",r="good"):n<=.08*c0?(o="Excellent",r="good"):n<=.15*c0?o="Bien":n<=.25*c0?o="Presque":o="Loin";ts++;const s=o!=="Loin";if(Y.signaler(s?"manche-gagnee":"manche-ratee"),s&&xt.mesurer("parfait",Math.abs(t)),s?(Gh++,sc({scoreEl:L("pHudRounds"),scoreValue:ts,host:L("pHud"),combo:Ot?0:Gh,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(Gh=0,Wl--,rc(L("pHud"))),Ot&&Ha.push(s),_M(),Ot){const i=Zi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));loe(s,a)}else uoe(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Ot){IM(()=>{os(Ha)?Z7():OM()},fs);return}L("pnextBtn").textContent=Wl<=0?"Voir le score":"Suivant"}function Z7(){Es(),$M(),Ot||L("presult").classList.remove("show");const e=Ot&&iu(Ha);nc("pOver",e),Ot?(Y.report(e),L("pOverScore").textContent=`${Ha.filter(Boolean).length} / ${_i}`):L("pOverScore").textContent=`${ts} instants saisis`,L("pOver").classList.add("show")}function foe(){Es(),Er("idle"),Wl=3,ts=0,Ha=[],_M(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function doe(){Es(),W7(),Er("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function Fb(){Ot=Y.active,Ha=[],Wl=Ot?$t:3,ts=0,Gh=0,Rb=zt(ooe),L("parfait").classList.toggle("pdefi",Ot),_M(),OM()}let t6=!1;function hoe(){t6||(t6=!0,L("pgoBtn").addEventListener("click",Fb),L("pnextBtn").addEventListener("click",()=>{Wl<=0?Z7():OM()}),ic("pOverAgain",()=>{L("pOver").classList.remove("show"),Fb()}),Jo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||e6()&&e.preventDefault()}),er(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||wr!=="ready"&&wr!=="running"?!1:(e.preventDefault(),e6(),!0),{section:"parfait",allowWhileTyping:!0}),cx(()=>{wr!=="idle"&&Es()}))}function poe(){!Ot||wr==="idle"||wr==="result"||(Es(),Er("result"),UM(ms*3))}function moe(){!Ot||wr==="idle"||wr==="result"||(Es(),Er("result"),UM(ms))}const goe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:foe,stop:doe,begin:Fb,passer:poe,reussir:moe},yoe=.995,$b=e=>parseFloat(e)||0;function Ap(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Ap(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Ap(n,t))}return t}function boe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+$b(t.borderTopWidth),{bas:o}=Ap(e,{haut:1/0,bas:n});return o>n?o-n+$b(t.paddingBottom):0}function xoe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?$b(getComputedStyle(n).paddingBottom):0)}function voe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Ap(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Moe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=xoe(e),o=boe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=yoe)return;const s=Math.round(voe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let n6=!1;function woe(){if(n6)return;n6=!0;const e=Yn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Moe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||YX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Ln={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Wi=1/240,o6=.25,Aoe=12;class eT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Ln.longueur*o/Ln.segments;this.reprendre(Array.from({length:Ln.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>o6&&(this.t=t-o6);this.t+Wi<=t;)this.t+=Wi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Ln.segments,i=Ln.longueur*n/s,a=Math.max(0,1-Ln.air*Wi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Ln.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Wi*Wi,f.y+=h+Ln.poids*n*Wi*Wi}for(let u=0;u<Aoe;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const $s=e=>Math.round(e*100)/100;function tT(e){if(e.length<2)return"";const t=e;let n=`M${$s(t[0].x)} ${$s(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${$s(t[r].x)} ${$s(t[r].y)} ${$s(s.x)} ${$s(s.y)}`}const o=t[t.length-1];return`${n}L${$s(o.x)} ${$s(o.y)}`}function Coe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Ln.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(tT(t))),e.beginPath(),e.arc(r.x,r.y,Ln.epais*Ln.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Yc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Vh={tenu:0,souplesse:.5,suit:1.4},l0=[12,18.5],koe=12-2.6,ro={trait:1,tranche:.7,ecrit:.6},Cp=new WeakSet,Ib=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Cp.add(n),n},uh=([e,t])=>[24-e,t],NM=e=>{const t=[uh(e[0]),uh(e[1]),uh(e[2]),uh(e[3])];return Cp.has(e)&&Cp.add(t),t},Loe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],r6=[Loe,Ib([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Ib([12,20.8],[12,16.2])],s6=[Ib([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],kp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],i6=[NM(kp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Eoe=[[12,20.8],[12,22.4]],Soe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],nT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Poe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},oT=e=>e*e*(3-2*e),a6=e=>Math.max(0,Math.min(1,e));function Z2(e,t){const n=[];for(const o of e){const r=Cp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(nT(o,s/r))}return t&&n.pop(),n}function rT(e){const t=a6(Math.abs(e-l0[0])/koe);return oT(a6((t-Vh.tenu)/(1-Vh.tenu)))**Vh.souplesse}function sT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-l0[0],s=t-l0[1],i=Math.cos(o),a=Math.sin(o);return[l0[0]+r*i-s*a,l0[1]+r*a+s*i]}const eg=(e,t)=>sT(e,t*rT(e[0]));function Toe(){const e=kp[0],t=e[3],n=Poe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Yc.descente];return[r,[r[0],r[1]+Yc.galbeCol],[t[0]+n[0]/o*Yc.galbeEcrit,t[1]+n[1]/o*Yc.galbeEcrit],t]}const iT=Toe(),Doe=NM(iT);function c6(e,t){const n=t*rT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(sT(nT(e,s),n*s**Vh.suit))}return o}function aT(e,t){const n=(c,u,f=!1)=>({pts:Z2(c,f).map(d=>eg(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:Z2(c.map(NM),f).map(d=>eg(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:Z2([c],!1).map(f=>eg(f,-t)),k:u,ferme:!1}),s=[n(r6,ro.trait,!0),o(r6,ro.trait,!0),...s6.map(c=>n([c],ro.tranche)),...s6.map(c=>o([c],ro.tranche)),...kp.slice(1).map(c=>n([c],ro.ecrit)),...i6.slice(1).map(c=>r(c,ro.ecrit))],i=c6(iT,e),a=c6(Doe,-t);return{pages:s,ecrits:[n([kp[0]],ro.ecrit),r(i6[0],ro.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function cT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*oT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const l6=e=>Math.round(e*1e3)/1e3;function Jr(e,t=!1){return"M"+e.map(n=>`${l6(n[0])} ${l6(n[1])}`).join("L")+(t?"Z":"")}const _r={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},u6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],f6=1.5*24/_r.taille,d6=[12,22.4],Boe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Roe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function h6(e,t=!1){const n={dy:0,aile:0,reflets:u6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/_r.soufflePeriode)*Roe(0,.8,e);n.dy=-3*o,n.aile=_r.pages*o;const r=e-_r.premierReflet;if(r>=0){const s=r%_r.periode;u6.forEach((i,a)=>{const c=(s-a*_r.refletEcart)/_r.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Boe(c)*(i.a-i.de),long:_r.refletLong*i.l})})}return n}let qb=!1,p6=0,fh=!1;const dh=new eT;let Jh=null;function Foe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/_r.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),$oe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let m6=0;function $oe(e,t){if(t===m6)return;m6=t;const n=aT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Jr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Jr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Jr(cT(i,f6,f6*ro.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Jr(n.gomme,!0))}function Ioe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:d6[0]+a.x*o,y:d6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",tT(r)),s?.setAttribute("stroke-width",String(Ln.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Ln.epais*Ln.noeud*o))}function qoe(e){Jh=e}function _oe(e,t){if(e&&!qb&&(p6=t,fh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Jh&&!fh?dh.reprendre(Jh,{x:0,y:0},0):dh.pendre({x:0,y:0},0),Jh=null),qb=e,!e)return;const n=(t-p6)/1e3;Foe(h6(n,fh)),fh||dh.avancer(n,o=>({x:0,y:h6(o).dy})),Ioe(dh.points())}function Ooe(){qb=!1}const zo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},lT="http://www.w3.org/2000/svg",Uoe="retour",Ou="RETOUR",Ya=11,g6=1.3,Noe=.2*11,Qoe=[3.7,13,22.1,32.1,42.5,52.5],joe=56.2,uT=e=>e*e*(3-2*e),y6=e=>1-(1-e)**3,Xc=e=>Math.max(0,Math.min(1,e)),_b=e=>e*Math.PI/180;function Goe(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function zoe(){return Math.min(zo.largeur,zo.largeur*(1-Math.cos(_b(zo.ouverture))))}function b6(e,t){const n=zo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ya+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*zoe(),vy:a+n.fuiteY*n.hauteur}}function Voe(e,t){const n=zo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ya};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ya};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Joe(e,t,n,o){const r=zo;if(o<0)return{x:e.lettres[t],y:Ya,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Xc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-uT(Xc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function u0(e){return{angle:zo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ya,sx:1,sy:1,opacite:1,dedans:!1}))}}function fT(e){return Math.max(...e.map((t,n)=>n*zo.decalage+t.duree))}function Woe(e){const t=zo;return fT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Hoe(e,t,n){const o=zo,r=fT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return u0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Joe(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ya,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Xc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Xc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Xc((n-a)/o.reouverture);return{angle:o.ouverture*y6(u),lettres:e.lettres.map(f=>({x:f,y:Ya-o.revient*(1-y6(u)),sx:1,sy:1,opacite:uT(Xc(u*1.4-.25)),dedans:!1}))}}function wo(e,t){const n=document.createElementNS(lT,e);return n.setAttribute("class",t),n}function Is(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Yoe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Xoe(e){const t=zo;se(e),e.setAttribute("aria-label",Uoe);const n=document.createElementNS(lT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=wo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=wo("rect","");o.append(s);const i=wo("rect","porte-embrasure"),a=wo("g","porte-lettres"),c=wo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Ou].map(T=>{const S=wo("text","porte-lettre");return S.textContent=T,S}),f=wo("path","porte-trait"),d=wo("path","porte-trait"),h=wo("circle","porte-poignee"),p=wo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Qoe,g=joe;function y(){const T=wo("text","porte-lettre porte-mesure");n.append(T);const S=$=>(T.textContent=$,T.getComputedTextLength?.()??0),P=S(Ou);if(P>0){const $=Number.parseFloat(getComputedStyle(T).letterSpacing),R=Number.isFinite($)?$:Noe;g=P-R,m=[...Ou].map((F,I)=>S(Ou.slice(0,I))+(S(Ou[I])-R)/2)}T.remove()}let b=b6(g,m),M=[],v=0;function A(){b=b6(g,m),M=b.lettres.map((P,$)=>Voe(b,$)),v=Woe(M);const T=t.perspective*t.largeur*Math.sin(_b(t.ouverture)),S=b.yB+T+t.trait;Is(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*g6,height:S*g6})}function w(T){const{x0:S,xR:P,yT:$,yB:R}=b,F=_b(T.angle),I=P-t.largeur*Math.cos(F),B=t.perspective*t.largeur*Math.sin(F),U=Math.max(0,Math.min(I,P)-S);Is(i,{x:S,y:$,width:U,height:t.hauteur}),Is(s,{x:S-30,y:$-3,width:U+30,height:t.hauteur+6}),Is(d,{d:`M${P} ${$}L${P} ${R}L${I} ${R+B}L${I} ${$-B}Z`}),Is(f,{d:Goe(S,P,I,$,R)});const O=Math.abs(P-I)/t.largeur,V=.2,H=I+(P-I)*V,te=$-B*(1-V),ie=te+(R+B*(1-V)-te)*t.poigneeY,ve=O>=.2;Is(h,{cx:H,cy:ie,r:t.poigneeEpais*.75,opacity:ve?1:0}),Is(p,{x1:H,y1:ie,x2:H+(Math.sign(P-I)||1)*t.poignee*O,y2:ie,"stroke-width":t.poigneeEpais,opacity:ve?1:0}),u.forEach((Q,j)=>{const X=T.lettres[j],K=X.dedans?c:a;Q.parentNode!==K&&K.append(Q),Is(Q,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let k=0,E=!1;const C=Oi({step(){k+=1},draw(){const T=k*1e3/Xn-t.premier,S=T<0?-1:T%t.periode,P=S<0||S>=v;P&&E||(E=P,w(P?u0(b):Hoe(b,M,S)))}});return A(),w(u0(b)),{demarrer(){y(),A(),w(u0(b)),k=0,E=!0,!Yoe()&&!C.running&&C.start()},arreter(){C.stop(),w(u0(b))}}}const Lp="http://www.w3.org/2000/svg",Bf=" ",ns={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Koe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},f0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Mi=!1,Rf=null,Hl="pixele",Gs=null,ba="",QM=null,dT=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Uu(e,t,n){const o=document.createElementNS(Lp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Bn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Ii=(e,t,n)=>`${Bn(e)} ${e>1?n:t}`;function Ep(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Zoe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function ere(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const tre=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function nre(){const e=ue("div","carnet-vol"),t={duree:h0(mP),score:h0("zephyr"),distance:h0(pP)},n=xt.dernierVol;for(const[o,r]of Zoe){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?ere(a,s):o==="distance"?a.append(Bn(s),ue("small","","m")):a.textContent=Bn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ue("div",u?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?tre(c):o==="distance"?`${Bn(c)} m`:Bn(c);f.append(d,ue("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${Bf}: ${p}`)),i.append(f)}e.append(i)}return e}function ore(){const{n:e,nuls:t}=xt.vols;if(e===0)return null;const n=`sur${Bf}${Bn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Bn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function hT(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ba&&(ba="",Sp()),jM(e),L("carnetFermer").focus({preventScroll:!0})}),o}function pT(){const e=new Map(ar.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:xt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function rre(e){if(e==="pixele"){const t=pT().titres.length;return["films",t>0?Ii(t,"titre","titres"):"titres"]}if(e==="carte"){const t=xt.reconnus("carte").length;return["pays",t>0?Ii(t,"pays","pays"):"pays"]}return null}const sre=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function ire(){const e=ue("div","carnet-liste");for(const t of vl){const n=xt.niveaux(t),o=ue("div",t===Hl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",Gy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Hl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Gy[t]}, ${Ii(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=rre(t);a&&i.append(hT(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ue("i",sre(u)));o.append(i,c),o.addEventListener("click",()=>lre(t)),e.append(o)}return e}function are(e,t){const{haut:n,rayon:o,bord:r}=f0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*f0.pas],c=document.createElementNS(Lp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Uu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Uu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/f0.grains-.1}`}));else{const m=u.gagnes>0;c.append(Uu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Uu("circle","carnet-coeur",{cx:d,cy:h,r:f0.coeur}))}const p=Uu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function mT(){const e=D("carnetMontee");e&&(se(e),e.append(are(xt.niveaux(Hl),e.clientWidth||f0.largeur)))}const Nu=e=>`moy. ${Bn(e/1e3,1)}${Bf}s`,cre={pixele:Nu,memoire:Nu,carte:Nu,compte:Nu,pansophie:Nu,code:e=>`${Bn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Bf}${Bn(e/1e3,2)}${Bf}s`};function gT(){const e=L("carnetDetail");se(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of xt.niveaux(Hl)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",Ii(o.joues,"joué","joués")),ue("span","",Ii(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",cre[Hl](o.moyenne)))),n.append(r)}e.append(t,n),mT()}function lre(e){Hl=e;for(const t of Yn(".carnet-jeu",L(ns.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}gT()}function ure(){const e=L(ns.stats);se(e);const t=ue("div","carnet-sous-vol"),n=ore();n&&t.append(n),t.append(hT("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(nre(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(ire(),s),e.append(o,r),gT()}function fre(){const e=L(ns.films);se(e);const{titres:t,annees:n}=pT();if(t.length===0){Ep(e,"Aucun titre",` reconnu sur ${Bn(ar.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Ep(e,Ii(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Bn(ar.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function dre(e){const t=ZP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Lp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Lp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Sp(){const e=L(ns.pays);se(e);const t=new Set(xt.reconnus("carte")),n=Gs?Gs.filter(i=>t.has(i.fr)).length:t.size,o=Gs?` sur ${Bn(Gs.length)}`:"",r=n>0?Ep(e,Ii(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Ep(e,"Aucun pays",` reconnu${o}`);if(ba&&t.has(ba)&&r.append(` · ${ba}`),!Gs)return;const s=ue("div","carnet-pays carnet-corps");for(const i of Gs){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(dre(i)),a.addEventListener("click",()=>{ba=i.fr;const c=e.scrollTop;Sp(),e.scrollTop=c}),s.append(a)}e.append(s)}function hre(){const e=L(ns.jour);se(e);const t=ue("div","carnet-jour"),n=ui.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Bn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${Ii(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Pp(),ui.armer(),dT()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function jM(e,t=!0){const n=ns[e??"stats"],o=ns[Rf??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ns)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Rf=e,L("carnetTitre").textContent=Koe[e??"stats"]}}function x6(){const e=Rf;e&&(jM(null),L(ns.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function pre(){return Mi}function GM(e){_oe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function mre(){const e=D("carnet");Mi||!e||(Mi=!0,ba="",ure(),fre(),Sp(),hre(),Gs||KP().then(t=>{Gs=t,Mi&&Sp()},()=>{}),jM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),QM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Pp(e=!1){if(!Mi)return;Mi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),QM?.arreter(),Ooe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function gre(e){dT=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&mre()}),QM=Xoe(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{Rf?x6():Pp(!0)}),window.addEventListener("resize",()=>{Mi&&mT()}),er(n=>!Mi||n.key!=="Escape"?!1:(Rf?x6():Pp(!0),!0),{section:"home",priority:1})}const hh={fenetre:450,appui:120,lent:400};function v6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class yre{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>hh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/hh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-hh.fenetre&&r.t<=t-hh.appui);return o.length?v6(o):n.length?v6(n):null}}const Wh=3e3,yT=1.2,Ob=60,qs=20,Ur=.75,Ff=42*Ur,bT=23*Ur;function bre(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const xre=(()=>{const e=bre(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Wh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Ff/Ur;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Ur});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Ur});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Ur});else{const c=(25+e()*33)*Ur,u=(9+e()*9)*Ur;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function vre(e,t){return((e.x-t)%Wh+Wh)%Wh-Ob}function xT(e,t){const n=[];for(const o of xre){const r=vre(o,e);r<-Ob||r>t+Ob||n.push({...o,x:r})}return n}function M6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function w6(e,t,n,o){for(const r of xT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+bT;e.fillStyle=Ke;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Ff,i+c*a),e.lineTo(s+Ff/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=J,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")M6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Ur);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&M6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Mc=.5;class Mre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*qs)*Mc),u=Math.ceil((n+2*qs)*Mc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(Mc,0,0,Mc,qs*Mc,qs*Mc),a.globalAlpha=1,a.clearRect(-qs,-qs,t+2*qs,n+2*qs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),w6(a,n,t,o)):w6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ue=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Yl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Xl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},wre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function vT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const fo={descente:56,remontee:38,pose:40},Bd=(()=>{let e=0;const t={};for(const n of Object.keys(fo))t[n]=e,e+=fo[n];return t.fin=e,t})(),Are=Bd.fin,A6=440,C6=22,Cre=.82;function MT(e,t){const n=Bd,o=-t*Cre;if(e<n.remontee){const r=e/fo.descente;return A6+(o-A6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/fo.remontee;return o+(C6-o)*Xl(r)}if(e<n.fin){const r=(e-n.pose)/fo.pose;return C6*(1-Xl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function kre(e,t){const n=vT(),o=Bd;if(n.saut=MT(e,t),e<o.remontee){const r=e/fo.descente,s=Ue((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/fo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ue(r),n.sy=.96+.04*Ue(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/fo.pose,s=1-Ue(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Lre(e,t){const n=Bd,o=[],r=MT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ue(e/fo.descente*1.6):1-Ue((e-n.remontee)/fo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(fo.remontee+fo.pose);o.push([0,1/(1+Math.max(0,r)/70),Ue((s-.4)/.6)])}return o}const wc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Ere(e){const t=(e%400+400)%400;let n=0;for(;n+1<wc.length&&wc[n+1][0]<=t;)n++;const o=wc[(n+wc.length-1)%wc.length][1],[r,s]=wc[n],i=Ue((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function k6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Ub=170,wT=300,Hh=34;function Sre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(k6(e%197),k6(e%431-14)),peur:0,regard:Ere(e),rieur:!1};if(t&&e>=Ub){const r=(e-Ub)%wT;if(r<10){const s=Ue(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Hh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Hh+10){const s=Math.sin(Math.PI*(r-Hh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const An={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},zM=Math.PI/2;function Pre(e){return-zM*wre((e-An.rotation)/An.rotationDuree)}const Tre=!1;function AT(e,t){return 0}function Dre(e){const t=(n,o)=>({k:Yl(n/An.flecheTrace),alpha:1-Ue((n-o)/14)});if(e>=An.fleche&&e<An.flecheFin+14)return t(e-An.fleche,An.flecheFin-An.fleche);if(e>=An.rappel){const n=(e-An.rappel)%An.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function CT(e){return e===270||e===-90?1:-1}const ea={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function kT(e,t=Math.random){const n=()=>({tours:Math.min(ea.toursMax,Math.floor(t()*(ea.toursMax+1)))+.25,duree:Math.round(ea.dureeMin+t()*(ea.dureeMax-ea.dureeMin))});return{oiseau:{...n(),tours:ea.oiseau},lettres:Array.from({length:e},n)}}function Bre(e){return 1-(1-Math.max(0,Math.min(1,e)))**ea.freinage}function LT(e,t,n=.25){return t*n*4*zM*(1-Bre(e))}const ET={ecart:5};function Rre(e){return Math.max(0,...e.lettres.map((t,n)=>n*ET.ecart+t.duree))}function Fre(e,t,n,o){return LT((t-e*ET.ecart)/o.duree,n,o.tours)}const Nb=34;function $re(e,t,n){return(e+t*zM)*(1-Xl(n/Nb))}const Ire=34;function qre(e,t,n){if(!(n||!(t>=0&&t<Ire))){if(t<7){const o=Yl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Tp=60;function _re(e){return e===null||e<=0?1:1-2*Ue((e-10)/35)}function VM(e,t){return t.h>0?e.h/t.h:1}function Ore(e,t,n,o){const r=VM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of xT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Ff):d.x;f.push({t:"gate",x:i(p),w:Ff/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+bT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Ure(e,t){return yT/VM(e,t)}function Nre(e,t,n){const o=VM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Qre(e){return Xl(e/Tp)}function jre(e){return Ue((e-Tp*.4)/(Tp*.6))}const St={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function ST(){const e=St.touche-St.entre,t=St.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:St.entre,plane:St.entre+e*.38,freine:St.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const PT=(22.4-12)/24,Zn=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function tg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function ph(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function L6(e){const t=St.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+St.ecart+n:e.oiseau.gauche-St.ecart-n,a={x:e.cible.x+8*St.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Gre(e){return[[e.entre,St.battements],[e.plane-.06,St.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function zre(e){return[[e.entre,St.ailes],[e.plane-.06,St.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,St.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Vre(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Ac=1/240;class Jre{constructor(t){this.scene=t}horaire=ST();signature="";phases=[];parcours=[];longueurs=[];ficelle=new eT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+PT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Gre(n),r=Math.ceil((n.fin-n.entre)/Ac)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Ac;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*Zn(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Ac,a+=2*Math.PI*tg(o,g)*Ac}const u=i[Math.round((n.touche-n.entre)/Ac)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=L6(this.scene),d=[0];let h=ph(f,0);for(let m=1;m<=400;m++){const g=ph(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Ac;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=L6(o),i=St.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=ph(r,c);const d=ph(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=tg(zre(n),t);t>n.freine+.08&&t<n.touche&&(p=St.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=tg(Vre(n),t)+p*Math.sin(h);const g=i*26*Zn(n.touche-.02,n.touche+.06,t)*(1-Zn(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,v=1;if(a<1){const A=.18-.1*Zn(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-Zn(n.freine-.1,n.freine+.1,t)),b+=-13*Zn(n.freine-.06,n.freine+.2,t)*(1-Zn(n.touche-.1,n.touche,t));const w=Zn(n.plane-.05,n.plane+.15,t)*(1-Zn(n.freine-.15,n.freine,t))*Zn(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;u+=St.balance*Math.sin(k)*w,b+=7*Math.cos(k)*w,y+=5*Math.cos(k)*w,m-=5*Math.cos(k)*w}else{const A=(C,T)=>t>=C?T*Math.exp(-(t-C)/.08)*Math.cos((t-C)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);v=1-w,M=1+.6*w;const k=(C,T,S)=>t>=C?T*Math.exp(-(t-C)/.28)*Math.sin((t-C)*S):0;if(b=k(n.touche,-11*i,13)+k(n.reTouche,St.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const C=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*C*C*(3-2*C),f=o.cible.y-9*i*4*C*(1-C)}else u=o.cible.x,f=o.cible.y;const E=Zn(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),v=1+(v-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=Zn(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:b,ex:M,ey:v,aG:y,aD:m,fini:t>=n.fin}}}let E6=null;function Wre(){return typeof Path2D>"u"?null:(E6??=Soe.map(e=>new Path2D(e)),E6)}let Cc=null;function Hre(e){return Cc??=document.createElement("canvas"),(Cc.width!==e.width||Cc.height!==e.height)&&(Cc.width=e.width,Cc.height=e.height),Cc.getContext("2d")}function Yre(e,t,n,o,r){const s=Wre();if(!s||t.fini)return;const i=Hre(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+PT*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=aT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Jr(A.pts,A.ferme)));i.lineWidth=c*ro.tranche,i.stroke(new Path2D(Jr(Eoe))),i.globalCompositeOperation="destination-out";const v=new Path2D(Jr(M.gomme,!0));i.lineWidth=c+2*Yc.marge,i.fill(v),i.stroke(v),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*ro.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Jr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Jr(cT(A,c,c*ro.ecrit),!0)));e.translate(0,Yc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const io={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Xre='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Kre=44,TT=30,DT=34,BT=9;(io.texte.length-1)*BT+TT+DT;function Zre(e,t){return`${e.poids} ${t}px ${Xre}`}function RT(e,t,n){e.font=Zre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function S6(e,t,n,o,r){const s=RT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function P6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=RT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*BT,p=Math.max(0,Math.min(1,h/Kre)),m=Math.max(0,Math.min(1,(h-TT)/DT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,v=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=J,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=J,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(b),e.translate(-(u+y/2),-(n-A))}v(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Wr=3,$f=20,T6=$f+Bd.remontee,Kl=$f+Are,ng=ST().fin*60,FT=Kl-30,ese=12,tse=72,$T=60,nse=40,ose=90,Qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let wi=null,Sr=null,Qb=null,IT=0,ce=0,xe="repos",Re=!1,Dp=0;const Ft=1/0;let Zl=Ft,eu=Ft,Zo=Ft,_0=-1,Bp=0,qT=Math.random,Ta=kT([...io.texte].length,qT),If=0,Rp=0,og=null,Vo=Ft,zm=Ft,Rd=Ft,Fd=Ft,Fp=Ft,Vm=!1,$p=null,Un=null,Ai=null,ho=null,$o={x:0,y:0},qf=!1,_f=!1,Qn=null,O0=!1,po=!1,JM=Ft,Jm=0,Yh=1,jb=0,U0=null,Of=!1,Ci=null,Uf=!1;function gs(){return typeof matchMedia=="function"&&matchMedia(Wf).matches}function rse(){if(!po)return null;if(Ci)return Ci.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const sse=56;function yn(){const e=Sr?.width??0,t=Sr?.height??0,n=t>e,o=t/2,r=rse();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+sse:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function _T(e){return e.h/2-11*Wr-(e.port?56:22)}function OT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Sr||!t)return null;const n=Sr.ctx,o=io.taille*e.titreEch,r=S6(n,e.cx,io,o,0),s=S6(n,e.cx,io,o,[...io.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Wr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function D6(e,t){if(!Re&&e<$f)return null;let n=t.cx,o=t.cy,r=Wr,s;Re?s=vT():e<Kl?s=kre(e-$f,_T(t)):s=Sre(e-Kl,xe==="repos"),n+=s.dx,Re||qre(s,e-Zl,gs());let i=0;if(e>=eu&&e<Zo){const h=e-eu;i=AT();const p=(h-An.rotation)/An.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Zo;if(a>=0&&!Re&&Tre){i=$re(Bp,_0,a);const h=Math.abs(Bp+_0*(Math.PI/2));if(h>.1&&a<Nb){const p=a/Nb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ue(p*1.4)))}}else if(a>=0&&!Re&&a<Ta.oiseau.duree){const h=a/Ta.oiseau.duree;i=LT(h,_0,Ta.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ue((h-.75)/.25))}xe==="calibre"&&e>=Vo&&(n+=$o.x,o+=$o.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot($o.x,$o.y)/12)));const c=e-Rd;!Re&&c>=0&&c<$T&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Fd;if(f>=0&&Un)if(f<Qe.elan){const h=Ue(f/Qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Qe.elan)/(Qe.pose-Qe.elan)),p=Xl(h);n=Un.de.x+(Un.vers.x-Un.de.x)*p,o=Un.de.y+(Un.vers.y-Un.de.y)*p,r=Wr+(1-Wr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Ue(h*2)}let d=o+s.dy*(r/Wr)-s.saut*(r/Wr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function ise(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=J,Wp(e,t.o.queue),e.fill(),t.o.rieur?RR(e):Yf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function ase(e,t,n){if(t.ombre<=0)return;const o=ce-$f;if(!Re&&o>=0&&ce<Kl){for(const[i,a,c]of Lre(o,_T(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Wr),3.6*s*(t.s/Wr),0,0,7),e.fill(),e.restore()}function cse(){const e=[],t=Math.min(Zl,ce);for(let n=Kl+Ub+Hh;n<t;n+=wT)e.push([n,.45]);return gs()||e.push([Zl+24,.35]),e}function lse(e,t){const n=t.base+11*t.s+3;for(const[o,r]of cse()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ke;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Yl(i)*(.6+u*.3)),n-2-6*Yl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function use(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function fse(e,t){if(ce<eu)return;const n=(1-If)*(1-Math.min(1,Math.max(0,ce-Zo)/10));if(n<=0)return;const o=ce-eu,r=Re?-Math.PI/2:Pre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=J,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/An.trace);if(e.setLineDash([a*640,9999]),use(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ue((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=Zo)return;const c=Re?{k:1,alpha:1}:Dre(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=J,e.fillStyle=J,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Ue((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function dse(e,t){if(xe==="calibre"&&ce>=Vo){const r=ce-Vo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=J,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Yl(a),0,7),e.stroke(),e.restore()}return}const o=ce-Rd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ue(r),e.strokeStyle=J,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Yl(r),0,7),e.stroke(),e.restore()}}function hse(e,t){const n=Un?.cadre;if(!n)return;const o=Ue(t/.5),r=Ue((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=J,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Kc=0,B6=-1;function UT(e){Math.abs(e-B6)<.004||(B6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function R6(e,t,n){Kc=1-(1-Kc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function WM(){if(!Sr)return;const e=Sr.ctx,t=yn();e.clearRect(0,0,t.w,t.h),Kc=0;const n=ce-Fd;let o=n>=0?1-Ue((n-Qe.voile[0])/(Qe.voile[1]-Qe.voile[0])):1;if(po){o=Math.min(o,1-Ue((ce-zm)/ose));const i=1-Ue((ce-JM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Kc=1-(1-Kc)*(1-i*o),e.fillStyle=Xe,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&R6(e,t,o),Qb?.cacher()}else{const i=Re?1:Ue(ce/50);Of=t.port&&gs(),Qb?.dessiner(t.w,t.h,Jm,i*.85,o,Of?"couche":"droit"),o>0&&R6(e,t,o)}n>=0&&!po&&hse(e,(n-Qe.cadre[0])/(Qe.cadre[1]-Qe.cadre[0]));const r=Qn&&n<0?Qn.etat(ce/60):null;if(Re||ce>=T6){const i=io.taille*t.titreEch;if(n<Qe.titre[0]||!Un?.titre)n<Qe.titre[0]&&P6(e,t.cx,t.titreY,io,i,Re?1/0:ce-T6,O0?0:1,pse());else{const a=Xl((n-Qe.titre[0])/(Qe.titre[1]-Qe.titre[0])),c=Un.titre,u={...io,esp:io.esp+(c.esp-io.esp)*a};P6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,O0?0:1-Ue((a-.7)/.3))}}const s=D6(ce,t);if(s&&qf===!1){if(ase(e,s,t),n<0&&lse(e,s),fse(e,t),dse(e,t),n>=Qe.elan&&n<Qe.pose+12){e.save(),e.fillStyle=Ke;for(let i=1;i<=5;i++){const a=D6(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ue((n-Qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}ise(e,s)}r&&Qn&&!r.fini&&!O0&&(Coe(e,Qn.ficelle.points(),Qn.scene.taille/48,J),Yre(e,r,Qn.scene.taille,1.5,J)),UT(Kc)}function pse(){const e=ce-Zo;if(!(Re||!(e>=0)||e>Rre(Ta)))return t=>Fre(t,e,_0,Ta.lettres[t])}let Gb="";function NT(e){const t=D("accueilMot");if(!t)return;let n="",o="";xe==="tourne"?n="Tourne ton téléphone":xe==="calibre"&&ce>=Vo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):xe==="note"&&(n="C’est noté"),t.classList.toggle("attend",xe==="calibre"&&!Re&&ce-Vo<nse);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Gb)return;Gb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function mse(){if(yn().port&&gs()){QT();return}jT()}function QT(){xe="tourne",eu=ce,zm=Ft,Zo=Ft,If=Rp=0,og=null,U0=null,ho?.(),ho=Vm?R9(e=>{if(xe!=="tourne")return;og??=e.roll,U0=e.roll-og;const t=Math.abs(U0);Rp=Math.max(0,Math.min(1,(t-12)/30))}):null}function jT(){if(!Vm||Uf){Jb($6());return}xe="calibre",Vo=ce+$6(),zm=Vo,Ai=new yre,Fp=Ft,ho?.(),ho=R9((e,t)=>{xe!=="calibre"||!Ai||ce<Vo||(Ai.ajouter(e,t),Fp=ce)})}function GT(e){if(!wi||!Sr||xe==="depart"||xe==="parti")return;const t=!Re&&gs()&&!e.port;if(t&&!po){const n=Of;Of=!1;const o=CT(YT());wi.ouvrirApercu(n?(r,s)=>gse(e,o,r,s):void 0),po=!0,JM=n?-Ft:ce,D("taw")?.classList.add("apercu","entree-titre"),VT()}else!t&&po&&(Wm(),D("taw")?.classList.remove("apercu","entree-titre"),wi.fermerApercu(),po=!1)}function F6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function gse(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=F6("#tawCanvas",s,i),u=F6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Ci={t:ce,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:Ore(Jm,a,f,t),allure:Ure(a,f)}}const HM=()=>document.querySelector("#taw .g-cadre"),zT=()=>document.querySelector("#taw .g-bande");function VT(){if(!Ci)return;const e=ce-Ci.t,t=HM(),n=zT();if(e>=Tp||!t){Wm();return}const{canevas:o,ecran:r,origine:s}=Ci,i=Qre(e),a=Nre(i,r,o),c=jre(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Wm(){Ci=null,D("taw")?.classList.remove("liaison");const e=HM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=zT();t&&(t.style.opacity="")}function yse(e){const t=HM();if(!Ci||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function bse(){const e=Math.max(0,ce-jb);if(jb=ce,Re)return;const t=xe==="tourne"&&Vm?_re(U0):1;Yh+=(t-Yh)*.3,Jm+=yT*Yh*e}let zb=!1;function JT(e){const t=zb&&!e.port;zb=e.port,!(!t||!gs())&&(xe==="repos"||xe==="demande"||xe==="tourne")&&WT()}function WT(){Bp=xe==="tourne"?AT():0,Zo=ce,_0=CT(YT()),Ta=kT([...io.texte].length,qT)}function $6(){return Zo===Ft?0:Math.max(0,Zo+Ta.oiseau.duree+ese-ce)}function HT(e){O0=gs()&&!e.port&&xe!=="repos"&&xe!=="demande"}function Vb(){bse(),JT(yn()),GT(yn()),VT(),_f&&xe==="repos"&&ce>=FT&&Ip();const e=yn();if(xe==="demande")$p!==null&&(Re||gs()||ce-Zl>=24)&&mse();else if(xe==="tourne")If+=(Rp-If)*.3,e.port||(Zo===Ft&&WT(),ho?.(),ho=null,jT());else if(xe==="calibre"&&Ai){if(e.port&&gs()){QT();return}const t=Ai.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};$o={x:$o.x+(n.x-$o.x)*.3,y:$o.y+(n.y-$o.y)*.3},ce-Vo>tse&&Fp===Ft&&(ho?.(),ho=null,Jb())}else if(xe==="note")ce-Rd>=(Re?20:$T)&&Jb();else if(xe==="depart"){const t=ce-Fd,n=D("taw");po&&t>=Qe.voile[0]&&n?.classList.remove("apercu"),t>=Qe.titreReel&&n?.classList.remove("entree-titre"),t>=Qe.bande&&n?.classList.remove("entree-bande"),t>=Qe.pose&&!qf&&(qf=!0,po?Qt.finApercu({garderTenue:Uf}):Qt.envol()),t>=Qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Qe.fin&&XT()}}function YT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function xse(){if(xe!=="calibre"||!Ai||ce<Vo)return;const e=Ai.reference(performance.now());e&&kW(e),Uf=!0,ho?.(),ho=null,xe="note",Rd=ce,$o={x:0,y:0}}function Jb(e=0){if(!wi)return;if(xe="depart",Fd=ce+e,po){Qt.choisirDepart(Qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Un=yse(I6);return}if(Re){wi.ouvrirVol(Uf),Qt.envol(),qf=!0,XT();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),wi.ouvrirVol(Uf),Un=I6()}function I6(){const e=yn(),t=Qt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function XT(){xe="parti",UT(0),Wm(),po=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Dp),ho?.(),ho=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),wi?.fermerAccueil()}function KT(e){if(xe==="parti"||(ce=Re?ce+1:(e-IT)/1e3*60,Vb(),xe==="parti"))return;if(HT(yn()),Qn&&ce<ng&&(Qn.scene=OT(yn())??Qn.scene),Qn?.avancerFicelle(ce/60),Qn&&ce>=ng){const n=Qn.relaisFicelle();n&&qoe(n)}WM(),NT(yn());const t=D("accueilJouer");t&&(t.disabled=xe!=="repos"),GM(xe==="repos"&&!_f&&(Re||ce>=Math.max(Kl,ng))),Dp=requestAnimationFrame(KT)}function Ip(){if(!(xe!=="repos"||pre())){if(GM(!1),!Re&&ce<FT){_f=!0,W1();return}_f=!1,Zl=ce,xe="demande",$p=null,W1().then(e=>{Vm=e,$p=e,Re&&Vb()}),Re&&Vb()}}function vse(){if(!Sr)return;Sr.measure(),zb=yn().port,cancelAnimationFrame(Dp),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,IT=performance.now(),ce=0,xe="repos",Zl=eu=Zo=Vo=zm=Rd=Fd=Ft,If=Rp=0,Bp=0,O0=!1,Fp=Ft,$p=null,Un=null,Ai=null,qf=!1,_f=!1,po=!1,JM=Ft,Wm(),Jm=0,Yh=1,jb=0,U0=null,Of=!1,D("taw")?.classList.remove("apercu"),$o={x:0,y:0},Gb="",D("accueilMot")?.classList.remove("on"),ui.quitter(),Pp();const e=Re?null:OT(yn());Qn=e?new Jre(e):null,GM(Re),WM(),Dp=requestAnimationFrame(KT)}function Mse(e){wi=e,Qb=new Mre(L("accueilFond")),Sr=ax(L("accueilCanvas"),()=>{xe!=="parti"&&(GT(yn()),HT(yn()),JT(yn()),WM(),NT(yn()))}),L("home").addEventListener("click",Ip),L("home").addEventListener("pointerdown",xse),er(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Ip(),!0),{section:"home"})}const wse=new Set(["parfait"]),Ase=8e3;let tu=null,N0=0,eo=null;function ZT(){return tu?D(tu.section):null}function eD(){return!!ZT()?.querySelector(".g-over.show")}function Cse(){eo?.classList.remove("on")}function kse(){if(N0=0,!tu||eD())return;const e=ZT()?.querySelector(".g-cadre");e&&(eo||(eo=document.createElement("button"),eo.type="button",eo.className="link g-passe",eo.textContent="Je passe",eo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Lse()})),eo.parentElement!==e&&e.appendChild(eo),eo.offsetWidth,eo.classList.add("on"))}function Lse(){const e=tu;!e||eD()||e.passer()}function Ese(e){YM(),!wse.has(e.key)&&(tu=e,N0=setTimeout(kse,Ase))}function YM(){N0&&clearTimeout(N0),N0=0,Cse(),eo?.remove(),tu=null}const qp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Sse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,v=ht.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*ht.flotte*qp(f*2),k=t/u;return{x:e.x+y*A/M+w,y:e.y+v*f+(b-v)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const Pse=ht.effrite+ht.vie[1],Tse={cote:150,haut:140,bas:260};let Xh=null;function Wb(){Xh?.boucle.stop(),Xh?.cv.remove(),Xh=null}function Dse(){return o1.map(e=>Qx(e,1))}function Bse(e,t){return ht.effrite*qp(e+(t-.5)*.25)}function Rse(e,t){const n=qp(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:qp(e/ht.installe)}}const Fse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function $se(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ise(e){if(Wb(),$se())return!1;const t=RL(e,Tse);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=LS(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=SS(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=ES(g),v=Dse(),A=g.map((S,P)=>{const $=S.cx/o,R=S.cy/o,F=[0,0,0,0,0,0,0].map(()=>Math.random()),I=v[Math.floor(Math.random()*v.length)]??"#16160F";return{p:{x:$,y:R,ox:h,oy:p,h:F},m:S,place:M.places[P]??{x:0,y:0},depart:Bse(Math.hypot($-h,(R-p)*2)/b,Math.random()),teinte:I,papier:S.pixels.length>=o*o,parti:!1}}),w=Ty(s,r,g,M),k=Ty(s,r,g,M,S=>Fse(A[S]?.teinte??"#16160F"));if(!w||!k)return!1;let E=0;const C=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of A){const P=Sse(S.p,E-S.depart);if(!P)continue;const $=ht.vie[0]+(ht.vie[1]-ht.vie[0])*S.p.h[2],{vire:R,installe:F}=Rse(E-S.depart,$),I=S.m,B=I.x1-I.x0+1,U=I.y1-I.y0+1,O=B/o,V=U/o,H=I.x0/o-S.p.x,te=I.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(P.x,P.y),n.rotate(P.rot*F),n.scale(1,1-(1-Math.max(.12,Math.abs(P.bascule)))*F),R<1&&(n.globalAlpha=P.alpha*(1-R),n.drawImage(w,S.place.x,S.place.y,B,U,H,te,O,V)),!(R<=0))if(S.papier){n.globalAlpha=P.alpha*R*(1-R),n.drawImage(k,S.place.x,S.place.y,B,U,H,te,O,V),n.globalAlpha=P.alpha*R,n.fillStyle=S.teinte;const ie=I.long?2:3,ve=I.long?4.5:3,Q=O+(ie-O)*R,j=V+(ve-V)*R;n.fillRect(-Q/2,-j/2,Q,j)}else n.globalAlpha=P.alpha*R,n.drawImage(k,S.place.x,S.place.y,B,U,H,te,O,V)}n.globalAlpha=1},T=Oi({step(){E+=1e3/Xn;for(const S of A)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<Pse?!0:(Wb(),!1)},draw:C});return FL(t,"zconfettis"),C(),Xh={boucle:T,cv:t.cv},T.start(),!0}const qse=420,q6=280,_se=50,Hm=380,XM=160,kc=560,tD=180,nD=XM+20+Hm,rg=nD+tD,zs=XM+20+Hm,Hb=qse,Ose=380,sg=170,Qu=1900,oD="rgba(22,22,15,0.08)",rD="var(--slow)",sD="var(--bouclier)",ac=new Map,Yb=new Map;let bo=null,iD=null;function Use(e,t){for(const n of e)ac.set(n.key,n);iD=t}function Xb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function KM(){D("defiBanner")?.classList.remove("on")}let Ys=null,nu=!1,Q0=null,Vs=null,ZM="0%",_p="0%",Kb=0;function Nse(){nu&&Ym();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),Q0=e.parentElement,!Q0))return;Vs=document.createElement("div"),Vs.dataset.zspacer="1",Vs.style.height=`${o.bottom-n.top}px`,Vs.style.width="100%",Vs.style.pointerEvents="none",Q0.insertBefore(Vs,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=oD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Kb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";ZM=a(s),_p=a(i),s&&(s.style.height="100%",s.style.background=rD),i&&(i.style.height="100%",i.style.background=sD,i.style.marginLeft="auto"),document.body.append(e,t),Ys=e,nu=!0,Qt.holdGauges(!0)}function Ym(){if(nu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",ZM],["tawWipeFill",_p]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??Q0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Vs?.remove()}D("zTimebar")?.remove(),Qt.holdGauges(!1),Ys=null,nu=!1,Q0=null,Vs=null}let gt=null,jn=null,d0=null,bl=null;function Qse(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Xm(),gt=document.createElement("div"),gt.id="zHud",gt.style.left=`${o.left}px`,gt.style.top=`${o.top}px`,gt.style.width=`${o.width}px`,gt.style.height=`${o.height}px`,jn=t.cloneNode(!0),jn.removeAttribute("id"),jn.removeAttribute("aria-live"),jn.style.left=`${r.left+r.width/2-o.left}px`,d0=n.cloneNode(!0),d0.removeAttribute("id"),d0.style.left=`${s.left+s.width/2-o.left}px`,gt.append(jn,d0),document.body.appendChild(gt),document.body.classList.add("zhud"),bl=e,e.style.visibility="hidden")}let e3=!1,j0=null;function jse(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Nf(){if(!e3||!gt||!jn)return;const e=parseFloat(gt.style.left)||0,t=parseFloat(gt.style.top)||0,n=e+(parseFloat(gt.style.width)||0)/2,o=jn.getBoundingClientRect().width,r=ct.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?jse():0,a=s+i+o;jn.style.left=`${n+a/2-o/2-e}px`,r&&ct.placer(n-a/2+s/2,t)}function Gse(){if(t3(),!(!gt||!jn)){if(e3=!0,typeof ResizeObserver=="function"){j0=new ResizeObserver(()=>Nf()),j0.observe(jn);const e=ct.bloc();e&&j0.observe(e)}Nf()}}function t3(){j0?.disconnect(),j0=null,e3=!1}function zse(){const e=bl,t=gt;tie(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${sg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${sg}ms ease`,t.style.opacity="0"),bl=null,window.setTimeout(()=>{Xm(),e&&(e.style.transition="",e.style.opacity="")},sg)}function Xm(){t3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),bl&&(bl.style.visibility=""),bl=null,gt=null,jn=null,d0=null}function n3(){return bo?ac.get(bo)??null:null}function o3(){const e=n3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Zb(e){if(!Ys||!bo||o3())return;const t=n3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Ys.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Ys.offsetWidth):Ys.style.transition="none",Ys.style.top=`${r.top}px`)}function ex(e){if(!gt||!bo||o3())return;const t=n3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(gt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gt.offsetWidth):gt.style.transition="none",gt.style.top=`${o.top}px`,Nf())}function _6(){Zb(!1),ex(!1)}function O6(e){return e.filter(t=>t==="plein").length}function U6(e,t){se(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Vse(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Jse(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Wse={diamonds(e){if(!jn)return;const t=jn;if(t.classList.contains("dia")){const n=O6(Vse(t));U6(t,e),O6(e)>n&&Jse(t),Nf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),U6(t,e),t.style.opacity="1",Nf()},170)},entame(e){ct.entamer(e)},time(e){const t=Ys?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||Y.miseGardee)&&ct.acquire(),die()}};function Hse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Yse(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Xse(){const e=Qt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Qt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${kc}ms ${s}`,`top ${kc}ms ${s}`,`font-size ${kc}ms ${s}`,`letter-spacing ${kc}ms ${s}`,`text-indent ${kc}ms ${s}`,`font-weight ${kc}ms ${s}`].join(", "),r.style.left=`${Yse(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Kse(){const e=D("tawLives");e&&Yn(".heart",e).forEach((t,n)=>{const o=90+n*_se;t.style.transition=[`transform ${q6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${q6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Zse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=XM+20+Hm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function eie(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Kb>0?Kb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${zs}ms ease`,f.style.backgroundColor=oD;n.style.transition=`background-color ${zs}ms ease, width ${zs}ms ${r}`,n.style.backgroundColor=rD,n.style.width=ZM,o.style.transition=[`background-color ${zs*.6}ms ease`,`width ${zs}ms ${r}`,`margin-left ${zs}ms ${r}`].join(", "),o.style.backgroundColor=sD,o.style.width=_p,o.style.marginLeft=`calc(100% - ${_p})`}function tie(){const e=D("tawLives");if(e)for(const t of Yn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function nie(){const e=D("tawLives");if(e)for(const t of Yn(".heart",e))t.style.transition=[`transform ${Hb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Hb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function oie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Hm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function rie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${zs}ms ease`,t.style.opacity="1")}}function ou(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Yn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(nu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Yn(".zmorph-title"))o.remove()}let tx=null;function aD(e="taw"){Qf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),tx=o}function Qf(){tx?.remove(),tx=null}let nx=null;function sie(e,t,n){if(r3(),!e||!t||!(t.width>0))return;const o=iie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),nx=o,n?Ise(o):TS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${Ose}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function iie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Yn("[id]",t))n.removeAttribute("id");for(const n of Yn("button",t))n.remove();return t.className="zover",_I(t),t}function r3(){nx?.remove(),nx=null}function aie(){Ym(),Xm(),Qf(),r3(),ou(),document.body.classList.remove("zdefi")}let Zc=null;const cie="(orientation: landscape) and (max-height: 500px)";function lie(e){const t=ac.get(e);if(!t)return;if(s3(),gt){Gse();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Zc=document.createElement("div"),Zc.className="zscore-slot",n.insertAdjacentElement("afterend",Zc);const o=Zc,r=ct.origine();window.matchMedia(cie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ct.toEl(o))}function s3(){t3(),Zc?.remove(),Zc=null}function uie(e){if(Yb.has(e.key))return;const t=D(e.againButtonId);Yb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function cD(e){const t=ac.get(e),n=Yb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function fie(e,t=1){const n=ac.get(e),o=iD;if(!n||!o)return;bo=n.key,uie(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),a3()},r.style.display="none"),qi("defi"),Y.begin(n.key,t),xt.ramasser(n.key,t),Y.setPresenter(Wse),document.body.classList.add("zdefi"),KM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),Y.setInjecting(!0),o(n.key),Y.setInjecting(!1),n.begin(),Ese(n);const u=D(n.section);u&&!Xb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),lie(n.key),requestAnimationFrame(()=>{Zb(!0),ex(!0)}),setTimeout(()=>{Zb(!1),ex(!1)},430)};if(Xb()){i();return}jf(!0),setTimeout(()=>jf(!1),rg+480),Nse(),aD(),VV(),Hse();const a=Xse();Kse(),n.key==="parfait"?oie():Zse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Qse(),s&&(s.style.transition=`opacity ${tD}ms ease`,s.style.opacity="0")},nD),setTimeout(Qf,rg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(ou,320)):setTimeout(ou,120)},rg)}let G0=0;function i3(){G0&&window.clearTimeout(G0),G0=0}function die(){i3(),G0=window.setTimeout(()=>{G0=0,a3()},$I)}function jf(e){document.body.classList.toggle("zbascule",e)}let Op=!1,ox=[];function hie(){for(const e of ox)clearTimeout(e);ox=[],Op=!1}function a3(){if(i3(),!bo||Op)return;const e=bo,t=ac.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;YM(),t?.stop(),cD(e);const r=Y.erreurs,s=Y.miseGardee,i=Y.end();if(xt.clore(i&&r===0),Y.setPresenter(null),KM(),Xb()||!nu){Qf(),N6(e,i,0,r,s),Ym(),Xm(),ou();return}Op=!0,jf(!0),aD(t?.section),sie(n,o,i),N6(e,i,Qu,r,s),ou(),zse(),ox=[window.setTimeout(()=>{e==="parfait"?rie():eie()},Qu-zs),window.setTimeout(nie,Qu-Hb),window.setTimeout(()=>pie(),Qu),window.setTimeout(Qf,Qu+380)]}function N6(e,t,n,o=0,r=t){const s=ac.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-FS):0;a>0?window.setTimeout(()=>ct.evaporate(),a):ct.evaporate()}s3(),bo=null,Qt.resumeFromInjection(t,n,o,r)}function pie(){Op=!1,jf(!1),Ym(),r3(),ou()}function mie(){hie(),gV(),Wb(),Qt.arreterSpectateur(),i3(),jf(!1),YM(),aie(),ct.kill(),s3(),bo&&(cD(bo),bo=null),Y.end(),xt.clore(!1),Y.setPresenter(null),KM()}let Q6=!1;function gie(){Q6||(Q6=!0,uN(),window.addEventListener("resize",_6),window.addEventListener("scroll",_6,{passive:!0}),er(e=>e.key!=="Enter"||!bo||!o3()?!1:(e.preventDefault(),e.stopPropagation(),a3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Km=[EK,NK,kZ,_Z,kee,goe,Gne],c3=["home","taw",...Km.map(e=>e.section)],lD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function yie(){for(const e of c3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Zm(){bie();for(const e of Km)e.stop();Y.injecting?Qt.suspend():(Qt.stop(),ct.kill())}function uD(e){yie(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=lD[e]??"Déclic"}function Kh(){mie(),Zm(),uD("home"),vse()}let z0=0;function bie(){z0&&window.clearTimeout(z0),z0=0,Jo("main").classList.remove("cede")}function xie(){if(z0)return;const e=Jo("main");if(Y.injecting||document.body.classList.contains("zbascule"))return Kh();e.classList.remove("monte"),e.classList.add("cede");const t=ix(e);if(!(t>1))return Kh();z0=window.setTimeout(()=>{Kh(),e.classList.add("monte")},t)}function vie(e){Zm();for(const t of c3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Qt.preparer({garderTenue:e})}function Mie(e){Zm();for(const t of c3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Qt.apercu(e)}function wie(){Qt.stop(),L("taw").classList.remove("show")}function Aie(){L("home").style.display="none",document.title=lD.taw??"Déclic"}function Cie(e){const t=Km.find(n=>n.key===e);t&&(Zm(),uD(t.section),t.begin())}function kie(){Mse({ouvrirVol:vie,ouvrirApercu:Mie,fermerApercu:wie,fermerAccueil:Aie}),Use(Km,Cie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",xie);const e=Jo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Nr=null,ig=null;function Lie(e){if(!kG()||tU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();N.origine.x=n.left+t.clientLeft-o.left,N.origine.y=n.top+t.clientTop-o.top}function Eie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Sie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const fD=30,Pie=3;let j6=fD,G6="",z6=null;function Tie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Pie)}function Die(e){if(++j6<fD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...LG(),n,t.width,t.height];if(!Tie(z6,o)||rF())return;j6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Sie(t.height,n,i);r=Eie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(z6=o,r!==G6&&(G6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function ag(){if(Nr){Lie(Nr.ctx.canvas);const e=e8(),t=e?performance.now():0;BG(Nr.ctx,Nr.width,Nr.height),e?.("lavis",performance.now()-t),nU(),Die(Nr.ctx)}WI()}function Bie(){if(ig)return;const e=L("lavisFond");Nr=ax(e,(t,n)=>{N.largeur=t,N.hauteur=n,ag()}),N.largeur=Nr.width,N.hauteur=Nr.height,My(),document.addEventListener("visibilitychange",()=>{document.hidden||My()}),ig=Oi({step:hG,draw:ag}),ig.start(),ag()}const Rie=8,Fie=90;function $ie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Rie&&n<=Fie?n:0}function Iie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function V6(e=Iie()){document.documentElement.classList.toggle("ampute",$ie(e)>0)}let J6=!1;function qie(){J6||(J6=!0,V6(),window.addEventListener("resize",()=>V6()))}function _ie(){gD(),Qt.install(),CK(),_K(),wZ(),$Z(),wee(),jne(),hoe(),nk({onLaunch:fie}),Qt.features.relics=!0,gie(),woe(),Bie(),qie(),kie(),gre(Ip),Kh(),document.documentElement.classList.add("pret"),f7().catch(()=>{})}_ie();rx(()=>import("./essai-CEiEDRcH.js"),[],import.meta.url).then(e=>e.installEssai());export{a5 as A,u5 as B,Ne as C,VG as D,f$ as E,JG as F,vl as G,$1 as H,Oie as I,vx as J,gc as K,Si as L,tc as M,Gy as N,Mx as O,bP as P,Uie as Q,Xie as R,Xn as S,Wie as T,zie as U,ao as V,jie as a,Gie as b,c$ as c,g1 as d,Y as e,Hie as f,eae as g,Yie as h,Jie as i,se as j,sj as k,Vie as l,Nie as m,u$ as n,LC as o,Qie as p,Km as q,Kie as r,Zie as s,Oa as t,Ip as u,D as v,l as w,WQ as x,tae as y,a3 as z};
