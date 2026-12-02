(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const wT="modulepreload",AT=function(e,t){return new URL(e,t).href},_M={},Ib=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=AT(f,o),f in _M)return;_M[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":wT,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Bu=[];function CT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function kT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Ko(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&kT(i.target)?!1:e(i),priority:n};return Bu.push(s),Bu.sort((i,a)=>a.priority-i.priority),()=>{const i=Bu.indexOf(s);i>=0&&Bu.splice(i,1)}}let OM=!1;function LT(){OM||(OM=!0,document.addEventListener("keydown",e=>{for(const t of Bu)if(!(t.section!==null&&!CT(t.section))&&t.handler(e)===!0)return},!0))}function Yr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function vp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let ul=null,Rh=null;const T0=new Map;function _b(e){ul=e,T0.clear(),Rh=e===null?null:Yr(vp(`${e}:depart`))}function UM(){return ul!==null}function Si(e){if(ul===null)return;const t=T0.get(e)??0;T0.set(e,t+1),Rh=Yr(vp(`${ul}:${e}:${t}`))}function Fh(e){if(ul===null)return Math.random;const t=T0.get(e)??0;return T0.set(e,t+1),Yr(vp(`${ul}:${e}:${t}`))}function Re(){return Rh?Rh():Math.random()}const h6="zephyr:",p6=new Map;function Wl(e){try{return localStorage.getItem(h6+e)}catch{return p6.get(e)??null}}function Sf(e,t){try{localStorage.setItem(h6+e,t)}catch{p6.set(e,t)}}function Ku(e){const t=Wl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function qm(e,t){const n=Math.max(0,Math.floor(t));return n<=Ku(e)?!1:(Sf(`best:${e}`,String(n)),!0)}function m6(e){const t=Wl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function ET(){return m6("reussis")}function ST(e){Sf("reussis",JSON.stringify(e))}function PT(){return Wl("reussis")!==null}function TT(){return m6("bandes")}function DT(e){const t=Wl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function BT(e,t){Sf(`vus:${e}`,JSON.stringify(t))}function RT(){const e=Wl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function FT(e){Sf("carnet",JSON.stringify(e))}function $T(){const e=Wl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function NM(e){Sf("jour",JSON.stringify(e))}const fl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Pf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const qT=.2,_t=3;function g6(e,t){const n=Math.max(0,_t-Math.max(0,Math.floor(t)));return Math.round(e*n/_t)}const Pi=_t;function Wa(e,t=Pi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ha(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ts(e){return e.length>=Pi}function Hl(e){return ts(e)&&e.every(t=>t)}const le={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let uu=null;const G2=new Set;function Im(e,t=null){if(le.active)for(const n of G2)n({signal:e,cible:t})}const Sc=new Map;function QM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!fl.includes(n)||o-t<1||Sc.set(n,Pf(o-t))}PT()?QM(ET(),0):QM(TT(),1);function jM(){ST(Object.fromEntries(Sc))}let _m=!1;const H={get active(){return le.active},get injecting(){return le.injecting},get level(){return le.level},meilleur(e){return Sc.get(e)??0},jour(e){_m=e},get duJour(){return _m},get game(){return le.game},get erreurs(){return le.erreurs},get ecoule(){return le.ecoule},get miseGardee(){return le.outcome!==null&&!le.ecoule&&le.erreurs<_t},get outcome(){return le.outcome},begin(e,t=1){le.active=!0,le.game=e,le.outcome=null,le.level=t,le.chronoBas=!1,le.erreurs=0,le.ecoule=!1},setInjecting(e){le.injecting=e},report(e){le.outcome=e,le.active&&uu?.verdict(e),Im(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&le.active&&!le.ecoule&&le.outcome===null&&(le.erreurs=Math.min(_t,le.erreurs+Math.max(1,Math.floor(n))),uu?.entame(le.erreurs)),Im(e,t)},ecouter(e){return G2.add(e),()=>G2.delete(e)},end(){const e=le.outcome===!0;return e&&le.erreurs===0&&le.game&&!_m&&le.level>(Sc.get(le.game)??0)&&(Sc.set(le.game,le.level),jM()),le.active=!1,le.injecting=!1,le.outcome=null,le.game=null,le.level=1,le.erreurs=0,le.ecoule=!1,e},oublierReussis(){Sc.clear(),jM()},setPresenter(e){uu=e},showDiamonds(e){le.active&&uu?.diamonds(e)},showTime(e){if(!le.active)return;uu?.time(e),e<=0&&(le.ecoule=!0);const t=e<=qT;t!==le.chronoBas&&(le.chronoBas=t,Im(t?"chrono-bas":"chrono-repris"))}},y6=["pixele","carte"],IT=5,z2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),V2=()=>Array.from({length:IT},z2),Br=new Map,Pc=new Map,zi={pixele:[],carte:[]};let Jr=null,Gs={n:0,nuls:0},qi=null;function _n(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function GM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function _T(e){if(!Array.isArray(e))return z2();const t=_n(e[0]);if(t===0)return z2();const n=_n(e[2]),o=n>0?GM(e[3]):0;return{joues:t,gagnes:Math.min(t,_n(e[1])),n,somme:o,meilleur:n>0?Math.min(GM(e[4]),o/n):0}}function OT(){const e=RT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!fl.includes(i)||!Array.isArray(a))continue;const c=_n(a[0]);c!==0&&Br.set(i,{ramassees:c,gagnees:Math.min(c,_n(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!fl.includes(i)||!Array.isArray(a))continue;const c=V2().map((u,f)=>_T(a[f]));c.some(u=>u.joues>0)&&Pc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Jr={duree:_n(o[0]),score:_n(o[1]),distance:_n(o[2])});const r=e.vols;if(Array.isArray(r)){const i=_n(r[0]);Gs={n:i,nuls:Math.min(i,_n(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of y6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");zi[i]=[...new Set(c)].slice(-600)}}OT();function ic(){FT({reliques:Object.fromEntries([...Br].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Pc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Jr?{vol:[Jr.duree,Jr.score,Jr.distance]}:{},...Gs.n>0?{vols:[Gs.n,Gs.nuls]}:{},reconnus:zi})}const At={ramasser(e,t=1){const n=Br.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Br.set(e,n);let o=null;if(!H.duJour){const r=Pc.get(e)??V2();Pc.set(e,r),o=r[Pf(t)-1]??null,o&&o.joues++}qi={jeu:e,cumul:o},ic()},clore(e){const t=qi;if(qi=null,!t||!e)return;const n=Br.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),ic()},mesurer(e,t){const n=qi?.jeu===e?qi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,ic())},reconnaitre(e,t){qi?.jeu!==e||zi[e].includes(t)||(zi[e]=[...zi[e],t].slice(-600),ic())},compte(e){return Br.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Pc.get(e)??V2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Br.get(e)?.ramassees??0)>0},noterVol(e){Jr={duree:_n(e.duree),score:_n(e.score),distance:_n(e.distance)},Gs.n++,Jr.score===0&&Gs.nuls++,ic()},get vols(){return{...Gs}},get dernierVol(){return Jr},get ramassees(){let e=0;for(const t of Br.values())e+=t.ramassees;return e},reconnus(e){return zi[e]},oublier(){Br.clear(),Pc.clear(),Jr=null,Gs={n:0,nuls:0};for(const e of y6)zi[e]=[];qi=null,ic()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Go(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Xn(e,t=document){return Array.from(t.querySelectorAll(e))}function ka(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Ob(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ne(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function zM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function UT(e){return vp(`zephyr:${e}`)}function VM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Om(e){const t=$T();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:VM(t.meilleur),essais:VM(t.essais)}}let Tr=null;const ni={get actif(){return Tr!==null},armer(e=new Date){Tr=zM(e)},quitter(){Tr=null},commencer(){if(Tr===null)return null;const e=Om(Tr);return NM({...e,essais:e.essais+1}),UT(Tr)},finir(e){if(Tr===null)return!1;const t=Om(Tr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(NM({...t,meilleur:n}),!0)},resultat(e=new Date){return Om(Tr??zM(e))}},NT=.5;function QT(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*NT));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function jT(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function $h(e,t,n,o=Re){const r=DT(e),s=QT(t,n,UM()?JM(e):r,o);return UM()&&JM(e).push(n(s)),BT(e,jT(r,n(s))),s}const J2=new Map;function JM(e){let t=J2.get(e);return t||J2.set(e,t=[]),t}function GT(){J2.clear()}const zT=520,VT=460;function Ub(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||zT,d=e.clientHeight||VT,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let b6=null;function mse(e){b6=e}function x6(){return b6}const Kn=60,Tc=1e3/Kn,WM=5,JT=600,HM=.01,WT=1e-6;function HT(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function YT(e){const t=HT(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Tc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<HM*i)return Tc/i;const a=r/Tc,c=Math.round(a);return c>=2&&Math.abs(a-c)<HM*c?Tc*c:r}function Ti(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=JT;)s-=r.shift();const h=YT(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Tc+WT);g>WM?(g=WM,o=0):o=Math.max(0,o-g*Tc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function XT(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const W2=new Set;let YM=!1;function XM(){for(const e of W2)e()}function Nb(e){return W2.add(e),KT(),()=>W2.delete(e)}function KT(){YM||(YM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&XM()}),window.addEventListener("blur",XM))}const Se=7,Tt=4,pe=36,an=0,oi=3,v6=.7,D0={largeur:655,hauteur:323,min:.85,max:1.5},ea={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Qb={reaction:12,allure:.8},H2={garde:40},et={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},qh={attente:300,descente:800,lecture:700},st={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},M6=58,jb=460,cn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},KM={pas:30,devant:40},ZM=.35,ZT=1.6,eD=6,Xd=70,tD=55,nD=1.4,gd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},w6=6,mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},te={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Yt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Ii={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},X={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},Y2=5,oD=1500,rD=2400,sD=1e3,iD=1300,aD=1.2,cD=.82,lD=1200,A6=1200,uD=60,fD=60,dD=8,hD=80,fn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},C6=26,Ih=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],k6={devant:.55,teinte:.87},Ve={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},gt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},L6="500",pD=46,mD=.78,E6="0.022em",V="#16160F",Ne="#FBFBF9",S6="#0F6435",Mp="#962F11",gD="#006467",gi="#9468BF",yi="#12649A",Yl="#008A8E",La="#44A766",Ea="#BB8D0C",wp=1.9,Er={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},dr={...Er,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Xl="#AF484D",ri={large:.9,encre:.25,opacite:.6},Ap={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},e3=14.4,yD=240,bD=2700,X2={jusqua:25,ecart:.15,voisins:2},xD=25,sn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},rr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},_h={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},zn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},zs={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Ee={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},Um={bouffees:3,ecart:6},He={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ut={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Gb=22,Nn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Xe="#9A9A90",zb=360,Zu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},vD=1800,MD=2700,Gt={dur:zb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ye={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ae={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ct={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Jn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},wD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},AD={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Bt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},bn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},zt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Rt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},pn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Xr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},fe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},Z={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},mt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},P6={a:360,garde:40},kt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},t3={debut:1.85,echelon:.8,fondu:.3},ge={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:t3,cadre:{debut:t3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},dl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ns={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},CD={irregulier:.45,lent:1.6},Oe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},e0={bouchee:.35,pouls:.012,poulsMax:1.2},Ao={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},qe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},$e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},vr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Kd={braise:.25,fil:3,grainMin:1.5,grainMax:6},it={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:vr.reforme*vr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},G={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},tn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},hr={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},io={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},be={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},bt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}},bi={venue:3,retrait:3,soiree:.5,ciel:{haut:"#D3DBE4",bas:"#E8ECF1",encre:"#1B2433",soleil:"#E9EDF2",forceHaut:.6,forceBas:.5,forceEncre:.35,forceSoleil:.7},neige:{teinte:"#FBFCFE",nuit:.45,flocons:150,rayon:{loin:.8,pres:2.2},chute:{loin:.25,pres:.75},balance:{ampleur:.45,rythme:2.6},emport:.3,halo:{large:.7,encre:.12},ralenti:.12,balaye:2.4,pigment:.45,plans:3}},Te={teinte:"#2F4FB5",maille:"#7A93E0",bande:{x0:-5.2,x1:.3},noeud:[-2.6,8.8],pans:[{maillons:6,maillon:3.2,large:2.8,bout:2},{maillons:4,maillon:3,large:2.4,bout:1.8}],amorti:.82,vent:.35,ventAllure:.08,poids:.06,flotte:{ampleur:.35,rythme:.2},vif:{plafond:6,decor:.08,ampleur:.9,rythme:.2,onde:.75,traine:.35},glisse:1.6,fondu:30,cocon:.85,spectateur:{vent:.03,poids:.12}},kD={large:1.5,largeMin:.5,calotte:.36,bord:.12,enfonce:.1,pompon:.09,penche:-.14,pomponTeinte:"#FBFCFE"};function Cp(e,t=Re){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Ht(e){return Cp(e.slice())}function LD(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Re()*e.length|0]}function Co(e,t){return e+(Re()*(t-e+1)|0)}function Wn(e,t){return e+Re()*(t-e)}const ED=Math.PI*2,T6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Oh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function D6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function B6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return D6();const o=Oh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function R6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function SD(e){const t=Oh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Oh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=T6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function F6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Vb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=T6(r,s);return[i[0]/G.boule,i[1]/G.boule,i[2]/G.boule]}function n3(e,t,n,o=0){R6(B6(t,n),e,e),o%60===0&&SD(e)}function PD(e,t,n){const o=new Float64Array(9);return R6(B6(t,-n),e,o),o}function o3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Nm=(()=>{const e=tn.couture.forme,t=1-e,n=[];for(let o=0;o<tn.points;o++){const r=o/tn.points*ED;n.push(Oh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function TD(e){return e<.25?0:e<.55?1:2}function DD(e,t){const n=[[],[],[]],o=Nm.length;let r=o3(e,Nm[o-1]);for(let s=0;s<o;s++){const i=o3(e,Nm[s]);i[2]>0&&r[2]>0&&n[TD(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const r3=3,s3=10;function Ir(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const BD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],RD=(e,t)=>(e%t+t)%t;function FD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[RD(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&BD.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<r3;M++){const x=(M+.25+.5*Ir(e,c,g,M))/r3,w=.06+.05*Ir(e,c,g,M+7),A=.12+.2*Ir(e,c,g,M+3),L=y(x)+(c+.5-y(x))*A*2,E=b(x)+(.5-b(x))*A*2;s.push(y(x-w),b(x-w),L,E,y(x+w),b(x+w))}for(let M=0;M<s3;M++){const x=(M+Ir(e,c,g+30,M))/s3,w=y(x),A=b(x),L=c+.5-w,E=.5-A,C=Math.hypot(L,E)||1,P=(Ir(e,c,g+40,M)-.5)*1.1,S=Math.cos(P),T=Math.sin(P),B=(L*S-E*T)/C,R=(L*T+E*S)/C,F=.06+.12*Ir(e,c,g+50,M);i.push(w,A,w+B*F,A+R*F);for(const q of[.4,.7]){const $=w+B*F*q,j=A+R*F*q;for(const U of[-.7,.7]){const Y=Math.cos(U),W=Math.sin(U);i.push($,j,$+(B*Y-R*W)*F*.35,j+(B*W+R*Y)*F*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Jb=Math.PI/2,Wb=Math.PI/4,$6=e=>hr.douceur*Math.abs(e)/Jb;function $D(e){return e.k==="g"?$6(e.a):e.a>0?io.bosseLong:io.plongeLong}function q6(e){return(e.a>0?io.bosse+io.fond:-8)*Math.PI/180}const yd=12;function I6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=$6(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=be.relief,i=(t?s.long:$D(r))/yd,a=t?Math.sign(r.a)*s.angle*Math.PI/180:q6(r);for(let c=0;c<yd;c++){const u=a*(Math.sin(Math.PI*(c+1)/yd)-Math.sin(Math.PI*c/yd));n.push({len:i,dth:0,dps:u/i})}}}return n}function qD(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of I6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Hb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return qD(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function _6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const ID=()=>[Wb,Jb];function O6(e){const t=ID();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function U6(e){const t={k:"p",a:e()<io.bosses?1:-1};return t.a=q6(t),t}const N6=e=>e()<hr.pentes?U6(e):O6(e);function _D(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function OD(e){const t=hr.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(N6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=U6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=O6(e));for(let r=0;r<=t;r++)n.d.push(hr.droit*(.6+.8*e()));if(!_6(Hb(n,.5,!0)))return n}return _D(n),n}const K2=e=>e.k==="g"?`g${Math.round(e.a/Wb)}`:e.a>0?"m":"d";function i3(e){return e.v.map(K2).join(",")}const fu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Zd=(e,t)=>e[Math.floor(t()*e.length)];function Qm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function a3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const c3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function UD(e,t,n){switch(e){case"miroir":{const o=fu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>K2(t.v[s])!==K2(t.v[s+1]));if(!o.length)return null;const r=Zd(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Qm(t,Math.floor(n()*t.v.length)),t);case"plus":return a3(t,Math.floor(n()*(t.v.length+1)),N6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=fu(t,"g");if(!o.length)return null;const r=t.v[Zd(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Wb:Jb),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=fu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=fu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Qm(t,r);return t}case"deplacee":{const o=fu(t,"p");if(!o.length||t.v.length<2)return null;const r=Zd(o,n),s=t.v[r];Qm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return a3(t,i,s),t}}}const ND=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function QD(e,t){const n=new Set([i3(e)]),o=[],r=Cp([...c3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Zd(c3,t),a=UD(i,ND(e),t);if(!a)continue;const c=i3(a);n.has(c)||_6(Hb(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const bd=.05;function jD(e){const t=I6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/bd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*bd<=a+f;i++){const p=Math.max(0,i*bd-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:bd,longueur:n}}function Q6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Z2(e,t){return Q6(e.caps,e.ds,t)}function Uh(e,t){return Q6(e.pentes,e.ds,t)}const j6=Math.PI/180,jm=.05;function GD(e,t){return Uh(e,t)-io.fond*j6}function zD(e,t){const n=G.vitesse,o=io.allureFond*n,r=io.gravite*Math.sin(io.fond*j6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=io.plancher*n,a=io.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function VD(e,t,n){const o=t-G.profondeur,r=Math.max(2,Math.ceil(o/jm)+2),s=new Float64Array(r);let i=0,a=G.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+zD(a,GD(e,f+G.profondeur-G.entree))*n);for(;c+1<r&&(c+1)*jm<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:jm,pas:u}}function kp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const N=1/60,Nh=Math.PI*2,B0=(e,t)=>(e%t+t)%t,Lp=(e,t,n)=>Math.max(t,Math.min(n,e));function JD(e=G.vitesse){const t=e/G.longueur;return G.rotation*G.cases/t*G.marge}function G6(e,t=!1,n=0){const o=OD(e),r=QD(o,e).map(d=>d.chemin),s=Cp([o,...r],e),i=jD(o),a=G.entree+i.longueur,c=VD(i,a,N);let u=G.sansTrou;for(let d=Math.round(n/N);d>0;d--)u+=kp(c,u-G.sansTrou)*N;const f={avance:0,vitesse:G.vitesse,tour:0,vitesseTour:0,roulis:0,balle:D6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(z6(f)),Yb(f),f}function la(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function ac(e,t,n){const o=la(e,t);return!!o&&o.trous[B0(Math.floor(n),G.cases)]===1}function z6(e){return B0(-Math.PI/2+e.roulis-e.tour,Nh)/(Nh/G.cases)}function V6(e){return(e.avance+G.profondeur)/G.longueur}function J6(e){return e.avance+G.profondeur-G.entree}function WD(e,t){const n=G.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=Lp(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function HD(e,t){const n=G.cases,o=new Uint8Array(n),r=t*G.longueur;if(r<Math.max(G.entree,e.sansTrou)||r>e.fin-hr.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=JD(kp(e.allure,r-G.profondeur));e.motifs.length||WD(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=Lp(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=B0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[B0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function W6(e,t){const n=la(e,t);n&&(n.givre=FD(t,n.trous,la(e,t-1)?.trous??null,la(e,t+1)?.trous??null))}function Yb(e){const t=G.longueur;for(;e.suivante*t<e.avance+G.loin+t;)e.rangees.push(HD(e,e.suivante)),e.suivante++,W6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+G.proche;)e.rangees.shift(),e.base++}function H6(e,t){t>e.avance&&(e.avance=t,Yb(e))}function YD(e,t=G.roulis){return Math.max(-.5,Math.min(G.roulisMax,e*t))}const sr=1-G.boule,XD=Math.round(vr.duree/N),KD=e=>{const t=Lp(e,0,1);return t*t*(3-2*t)};function ZD(e,t){const n=-Math.PI/2+t*N;e.elan={x:sr*Math.cos(n),y:sr*Math.sin(n),vx:t*sr*Math.sin(n),vy:-t*sr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function eg(e){const t=vr,n=KD((e.pas*N-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-sr-e.y)*n}}function eB(e,t){const n=vr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<sr)return;const r=e.x/o,s=e.y/o;e.x=r*sr,e.y=s*sr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const tB=.03;function nB(e,t){const n=eg(t),o=Math.max(1,Math.round(N/vr.pas));for(let i=0;i<o;i++)eB(t,N/o);t.pas++;const r=eg(t),s=Math.hypot(r.x,r.y);if(e.roulis=B0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Nh)-Math.PI,s>sr-tB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/N;t.w=Vb(e.vitesse,-i,e.roulis)}t.pas>=XD&&(e.elan=null,e.roulis=0)}function oB(e){if(!e.elan)return sr;const t=eg(e.elan);return Math.hypot(t.x,t.y)}function rB(e){return e.elan?e.elan.w:Vb(e.vitesse,e.vitesseTour,e.roulis)}const l3=Math.ceil(G.grace*G.vitesse*io.plafond*N/G.longueur)+2;function sB(e,t){for(let n=t-1;n<=t+l3;n++)la(e,n)?.trous.fill(0);for(let n=t-2;n<=t+l3+1;n++)W6(e,n)}function iB(e,t){const n=Lp(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=kp(e.allure,e.avance),e.avance+=e.vitesse*N,Yb(e),e.avance+G.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*G.rotation*Nh,s=1-Math.exp(-N/G.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*N,o?(n3(e.balle,o.w,N,e.age),nB(e,o)):(e.roulis+=(YD(e.vitesseTour)-e.roulis)*(1-Math.exp(-N/.15)),n3(e.balle,Vb(e.vitesse,e.vitesseTour,e.roulis),N,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=V6(e),a=Math.floor(i),c=i-a,u=z6(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=G.peur;g++)if(ac(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-N/.12)),e.elan)return;if(e.chute>=0){++e.chute>=G.chute&&(sB(e,a),e.chute=-1,e.grace=G.grace);return}if(e.grace>0||!ac(e,a,f))return;const p=G.tolerance;d<p&&!ac(e,a,f-1)||d>1-p&&!ac(e,a,f+1)||c<p&&!ac(e,a-1,f)||c>1-p&&!ac(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=G.eclair,e.grace=G.graceImmortel):e.chute=0)}function Xb(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Qh(qe.fils.bleue),rouge:Qh(qe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function Qh(e){return Math.round(e*Z.montee/N)}const jh=Qh(1)-1;function Y6(e){return Math.min(jh,Qh(e))}function aB(e){const t=qe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(Y6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function cB(e,t,n,o,r){const s=qe.bandeau,i=[],a=c=>{i.push({c,t:Y6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function X6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const lB=["tn","dl","sv"];function Kb(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Gh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-P6.garde*Kn}function Zb(e){return Kb(e)||Gh(e)}function uB(e,t){const n=lB.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function fB(e,t=!1){const[n,o]=t?[gd.premierMin,gd.premierMax]:[gd.ecartMin,gd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Tf(e,t,n=Re){Si("evenement");const o=uB(t,n),r=fB(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Df="(hover: none) and (pointer: coarse)";let Gm=null;function Kl(){return Gm===null&&(Gm=typeof matchMedia=="function"&&matchMedia(Df).matches),Gm}function tg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(D0.max,Math.max(D0.min,n)):1}function K6(e){return Kl()?v6*tg(e,D0.largeur):1}function dB(e,t){return Kl()?v6*tg(e,D0.largeur)*tg(t,D0.hauteur):1}function hB(){return Kl()?iD:sD}function pB(e){return Kl()?1+2*e/oi:1}const ao=3,ex=4,l=Z6();function Z6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ao,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:lD,motesRejetees:[],ondes:[],braise:null,braiseTimer:oD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:P6.a*Kn,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:Xb(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Tf(e,null),e}function Ep(){l.birdX=l.width/3,l.birdY=l.height*.5}function mB(){const{width:e,height:t}=l;Object.assign(l,Z6()),l.width=e,l.height=t,Ep(),l.currentSpeed=l.targetSpeed=2.4*K6(e)}function z(e,t,n){return e<t?t:e>n?n:e}function zh(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function ng(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function tx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??pe)/2:e.x}function nx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function e8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ua(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??pe;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function ms(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??pe,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,an,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-an]}),s}function Zl(e,t){return ms(e,t).map(n=>n.rect)}function ox(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const t8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function R0(){return l.flightFrames/Kn}function n8(e){return l.flightFrames>=t8[e]*Kn}const Vh={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},gse=Math.max(...Object.values(t8),...Vh.paliers.map(e=>e.a+Vh.montee))*Kn;function gB(e){let t=1;for(const n of Vh.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/Vh.montee);t+=(n.vitesse-t)*o}return t}const vo=e=>e*Math.PI/180,og=[[vo(-60),0,vo(60)],[0,vo(120),vo(240)],[vo(90),vo(180),vo(270)],[0,vo(75),vo(165)],[0,vo(100),vo(195)]],yB=Math.PI*(3-Math.sqrt(5)),bB=7,u3=4;function Jh(e){const t=l.fuseTurn++,n=og[t%og.length],o=t%bB*yB,r=n8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%u3===u3-1}}function rg(e){return e.dirs??og[0]}function xB(e,t){const n=t-e;return Math.abs(n)<Zu.seuil?t:e+n*(n<0?Zu.entree:Zu.sortie)}function f3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const vB=1.4;function MB(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-vB*Math.max(-1,Math.min(1,n)),ouv:Math.min(f3(e%197),f3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function wB(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Sp=.4;function d3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function AB(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(Y2-2));return zs.premier+(zs.plafond-zs.premier)*t}function h3(e,t,n){const o=AB(n),r=o>=e?zs.montee:zs.retour;return(e+(o-e)*(r<=0?1:d3(t/r)))*(1-d3((t-zs.tenue)/zs.effacement))}function CB(){return l.mult!==l.traineeMult?(l.traineeDe=h3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,h3(l.traineeDe,l.traineeAge,l.traineeMult)}const o8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),kB=o8(Xe),LB=o8(gi);function EB(e){return e<=0?Xe:`rgb(${rx(e).join(",")})`}function rx(e){const t=Math.max(0,Math.min(1,e));return kB.map((n,o)=>Math.round(n+((LB[o]??n)-n)*t))}function r8(e,t){return`rgba(${rx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function s8(e,t){return e*(1+(zs.encre/Sp-1)*Math.max(0,Math.min(1,t)))}function SB(e=0){return[-11,.75*e]}const PB={haut:[-3,-10],bas:[-3,10]};function Pp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function TB(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Bf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function DB(e){e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const i8=800,BB=1.3,RB=8,FB=46,a8=54,c8=36;function p3(e){const t=z(e,0,1);return t*t*(3-2*t)}function zm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ee(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function $B(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=X.dur-l.bouT-X.ondeImplo,t=p3(e/X.vitIn),n=p3((l.bouT-(X.endWin-X.vitOut))/X.vitOut);return 1+(X.vit-1)*t*n}function sx(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>RB&&l.bouChocs.shift()}function qB(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=zm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=zm(e,i+u),h=zm(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function t0(e,t,n,o,r,s,i){l.bouParts.length>=i8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function F0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);t0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;t0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;t0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function m3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;t0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function IB(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=X.r*(1+Math.random()*.15);t0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function l8(){return X.dur-l.bouT}function u8(){const e=l8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function ix(){const e=l8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return X.penteMin+(X.penteMax-X.penteMin)*z(.5+.5*t,0,1)}function _B(){if(l.bouOnde>=0&&l.bouOnde<X.ondeImplo)return;const e=u8(),t=z((l.bouVit-1)/(X.vit-1),0,1),n=X.pluie*BB*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=ix(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=i8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function OB(){const e=l.currentSpeed*l.slowMul,t=ix();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function ax(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=X.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:X.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:a8})}}function UB(){return l.bouTroph.filter(e=>!e.lache)}function cx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=a8}}function NB(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function QB(){const e=$B();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(IB(),_B()),OB(),NB();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<FB);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>X.ondeImplo+X.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>c8&&(l.bouPop=-1)}function jB(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const $0={hiver:!1,presence:0};function yse(e,t=!1){$0.hiver=e,t&&($0.presence=e?1:0)}function GB(){const e=$0,t=e.hiver?1:0;if(e.presence===t)return;if(ee()){e.presence=t;return}const n=t>e.presence?Math.min(t,e.presence+1/(bi.venue*60)):Math.max(t,e.presence-1/(bi.retrait*60));e.presence=Math.abs(n-t)<1e-9?t:n}function Ya(){return $0.presence}const Ze=bi.neige,zB=667,VB=375,_r=12;function f8(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const d8=71,JB=Ze.flocons*2,Vc=(()=>{const e=f8(d8);return Array.from({length:JB},()=>{const t=Math.pow(e(),1.6);return{z:t,plan:Math.min(Ze.plans-1,Math.floor(t*Ze.plans)),r:Ze.rayon.loin+(Ze.rayon.pres-Ze.rayon.loin)*t,chute:(Ze.chute.loin+(Ze.chute.pres-Ze.chute.loin)*t)*(.75+.5*e()),tour:e(),phi:e()*Math.PI*2,om:.7+e()*.6}})})();function WB(){const e=f8(d8+1),t=Vc.length,n=new Float32Array(t),o=new Float32Array(t);for(let r=0;r<t;r++)n[r]=e(),o[r]=e();return{x:n,y:o}}function h8(e,t){return{lx:e+2*_r,ly:t+2*_r}}function p8(e,t){const n=Math.min(2,e*t/(zB*VB));return Math.min(Vc.length,Math.round(Ze.flocons*n))}function HB(e,t,n){if(n<=0)return;const{lx:o,ly:r}=h8(t.largeur,t.hauteur),s=p8(t.largeur,t.hauteur),i=1-(1-Ze.ralenti)*t.bleu,a=Math.PI*2/(Ze.balance.rythme*60);for(let c=0;c<s;c++){const u=Vc[c],f=e.x[c]*o-_r,d=t.reduit?0:t.souffle(f),h=t.reduit?0:Ze.balance.ampleur*(1.2-.5*u.z)*Math.sin(t.image*a*u.om+u.phi),p=u.chute*i*(1+.6*d),m=-.5*t.pente*u.chute-1.4*d,g=Ze.emport*t.allure*(.4+.9*u.z),y=(m+h)*i-g-Ze.balaye*t.rouge*(.6+.8*u.z),b=e.x[c]+y/o,M=e.y[c]+p/r;e.x[c]=b-Math.floor(b),e.y[c]=M-Math.floor(M)}}function YB(e,t){const n=Math.max(0,Math.min(1,(e-t*.9)/.1));return n*n*(3-2*n)}const xd=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function XB(e,t,n,o,r){const{lx:s,ly:i}=h8(n,o),a=p8(n,o),c=r.pigment??r.blanc,u=[],f=Array.from({length:Ze.plans},()=>[]);for(let h=0;h<a;h++){const p=Vc[h],m=r.vis(h,p.tour);if(m<=0)continue;const g=t.x[h]*s-_r,y=t.y[h]*i-_r;g<-4||g>n+4||y<-4||y>o+4||r.cache(g,y)||(m<1?u.push(h):f[p.plan].push(h))}const d=(h,p)=>{e.beginPath();for(const m of h){const g=t.x[m]*s-_r,y=t.y[m]*i-_r,b=Vc[m].r+p;e.moveTo(g+b,y),e.arc(g,y,b,0,Math.PI*2)}};for(let h=0;h<Ze.plans;h++){const p=f[h];if(!p.length)continue;const m=.75+.25*(h+.5)/Ze.plans;e.fillStyle=xd(r.encre,Ze.halo.encre*m),d(p,Ze.halo.large),e.fill(),e.fillStyle=xd(c,.92*m),d(p,0),e.fill()}for(const h of u){const p=Vc[h],m=r.vis(h,p.tour),g=t.x[h]*s-_r,y=t.y[h]*i-_r,b=.75+.25*(p.plan+.5)/Ze.plans;e.fillStyle=xd(r.encre,Ze.halo.encre*b*m),e.beginPath(),e.arc(g,y,p.r+Ze.halo.large,0,Math.PI*2),e.fill(),e.fillStyle=xd(c,.92*b*m),e.beginPath(),e.arc(g,y,p.r,0,Math.PI*2),e.fill()}}const KB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],hl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function si(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const lx=e=>Math.max(0,Math.min(1,e)),Wh=(e,t)=>(e%t+t)%t,Hh=[228,233,246],ZB=[174,185,224],eR=[185,166,204],os=375,tR=[.05,.15],sg={retard:30,duree:300},Sa={alea:Yr(Rt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function nR(e){return si((e-.3)/.6)}function Rf(){return Sa.presence*Rt.charge}function oR(e,t){return e<0?0:e<t.monte?si((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function eh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*oR(e.age-o.d,o));return n}function Tp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function g3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Tp(e)}function rR(e,t){const n=os*.27,o=os*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const x=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+x*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function sR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:os*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=rR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Rt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Tp(s)}function iR(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:os*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Tp(o)}function aR(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Rt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Tp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:os*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function cR(e,t,n,o=!1){const r=Sa;r.presence=nR(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<sg.retard+sg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ee(),c=i(),u=i(),f=i();if(!o&&c<Rt.lointains/3600*s){const d=iR(i,t,n);r.eclairs.push(a?g3(d):d)}if(!o&&r.calme>Rt.ecart&&u<Rt.eclairs/3600*s*s*1.6){const d=sR(i,t,f<Rt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(g3(d));else{r.eclairs.push(d);const h=Math.round(Rt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(aR(i,d,t))}}}function lR(){let e=0;for(const t of Sa.traits){const n=(t-sg.retard)/60;n>0&&(e+=.6*si(n/.8)*(1-si((n-1.5)/3.5)))}return Rt.pluie*(.8*Sa.presence+Math.min(1,e))}function uR(){return Sa.eclairs.length>0}function fR(e,t){const n=[];if(e<=0)return n;for(const o of Sa.eclairs){const r=eh(o)*Rt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*si(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function dR(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const ux=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function hR(e){return 1-ux.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Dc=3;function pR(e,t,n){const o=Yr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(os/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=lx(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=Wh(h,r),x=Wh(h+1,r),w=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return w+(A-w)*b}}function Vm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([pR(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return lx((u/i-.5)*2.4+.5)}}function mR(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=os*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=si(a)*Math.min(1,.45+.75*r),u=1-si((i-o)/120),f=si(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function gR(e){return{corps:Vm(e.graine,e.periode,260,5),detail:Vm(e.graine+7,e.periode,70,4),bord:Vm(e.graine+13,e.periode,340,3)}}let vd=null,y3=!1;function yR(){if(vd||y3)return vd;const e=[];for(const t of ux){const n=Math.ceil(os*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Dc),r=Math.ceil(n/Dc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return y3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=gR(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=mR(t,f,h*Dc,d*Dc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return vd=e,vd}let cc=null;function m8(e,t){if(cc&&cc.W===e&&cc.H===t)return cc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Dc),a.height=Math.ceil(t/Dc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(cc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},cc)}function g8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function y8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let b3=[];function bR(e,t,n){const o=hl(n),r=b3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),x8(i,t.width,t.height,n),b3[e]={cle:o,toile:s},s):null}let x3=null,du=null,Md=0;const xR=.5/255;function ig(e,t,n,o,r,s){if(!o.length)return;const i=m8(t,n);if(i){if(x3!==o){x3=o,du=null,Md=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?eR:ZB;Md=Math.min(1,Md+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);du=g8(du,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,hl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}du&&Md*s>=xR&&y8(e,i.c,t,n,du,s)}}function vR(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),b8(e,t,n,o,r,s,i,a)}function b8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-Wh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function x8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=hl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function MR(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=yR(),u=m8(t,n);if(!c||!u)return;const f=n/os,d=-(1-Sa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const w=b*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=x+d*.6,L=y.r*f;h=g8(h,{x0:M-L,y0:A-L,x1:M+L,y1:A+L});const E=p.createRadialGradient(M,A,0,M,A,L);for(let C=0;C<=6;C++)E.addColorStop(C/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-C/6,1.6))})`);p.fillStyle=E,p.fillRect(M-L,A-L,2*L,2*L)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),ux.forEach((y,b)=>{const M=c[b],x=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=bR(b,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-Wh(w,x);E<t;E+=x)e.drawImage(A,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,b8(g,t,n,M.sombre,x,M.haut*f,w,d),g.globalAlpha=1),vR(u.bx,t,n,M.clair,x,M.haut*f,w,d);const L=u.bx;L.globalCompositeOperation="source-in",L.drawImage(u.a,0,0),x8(L,u.b.width,u.b.height,Hh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&y8(e,u.d,t,n,h)}function wR(e){const t=eh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*eh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*eh(e,n=>!!n.premier)+3*t),avance:e.age<0?lx((e.age+5)/5):1}}const v8=[[9,.05],[4,.13],[1.5,.9]];function M8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of v8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,hl(r,0)),d.addColorStop(1,hl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let v3=new WeakMap;function M3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=v8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),M8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function w8(e,t,n,o,r,s,i){const a=Math.min(1,Rt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=wR(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?KB(Hh,r,.25):Hh;if(e.save(),e.translate(f.x-(s-f.defile0)*tR[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;M8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${hl(y)}|${b}|${g}`;let x=v3.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:M3(m,m.brins.filter(A=>A.niveau===0),y,g,b),branches:M3(m,m.brins.filter(A=>A.niveau!==0),y,g,b)},v3.set(f,x));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,L]of[[x.branches,p],[x.tronc,h]])!A||L<.01||(e.globalAlpha=L,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const A8={actif:!1};function fx(){return A8.actif&&l.lives<=1}const hu=.17,Jm=.43,Cs=.83,n0=e=>Math.max(0,Math.min(1,e)),Mt=e=>{const t=n0(e);return t*t*(3-2*t)},w3=e=>{const t=n0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function AR(e){const t=Mt(e/hu),n=n0((e-hu)/(Cs-hu)),o=.8*Mt((e-hu)/(Jm-hu))+.2*Mt((e-Cs)/((1-Cs)*.7)),r=1-Mt((e-Cs)/((1-Cs)*.6)),s=n0((e-Jm)/(Cs-Jm)),i=n0((e-Cs)/(1-Cs)),c=-.3*t*(1-w3(n*3))+3*Math.PI*w3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function dx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function CR(e,t,n,o,r,s){if(r<=0||r>=1||ee())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*Mt(r);e.save(),e.strokeStyle=Xe,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const Q=rr,ko=26,Wt=ko,Wr=Q.detache+Q.elan,Bc=Q.hisse+Q.coups*Q.coup,xi=Bc+Q.pose,C8=xi+Q.formation,zo=C8+Q.tient,k8=zo+Q.retrait,Jc=k8,Vi=Jc+Q.fane,Vs={mue:xi,mueFin:C8,lache:zo,retraitFin:k8,vol:zo+Q.reprise,feuille:Vi,fin:Vi+Q.feuille},kR=(()=>{const e=Array.from({length:Q.coups},(o,r)=>r===0?.55:r===Q.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),me=(e,t)=>e[t];function LR(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function L8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*Q.vaEtVient*n;return{dx:Q.balance*Math.sin(r)*o,dy:Q.chute*Math.pow(n,1.3),rot:Q.incline*Math.cos(r)*o,a:n<.5?1:1-Mt((n-.5)/.5),u:n}}const ER=e=>Mt((e-xi)/Q.efface);function SR(e){return e<zo||e>=Vs.vol?0:-3*Math.sin(Math.PI*(e-zo)/Q.reprise)}function A3(e,t,n,o,r,s){return{t:Q.detache-1,e:s/Q.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Wt),qy:new Float32Array(Wt),qxAvant:new Float32Array(Wt),qyAvant:new Float32Array(Wt),nee:!1,chute:null,glisse:0}}function E8(e,t){const n=Q.queue*e,o=Q.masse*Q.pesanteur*e,r=o/Q.raideur,s=t/2-n-Q.pointe-o/Q.raideurQueue-r;return{L:n,poids:o,bas0:t-Q.tenue*e,haut:s}}function PR(e,t,n,o){const{poids:r,bas0:s,haut:i}=E8(e.e,o),a=r/Q.raideur,c=L=>{const E=kR[L];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<Q.hisse)return{x:e.xBille,y:s,k:Q.raideur,ecrase:0,effort:0};if(t>=Bc){const L=t>=Jc?i+Q.descend*Mt((t-Jc)/Q.fane):i;return{x:n/3,y:L,k:Q.raideur,ecrase:0,effort:0}}const u=Math.min(Q.coups-1,Math.floor((t-Q.hisse)/Q.coup)),f=(t-Q.hisse-u*Q.coup)/Q.coup,d=c(u),h=c(u+1),p=L=>L>0&&L<Q.coups?Q.cede*e.e:0,m=d.y+p(u),g=Q.creux*e.e,y=h.y-Q.depasse*e.e;let b,M,x,w=0,A=0;if(f<.2)w=Mt(f/.2),b=m+g*w,M=d.x,x=Q.raideur*.85;else if(f<.74){const L=(f-.2)/.54;A=Math.sin(Math.PI*L),w=1-Mt(L/.3);const E=Mt(L);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=Q.raideur*1.5}else b=y+(h.y+p(u+1)-y)*Mt((f-.74)/.26),M=h.x,x=Q.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:w,effort:A}}function TR(e,t,n,o){const{L:r,poids:s}=E8(e.e,n),i=t>=Q.accroche&&t<zo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-Q.freinCoeur*e.vx,f=o.k*(o.y-e.y)-Q.freinCoeur*e.vy;if(i&&t<xi){const d=e.bx-(e.x-Math.sin(e.rot)*Q.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*Q.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,Q.raideurQueue*(p-r)+Q.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/Q.masse*.25)*Q.freinBalance,e.bvy=(e.bvy+(-(b*g)/Q.masse+Q.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function DR(e,t){return e<Q.arret?t*Mt((e-Wr)/(Q.arret-Wr)):e<zo?t-7:Math.max(.01,(t-7)*(1-Mt((e-zo)/Q.retrait)))}function BR(e,t,n,o,r,s){if(t<Q.accroche||t>=zo)return null;if(t<xi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*Mt((t-xi)/Q.formation)]}function RR(e,t,n,o,r,s){if(t<Wr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=Q.queue*e.e,d=DR(t,f)/(Wt-1),h=BR(e,t,n,o,r,s);for(let p=1;p<Wt;p++){const m=(me(i,p)-me(c,p))*.985,g=(me(a,p)-me(u,p))*.985;c[p]=me(i,p),u[p]=me(a,p),i[p]=me(i,p)+m,a[p]=me(a,p)+g+.12}if(t>=Q.arret-4&&t<Q.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Wt-7;g<Wt;g++){const y=(g-(Wt-8))/7;i[g]=me(i,g)+z((p-me(i,g))*.05,-3,3)*y,a[g]=me(a,g)+z((m-me(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Wt-1]=h[0],a[Wt-1]=h[1];else for(let p=1;p<Wt-1;p++)i[p]=me(i,p)+(me(i,p-1)+me(i,p+1)-2*me(i,p))*.3,a[p]=me(a,p)+(me(a,p-1)+me(a,p+1)-2*me(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Wt-1;m++){const g=me(i,m+1)-me(i,m),y=me(a,m+1)-me(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Wt-1&&h?0:1,w=M+x;if(!w)continue;const A=(b-d)/b/w;i[m]=me(i,m)+g*A*M,a[m]=me(a,m)+y*A*M,i[m+1]=me(i,m+1)-g*A*x,a[m+1]=me(a,m+1)-y*A*x}if(!(t<zo))for(let p=1;p<Wt;p++){const m=me(i,p)-me(i,p-1),g=me(a,p)-me(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=me(i,p-1)+m/y*d,a[p]=me(a,p-1)+g/y*d)}}function C3(e,t,n){const o=z((t-Wr)/(Q.arret-Wr),0,1),r=n-Q.tenue*e.e;return LR([e.x0,e.y0-6*Q.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function S8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===Q.accroche&&(e.bx=me(e.qx,Wt-1),e.by=me(e.qy,Wt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Wr){const g=Mt((o-Q.detache)/Q.elan);e.y=e.y0-6*Q.gonfle*g,e.largeur=e.large0*(1+Q.gonfle*g)}else if(o<Q.arret-6){const[g,y]=C3(e,o,n),[b,M]=C3(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+Q.gonfle);e.largeur=x+(Q.largeur-x)*Mt((o-Wr)/(Q.arret-Wr))}else if(o<Vi){const g=PR(e,o,t,n);r=g.ecrase,s=g.effort,TR(e,o,n,g),e.largeur=Q.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=L8(o-Vi,Q.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=Q.masse*Q.pesanteur*e.e,c=o>=Q.accroche&&o<zo,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=Mt((o-Jc)/Q.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Jc&&o<Vi&&(e.largeur=Q.largeur*(1-.12*f));const d=z((o-Q.hisse)/(Bc-Q.hisse),0,1)*Q.coute;if(o<Jc?e.terni=d:o<Vi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=Q.arret-6&&o<Vi){const g=-Math.atan2(me(e.qx,4)-me(e.qx,0),Math.max(1,me(e.qy,4)-me(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+Q.penche*f;const h=o>=Bc?Mt((o-Bc)/(xi-Bc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/Q.largeur;RR(e,o,t,n,e.x-Math.sin(e.rot)*Q.pointe*e.sy*p,e.y+Math.cos(e.rot)*Q.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Wr&&e.y>=Q.largeur*.75&&(e.relais=o)}function FR(e,t,n){return e.t<xi?[e.vuX,e.vuY]:[t/3,n/2+SR(e.t)]}const yt=rr;function ag(e,t,n){return Math.max(t,Math.min(n,e))}function cg(e){const t=ag(e,0,1);return t*t*(3-2*t)}function k3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const $R=yt.dessous-yt.detache-yt.elan;function Wm(e,t,n,o){const r=ag((e-yt.elan)/$R,0,1),s=r*r,i=[0,-6*yt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=k3(i,a,c,u,s),[h,p]=k3(i,a,c,u,Math.max(0,s-.03)),m=ag(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+yt.gonfle+(o-1-yt.gonfle)*cg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function qR(e,t,n,o){if(e<yt.elan){const m=cg(e/yt.elan),g=1+yt.gonfle*m;return{dx:0,dy:-6*yt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=yt.flanche-yt.detache;if(e<r)return Wm(e,t,n,o);const s=Wm(r,t,n,o),i=Wm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=yt.tombeDernier-yt.detache,u=Math.min(e,c)-r,f=cg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+yt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=L8(e-c,yt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function IR(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/yt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function _R(e,t){if(ee())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=A3(l.width-30,-20,yt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+yt.sous-c,bas:i.bottom,porte:yt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=A3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let wc=null;function OR(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function P8(e){return e.dernier?qR(e.age,e.cx,e.cy,e.porte):IR(e)}function T8(){const e=l.sauveur,t=e?P8(e):null;if(!e||!t){wc?.remove(),wc=null;return}wc??=OR(),wc.style.height=`${e.bas}px`;const n=wc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function UR(){const e=l.sauveur;e&&(e.age++,P8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||S8(t,l.width,l.height),t.t>Vs.feuille&&(t.glisse+=_h.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Vs.fin&&(l.porteur=null)),(wc||l.sauveur)&&T8()}function NR(){l.sauveur=null,l.porteur=null,T8()}const q0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],L3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function QR(e){let t=L3[0]?.parts??{};for(const n of L3)e>=n.a&&(t=n.parts);return t}function jR(e,t){const n=q0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of q0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function E3(e,t){const n=q0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of q0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const Hm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",S3=e=>e==="porte"||e==="serie";function Dp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function D8(e){return Math.max(0,e-Tt)/2}function GR(e,t){return Math.max(0,e)*oi*Qb.allure+D8(t)}function zR(e,t){return Math.max(0,e-D8(t))/(oi*Qb.allure)}function VR(e){return e==="haut"?"bas":"haut"}function lg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function JR(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<et.apres||n)return!1;l.dernierFendu=!0;const o=Re()<.5?"haut":"bas",r=t===1?Wn(et.distMin,et.distMax):Wn(et.foncerMin,et.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function WR(e,t){if(e.x-t.dist<=l.birdX+Tt+et.gardeFonce)return!1;const n=e.x-t.dist-et.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??pe;if(o.x<e.x&&o.x+r>n)return!1}return!0}function HR(e,t){const n=e.x+(e.w??pe),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-et.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=zR(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Tt-c*Dp())}return r}function P3(e,t){return t.sens===-1&&!WR(e,t)&&(t.sens=1,t.dist=Wn(et.distMin,et.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,HR(e,t)),t.dist>=et.reculMin)}function YR(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-lg(t.t/et.recul))*t.dist}function T3(e){return e.x>l.birdX+Tt+et.garde}function D3(){return!l.injecting&&l.tnPhase==="none"}function XR(e,t){const n=e.w??pe,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<et.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:et.eclatVie})}}function KR(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??pe,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=VR(t.cote),t.etat="fini",XR(e,t.cote)}function ZR(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??pe,r=n.sens===-1?et.declicFonce:et.declic;if(t.x+o/2>l.width*r)continue;D3()&&T3(t)&&P3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<et.presage)continue;D3()&&T3(t)&&P3(t,n)?KR(t,n,e):n.etat="fini"}else{const o=lg(n.t/et.recul);n.t=Math.min(et.recul,n.t+l.slowMul),t.x+=(lg(n.t/et.recul)-o)*n.dist*(n.sens??1),n.t>=et.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const ug=["dot","square","diamond","bar"];function B8(e,t){const n=ug[Re()*ug.length|0];if(n==="bar"){const o=Wn(22,50),r=Wn(8,16);return Re()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function eF(e=!1){const t=8+Math.min(8,l.progress*.015)+Re()*12,n=22,o=B8(n+Re()*(l.height-2*n),t);oF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function tF(e,t){const{width:n,height:o}=l,r=Dp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??pe)<=l.birdX-Tt)continue;const y=YR(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Tt))/r,c=s?Math.max(0,i+(s.w??pe)-(l.birdX-Tt))/r:0,u=a-Math.max(Qb.reaction,c),f=s?s.cy??o/2:l.birdY,d=GR(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function fg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function R8(e){return!e.dead&&!e.bouncy&&ug.includes(e.t)}function nF(e,t,n){const o=H2.garde;return n>e.x-o&&t<e.x+(e.w??pe)+o}function oF(e,t){const[n,o,r,s]=ua(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!nF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Tt,g+y/2+i+Tt])}const c=R0()<X2.jusqua?rF():[];if(!a.length&&!c.length)return;const u=l.height,f=X2.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=fg(d,t,u-t,[...a,...h])??fg(d,t,u-t,a);p!==null&&(e.y=p)}function rF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<X2.voisins;t--){const n=l.obs[t];!n||!R8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function dg(e,t){const[n,o]=tF(e,t),r=Re(),s=l.width,i=l.obs.filter(u=>{if(!R8(u))return!1;const[f,,d]=ua(u);return d>s-H2.garde&&f<s+pe+H2.garde}),a=i.map(u=>{const[,f,,d]=ua(u);return[f-e-Tt,d+e+Tt]}),c=fg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ua(u);if(d<=c-e-Tt||f>=c+e+Tt)continue;const h=c-e-Tt-d,p=c+e+Tt-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function sF(e=null){const t=z(l.currentGap+(Re()-.5)*20,60,180),o=dg(t/2,t/2+8),r={t:"couloir",x:l.width,w:pe,cy:o,gap:t},s=JR(r,e);return l.obs.push(r),s}function iF(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Wn(50,100),m=h/2+20,g=f===null?dg(h/2,m+o):z(f+(Re()<.5?-1:1)*Wn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:pe,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=yD,l.serieCD=bD;return}let r=130-Math.min(70,l.progress*.05)-Re()*55;r=z(r,40,130);const i=r/2+20,a=dg(r/2,i+o);l.obs.push({t:"gate",x:t,w:pe,cy:a,gap:r,half:i,scored:!1,flash:0})}const F8=2;function $8(){const e=z(q8(40),50,110),t=Math.max(40,e-60);return Wn(t,e)}function q8(e){return(l.width-(l.birdX+e))/Dp()-F8}function B3(e,t){return Math.max(1,Math.min(Wn(45,90),I8(e,t)))}function I8(e,t){const n=Dp()+Math.max(0,-t);return(e-(l.birdX+40))/n-F8}function _8(e){const t=Math.max(1,I8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function O8(e,t){const n=e+Re()*(l.height-2*e);return t?t.hauteur(n,e):n}function th(e="simple",t){const{dirs:o}=Jh("bomb");l.obs.push({t:"bomb",x:l.width,y:O8(22,t),life:0,fuse:t?t.meche():$8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function nh(e="simple",t){const{dirs:o}=Jh("bombsq");l.obs.push({t:"bombsq",x:l.width,y:O8(30,t),life:0,fuse:t?t.meche():$8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function R3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Re()*(l.height-44),s:e?e3*sn.taille:e3,...e?{rare:!0,battu:0}:{}})}function aF(){const e=pe+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Ym=.02,cF=.03*sn.part;function lF(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=R0()+xD),R0()<l.coeurApres}function uF(){Si("decor");const e=Re(),t=lF();if(e<Ym)return l.lives<ao&&!t?R3():l.lives===ao&&e<cF&&n8("coeurRare")?R3(!0):q3($3(e/Ym));q3($3(U8(e,Ym,1)))}function U8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const F3=3;function $3(e){const t=QR(R0()),n=E3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return Hm(n)&&l.mursDus.length<F3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=S3(n)&&!r(n)?n:null,u}const s=u=>Hm(u)&&l.couloirCD>0||S3(u)&&l.porteCD>0||r(u);if(!s(n))return n;Hm(n)?l.mursDus.length<F3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of q0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=jR(n,t);return E3(U8(e,a,c),i)}function q3(e){switch(e){case"flottant":case"retour":return eF(e==="retour");case"porte":case"serie":return iF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=sF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return th("simple");case"gigogne":return th("gigogne");case"muette":return th("muette");case"carree":return nh("simple");case"carreeGigogne":return nh("gigogne");case"carreeMuette":return nh("muette")}}function fF(e){const{tn:t}=l;if(!t)return;Si("afflux");const n=26,o=n+Re()*(l.height-2*n),r=B8(o,e*Wn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Re()<.5?-1:1)*Wn(.42,.84),c=Math.atan2(i,s)+a,u=Wn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function hg(e){return e.trem!==void 0}function hx(e,t=Er){const n=hg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function N8(e,t=Er){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function oh(e,t=Ea,n=Er){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Xe.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function Q8(e,t=Er,n=Ea){for(const o of hx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const dF=Math.max(Er.terniT,dr.terniT);function hF(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<dF&&t.terni++}const pF=[1,1.5,2];let Bp=1;function bse(){return Bp}function xse(e){pF.includes(e)&&(Bp=e)}function j8(e){return e*Bp}function mF(e){return e/Math.sqrt(Bp)}let G8=Oe.echos;function gF(){return G8}function vse(e){G8=e}const yF={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let pg={...yF};function z8(){return pg}function Mse(e){pg={...pg,...e}}function nt(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const V8=4,Wc=512,oo=96,J8=1.5,I3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],bF=7,xF=9.4,W8=.9,H8=1.6,_3=Math.PI*2,Rp=CD;function vF(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function MF(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const wF=1+Rp.irregulier*(W8+H8),O3=new Map;function AF(e){let t=O3.get(e);if(t)return t;t=new Float32Array(Wc*oo);const n=I3.map(([s,i],a)=>({m:s,a:i,p:nt(7,e,a,0)*_3,w:(nt(7,e,a,1)-.5)*xF})),o=I3.reduce((s,[,i])=>s+i,0),r=Array.from({length:bF},(s,i)=>({th:nt(7,e,10+i,0)*_3,l:.12+nt(7,e,10+i,1)*.25,u0:nt(7,e,10+i,2),ul:.25+nt(7,e,10+i,3)*.4}));for(let s=0;s<Wc;s++){const i=MF(s/Wc*4);for(let a=0;a<oo;a++){const c=a/(oo-1)*J8;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*oo+a]=1+Rp.irregulier*(W8*u/o+H8*f)}}return O3.set(e,t),t}function CF(e,t,n,o){const r=AF(e),s=vF(t,n)/4*Wc,i=Math.min(oo-1.001,Math.max(0,o/J8*(oo-1))),a=Math.floor(s)%Wc,c=(a+1)%Wc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*oo+u]+(r[c*oo+u]-r[a*oo+u])*f,p=r[a*oo+u+1]+(r[c*oo+u+1]-r[a*oo+u+1])*f;return h+(p-h)*d}function kF(e,t,n,o){return Math.min(1,Y8(e,t,n,o))**(1/Rp.lent)}function Y8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(CF(o,e,t,r/n)*n)}function LF(e,t){return Math.min(1,Math.max(0,e)/(wF*t))**(1/Rp.lent)}const EF=32,I0=4,ze=Math.round(Oe.de/N),SF=Math.round(Oe.fin/N)-ze,Js=(()=>{const e=Oe.accelere,t=Math.max(N,e.fin-ze*N),n=SF*N,o=Math.LN2/e.doublement,r=c=>Oe.elan.part*-Math.expm1(-c/Oe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*N);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function X8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Js.length-1;for(;o-n>1;){const i=n+o>>1;Js[i]<=t?n=i:o=i}const r=Js[n],s=Js[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function PF(e){const t=e-ze;if(t<=0)return 0;const n=Js.length-1;if(t>=n)return 1;const o=Math.floor(t);return Js[o]+(Js[o+1]-Js[o])*(t-o)}function K8(e){return ze+Math.round(X8(e))}function TF(e){return ze+Math.floor(X8(e)-1e-6)}function pr(){return K8(1)}const Z8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eC(e){return Oe.pas*e/375}function tC(e,t,n,o,r){const s=e>0&&e<n?(nt(I0,e,t,0)-.5)*Oe.bouge*r:0,i=t>0&&t<o?(nt(I0,e,t,1)-.5)*Oe.bouge*r:0;return[e*r+s,t*r+i]}function DF(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const pu=new Map;function px(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=pu.get(o);if(r!==void 0)return r;let s=DF(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,Y8(u-n.x,f-n.y,s,V8))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return pu.size>=4&&pu.delete(pu.keys().next().value),pu.set(o,s),s}function U3(e,t,n){const o=Math.min(1,e/Oe.elan.part),r=Oe.proche*e+(1-Oe.proche)*o*nt(I0,t,n,2);return K8(r)}function mx(e){return kt.point.coeur*e/Z.ecranRef}function N3(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return kF(g*M,y*M,i,V8)}function*nC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Oe.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=N3(e,t,u,f,c,n,o,r);if(d>=Oe.morceaux){const h=U3(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,U3(N3(e,t,h,p,1,n,o,r),h,p),1)}}}function BF(e){for(;;){const t=e.next();if(t.done)return t.value}}const mu=new Map,RF=4;function FF(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=mu.get(o);if(r)return r;const s=eC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=px(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=tC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);BF(nC({ny:a,sx:u,sy:f},i,n,c,mx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return mu.size>=RF&&mu.delete(mu.keys().next().value),mu.set(o,h),h}function $F(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function qF(e,t,n,o,r,s=!1){const i=FF(n,o,r),a=$F(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*IF(e,t,n,o,r,s=2e3){const i=eC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let C=0;C<=a;C++){C&&C%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=tC(C,P,a,c,i);f[C*(c+1)+P]=S,d[C*(c+1)+P]=T}}const p=ze,m=pr()-p,g=px(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*nC({ny:c,sx:f,sy:d},a,n,g,mx(t),(C,P,S,T)=>{y[C*c+P]=S,b[C*c+P]=T},Math.max(1,Math.floor(s/(Oe.bloc*c))));const M=new Uint8Array(u),x=Math.min(1,r);let w=p;for(let C=0;C<u;C++){C&&C%s===0&&(yield);const P=Math.floor(C/c),S=C-P*c,T=P*(c+1)+S,B=(P+1)*(c+1)+S,R=(f[T]+f[B]+f[B+1]+f[T+1])/4;(d[T]+d[B]+d[B+1]+d[T+1])/4;const F=y[C];if(b[C]){const q=b[C]===1?x*Oe.envolFin:x;M[C]=nt(I0,P,S,3)<q?1:0}S===c-1&&Math.abs(R-e/2)<EF+i&&(w=Math.max(w,F))}const A=new Int32Array(m+2);for(let C=0;C<u;C++)A[y[C]-p+1]++;for(let C=1;C<A.length;C++)A[C]+=A[C-1];const L=A.slice(0,m+1),E=new Uint32Array(u);for(let C=0;C<u;C++)E[L[y[C]-p]++]=C;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:A,basFini:w}}function oC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function _F(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function OF(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-ze+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function UF(e,t){const n=Math.floor(t/e.ny);return Math.floor(nt(I0,n,t-n*e.ny,4)*4294967296)}function NF(e){if(e<ze)return 0;const t=Math.max(Oe.lisere.min/N,Oe.lisere.part*(pr()-ze));return Z8((e-ze)/t)}function rC(e){return e<ze?0:Z8((e-ze)/(Oe.zephyr/N))}function QF(e,t){return t>=e.basFini}function jF(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;oC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Hc=(e,t,n)=>Math.max(t,Math.min(n,e)),gu=(e,t,n)=>e+(t-e)*n,Yh=e=>{const t=Hc(e,0,1);return t*t*(3-2*t)},gs=Math.round(Z.montee/N),sC=Math.round((Z.montee+Z.effondrement)/N);function GF(e){const t=1-Z.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(Z.accel*o)-1)/(Math.exp(Z.accel)-1)}const Q3=(()=>{const t=1-(1-(1-Z.douceur))/2;return Z.accel/(Math.expm1(Z.accel)*t)})(),zF=Math.round(Oe.de/N)*N/Z.montee,iC=1.3;function aC(e,t){const o=iC*(1-t)/((1-zF)*Z.montee)*Pa/Math.max(1e-6,e);return Hc((o-Q3)/(1-Q3),0,1)}function cC(e,t){return t*e+(1-t)*GF(e)}function VF(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;cC(s,t)<e?n=s:o=s}return(n+o)/2}const Pa=Z.effondrement+Z.entree;function JF(){const e=Z.seuil,t=Z.ecranRef,n=Ff({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/Z.rMontee),r=Math.log(e.r*n/Z.rMontee)/o,s=Z.montee+Pa,i=aC(o,kt.point.coeur/Z.rMontee),a=Math.min(Z.montee+VF(r,i)*Pa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/N);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*N,ajout:c}}const St=JF(),Mr=Math.round((Z.montee+Pa)/N)+St.ajout;function ht(e){const t=e*N;if(t<=St.a)return e;const n=t-St.a;if(n>=St.horloge)return e-St.ajout;const o=St.duree/St.horloge,r=Math.PI*n/St.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(St.a+St.duree*i/Math.PI)/N}const lc={milieu:St.milieu,b:St.a+St.duree};function WF(e){const t=ht(e)*N-St.a;return t>0&&t<St.duree?Math.sin(Math.PI*t/St.duree)**2:0}const Xa=Math.round((St.a+St.horloge/2)/N);function lC(e){const t=ht(e)*N;return 1-Yh((t-(St.milieu-Z.seuil.eteint))/Z.seuil.eteint)}const mg=Math.round(Oe.de/N);function uC(e){return Yh((ht(e)*N-Z.montee)/Pa)}function HF(e){const t=ht(e)*N;if(t<Z.montee)return{phase:"montee",part:Math.max(0,t/Z.montee)};const n=t-Z.montee;if(n<Z.effondrement)return{phase:"effondrement",part:n/Z.effondrement};const o=n-Z.effondrement;return o<Z.entree?{phase:"entree",part:o/Z.entree}:{phase:"tube",part:0}}function Vo(e){const t=ht(e)*N;return{montee:Hc(t/Z.montee,0,1),effondrement:Hc((t-Z.montee)/Z.effondrement,0,1),entree:Hc((t-Z.montee-Z.effondrement)/Z.entree,0,1)}}function Ff(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function YF(e,t,n){const o=Vo(e).montee,r=t.h/Z.ecranRef,s=Z.rMontee*r,i=Ff(t,n),a=Vo(mg).montee;let c=e>=mg?gu(kt.point.coeur*r,s,((o-a)/(1-a))**iC):0;const u=Hc((ht(e)*N-Z.montee)/Pa,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*cC(u,aC(g,kt.point.coeur/Z.rMontee)))}const f=Yh(PF(e))**2,d=gu(t.x+t.w*Z.x,t.x+t.w/2,f),h=gu(t.y+t.h*Z.y,t.y+t.h/2,f),p=pr()*N,m=Yh((ht(e)*N-p)/Math.max(N,Z.montee+Pa-p));return{x:gu(d,n.x,m),y:gu(h,n.y,m),r:c}}const gg=qe.cadre,XF=(e,t,n)=>Math.max(t,Math.min(n,e)),wd=(e,t,n)=>e+(t-e)*n,Yc=ze,fC=Mr-Math.round(gg.avance/N),dC=Mr-1,KF=1.5;function ZF(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=XF(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:wd(d,p,y/g),y0:wd(h,m,y/g),x1:wd(d,p,(y+1)/g),y1:wd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function e$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function t$(e,t,n,o){return e.map((r,s)=>{const i=e$(r);return{...r,tb:Math.min(dC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:nt(5,s,0,1)<Math.min(1,gg.envol*j8(gg.densite))}})}function n$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(dC,Math.max(i.tb,n))}})}function o$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Di=(e,t,n)=>Math.max(t,Math.min(n,e)),r$=(e,t,n)=>e+(t-e)*n,Kt=e=>{const t=Di(e,0,1);return t*t*(3-2*t)};function s$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const i$=s$(.2,.7,.3,1),ii=ge.monts,In=ge.zephyr,yg=ii.traversee+ii.descente,gx=[0,1,2,3].map(e=>ii.debut+e*ii.ecart),bg=In.naissanceDebut,xg=bg+In.naissanceDuree,vg=xg+In.voyage,hC=vg+In.deroule,eu=hC+In.plane,a$=ge.ciel.debut+ge.ciel.duree,ir=Math.max(gx[3]+yg+ii.sechage,ge.bandeau.debut+ge.bandeau.echelon+ge.bandeau.fondu,ge.cadre.debut+ge.cadre.fondu,eu+.3,a$+ge.page.lavage+ge.page.retardVrai),c$=Di(ge.reserve.extinction,eu,ir-.3),pC={main:eu},l$=Math.round(ir*60);function Xh(e,t){const n=ge.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Di((e-n.debut)/n.duree,0,1),a=.7*i+.3*Kt(i);return{y:r+(s-r)*a,e:a}}function u$(e,t){const n=ge.ciel;let o=n.debut,r=n.debut+n.duree;if(Xh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;Xh(i,t).y<e?o=i:r=i}return r}function yx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Kh=Math.PI*2,f$=Kh*yx(5,1,2,3),d$=Kh*yx(5,4,5,6);function h$(e,t){return ge.ciel.ondulation*t*(1/3*Math.sin(Kh*e/(60*t)+f$)+2/3*Math.sin(Kh*e/(220*t)+d$))}function mC(e){return Kt((e-ge.ciel.debut)/ge.ciel.duree)}function gC(e){return 1-mC(e)}function p$(e,t,n,o,r){const s=gx[e];if(t<s)return null;const i=(t-s-yg)/ii.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Di((t-s)/yg,0,1),u=a*ii.traversee/ii.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Kt(i),seche:!0}}function m$(e,t){return Di((t-gx[e])/.5,0,1)}function g$(e,t,n,o){const r=u$(t,n)+(o?ge.page.retardVrai:0);return Di((e-r)/ge.page.lavage,0,1)}function Mg(e){return 1-Kt((e-.15)/.4)}const y$=10.5;function b$(e){if(e>=ir)return null;const t=c$,n=1-Kt((e-t)/(.6*(ir-t))),o=1-Kt((e-(t+.3*(ir-t)))/(.7*(ir-t))),r=ge.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function x$(e,t,n,o,r=1){if(e<bg)return null;const s=In.naissanceRayon/y$,i=b$(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(In.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<xg){const p=Kt((e-bg)/In.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Kt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:In.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<vg){const p=Kt((e-xg)/In.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:r$(s,1,p),peur:In.peur*(1-p),regard:f(g,y)}}if(e<hC){const p=(e-vg)/In.deroule,m=Kt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-In.souffle*r*Math.sin(Math.PI*Di(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<eu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function v$(e,t,n){const o=Kt((e-.6)/.4);if(o<=0)return null;const r=1-Kt((e-(ir-.3))/.3),s=ge.reserve,i=e<eu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=ir?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function M$(e,t,n,o=!1){const r=ge.bandeau;return o?n>=r.debut?1:0:i$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function yC(e,t=!1){const n=ge.cadre;return t?e>=n.debut?1:0:Kt((e-n.debut)/n.fondu)}function w$(e){return Di((e-eu)/ge.stick,0,1)}function A$(e){return e<ge.rampe?0:Kt((e-ge.rampe)/(ir-ge.rampe))}function C$(e){return 1-Kt((e-(ir-ge.pluie))/ge.pluie)}function Bi(e=l){return e.gcPhase!=="none"}function ta(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function k$(e=l){return e.gcPhase==="montee"&&e.gcT>=mg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Jo(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ys(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*N:0}function wg(e=l){return e.gcPhase==="retour"&&ys(e)>=pC.main}const Xm=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pl(e){const t=Vo(e),n=$e.zephyr,o=Math.max(Xm((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Xm(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Xm((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function L$(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return A$(ys(e));case"effondrement":return 1-Vo(e.gcT).effondrement;default:return 0}}function rs(e=l){return e.gcPhase==="retour"?mC(ys(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-uC(e.gcT)}function E$(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Yc+qe.relais;case"retour":return yC(ys(e),t)<1;default:return!0}}function ml(e,t=l){return ta(t)||Bi(t)&&t.gcPremier.coupe[e]}function S$(e,t=l){const n=t.gcPremier.depart[e];if(!Bi(t)||n<0)return null;const o=(t.gcT-n)*N/qe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function gl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ne.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Fp(){return Math.min(l.width,l.height)}function Xt(){return Fp()*cn.coeur/jb}function P$(){return Fp()*.174}function bx(){return Fp()*cn.portee/jb}function j3(){return Fp()*cn.rupture/jb}function T$(){return l.currentSpeed*(cn.vit/2.4)}function yl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/P$(),0,1);return n+(1-n)*o}function ss(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function D$(e,t,n){e8(e,t,n)}function bC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Ag(e,t){const n=e.w??pe,o=Zl(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(bC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function is(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function G3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??pe)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*yl(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),is(x)}function B$(e,t){const n=e.x+(e.w??pe)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(G3(e,n,(i+a)/2,e.w??pe,a-i,1)),u-c>3&&t.push(G3(e,n,(c+u)/2,e.w??pe,u-c,-1))}function $p(){const{braise:e}=l;e&&(dr.tremble>0?e.trem=0:xC())}function xC(){const{braise:e}=l;if(!e)return;const t=dr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(is({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(is({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}Q8(e,t,gi),l.braise=null}function R$(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(is({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Ka(){const{relic:e}=l;e&&(Er.tremble>0?e.trem=0:vC())}function vC(){const{relic:e}=l;if(!e)return;const t=Er,n=e.s*.6-wp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(is({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(is({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}Q8(e),l.relic=null}function F$(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Zb(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Ka(),$p())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/Xd),s=e+Xt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=cn.fond*r*l.slowMul;l.birdX=Math.min(e-Se,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,an+Se,t-an-Se);const d=Math.min(1,l.tnWarn/Xd);l.tnScroll=1-(1-ZM)*(1-(1-d)*(1-d)),l.tnWarn>=Xd&&(l.tn={x:e+Xt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=T$()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,cn.chase)*l.slowMul,n.y=z(n.y,Xt(),t-Xt()),n.ring+=.05*l.slowMul,n.x<-Xt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/tD)),l.tnScroll=1-(1-ZM)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Tf(l,"tn"))}function $$(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/bx()),c=Math.max(0,cn.force-cn.fond),u=(cn.fond+c*Math.pow(a,cn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,Se,n-Se),l.birdY=z(l.birdY,an+Se,o-an-Se),i<Xt()?l.invulnTimer>0||A8.actif?(l.birdX=z(l.birdX-r/i*(Xt()+6),Se,n-Se),l.birdY=z(l.birdY-s/i*(Xt()+6),an+Se,o-an-Se),!1):(e(),!0):!1}function z3(e,t,n){e8(e,t,n)}function q$(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Jo(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ua(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Jo(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Zl(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,w,A;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(w=y,A=-1):h<-.001?(w=b,A=1):y<b?(w=y,A=-1):(w=b,A=1),M<=w?(z3(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&_8(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(z3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=ua(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function I$(){const{tn:e}=l;if(!e)return;const t=bx()*1.1,n=Xt(),o=[];for(const r of l.obs){if(r.dead||ss(r))continue;const s=e.x-tx(r),i=e.y-nx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){V3(r)&&(Ag(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*cn.frag*.06*l.slowMul,(a<j3()||r.fat>=1||V3(r))&&(Ag(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){R$(r,o),r.dead=!0;continue}}}else D$(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<j3()){B$(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function V3(e){const t=e.w??pe;return e.x+t>l.width||e.x<l.birdX+KM.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=KM.pas)}function _$(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(fF(Xt()),l.tnAffluxT=eD):l.tnAffluxT=0}const Ad=()=>{},Ri={onDeath:Ad,onLaunch:Ad,onRelicCaptured:Ad,onStake:Ad};function MC(e){Object.assign(Ri,e)}const wC={relics:!1};function o0(e){return`Niveau ${e}`}const AC=[1,1.5,2,2.5,3];function _0(e){return AC[e-1]??1}function bl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const O$=120,CC=O$+350,U$=600,N$=1e3,Q$=CC+U$+N$,Cd=new WeakMap;function j$(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function G$(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Cd.set(e,(Cd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=o0(t),o.append(r),o.setAttribute("aria-label",n?`${o0(t)} réussi`:o0(t)),!(e instanceof HTMLElement))return;const s=e,i=Cd.get(s)??0,a=()=>Cd.get(s)===i&&s.isConnected;j$(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},CC)})}function z$(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function bs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Za(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&G$(o,H.active?H.level:null,t)}let Cg=-1,Zh=-1,O0=-1,kg=null,Rc=ao;const Ce={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let co=null;const Ta=()=>D("taw")?.querySelector(".g-head h2")??null;function mr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ce.chiffres.get(e);if(r?.size){ne(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function V$(){Cg=-1,Zh=-1,O0=-1,kg=null,Rc=ao,vx()}function qp(){const e=Math.floor(l.score);e!==Cg&&(Cg=e,mr("tawScore",e));const t=Math.floor(l.souffle);t!==Zh&&(Zh=t,mr("tawSouffle",t));const n=l.avale.rougit>0;n!==kg&&(kg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==O0&&(O0=o,as())}function as(){const e=Math.max(0,l.lives);e>ao&&(Rc=ex),bs("tawLives",e,Rc,Rc-ao),xx(),Rc>ao&&e<=ao&&Y$()}function xx(){const e=D("tawLives");if(!e||!Ce.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ce.coeurs.has(t.length-1-o)))}function kC(){const e=Ta();if(!e)return[];if(co===null){co=e.textContent??"",e.setAttribute("aria-label",co),ne(e);for(const t of co){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Lg(e){switch(e.sorte){case"coeur":Ce.coeurs.add(e.rang),xx();return;case"lettre":{Ce.lettres.add(e.rang),kC()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ce.chiffres.get(e.id)??new Set;t.add(e.rang),Ce.chiffres.set(e.id,t);const n=D(e.id);n&&mr(e.id,n.textContent??"");return}case"case":Ce.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ce.nom=!0,Ta()?.classList.add("parti");return}}function LC(){return[...co??Ta()?.textContent??""].length}function J$(e){switch(e.sorte){case"coeur":return Ce.coeurs.has(e.rang);case"lettre":return Ce.nom||Ce.lettres.has(e.rang);case"chiffre":return Ce.cases.has(e.id)||!!Ce.chiffres.get(e.id)?.has(e.rang);case"case":return Ce.cases.has(e.id);case"nom":return Ce.nom}}function W$(){return Ce.coeurs}function $f(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function tu(e){if(e.sorte==="lettre"){const t=Ta();if(!t||e.rang<0)return null;if(co!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ce.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function H$(e,t=!0){if(!Ce.coeurs.delete(e)||(O0=Math.max(0,l.lives),as(),!t))return;const n=$f(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function J3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function EC(){return Ce.coeurs.size>0||Ce.lettres.size>0||Ce.chiffres.size>0||Ce.cases.size>0||Ce.nom}function vx(){if(!EC())return;const e=Ce.coeurs.size>0,t=[...Ce.chiffres.keys()];if(Ce.coeurs.clear(),Ce.lettres.clear(),Ce.chiffres.clear(),e&&xx(),co!==null){const n=Ta();n&&(n.textContent=co,n.removeAttribute("aria-label")),co=null}for(const n of t){const o=D(n);o&&mr(n,o.textContent??"")}for(const n of Ce.cases)J3(D(n));Ce.cases.clear(),Ce.nom&&J3(Ta()),Ce.nom=!1}const Km=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Zm=!1;function SC(e){if(e===null){if(!Zm)return;Zm=!1;for(const s of Km)D(s)?.style.removeProperty("opacity");const r=Ta();r&&co!==null&&!EC()&&(r.textContent=co,r.removeAttribute("aria-label"),co=null);return}Zm=!0;const t=kC(),n=t.length+Km.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),Km.forEach((r,s)=>o(D(r),t.length+s))}function Y$(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Rc=ao,as()},{once:!0}))}function X$(){O0=Math.max(0,l.lives),as();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>ao?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Ru(e){Zh=e,mr("tawSouffle",e)}function K$(){const e=D("tawSouffle");e&&(ka(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function qf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&ka(t,"bump"))}function PC(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||ta(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!ml("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!ml("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Z$=60;function eq(){const e=Rf(),t=NL(Ll(O.heure,{trou:0,defi:O.etats.defi},0,e),e);return{jour:ey(t,QL),gris:ey(t,BQ),nuit:t.nuit,teinte:jL(t.nuit)}}let U0=1;function xs(){return U0}function Mx(e,t=1){const n=e.canvas;U0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-U0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let W3=-1;function tq(e=document.documentElement){const t=eq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Z$),r=t.nuit>0;if(o===W3&&r===e.classList.contains("nuit"))return;if(W3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);U0=1;return}const s=Ll(O.heure,{trou:0,defi:O.etats.defi},0,Rf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),U0=Number((t.teinte*100).toFixed(1))/100}const e1=new Map;function wx(e,t=xs()){const n=Math.min(1,k6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=e1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,e1.set(o,r)),r}function Ip(e,t=xs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function gn(e,t=xs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=e1.get(n);return o||(o=`#${Ip([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,e1.set(n,o)),o}function Ax(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!ml("bleue")}function Cx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!ml("rouge")}function t1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function kd(e,t){return e+Math.random()*(t-e)}function nq(e){if(e<0||e>=ct.duree)return 0;if(e<ct.montee)return e/ct.montee;const t=(e-ct.montee)/(ct.duree-ct.montee);return 1-t*t*(3-2*t)}function oq(e){const t=Math.round(kd(ct.vieMin,ct.vieMax)),n=kd(ct.elanMin,ct.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:kd(-.15,.15),vie:t,vieMax:t,r:kd(ct.rMin,ct.rMax),cote:e}}function Xc(e){if(e<0)return 0;const t=Math.min(1,e/ct.course);return(1-Math.cos(Math.PI*t))/2}function H3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ct.course&&(r=-1,o=0)):o>=0&&(o++,n=nq(o),o>=ct.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ct.tombe)),{presence:n,t:o,pret:t,c:r}}function Y3(e,t){if(!(t<0||t>=ct.emission))for(let n=0;n<ct.debit;n++)l.nueeGrains.push(oq(e))}function rq(){const e=Kl(),t=H3({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Ax()||t1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=H3({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Cx()||t1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,Y3("bleue",l.nueeBleueT),Y3("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ct.frein,s.vy=Math.max(-.35,Math.min(ct.erranceMax,s.vy+(Math.random()-.5)*ct.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const X3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],sq={bleue:X3(yi),rouge:X3(Yl)};function Ji(e,t=1){const[n,o,r]=Ip(sq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Eg=Ye.coudeTrait,yu=Eg*.9;function e2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function K3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Da(e,t+(n-t)*i/s,o));return r}function iq(e,t,n){const o=kx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(e2(e,K3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Ji(t.cote),Eg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));e2(e,K3(t,t.sBas,i,o),Ji(t.cote),Eg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Fc(t,i,n),u=Fc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Da(t,t.sBas,o):[a.x,a.y],h=u?Da(t,t.sHaut,o):[f.x,f.y];let p=Ji(t.cote),m=yu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Ji(t.cote,1-.75*Math.min(1,g)),m=yu+(.5-yu)*Math.min(1,g)}else{const g=$C(t,i,n);g>0&&(p=Ji(t.cote,1-.5*g),m=yu+(.6-yu)*g)}e2(e,[d,h],p,m)}}function aq(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)iq(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Ji(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Ji(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function at(e,t){return e+Math.random()*(t-e)}const tt={w:Ye.ref,bord:0,r:Ye.coudeR,cote:Ye.coudeCote,rb:Ye.coinBas,bas:Ye.basLong};function cq(e){Object.assign(tt,e)}function If(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function TC(e=tt){const t=If(e);return t.total>0?t.droit/t.total:1}function lq(e=tt){const t=If(e);return t.total>0?(t.droit+t.arc)/t.total:1}function uq(e,t=tt){const n=If(t),o=n.droit+n.arc+n.cote*Ye.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function fa(e,t,n=tt){const o=If(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function fq(e,t){return fa(e,Xc(t)).x/tt.w}function dq(e,t){return fa(e,Xc(t)).y}function _p(e){l.filetGrains.length<Ye.max&&l.filetGrains.push(e)}function hq(e,t){const n=fq(e,t),o=dq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ye.traineeDebit;s++){const i=Math.round(at(22,46));_p({cote:e,u:n,y:o+at(-1,1),vx:r*at(0,.35),vy:at(-.25,.45),vie:i,vieMax:i,r:at(.6,1.5)})}}function pq(e){const t=fa(e,1),n=t.x/tt.w,o=e==="bleue"?1:-1;for(let r=0;r<Ye.bris;r++){const s=Math.round(at(20,40));_p({cote:e,u:n,y:t.y,vx:o*at(.2,1.4),vy:at(-.8,1.4),vie:s,vieMax:s,r:at(.8,1.8)})}}function mq(e){if(yq(e),Math.random()>Ye.fumee)return;const t=Math.round(at(50,95)),n=at(.01,.49);_p({cote:e,u:e==="bleue"?n:1-n,y:at(-1,1),vx:at(-.12,.12),vy:at(-.22,.22),vie:t,vieMax:t,r:at(.6,1.7)})}function gq(e,t){const n=tt.bord+t;return{u:(e==="bleue"?n:tt.w-n)/tt.w,y:tt.r+Math.random()*tt.cote}}function yq(e){if(tt.cote<=0||Math.random()>Ye.fumeeCote)return;const t=Math.random()<.5,n=gq(e,t?-at(1,3):at(1,4)),o=Math.round(at(50,95)),r=e==="bleue"?1:-1;_p({cote:e,u:n.u,y:n.y,vx:r*(t?-at(.02,.1):at(.05,.3)),vy:at(-.15,.15),vie:o,vieMax:o,r:at(.6,1.7),pale:t?1:Ye.dedans})}function bq(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Xc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ye.coudeTombe),r.a===0&&(r.e=0))}function xq(e){if(l.injecting)return null;const t=S$(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function vq(){const e=ee();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(bq(n,o,r,xq(n)),e)continue;o>0&&hq(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&pq(n),r&&o<0&&mq(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ye.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const Z3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Mq={bleue:Z3(yi),rouge:Z3(Yl)};function na(e,t){const[n,o,r]=Ip(Mq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let e5=null,DC=0,Nr=null,n1=!1;function wq(){if(!Nr)return null;const e=Nr.y0-Nr.oy;return{yF:e,r:tt.r,haut:e+tt.r,bas:e+tt.r+tt.cote,xG:tt.bord-Nr.ox,xD:tt.w-tt.bord-Nr.ox}}let Ld=null;function Aq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;DC=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Nr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return cq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ye.basLong,(t/2-m-f)/2))}),d}function Cq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Aq(e,t,n);if(e!==e5&&(e5=e,Ld=e.getContext("2d"),n1=!1),!Ld)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,n1=!1),Ld.setTransform(r,0,0,r,0,0),{c:Ld,w:t,h:n,y0:o}}function t5(e,t,n,o){const r=fa(t,Xc(n)),s=r.x,i=o+r.y,a=Xc(n),c=Xc(Math.max(0,n-Ye.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=fa(t,c+(a-c)*y/u),M=fa(t,c+(a-c)*(y+1)/u),x=(y+1)/u;e.strokeStyle=na(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=wr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,na(t,1)),h.addColorStop(.45,na(t,.55)),h.addColorStop(1,na(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function o1(e){const t=l.coudes[e];return t.a>0&&t.e>TC()}function kq(){return!o1("bleue")&&!o1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function n5(e,t,n){const o=l.coudes[t],r=TC();if(!o1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=lq(),c=If(tt),u=(c.droit+c.arc+c.cote*Ye.fonduDepuis)/c.total,f=(w,A,L)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/L)),C=[];for(let P=0;P<=E;P++){const S=fa(t,w+(A-w)*P/E);C.push({x:S.x,y:n+S.y})}return C},d=w=>{e.beginPath(),w.forEach((A,L)=>L===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=wr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ye.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=na(t,s),e.lineWidth=Ye.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const x=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<x.length;w++){const A=u+(i-u)*(w+.5)/(x.length-1),L=1-uq(A),E=[x[w],x[w+1]];e.strokeStyle=g(o.a*L),e.lineWidth=Ye.coudeGomme,d(E),e.stroke(),e.strokeStyle=na(t,s*L),e.lineWidth=Ye.coudeTrait,d(E),e.stroke()}}function o5(e,t){if(!e)return;const n=o1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(tt.bord+tt.r-DC).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function r5(){const e=Cq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");o5(s,"bleue"),o5(i,"rouge");const a=kq()||ta();if(!(a&&!n1)&&(t.clearRect(0,0,n,o),n1=!a,!a)){n5(t,"bleue",r),n5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ye.grainAlpha*(c.pale??1);t.fillStyle=na(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&t5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&t5(t,"rouge",l.nueeRougeC,r),Nr&&aq(t,Nr.ox,Nr.oy),Mx(t)}}function Lq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Sg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[w,A]=e[b+1],[L,E]=_f(M,x,w,A,s,i),C=Math.hypot(L-s,E-i);C<c&&(c=C,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(x-i)<Math.abs(A-i))&&(g=b)}const y=(b,M)=>{const x=[b];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const L=e[w],E=x[x.length-1];if((L[0]!==E[0]||L[1]!==E[1])&&x.push(L),w===g)break;w=(w+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Op(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Pg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function N0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function _f(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function t2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let w=g;w<=y;w++)c[x*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Eq=[];function BC(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Eq}function r0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Sq(e,t,n){const o=e/2,r=t/2;let s=t*Yt.hauteur/2,i=s*Yt.rapport;i>e*Yt.largeur/2&&(i=e*Yt.largeur/2,s=i/Yt.rapport);const a=[];for(let p=2;p<=Yt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Yt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Pq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Tq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const x=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);u.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[u,f]}function s5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const i5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Dq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function Bq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Yt.desordre)*t,i+(y+.5+(n()-.5)*Yt.desordre)*t])}const d=Yt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[C,P]of f)y=Math.min(y,Math.floor(C/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(C/d)),x=Math.max(x,Math.floor(P/d));const w=M-y+1,A=x-b+1,L=Array.from({length:w*A},()=>[]);f.forEach(([C,P],S)=>{L[(Math.floor(P/d)-b)*w+Math.floor(C/d)-y].push(S)});const E=[];return f.map((C,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const B=Math.floor(C[0]/d),R=Math.floor(C[1]/d);E.length=0;for(let q=-1;q<=1;q++)for(let $=-1;$<=1;$++){const j=B+q-y,U=R+$-b;if(j<0||U<0||j>=w||U>=A)continue;const Y=L[U*w+j];for(const W of Y){const oe=f[W];W!==P&&Math.abs(oe[0]-C[0])<=d&&Math.abs(oe[1]-C[1])<=d&&E.push(W)}}E.sort((q,$)=>q-$);let F=s5(S,C);for(const q of E){const $=f[q];if(S.length<3||Math.hypot($[0]-C[0],$[1]-C[1])<1e-6)continue;const j=$[0]-C[0],U=$[1]-C[1];j*j+U*U>4*F*(1+1e-9)+1e-6||([S,T]=Tq(S,T,C,$,q),F=s5(S,C))}return{x:C[0],y:C[1],poly:S,nb:T}})};let p=h();for(let y=0;y<Yt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Dq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let A=-1;A<=1;A++)for(let L=-1;L<=1;L++){const E=m.get(i5(M+A,x+L));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const w=[y,b];return m.set(i5(M,x),w),w};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,w)=>{const A=g(x);if(b.length&&b[b.length-1]===A){M[M.length-1]=y.nb[w];return}b.push(A),M.push(y.nb[w])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Rq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function RC(e,t){return Math.max(Yt.passage*e,2*t+1+2*Yt.ploieMin)}const FC=e=>e/2-1,Ed=3;function a5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function Fq(e,t,n,o,r,s,i,a=Yt.voronoi){const c=Sq(e,t,r),u=o==="voronoi"?Bq(c,n*a,r):Pq(c,e,t,n),f=u.map(I=>I.poly.length>=3&&c.dedans(I.x,I.y)),d=RC(o==="voronoi"?n*a:n,s),h=(I,_)=>{const J=u[I],K=J.nb[_];return K>=0&&!!f[K]&&Rq(J,_)>=d},p=(I,_)=>{const J=u[I].nb[_];return J<0||!f[J]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((I,_)=>{if(!f[_]||m[_]>=0)return;const J=g.length;let K=0;m[_]=J;for(const re=[_];re.length;K++){const ye=re.pop();u[ye].nb.forEach((ke,Ie)=>{h(ye,Ie)&&m[ke]<0&&(m[ke]=J,re.push(ke))})}g.push(K)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,w=1/0,A=[[0,0],[0,0]],L=0;if(u.forEach((I,_)=>{if(!f[_]||m[_]!==y)return;const J=I.poly.length,K=re=>{const[ye,ke]=I.poly[re],[Ie,Ct]=I.poly[(re+1)%J];return p(_,re)&&ke-Ct>=Math.abs(Ie-ye)&&ke>Ct};for(let re=0;re<J;re++){if(!K(re)||K((re-1+J)%J))continue;let ye=re;for(;K((ye+1)%J)&&(ye+1)%J!==re;)ye=(ye+1)%J;const ke=I.poly[re],Ie=I.poly[(ye+1)%J],Ct=ke[1]-Ie[1],de=FC(n);if(de<i+2||Ct<2*de+2||Math.abs(Ie[0]-ke[0])>.6*Ct)continue;const Ot=Math.min(Math.max(I.y,Ie[1]+de+1),ke[1]-de-1),we=(ke[0]+Ie[0])/2+Math.abs(Ot-t/2)*3;if(we>=w)continue;const As=IM=>[ke[0]+(Ie[0]-ke[0])*(ke[1]-IM)/Ct,IM],Pr=As(Ot-de),md=As(Ot+de),qM=Math.max(Pr[0],md[0])+de+1;T(I.poly,qM,Pr[1],md[1])&&S(_,re,ye,Math.min(Pr[0],md[0])-.5,Ot-de-Ed,Ot+de+Ed)&&(w=we,b=_,M=re,x=ye,A=[Pr,md],L=qM)}}),b<0)return null;{const I=u[b],_=I.poly.length;if(x!==M){const J=[];for(let ye=0;ye<_;ye++)(M<=x?ye>M&&ye<=x:ye>M||ye<=x)||J.push(ye);const K=J.map(ye=>I.poly[ye]),re=J.map(ye=>ye===M?-1:I.nb[ye]);M=J.indexOf(M),I.poly=K,I.nb=re}}const E=new Uint8Array(u.length);E[b]=1;for(const I=[b];I.length;){const _=I.pop();u[_].nb.forEach((K,re)=>{h(_,re)&&!E[K]&&(E[K]=1,I.push(K))})}u.forEach((I,_)=>{E[_]||(f[_]=!1)});const C=new Int32Array(u.length).fill(-1),P=[];u.forEach((I,_)=>{f[_]&&(C[_]=P.length,P.push({x:I.x,y:I.y,poly:I.poly,nb:[]}))});function S(I,_,J,K,re,ye){for(let ke=0;ke<u.length;ke++){if(!f[ke]||m[ke]!==y)continue;const Ie=u[ke],Ct=Ie.poly.length;for(let de=0;de<Ct;de++)if(!h(ke,de)&&!(ke===I&&(_<=J?de>=_&&de<=J:de>=_||de<=J))&&a5(Ie.poly[de],Ie.poly[(de+1)%Ct],K,re,ye))return!1}return!0}function T(I,_,J,K){return[J+s,(J+K)/2,K-s].every(re=>N0(I,_,re)&&qq(I,_,re)>=s)}const B=[];u.forEach((I,_)=>{if(!f[_])return;const J=C[_];P[J].nb=I.nb.map((K,re)=>h(_,re)?C[K]:(K>=0&&f[K]&&K>_&&B.push({base:[I.poly[re],I.poly[(re+1)%I.poly.length]],cases:[J,C[K]]}),-1))});const R=[],F=u[b],q=F.poly[M],$=F.poly[(M+1)%F.poly.length];u.forEach((I,_)=>{f[_]&&I.poly.forEach((J,K)=>{!p(_,K)||_===b&&K===M||R.push({a:J,b:I.poly[(K+1)%I.poly.length],i:C[_],pris:!1})})});const j=(I,_)=>Math.abs(I[0]-_[0])<.01&&Math.abs(I[1]-_[1])<.01,U=[q,$];let Y=$,W=[$[0]-q[0],$[1]-q[1]];for(let I=0;I<=R.length&&!j(Y,q);I++){let _=null,J=1/0;for(const K of R){if(K.pris||!j(K.a,Y))continue;const re=[K.b[0]-K.a[0],K.b[1]-K.a[1]],ye=Math.atan2(W[0]*re[1]-W[1]*re[0],W[0]*re[0]+W[1]*re[1]);ye<J&&(J=ye,_=K)}if(!_)return null;_.pris=!0,U.push(_.b),Y=_.b,W=[_.b[0]-_.a[0],_.b[1]-_.a[1]]}if(!j(Y,q))return null;U[U.length-1]=q;for(const I of R)I.pris||B.push({base:[I.a,I.b],cases:[I.i,I.i]});const{haut:oe,bas:ue}=Sg(U,A),Le=[oe,ue].map(I=>{const[_,J,K]=I,re=Math.hypot(J[0]-_[0],J[1]-_[1])<Yt.recolle,[ye,ke]=re?[J,K]:[_,J];return ke&&ke[0]-ye[0]<-.5*Math.abs(ke[1]-ye[1])?null:ye});if(!Le[0]||!Le[1]||(A=[Le[0],Le[1]],!T(F.poly,L,A[0][1],A[1][1])))return null;{const I=Math.min(A[0][0],A[1][0])-.5,_=A[0][1]-Ed,J=A[1][1]+Ed;for(let K=1;K<U.length;K++)if(a5(U[K-1],U[K],I,_,J))return null}return{cases:P,cote:n,entree:C[b],contour:Iq(U,r),bouche:A,xEntree:L,fixes:B,grille:null,creusage:{suite:Yt.suite,porte:Yt.porte}}}function $q(e,t,n,o,r,s){const i=n,a=FC(n);if(a<r+2)return null;const c=RC(n,o),u=Math.min(t*Ii.hauteur/2,e*Ii.largeur/2),f=Math.max(2,Math.floor(u/i-Ii.coeur)),d=$=>(Ii.coeur+$-1)*i,h=[1,Ii.premier];for(let $=2;$<=f;$++){const j=h[$-1],U=2*Math.PI*(d($)+i/2)/j,Y=2*d($)*Math.sin(Math.PI/(2*j));h.push(U>Ii.dedouble*i&&Y>=c?j*2:j)}const p=[0];for(let $=1;$<=f;$++)p.push(p[$-1]+h[$-1]);const m=h[f],g=($,j)=>{const U=h[$];return p[$]+(j%U+U)%U},y=$=>m/h[$],b=e/2,M=t/2,x=2*Math.PI/m,w=Math.PI-x/2,A=$=>w+($%m+m)%m*x,L=($,j)=>{const U=A(j);return[b+$*Math.cos(U),M+$*Math.sin(U)]},E=($,j)=>[b+$*Math.cos(j),M+$*Math.sin(j)],C=($,j,U)=>{const Y=Math.max(2,Math.ceil((U-j)*x*$/4)),W=A(j),oe=[L($,j)];for(let ue=1;ue<Y;ue++)oe.push(E($,W+(U-j)*x*ue/Y));return oe.push(L($,U)),oe},P=d(f+1),S=Math.asin(a/P),T=E(P,Math.PI-S),B=E(P,Math.PI+S),R=()=>{const $=Math.max(1,Math.ceil((x/2-S)*P/4)),j=A(0),U=A(1),Y=[L(P,0)];for(let W=1;W<$;W++)Y.push(E(P,j+(Math.PI-S-j)*W/$));Y.push(T,B);for(let W=1;W<$;W++)Y.push(E(P,Math.PI+S+(U-Math.PI-S)*W/$));return Y.push(L(P,1)),Y},F=[];{const $=d(1),j=y(1),U=Array.from({length:Ii.premier},(Y,W)=>C($,W*j,(W+1)*j));F.push({x:b,y:M,poly:U.map(Y=>Y[0]),nb:U.map((Y,W)=>g(1,W)),arcs:U,fin:U.flatMap(Y=>Y.slice(0,-1))})}for(let $=1;$<=f;$++){const j=h[$],U=y($),Y=d($),W=d($+1);for(let oe=0;oe<j;oe++){const ue=oe*U,Le=ue+U,I=[],_=[],J=[];if($===f){const Ie=$===f&&oe===0?R():C(W,ue,Le);I.push(Ie[0]),_.push(-1),J.push(Ie)}else{const Ie=h[$+1]/j,Ct=y($+1);for(let de=0;de<Ie;de++){const Ot=C(W,ue+de*Ct,ue+(de+1)*Ct);I.push(Ot[0]),_.push(g($+1,oe*Ie+de)),J.push(Ot)}}I.push(L(W,Le)),_.push(g($,oe+1)),J.push(null),I.push(L(Y,Le)),_.push($===1?0:g($-1,Math.floor(oe*h[$-1]/j))),J.push(C(Y,ue,Le).reverse()),I.push(L(Y,ue)),_.push(g($,oe-1)),J.push(null);const K=[];I.forEach((Ie,Ct)=>{const de=J[Ct];de?K.push(...de.slice(0,-1)):K.push(Ie)});const re=A(ue)+U*x/2,[ye,ke]=E((Y+W)/2,re);F.push({x:ye,y:ke,poly:I,nb:_,arcs:J,fin:K})}}const q=[];for(let $=0;$<m;$++){const j=F[g(f,$)].arcs?.[0];q.push({base:j,graine:s(),chute:s(),rebours:!1})}return{cases:F,cote:n,entree:g(f,0),contour:q,bouche:[B,T],xEntree:Math.max(B[0],T[0])+a+1,fixes:[],grille:null}}function qq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=_f(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Iq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function _q(){const e=wq();if(e)return e;const t=l.width,n=l.height,o=Ye.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ge,xD:t+Ge}}let r1=0;const Tg=(e,t,n)=>e+(t-e)*n,Oq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},wt=(e,t)=>e+Math.random()*(t-e),he=(e,t)=>e.pts[t],xl=e=>e.cote==="bleue"?-1:1;function Uq(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Nq(e){let t=vl(e);const n=Sx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Px(t,n),o++;return Math.max(1,o)}function kx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Ge;const t=l.dlLab,n=l.width+Ge;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Da(e,t,n){if(t<e.arc){const o=-Math.PI/2+xl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Fc(e,t,n){const o=he(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Qq(e,t){return Oq(e.necrose,e.cede,t)}function $C(e,t,n){return t>=Ae.jonction||n>=e.cede?0:Qq(e,n)*(1-t/Ae.jonction*.6)}function jq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ae.points,c=l.dlFilD,u=Math.round((o<0?Ae.cedeBleue:Ae.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ae.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Da(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(wt(Ae.boutMin,Ae.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(he(f,g-1).coupe=0),p=g-1}}return f}function Gq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Nq(e),l.dlRetrait={bleue:!1,rouge:!1},r1=l.dlS,ee())return;const t=_q();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(jq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function zq(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function Up(e){l.dlGrains.length<Ae.grains&&l.dlGrains.push(e)}function c5(e,t,n){Up({k:"fibre",cote:e.cote,x:t-xl(e),y:n,vx:-xl(e)*wt(15,65)/60,vy:wt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function qC(e,t,n,o,r){const s=Math.round(wt(30,42));Up({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:wt(.6,1.3)})}function Dg(e,t,n,o){Up({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(o?-30:-18,o?30:18)/60,vy:(wt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:wt(.45,1)})}function Vq(e,t,n,o){const r=Math.round(wt(Ae.poussiereTientMin,Ae.poussiereTientMax)),s=r+36;Up({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(-6,6)/60,vy:(wt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:wt(.5,1.1),tient:r,suit:o})}function Bg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)IC(e,r,s,t);e.cote==="rouge"&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,t));const n=1/(60*Ae.sous),o=he(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=he(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?xl(e):-xl(e);s.px=s.x-a*Ae.fouet*i*n}}function IC(e,t,n,o){if(he(e,t).chute===1/0){for(let r=t;r<=n;r++)he(e,r).chute=o;for(let r=t;r<n;r++)he(e,r).mort=o+wt(Ae.boutVieMin,Ae.boutVieMax);t-1===e.iM&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,o))}}function Jq(e,t,n){const o=l.height,r=l.dlS,s=kx(e),i=t.xPente-Nf(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Tg(Of(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Tg(Uf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=he(e,h).s&&IC(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=he(e,e.iM).s,Bg(e,n))}function Wq(e,t){for(let s=0;s<=e.fin;s++)he(e,s).chute=Math.min(he(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(wt(3,e.fin-3));he(e,i).coupe=Math.min(he(e,i).coupe,t+Math.round(wt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;he(e,s).mort=t+Tg(Ae.defaitMin,Ae.defaitMax,z(i,0,1))*wt(.85,1)}}function Hq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Ge,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Nf(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Of,Uf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function Yq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function Xq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=r1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Ge;for(let f=3;c&&f<=e.fin;f++){const d=he(e,f);if(d.x<u&&N0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Hq(t,c))for(let p=3;p<=e.fin;p++){const m=he(e,p),g=n[p];if(Yq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){he(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)he(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=he(e,f),h=he(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ae.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Vq(e,y+wt(-1.2,1.2),b+wt(-1.2,1.2),a):Dg(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=he(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=wt(10,50)/60;qC(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function Kq(e,t,n){const o=e.pts.length-1,r=xl(e),s=1/(60*Ae.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ae.sous;f++){for(let d=0;d<=o;d++){if(Fc(e,d,t))continue;const h=he(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ae.bombe:-r*Ae.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,L]=h.ph;g+=Ae.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Ae.tordY*Math.sin(9.1*u+L)}const b=p?Ae.amortiChute:Ae.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ae.g+y)*i}for(let d=0;d<Ae.iterations;d++){if(a){const h=he(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=he(e,h);if(p.coupe<=t)continue;const m=he(e,h+1),g=c*(1+.9*$C(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ae.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=he(e,h);Fc(e,h,t)?[p.x,p.y]=Da(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Fc(e,f,t)||he(e,f-1).coupe<=t||he(e,f).coupe<=t)continue;const d=he(e,f-1),h=he(e,f),p=he(e,f+1),m=((d.x+p.x)/2-h.x)*Ae.lisse,g=((d.y+p.y)/2-h.y)*Ae.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=he(e,f);Fc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=he(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function Zq(e,t,n){const o=kx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Uq(t/Math.max(1,Ae.decolle*l.dlFilD)),e.sHaut>=e.long&&Bg(e,t)):n?Jq(e,n,t):Bg(e,t),e.lache<0)){const[s,i]=Da(e,e.sHaut,o);if(e.sHaut>0&&c5(e,s,i),e.sBas<e.long){const[a,c]=Da(e,e.sBas,o);c5(e,a,c)}}t>=e.cede&&he(e,0).chute===1/0&&Wq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(Kq(e,t,o),e.cote==="rouge"&&n&&Xq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=he(e,Math.floor(Math.random()*Ae.jonction));qC(e,s.x,s.y,wt(-18,18)/60,wt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=he(e,s);if(t<i.chute||i.coupe<=t)continue;const a=he(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Dg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Dg(e,c,u,!0)}}function eI(e,t){for(let n=0;n<e.pts.length-1;n++){const o=he(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function tI(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)Zq(r,e,t);l.dlFils=l.dlFils.filter(r=>!eI(r,e));const n=l.dlS-r1;r1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Np=6,_C=Math.PI/6,l5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function rh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function u5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function f5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function OC(e,t,n,o,r){const s=u5(e,t,n),i=u5(e,t,o),a=f5(e,t,n),c=f5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const w=x/b,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function Lx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const nI=Math.PI/9;function s1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Lx(e[a-n],e[a],e[a+n]),s>nI))break}return r}function d5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Lx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=rh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(s1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(s1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...OC(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function h5(e,t,n=Np){const o=rh(e),r=rh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,s1(a,c,-1,u),s1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=rh(a),h=OC(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const p5=()=>!1;function oI(e,t=Np,n=!1,o=_C,r=p5,s=p5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!l5(c,a))&&i.push(a)}if(n){for(;i.length>2&&l5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return d5([d,...h,d],t,o,r,s)}return i.length<3?i:d5(i,t,o,r,s)}const rI=.12,m5=.14;function g5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function UC(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function sI(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function iI(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=sI(UC(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-m5,Math.min(m5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*rI}}}const Ge=.75,Wo=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function Ba(){return te.boule+.75}function aI(e){return Math.max(0,(e-2*Ba()-1)/2)}function cI(e,t,n){let o=Math.max(5,Math.floor(t*te.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*te.largeur,r*te.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-te.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ge,xPente:Math.min(u-n,Math.max(n,e*te.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function y5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=r0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-te.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ge,xPente:Math.min(f-n.cote,Math.max(n.cote,e*te.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const lI=["rectangle","grille","voronoi","rond"];function uI(e,t=Re){const n=lI.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*fI(e,t,n,o,r){if(o==="rond"){const i=$q(e,t,n,Ba(),Se,r);if(i)return{plan:y5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Fq(e,t,n,o,r,Ba(),Se);if(a)return{plan:y5(e,t,a),forme:a};yield}const s=cI(e,t,n);return{plan:s,forme:Lq(s)}}let NC=null;function wse(e){NC=e}function Of(e,t,n){return n>=e.xBouche?null:QC(e,n,t/2-e.demi,e.milieu-e.g)}function Uf(e,t,n){return n>=e.xBouche?null:QC(e,n,t/2+e.demi,e.milieu+e.g)}function Nf(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function QC(e,t,n,o){const r=Nf(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Kc=e=>1<<e;function Ex(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function b5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Ex(e,s))e.ouvert[s]&Kc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ra(e,t){const n=e.cases[t];return[n.x,n.y]}function dI(e,t){return Ex(e,t).filter(([,n])=>e.ouvert[t]&Kc(n)).length}function hI(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const C=t()<o?f.length-1:Math.floor(t()*f.length),P=f[C],S=Ex(e,P).filter(([R])=>!u[R]);if(!S.length){f.splice(C,1);continue}const[T,B]=S[Math.floor(t()*S.length)];c[P]=c[P]|Kc(B),c[T]=c[T]|Kc(s[T].nb.indexOf(P)),u[T]=1,f.push(T)}const d=b5({cases:s,ouvert:c},i),h=Array.from({length:a},(C,P)=>P).filter(C=>C!==i&&dI({cases:s,ouvert:c},C)===1).sort((C,P)=>d[P]-d[C]),p=h[Math.floor(h.length*r)]??a-1,m=b5({cases:s,ouvert:c},p),g=Pg(e.contour.map(C=>C.base),e.contour.map(C=>C.rebours)),[y,b,M,x]=r0(g),w={x0:y,y0:b,x1:M,y1:x},A=Sg(g,e.bouche);let L=e.cote;s.forEach((C,P)=>{C.poly.forEach((S,T)=>{if(!(c[P]&Kc(T)))return;const B=C.poly[(T+1)%C.poly.length];L=Math.min(L,Math.hypot(B[0]-S[0],B[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:aI(L),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:t2(s.map(C=>r0(C.fin??C.poly)),w,e.cote,0),seauxMurs:t2([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=yI(E,e.fixes,t),E.joints=pI(E.murs,g),e.grille||(E.contour=gI(e.contour,E.joints),E.enroule=Sg(Pg(E.contour.map(C=>C.base),E.contour.map(C=>C.rebours)),e.bouche)),E.seauxMurs=t2(E.murs.map(C=>r0(C.base)),w,e.cote,2*Ba()+E.ploie),E}function pI(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=_f(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function mI(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function jC(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function gI(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function yI(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ra(e,e.entree),[d,h]=Ra(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[w,A]=b[b.length-1],E=Math.hypot(M-u,x-f)<=Math.hypot(w-u,A-f)?b:[...b].reverse(),[C,P]=E[0],[S,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(C-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Kc(M))return;const x=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[x,w];m(y,b,x[0]<w[0]||x[0]===w[0]&&x[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Fa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*x+.2*T)},A=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=w(S);A.push([i+f*S+p*T,a+d*S+m*T])}return A}const L=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[B,R]=e[P];L.push(L[P-1]+Math.hypot(B-S,R-T))}const E=L[L.length-1];let C=1;for(let P=0;P<=s;P++){const S=P/s,T=S*E;for(;C<e.length-1&&L[C]<T;)C++;const[B,R]=e[C-1],[F,q]=e[C],$=Math.hypot(F-B,q-R)||1,j=P===s?1:(T-L[C-1])/$,U=w(S);A.push([B+(F-B)*j-(q-R)/$*U,R+(q-R)*j+(F-B)/$*U])}return A}function Qf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-te.mouDebut)/(1-te.mouDebut),0,1),1.2)}function GC(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function x5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=GC(e,t,s,i,a,c);u&&o(u)}}function zC(e){return Math.ceil(Op(e)/4)}function bI(e,t,n,o,r){const s=Ba(),i=e.ploie,a=BC(e.seauxMurs,t.x,t.y);for(const c of e.contour)x5(t,s,Fa(c.base,c.graine,n,o,i,zC(c.base)),r);for(const c of a){const u=e.murs[c];x5(t,s,Fa(u.base,u.graine,n,o,i),r)}xI(e,t,s)}function xI(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=_f(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=N0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function vI(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*te.elan)*(1-te.frottement),i.vy=(i.vy+o*te.elan)*(1-te.frottement);const a=Math.hypot(i.vx,i.vy);a>te.vMax&&(i.vx*=te.vMax/a,i.vy*=te.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,bI(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+te.rebond)*d*u,i.vy-=(1+te.rebond)*d*f)});return i}function da(e){return e.cote*.42}function MI(e,t,n){const[o,r]=Ra(e,e.sortie);return Math.hypot(t-o,n-r)<da(e)}function i1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Fa(u.base,u.graine,t,n,o,zC(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(jC(e,g[0],g[1])||Lx(p[p.length-2],g,m[1])<=_C)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=h5(s[f],s[u]);continue}const[y,b]=h5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function VC(e,t,n){return Pg(i1(e,t,n),e.contour.map(o=>o.rebours))}function JC(e,t,n){const o=te.sortie,r=da(e);if(n<o.effaceFin){const[a,c]=Ra(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Wo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Qp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return wI(h)}function wI(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function AI(e,t,n){return t+n>=e.xGoulot}function CI(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Wo(Math.min(1,e/te.paniqueMonte))}return 0}function kI(e){return e.xEntree-Ba()+.5}function WC(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Of(e,t,f+m),y=Uf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function Sx(e,t){const n=e/(te.arriveeMax-te.freinage/2);return Math.max(.5,t,n)}function Px(e,t){const n=Math.max(.5,t),o=n*te.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function jf(e){const t=1-l.dlS/vl(e);return z((t-.45)/.5,0,1)}function HC(e,t){return Wo((e-.1-.6*t)/.3)}function LI(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,hn=null,Ka(),$p()}let hn=null;function EI(){const e=l.width,t=l.height;if(hn&&(hn.W!==e||hn.H!==t)&&(hn=null),!hn){const n=Fh("formeDedale"),o=NC??uI(l.dlForme,n),r=Fh("dedale");hn={W:e,H:t,forme:o,rng:r,essais:fI(e,t,YC(te.cases),o,r),trace:null}}if(!hn.trace){const n=hn.essais.next();return n.done&&(hn.trace=n.value),!1}return!0}function YC(e){return e[Math.min(l.dlCompte,e.length-1)]}function SI(){const e=EI(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<te.blanc||!e||!hn?.trace)return;const{plan:o,forme:r}=hn.trace;l.dlForme=hn.forme,l.dlPlan=o,l.dlLab=hI(r,hn.rng),hn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=vl(o),l.dlXG=-Ge,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(YC(te.chrono)*60),l.dlChrono=l.dlChronoMax,Gq(o)}function vl(e){return l.width+Ge-e.xPente+Nf(e)+10}function Gf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,zq(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Tf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=M6,l.invulnTimer=90)}function PI(e){(l.dlBoule>0||TI(l.dlS,Sx(vl(e),l.currentSpeed))<=te.mue+te.roulade||AI(e,l.birdX-l.dlS,Se))&&XC()}function TI(e,t){let n=0;for(;e>0&&n<1e4;)e=Px(e,t),n++;return n}function XC(){const e=l.dlBoule+1/te.mue;l.dlBoule=e>1-1e-9?1:e}function DI(){return Se+(Ba()-Se)*l.dlBoule}function BI(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Of(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Uf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function RI(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*te.elan)*(1-te.frottement),c.vy=(c.vy+i*te.elan)*(1-te.frottement);const u=Math.hypot(c.vx,c.vy);u>te.vMax&&(c.vx*=te.vMax/u,c.vy*=te.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+te.rebond)*p*d,c.vy-=(1+te.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,w]of BI(e,t,n,o,c.x,a)){const A=GC(c,a,b,M,x,w);A&&f(A)}const[h,p]=WC(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function FI(e,t,n,o){const r=l.birdX,s=l.birdY;PI(e);const i=DI();if(l.dlBoule>0){const a=o>1?1/o:1,c=RI(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Qp(l.dlRot,c.x-r,c.y-s,te.boule);return}if(o>.001){const a=oi*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=WC(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function $I(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Zb(l)&&(l.dlTimer--,l.dlTimer<=0&&LI());return}if(l.dlPeurT++,l.dlPhase==="calme"){SI();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Gf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Px(l.dlS,Sx(vl(o),l.currentSpeed));const i=1-l.dlS/vl(o);l.dlXG=-Ge+(kI(o)+Ge)*i,FI(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/te.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){XC(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=vI(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,Qf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Qp(l.dlRot,u.x-a,u.y-c,te.boule),MI(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*te.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ra(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Wo((s/te.porte-.05)/.4),s>=te.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,OI(r));return}if(l.dlPhase==="teleporte"){UI(r,s);return}qI(s)}function qI(e){const t=rr;if(e===t.detache&&(fx()||(l.lives--,l.lives>0&&l.coups++),_R(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){Tx(e),e>=t.finPartie&&(l.lives=0,as(),Gf(!1),Ri.onDeath());return}e>=t.detache&&!ee()&&l.porteur?II(e):_I(e)}function II(e){const t=rr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)S8(n,o,r);if(e<t.accroche){Tx(e);return}const[s,i]=FR(n,o,r);e>t.accroche&&(l.dlRot=Qp(l.dlRot,s-l.birdX,i-l.birdY,te.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+te.boule*3?0:1,e>=Vs.mue&&(l.dlBoule=Math.max(0,1-(e-Vs.mue)/t.formation)),e>=Vs.mueFin&&(l.lookX=0,l.lookY=-1),e>=Vs.vol&&Gf(!0)}function _I(e){const t=rr.repli;if(e<t.remonte){Tx(e);return}l.dlEchelle=1,Ep(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Gf(!0)}function Tx(e){e<=te.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+te.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function OI(e){const t=Qf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...i1(e,t,n).map((r,s)=>g5(r,e.contour[s].chute)),...e.murs.map(r=>g5(Fa(r.base,r.graine,t,n,o,10),r.graine))]}function UI(e,t){const n=te.sortie,o=JC(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ge+.5}:null;for(const a of l.dlDebris)iI(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=da(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Qp(l.dlRot,c-l.birdX,0,te.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Gf(!0)}const jp=-1,KC=-2,v5=new WeakMap;function vi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function NI(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Sd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function QI(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=_f(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function jI(e,t){const n=t[0],o=t[t.length-1],r=NI(t);for(const a of BC(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(Sd(u,n)&&Sd(f,o)||Sd(u,o)&&Sd(f,n))return a}let s=KC,i=.05;return e.contour.forEach((a,c)=>{const u=QI(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function GI(e,t){const n=Op(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function ZC(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=vi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function ek(e,t,n,o){const r=ZC(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function tk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function nk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function M5(e,t,n){const o=vi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const zI=.7;function w5(e,t,n){const o=vi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>zI*Math.abs(i-r)}function zf(e){const t=v5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Op(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?jp:jI(e,vi(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],x)=>{const[w,A]=p[(x+1)%p.length];m+=b*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=r0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=ek(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:GI(vi(u,h[1].k),1.5),yc:h[1].y})}),v5.set(e,a),a}function Vf(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-te.effondre):0}function A5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return jf(e)>0;case"jeu":case"porte":return!0;case"effondre":return Vf()===0;default:return!1}}function Gp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Wo(jf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Wo(Vf()/(bn.retombee*60));default:return 0}}function VI(){const e=l.dlLab,t=Gp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=zf(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||N0(u,f-n,d)||N0(u,f-n,d-h))}}const Pd=0,Rg=1,Fu=2,Zc=3,er=bn.gouttes*2,JI=169,C5=1.2,WI=.035;function ok(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const rk=(()=>{const e=ok(53);return Array.from({length:er},()=>({l:4+e()*5,v:e()}))})();function HI(){return{lab:null,alea:ok(4321),x:new Float32Array(er),y:new Float32Array(er),al:new Float32Array(er),mode:new Uint8Array(er).fill(Zc),dir:new Int8Array(er),cible:new Float32Array(er),ici:new Int16Array(er),bord:new Int16Array(er)}}function sk(e){return Math.min(er,Math.round(bn.gouttes*e.cases.length/JI))}function ik(e,t,n,o){return Fa(e.base,e.graine,t,n,o,e.n)}function ak(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=ik(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const w=b+(x-b)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:tk(h,t)}function ck(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(M5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==jp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return M5(f,p,d)?{i:u,k:p,passe:!0}:null}function YI(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(w5(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=ck(e,t,y.i,y.k,g);if(!x)return null;const w=e.cases[x.i];if(w5(w,x.k,g))return null;x.passe&&b++;const A=t.bords[x.i]?.[x.k];if(A===jp)return{d:b,ligne:vi(w,x.k)};if(A===KC)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=XI(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const k5=1.5;function XI(e,t){const[n,o]=nk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-k5){a=d;continue}a=f===h?u:u+(d-u)*(i-k5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function L5(e){e.lab=null,e.mode.fill(Zc),e.al.fill(0)}function KI(e){const t=l.dlLab;if(!t){e.lab&&L5(e);return}e.lab!==t&&(L5(e),e.lab=t);const n=Gp(),o=Vf()>0,r=zf(t),{cases:s}=t,i=sk(t),a=Qf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>ak(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+rk[p].v*.8)*bn.chute;if(m===Zc){if(n<=0||o||e.alea()>WI)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],w=r.droite[M]-x,A=Math.min(3,w/4),L=x+A+e.alea()*(w-2*A),E=ZC(s[M],L)[0];if(!E)continue;const C=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=L,e.y[p]=(C>=0?h(C,L,E.y):E.y)+2,e.mode[p]=Pd,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Zc:Pd;continue}if(m===Pd){const M=e.x[p];let x=e.y[p]+y;const w=ek(s[b],M,e.y[p],f)?.[1];if(!w)e.mode[p]=Fu;else{const A=r.bords[b]?.[w.k];if(A>=0){const L=h(A,M,w.y)-C5;if(x>=L){x=L;const E=YI(t,r,b,w.k,e.alea);E?(e.mode[p]=Rg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=Fu}}else x>=w.y&&(A===jp?e.ici[p]=s[b].nb[w.k]:e.mode[p]=Fu)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Rg){const M=e.dir[p],x=e.x[p]+M*bn.glisse;let w=b,A=e.bord[p],L=!1;for(let E=0;E<32;E++){const[C,P]=nk(vi(s[w],A));if(M<0?x>=C:x<P)break;const S=ck(t,r,w,A,M);if(!S){L=!0;break}w=S.i,A=S.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=x,L)e.mode[p]=Fu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,x,tk(vi(s[w],A),x))-C5);const C=e.cible[p];(M>0?x>=C:x<=C)&&(e.mode[p]=Pd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Zc)}}}function ZI(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?jf(e):1,s:t?l.dlS:0,tau:Vf(),mol:Qf(),q:l.dlJeuT,reduit:ee()}}const E5=14;function e_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Op(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function t_(e,t){const n=zf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:HC(t.f,a.rang);d>.001&&i.push(e_(a.base,d));continue}const c=ik(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=E5*(1-Math.exp(-u/E5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const lk=5;function n_(e,t,n,o){const r=zf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:ak(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+bn.respire*.35*Math.sin(n*.021+i*1.7),p=bn.brumeHaut*e.cote*h*(1-o/lk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function o_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[VC(e,t.mol,t.q)]}const Mn=16,n2=8,o2=4;let Rr=null;function r_(e,t){if(!Rr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Rr={c:n,x:o}}return(Rr.c.width!==e||Rr.c.height!==t)&&(Rr.c.width=e,Rr.c.height=t),Rr.x}function bu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function s_(e,t){const n=l.dlLab,o=l.dlPlan,r=Gp();if(!n||!o||r<=.001)return;const s=zf(n),i=ZI(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?VC(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const R of y?[y]:o_(n,i))bu(e,[R],m,g),e.fill();e.globalAlpha=1;const b=c>0?Wo(c/(bn.retombee*60)):0,M=u?1:1+(bn.resserre-1)*(1-r),x=bn.portee*n.cote*(a?M:1)*(1+1.2*b),w=a?.35+.65*r:1-b,A=2/bn.flou,L=Math.ceil((h+2*Mn)*A),E=Math.ceil((p+2*Mn)*A),C=r_(L,E);if(!C||!Rr)return;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.globalAlpha=1,C.clearRect(0,0,L,E),C.setTransform(A,0,0,A,(Mn-f)*A,(Mn-d)*A);const P=s.droit||c>0?null:y??n.tour;P&&(C.save(),bu(C,[P]),C.clip()),C.strokeStyle="#000",C.fillStyle="#000",C.lineCap="butt",C.lineJoin="round";const{couches:S,debout:T}=t_(n,i);for(let R=0;R<n2;R++){const F=(R+1)*x/n2;C.globalAlpha=.04+.42*(1-R/n2),C.lineWidth=F,bu(C,S,0,F/2),C.stroke()}for(let R=0;R<o2;R++){const F=(R+1)*x*.5/o2;C.globalAlpha=(.06+.5*(1-R/o2))*bn.debout,C.lineWidth=F,bu(C,T,-F/2,0),C.stroke()}for(let R=0;R<lk;R++)C.globalAlpha=bn.brume*.24*(a?r:1),bu(C,n_(n,i,t.image,R)),C.fill();P&&C.restore();const B=C.createLinearGradient(0,d,0,d+p);t.teintes.forEach((R,F)=>B.addColorStop(F/Math.max(1,t.teintes.length-1),R)),C.globalCompositeOperation="source-in",C.globalAlpha=1,C.fillStyle=B,C.fillRect(f-Mn,d-Mn,h+2*Mn,p+2*Mn),e.globalAlpha=w,e.drawImage(Rr.c,0,0,(h+2*Mn)*A,(p+2*Mn)*A,m+f-Mn+i.s,g+d-Mn,h+2*Mn,p+2*Mn),e.globalAlpha=1}function i_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Vf()>0?1:Gp();if(a<=0)return;const c=sk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Zc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=rk[p].l;e.moveTo(g,y),t.mode[p]===Rg?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===Fu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(bn.encreGouttes*a*d/f),e.stroke())}}const r2=2026,a_=7e3,c_=2200,Td=1500,S5=10,el=.4,l_=2,u_=8e6;function f_(e,t,n){return n*el+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function d_(e,t,n){const o=e*2*t*(1+2*el),r=Math.min(l_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(u_/o)):r}function*h_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*el),i=d_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=Yr(r2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=bt.fond,c.fillRect(0,0,r,s);const d=(b,M,x,w,A)=>{for(const L of[0,-s,s])if(!(L&&(M+L+x<=0||M+L-x>=s)))for(const E of[-r,0,r]){const C=c.createRadialGradient(b+E,M+L,0,b+E,M+L,x);C.addColorStop(0,`rgba(${w},${A})`),C.addColorStop(1,`rgba(${w},0)`),c.fillStyle=C,c.fillRect(b+E-x,M+L-x,2*x,2*x)}},h=b=>f_(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?bt.nebuleuses[0]:bt.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?bt.lueurs[0]:bt.lueurs[1],.07),b%S5===S5-1&&(yield)}for(let b=0;b<a_;b++){const M=u()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?bt.etoiles[0]:bt.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,x,u()<.94?.8:1.5,u()<.94?.8:1.5),b%Td===Td-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,bt.poussiere,.5)}yield;for(let b=0;b<c_;b++){c.fillStyle=`rgba(${bt.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%Td===Td-1&&(yield)}const p=r*.3,m=n*el+n*.22,g=n*.07;p_(c,r,s,{x:p,y:m,r:g},Yr(r2+1)),yield,m_(c,p,m,g,i,Yr(r2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*el,densite:i}:null}function p_(e,t,n,o,r){const s=bt.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?bt.etoiles[0]:bt.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function m_(e,t,n,o,r,s){const i=bt.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=bt.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=bt.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[w,A,L]of i.mers){const E=h.createRadialGradient(w*o,A*o,0,w*o,A*o,L*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((w-L)*o,(A-L)*o,2*L*o,2*L*o)}for(let w=0;w<i.crateres;w++){const A=s()*a,L=Math.sqrt(s())*.9,E=Math.cos(A)*L*o,C=Math.sin(A)*L*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,C,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,C,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,C,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=w=>{const A=e.globalAlpha;e.globalAlpha=A*w,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=A};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let w=0;w<x;w++){const A=i.terminateur+i.flou*(w/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),A>=0?M.ellipse(0,0,Math.max(.001,A*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-A*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Fr=bt.filantes;function g_(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Fr.periode),r=Math.max(0,Fr.periode-Fr.duree),s=o*Fr.periode+nt(8,o,0,0)*r,i=(e-s)/Fr.duree;if(i<0||i>1)return null;const a=nt(8,o,1,0)<.5?-1:1,c=.25+nt(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Fr.course*t,h=a>0?t*(.08+nt(8,o,3,0)*.55):t*(.37+nt(8,o,3,0)*.55),p=n*(.06+nt(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=Fr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function y_(e,t,n,o,r,s){const i=g_(t,r,s);if(!i||i.eclat<=.01)return;const a=bt.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Fr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Fr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Fg=375,b_=(e,t,n)=>e+(t-e)*n,x_=(e,t)=>(e%t+t)%t,a1=4;function uk(){return{debut:ze,fin:pr()}}const v_=Array.from({length:a1},uk);function Dx(e){return v_[e]??uk()}function M_(e,t){const{debut:n,fin:o}=Dx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function w_(e,t){return t>=Dx(e).fin}function fk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function A_(e,t,n,o,r){return r.vit[e]*(n.d0+fk(o,t))/n.s0}function C_(e,t,n){const o=e.cretes[t],r=x_(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return b_(o[s],o[s+1],r-s)}function k_(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function nu(e){const t=e.y+e.h*G.horizon,n=e.y+e.h*G.bas,o=G.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-G.boule),zb:o}}function s2(e,t){const n=(t-e.za)/G.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function L_(e,t){const n=G.longueur,o=Math.floor((e+G.proche)/n-1)+1,r=Math.ceil((e+G.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+G.profondeur,d=J6({avance:e}),h=Z2(u,d),p=Uh(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=x=>x*n+n/2-G.entree,y=x=>hr.courbe*(Z2(u,g(x))-h),b=x=>hr.courbe*(Uh(u,g(x))-p),M=x=>x-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-b(m)*(f-m*n);for(let x=m+1;x<=r+1;x++)s[M(x)]=s[M(x-1)]+y(x-1)*n,i[M(x)]=i[M(x-1)]+b(x-1)*n;for(let x=m-1;x>=o;x--)s[M(x)]=s[M(x+1)]-y(x)*n,i[M(x)]=i[M(x+1)]-b(x)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(G.proche,f),h=Math.min(G.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/G.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function E_(e,t){const n=J6(e),o=-(Z2(e.table,n)/(Math.PI/2)*t.w*hr.glisse),r=Uh(e.table,n)/(Math.PI/4)*t.h*hr.leve*hr.glisse,s=el*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function zp(e){return e.sortie<0?0:Math.min(1,e.sortie*N/be.blanc)}function dk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*N:0,r=oB(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*G.boule/t.zb}}function S_(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*N):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const pt=(e,t)=>`rgba(${e.join(",")},${t})`,P5=4,T5=.03,xu=3,P_=.012,$u=(e,t)=>(e%t+t)%t,cs=10.5,Bx=1.6,hk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Rx=hk(V),Wi=hk(Ne),T_=Rx.map((e,t)=>Math.round(e+(Wi[t]-e)*.42)),D_=Rx.map((e,t)=>Math.round(e+(Wi[t]-e)*.21));function pk(e,t,n,o,r){const s=ee(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-tn.ecrase,1+tn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(V);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,pt(T_,.85*tn.volume)),u.addColorStop(.45,pt(D_,.5*tn.volume)),u.addColorStop(1,pt(Rx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?PD(r.balle,r.w,N*tn.flou*y):r.balle,M=tn.couture.force*(y?.4:1)/(f>1?1.25:1);DD(b,o).forEach((x,w)=>{if(x.length){e.lineWidth=tn.couture.large*o*[.55,.8,1][w],e.strokeStyle=pt(Wi,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<x.length;A+=4)e.moveTo(x[A],x[A+1]),e.lineTo(x[A+2],x[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,pt(G.sombre,0)),u.addColorStop(1,pt(G.sombre,.85*tn.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,pt(G.lumiere,.55*tn.verre)),u.addColorStop(1,pt(G.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,pt(Wi,.35*tn.reflet)),u.addColorStop(1,pt(Wi,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,pt(Wi,.9*tn.reflet)),u.addColorStop(1,pt(Wi,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Bx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function B_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=F6(e.roulis),s=V6(e)%1*G.longueur/e.vitesse,i=Math.max(0,1-9*s),a=tn.cahots*t*Math.sin(Math.PI*i),c=tn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function R_(e,t,n){return new DOMMatrix().translateSelf(t.x+$u(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function F_(e,t,n,o=Ne){const r=zp(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function $g(e,t,n,o){const r=nu(n),{cx:s,cy:i,f:a}=r,c=G.cases,u=G.longueur,f=Math.PI*2/c,d=o?.rogne??n,h=G.paroi,p=h.lignes;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const m=(w,A,L,E=1)=>s+a*(E*Math.cos(w)+L)/A,g=(w,A,L,E=1)=>i-a*(E*Math.sin(w)+L)/A,y=[];for(const w of L_(t.avance,t)){const{k:A,z0:L,z1:E,fondu:C}=w;if(o&&a/E>o.rayonMax)continue;const[P,S]=s2(w,L),[T,B]=s2(w,E),R=la(t,A),F=la(t,A-1),q=I=>!!R&&R.trous[$u(I,c)]===1,$=I=>!!F&&F.trous[$u(I,c)]===1,j=I=>{const _=I*f+t.tour,J=_+f;e.moveTo(m(_,L,P),g(_,L,S)),e.lineTo(m(J,L,P),g(J,L,S)),e.lineTo(m(J,E,T),g(J,E,B)),e.lineTo(m(_,E,T),g(_,E,B)),e.closePath()};e.beginPath();for(let I=0;I<c;I++)q(I)||j(I);e.fillStyle=pt(G.verre,G.voile*h.voile*C),e.fill();const U=Math.pow(Math.max(0,1-L/G.loin),p.fuite)*C;if(U>.01){const I=J=>{e.beginPath();for(let K=0;K<p.n;K++){const re=t.tour+(K+.5)*Math.PI*2/p.n+J;q(Math.floor($u(re-t.tour,Math.PI*2)/f))||(e.moveTo(m(re,L,P),g(re,L,S)),e.lineTo(m(re,E,T),g(re,E,B)))}},_=Math.max(p.fine,Math.min(p.epaisse,p.largeur/L));I(0),e.lineWidth=_,e.strokeStyle=pt(G.clair,p.force*U),e.stroke(),I(p.filet.ecart),e.lineWidth=Math.max(p.fine*.7,_*p.filet.largeur),e.strokeStyle=pt(G.clair,p.filet.force*U),e.stroke()}const Y=A*u-t.avance,W=(L+E)/2;if(R?.givre&&Y>G.proche&&W<G.givre){const I=Math.min(1,(G.givre-W)/2)*C,_=1/Y,J=1/(Y+u),K=(w.xb-w.xa)/u,re=(w.yb-w.ya)/u,ye=w.xa-K*w.za,ke=w.ya-re*w.za,Ie=(we,As)=>s+a*K+a*(Math.cos(we*f+t.tour)+ye)*(_+(J-_)*As),Ct=(we,As)=>i-a*re-a*(Math.sin(we*f+t.tour)+ke)*(_+(J-_)*As),{pointes:de,cristaux:Ot}=R.givre;e.beginPath();for(let we=0;we+5<de.length;we+=6)e.moveTo(Ie(de[we],de[we+1]),Ct(de[we],de[we+1])),e.lineTo(Ie(de[we+2],de[we+3]),Ct(de[we+2],de[we+3])),e.lineTo(Ie(de[we+4],de[we+5]),Ct(de[we+4],de[we+5])),e.closePath();e.fillStyle=pt(G.pointe,.18*I),e.fill(),e.lineWidth=.8,e.strokeStyle=pt(G.pointeTrait,.6*I),e.stroke(),e.beginPath();for(let we=0;we+3<Ot.length;we+=4)e.moveTo(Ie(Ot[we],Ot[we+1]),Ct(Ot[we],Ot[we+1])),e.lineTo(Ie(Ot[we+2],Ot[we+3]),Ct(Ot[we+2],Ot[we+3]));if(e.strokeStyle=pt(G.cristal,.85*I),e.stroke(),W>.5){const[we,As]=s2(w,W);for(let Pr=0;Pr<c;Pr++)q(Pr)&&y.push([A,Pr,W,we,As])}}const oe=$u(A,h.joint)===0,ue=I=>{e.beginPath();for(let _=0;_<c;_++){const J=_*f+t.tour;!I&&q(_)!==q(_-1)&&(e.moveTo(m(J,L,P),g(J,L,S)),e.lineTo(m(J,E,T),g(J,E,B))),(I?!(q(_)&&$(_)):q(_)!==$(_))&&(e.moveTo(m(J,L,P),g(J,L,S)),e.lineTo(m(J+f,L,P),g(J+f,L,S)))}},Le=Math.max(.3,Math.min(2.4,1.4/L));for(const I of oe?[!1,!0]:[!1]){const _=I?h.jointForce:1;ue(I),e.lineWidth=(I?Le*.6:Le)+1.4,e.strokeStyle=pt(G.clair,G.lisere*_*C),e.stroke(),e.lineWidth=I?Le*.6:Le,e.strokeStyle=pt(G.sombre,.95*_*C),e.stroke()}}if(y.length&&!ee()){const w=t.age*N,A=Array.from({length:P5*xu},()=>[]);let L=0,E=0;const C=(S,T,B,R)=>{const F=Math.max(G.proche,T);R.push(m(S,F,L,B),g(S,F,E,B))};for(const[S,T,B,R,F]of y){L=R,E=F;const q=(T+.5)*f+t.tour,$=Math.pow(Math.max(0,1-B/G.loin),1.2)*.45*G.brume;for(let j=0;j<G.filets;j++){const U=Ir(S,T,20,j),Y=Ir(S,T,21,j),W=Ir(S,T,22,j),oe=(w*.42+j/G.filets+W)%1,ue=.42*Math.sin(Math.PI*oe)*$*Math.min(1,B/3);if(ue<P_)continue;const Le=Math.max(.8,Math.min(3.5,5/B))*(.6+Y),I=[];for(const K of[Math.max(0,oe-.05),oe])if(K<.72){const re=Mt(K/.72);C(q+(U-.5)*f*5*(1-re),B+(Y*1.6-.3)*u*5*(1-re),.97,I)}else{const re=(K-.72)/.28;C(q+(W-.5)*f*.8*re,B+(W-.5)*u*re,1+re*.9,I)}if(Math.hypot(I[2]-I[0],I[3]-I[1])<1)continue;const _=Math.min(P5-1,Math.floor(ue/T5)),J=Math.min(xu-1,Math.floor(Le/1.4));A[_*xu+J].push(...I)}}e.lineCap="round",e.strokeStyle=pt(G.brumeTeinte,1);const P=e.globalAlpha;A.forEach((S,T)=>{if(S.length){e.globalAlpha=P*(Math.floor(T/xu)+.5)*T5,e.lineWidth=(T%xu+.5)*1.4,e.beginPath();for(let B=0;B+3<S.length;B+=4)e.moveTo(S[B],S[B+1]),e.lineTo(S[B+2],S[B+3]);e.stroke()}}),e.globalAlpha=P,e.lineCap="butt"}const b=dk(t,r),M=S_(t,ee()),x=e.globalAlpha;if(e.globalAlpha=x*M,M>0&&(o?.zephyr??!0)){const w=ee(),A=B_(t,b.r,w||t.chute>=0||t.sortie>=0),L=b.x+A.x,E=b.y+A.y,C=()=>pk(e,L,E,b.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:rB(t),contact:F6(t.roulis),lisere:t.eclair>0?Mp:Ne});o?.balle?o.balle(e,L,E,b.r,C):C()}e.globalAlpha=x,e.restore()}const Q0=Math.PI*2,mk=(e,t,n)=>Math.max(t,Math.min(n,e)),qg=e=>{const t=mk(e,0,1);return t*t*(3-2*t)};function $_(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function gk(e,t,n,o=!1){const r=nu(n);return YF(o?Math.min(e,sC):e,t,{x:r.cx,y:r.cy})}function q_(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=nu(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?E_(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-Mr)*N*G.derive,d=o?-1:Math.max(0,e.gcT-Mr)*N;return{...a,couvre:!0,papier:c?zp(c):0,decal:{x:f+u.x,y:u.y},ciel:d}}case"retour":return a;default:{const c=Vo(e.gcT),u=gk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-qg((u.r-.85*d)/(.25*d)))*lC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Ff(t,i),couvre:f>=1||u.r>0&&$_(u,t),fondu:f,anneau:Math.min(1,dl.anneau*h*(1+r)),largeur:kt.point.contour*t.h/Z.ecranRef,fil:dl.fil*(1-qg(c.entree/.6))}}}}function yk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=dl.pluie;return qg((e.gcT*N-t)/(n-t))}case"retour":return C$(Math.max(0,e.gcRetour)*N);default:return 1}}function Fx(e=l){return e.gcPhase!=="none"}const vu=3;function I_(e=l,t=null){const n=o=>Math.round(mk(o,0,1)*8)*vu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*vu]:w_(a1-1,e.gcT)?[3*vu]:[];case"tube":case"choix":return[vu,n(e.gcTube?zp(e.gcTube):0)];case"retour":return[2*vu,n(gC(Math.max(0,e.gcRetour)*N))];default:return[]}}const bk=[1024,512,256,128,64];let gr=null,qu=null,c1="",Ml=[],sh="",Ac=null;function $x(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(R_(e,{x:0,y:0},r)))}function*__(e,t,n){const o=[];let r=null;for(const s of bk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);$x(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,Q0),a.fill(),r=i,o.unshift(i),yield}xk(Ml),Ml=o}function xk(e){for(const t of e)t.width=0}function O_(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==c1&&(c1=r,sh="",Ac=null,qu=h_(e,t.w,t.h,o)),qu){const a=qu.next();a.done&&(gr=a.value,qu=null);return}if(!gr||!n.sphere)return;const s=Ff(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==sh&&(sh=i,Ac=__(gr,n.fond,s)),Ac&&Ac.next().done&&(Ac=null)}function U_(){gr=null,qu=null,c1="",xk(Ml),Ml=[],sh="",Ac=null}function N_(e,t,n,o,r=0){if(l.gcPhase==="none")return c1&&U_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=q_(l,s,i,ee(),r);return a&&O_(e,s,a),a}function vk(e,t,n,o,r,s,i,a){gr?($x(gr,n,o,t.fond,t.decal),e.fillStyle=gr.motif):e.fillStyle=bt.fond,e.fillRect(r,s,i,a)}function Q_(e,t,n){e.fillStyle=bt.fond,e.fillRect(0,0,t,n)}function j_(e,t,n,o){if(t.papier<1){const r=t.sphere;vk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&y_(e,t.ciel,0,0,n,o)}Mk(e,t,n,o)}function G_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Ml.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=bk[0]&&!Ml.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,Q0),gr&&!c?($x(gr,s,t.echelle,t.fond,t.decal),e.fillStyle=gr.motif):e.fillStyle=bt.fond,e.fill()}if(t.anneau>.004&&z_(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+dl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,Q0),e.lineWidth=dl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,vk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function z_(e,t,n,o){const[r,s,i]=dl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,Q0),e.arc(t.x,t.y,t.r,0,Q0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function Mk(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ne,e.fillRect(0,0,n,o),e.globalAlpha=r}const D5=Math.PI*2,ih=(e,t,n)=>Math.max(t,Math.min(n,e)),B5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Cc=(e,t=1)=>`rgba(${Math.round(ih(e[0],0,255))},${Math.round(ih(e[1],0,255))},${Math.round(ih(e[2],0,255))},${t})`,on=4,i2=3;function V_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=D5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+D5*yx(e,c,31,7))}),r*ge.monts.ondulation*o}function J_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-on;f<=t+on;f+=on){const d=f+o.dec;c.push(o.crete(d)+V_(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-on,n+20),c.forEach((h,p)=>e.lineTo(-on+p*on,h+f)),d&&(e.lineTo(t+on,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ge.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<i2;h++){const p=1-(h+1)/i2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(i2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ge.monts.perleLarg*s,d=ge.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Cc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ge.monts.granulation>0&&(e.globalAlpha=ge.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function W_(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=gC(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=Cc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=Xh(o,n),d=ge.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const L=[];for(let E=-on;E<=t+on;E+=on)L.push(f.y+h$(E,u)+A);return L},g=(A,L)=>{if(e.beginPath(),A.forEach((E,C)=>e.lineTo(-on+C*on,E)),L)for(let E=L.length-1;E>=0;E--)e.lineTo(-on+E*on,L[E]);else e.lineTo(t+on,n+2),e.lineTo(-on,n+2);e.closePath()},y=B5(r,s,ih(f.y/n,0,1)),b=B5(y,i,-.6),M=m(-h),x=e.createLinearGradient(0,f.y-h-p,0,f.y-h);x.addColorStop(0,Cc(b,0)),x.addColorStop(1,Cc(b,1)),e.fillStyle=x,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=Cc(b),g(M,w),e.fill(),e.fillStyle=Cc(i),g(w,null),e.fill()}const R5=Math.PI*2,H_=(e,t,n)=>Math.max(t,Math.min(n,e)),uc=e=>{const t=H_(e,0,1);return t*t*(3-2*t)},Dd=Z.montee+Z.effondrement+Z.entree;function Y_(e,t=!1){const n=ht(e)*N,o=Z.montee,r=Vo(e).montee,s=WF(e),i=n>=0&&n<Dd,a=1-uc((n-lc.b)/Math.max(.05,Dd-lc.b)),c=uc((n-o)/Math.max(.1,lc.milieu-o)),u=(.25*uc((r-.3)/.7)+.75*c)*a,f=i?mt.noircit*(1-lC(e)):0,d=i?mt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,mt.ondule/3),p=Dd-mt.tourDuree,m=(n-p)/mt.tourDuree,g=m>0&&m<1&&mt.tours>0,y=Z.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:mt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:mt.allonge*uc((n-(lc.milieu-y))/y)*(1-uc((n-lc.milieu)/Math.max(.1,Dd-lc.milieu))),angle:g?mt.tours*R5*uc(m):0,vit:g?mt.tours*R5*6*m*(1-m)/mt.tourDuree:0}}function X_(e,t,n,o,r=mt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function K_(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function Z_(){return{x:0,y:0,w:O.largeur,h:O.hauteur}}function eO(){return{x:O.origine.x,y:O.origine.y,w:l.width,h:l.height}}function ou(e=l.gcT,t=ee()){const n=O.origine,o=`${e}|${+t}|${O.largeur}|${O.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Mu.get(o);if(r)return r;const s=gk(e,Z_(),eO(),t);return Mu.size>=tO&&Mu.delete(Mu.keys().next().value),Mu.set(o,s),s}const tO=8,Mu=new Map;function wl(e=l.gcT,t=ee()){const n=ou(e,t);return{x:n.x-O.origine.x,y:n.y-O.origine.y,r:n.r}}const nO=2;function Vp(){return{x:-O.origine.x,y:-O.origine.y,w:O.largeur,h:O.hauteur}}function wk(){const e=nu({x:0,y:0,w:l.width,h:l.height});return Ff(Vp(),{x:e.cx,y:e.cy})}function qx(e=ee()){return{sphere:t=>wl(t,e),rFin:wk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function oO(){const e=O.origine;return`${O.largeur}|${O.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const rO=Math.PI*2,fc=bt.fondRgb.join(","),sO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Ix(e=l,t=ee()){if(!sO(e))return null;const n=Y_(e.gcT,t),o=z8(),r=Math.max(0,Math.min(1,(n.t-Z.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const l1={copie:0,pose:0,appels:0};function Jp(e,t,n){l1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),l1.appels++}const F5=new WeakMap;function Ak(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=F5.get(t);n||(n=document.createElement("canvas"),F5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),l1.copie+=n.width*n.height,n):null}function Ck(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const kk=()=>(O.hauteur||375)/Z.ecranRef;function Lk(e,t,n,o,r,s,i){const a=kk();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Ak(e);if(!c)return;const u=c.height/n,f=O.hauteur||n,d=s.ondule*a,h=X_(f,o.y+r,d,s.t,d<mt.onduleFine?mt.bandes/2:mt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Ck(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),Jp(e.canvas,c.width,M))}e.restore()}const $5=new WeakMap;function Ek(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=$5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},$5.set(s,i));const a=Math.max(1,Math.round(s.width*mt.traineReduite)),c=Math.max(1,Math.round(s.height*mt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),Ck(u,o.x,o.y,-r.vit*.025,1+r.allonge/mt.echos),u.globalAlpha=.24*(1-1/(mt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=mt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),l1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Jp(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function q5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function iO(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=kk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${fc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${fc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${fc},0)`),e.fillStyle=a,q5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${fc},${i})`),c.addColorStop(.6,`rgba(${fc},${.6*i})`),c.addColorStop(1,`rgba(${fc},0)`),e.fillStyle=c,q5(e,t,n,o,a)}}function aO(e,t,n,o,r){!o||!r||o.r<=0||(Lk(e,t,n,o,0,r,!1),Ek(e,t,n,o,r))}function cO(e,t,n){const o=Ix();if(!o||!z8().surLeVol)return;const r=ou();if(r.r<=0)return;const s=O.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,Lk(e,t,n,i,s.y,o,!0),Ek(e,t,n,i,o),e.restore()}let Iu=!1;function lO(){return Iu}function uO(e=document.body){const t=Ix(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-rO*mt.tours)<1e-4){Iu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Iu=!1);return}const o=ou(),r=O.largeur,s=O.hauteur,i=K_(n,o.x,o.y,r,s);Iu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Iu=!0}let Ig=null,ah=null;function I5(){Ig=null,ah=null}const fO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function dO(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return ah&&I5(),null;const s=l.gcDefile;ah!==s&&(I5(),ah=s);const i=l.gcT,a=n();Ig??={d0:t-fk(s,i),s0:e/Fg};const c=Ig,u=e/Fg,f=Array.from({length:a1},(h,p)=>A_(p,i,c,s,a)*u),d=i>=Dx(a1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-fO(M_(p,i)):1)}}const hO="nom-juste",ls=1200,$a=1e3,Sk=Math.round(Oe.de*Kn),Pk=Math.round(kt.duree*Kn)-Sk,Os=[0,1,2].map(e=>kt.calme+e*(kt.onde.fin+kt.entre)-(e===2?kt.point.monte:0));function Tk(e){for(let t=0;t<Os.length-1;t++)if(e<Os[t]+kt.onde.fin)return Os[t];return Os[Os.length-1]}function pO(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*N;return t-Tk(t)}const _5=Math.atan(Math.PI)/Math.PI,mO=1/(Math.sin(Math.PI*_5)*Math.exp(-_5));function gO(e,t,n){const o=kt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function ch(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=kt.onde.queue||t<=0)return 0;const o=e.creux*mO*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function yO(e,t,n=kt.onde.couture){const o=[],r=Math.max(0,e.R-kt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=ch(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=ch(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=ch(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const s0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Os[1]+kt.onde.fin;function bO(e,t=kt.point.coeurAcoup){const n=kt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*s0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*s0(e/n.monte):t+(1-t)*s0((e-n.monte)/n.retombe)}function xO(e,t,n=!1){const o=kt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<Sk?Pk+(e.gcT??0):-1;if(r<0)return null;const s=r*N,i=s0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*s0(s/o.grandit),c=Tk(s),u=c===Os[Os.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*bO(s-c,u)}}const Wp=(e,t,n)=>Math.max(t,Math.min(n,e)),Hi=(e,t,n)=>e+(t-e)*n,j0=e=>{const t=Wp(e,0,1);return t*t*(3-2*t)},a2=Math.PI*2,vO=(e,t)=>(e%t+t)%t,qa=gs+Math.round($e.zephyr.spirale*Z.effondrement/N);function Dk(e){return 1-(1-Wp((ht(e)-qa)/(ht(Mr)-qa),0,1))**2}function MO(e){const t=Vo(e).effondrement,n=$e.zephyr;return j0((t-n.rouleDe)/n.rouleEn)}function c2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function Bk(e){const t=nu(e);return{...dk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function wO(e,t){const n=t.sphere(e),o=Bk(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/cs,s:n}}function AO(e,t,n){const o=$e.zephyr,r=Bk(n.cadre).r/cs,s=j0((ht(e)-qa)*N/o.retrecit),i=n.sphere(gs).r,a=i>0&&n.rFin>i&&t.r>0?Wp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Hi(Hi(1,o.fond,s),r,j0((a-.25)/.75))}function Rk(e,t){const n=$e.zephyr,o=t.sphere(qa),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=vO(Math.PI/2-i,a2)+a2*n.tours,u=CO,f=Math.min(n.prise,u),[d,h]=Fk(f,u,u);let p=2*a2*vr.elan/vr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const CO=Math.max(.1,(ht(Mr)-ht(qa))*N);function Fk(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function kO(e,t){const n=Wp((ht(t)-ht(qa))*N,0,e.duree),[o,r]=Fk(Math.min($e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function O5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function _x(e,t,n,o=!1){const r=Vo(e);if(e<gs||r.entree>=1)return null;const s=$e.zephyr,i=MO(e);if(o){const F=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:rC(e),regard:1,alpha:1-r.entree,croise:!0,sx:F.x,sy:F.y}}const a=Dk(e),c=n.sphere(e),u=j0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=Rk(t,n),d=wO(e,n),h=Hi(s.plat,1,a),p=Hi(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+kO(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=AO(e,c,n),M=j0(a/s.borneEn),x=s.marge*b+1,w=n.cadre,A=F=>Hi(Math.min(Math.max(0,F),x),x,M),L=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),C=w.y+A(t.y-w.y),P=w.y+w.h-A(w.y+w.h-t.y);let S=p;if(c.x>L&&c.x<E&&c.y>C&&c.y<P){const F=O5(c,g,y,L,E,C,P),q=n.sphere(qa),$=Math.min(Math.max(0,t.x-w.x),x),j=Math.min(Math.max(0,w.x+w.w-t.x),x),U=Math.min(Math.max(0,t.y-w.y),x),Y=Math.min(Math.max(0,w.y+w.h-t.y),x),W=O5(q,Math.cos(f.a0),Math.sin(f.a0),w.x+$,w.x+w.w-j,w.y+U,w.y+w.h-Y),oe=Hi(Math.max(1,f.d0/W),1,M);S=Math.max(0,c2(p,-1e9,F*oe,s.borneDouce*M))}const T=c2(c.x+g*S,L,E,s.borneDouce*M),B=c2(c.y+y*S,C,P,s.borneDouce*M),R=Hi(1,s.regardTube,r.entree);return{x:T,y:B,echelle:b,roule:i,lisere:u,regard:R,alpha:1,croise:!1,sx:c.x,sy:c.y}}const U5=new WeakMap,$k=()=>({beta:be.vue,el:be.regard}),us=(e,t,n)=>Math.max(t,Math.min(n,e));function LO(e){const t=e.traces.map(n=>Hb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map($k),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function EO(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*N-be.parait)/be.paraitEn;return t?n>=1?1:0:us(n,0,1)}function SO(e){return e.sortie>=0&&e.sortie*N>=be.parait+be.paraitEn}function N5(e,t,n,o){return qk(o)(e,t,n)}function qk(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function Q5(e,t,n,o){let r=0,s=0,i=0;const a=$k();for(const u of t){const f=e.pts[u],d=e.sols[u],h=N5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=N5(p,m,d,a),y=g[0]-h[0],b=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-b),s=Math.max(s,b)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function PO(e,t){const n=(t.h-be.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+be.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function Ox(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-be.haut-6,a=Q5(e,[t],n.w-40,i-be.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+be.haut+2,boite:{x:n.x,y:n.y+be.haut+be.caseH,w:n.w,h:i-be.caseH},ax:n.x+n.w/2,ay:n.y+be.haut+be.caseH+a.ay,e:a.e*o}}const r=PO(t,n);let s=U5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=Q5(e,i,r.w-16,r.h-be.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+be.caseH},U5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+be.caseH,w:r.w-4,h:r.h-be.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function Ik(e,t,n){const o=e.pts[t],r=e.sols[t],s=qk(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function j5(e,t,n,o){if(o<t.y+be.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-be.haut-6)/2;return us(Math.floor((o-t.y-be.haut)/r),0,1)*3+us(Math.floor((n-t.x)/t.w*3),0,2)}function TO(e,t,n,o){if(e.grand>=0)return o<=t.y+be.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-be.haut-6)/2,s=us(Math.floor((o-t.y-be.haut)/r),0,1),i=t.y+be.haut+s*r+2;return o>=i-8&&o<=i+24}const ru=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function G5(e,t){ru(e,t)&&(e.sel=t)}function Ux(e,t){ru(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function _k(e){return e.verdict<0&&e.coche>=0}function Ok(e){return _k(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function Hp(e){return e.choisi>=0&&e.choisi===e.iVrai}function DO(e,t,n,o){if(!ru(e,t))return;const r=e.vues[t];r.beta=us(r.beta+n*be.tourParLargeur,-180,180),r.el=us(r.el+o*be.regardParHauteur,0,89)}function BO(e,t,n){ru(e,t)&&(e.zooms[t]=us(e.zooms[t]*n,be.zoomMin,be.zoomMax))}function RO(e,t,n){ru(e,t)&&(e.zooms[t]=us(n,be.zoomMin,be.zoomMax))}function Uk(e,t){ru(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function FO(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:us(e.sel+t,0,n-1)}function $O(e){e.verdict>=0||(e.coche>=0?Ok(e):e.sel>=0&&Ux(e,e.sel))}function qO(e){e.verdict>=0&&e.verdict++}function IO(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*N/be.encre)}function _O(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!Hp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Do={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function OO(e,t,n){const o=e-t<Do.memoire,r=e-n<Do.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const UO=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Qr=[];let Zo=null,z5=!1;function NO(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function QO(){Zo||(Zo=document.createElement("canvas"),Zo.className="etincelles",Zo.setAttribute("aria-hidden","true"),document.body.appendChild(Zo));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Zo.width!==Math.round(t*e)||Zo.height!==Math.round(n*e))&&(Zo.width=Math.round(t*e),Zo.height=Math.round(n*e));const o=Zo.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function jO(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function nn(e,t){return e+Math.random()*(t-e)}function yn(e,t){const[n,o,r]=Nk(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function Nk(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function GO(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Do.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,yn(o,.85*r)),u.addColorStop(.35,yn(o,.35*r)),u.addColorStop(1,yn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Do.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,yn(o,.45*r)),h.addColorStop(1,yn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,yn(o,.9*r)),p.addColorStop(1,yn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function zO(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+nn(-.4,.4),n+nn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function V5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function VO(e,t,n,o){const r=n?1:-1,s=Math.floor(Do.debit*o+Math.random());for(let i=0;i<s&&Qr.length<Do.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?nn(30,48):c==="gerbe"?nn(16,26):nn(Do.vieMin,Do.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Qr.push({x:e,y:t,vx:d?nn(-.4,.9)*r:nn(1.2,3.4)*r*f,vy:d?h*nn(1.1,2.3)*f:nn(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Qr.length<Do.max+8){const i=Math.round(nn(34,56));Qr.push({x:e,y:t-1,vx:nn(.15,.35)*r,vy:nn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function JO(e){e.lineCap="round";const t=[];for(let n=Qr.length-1;n>=0;n--){const o=Qr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=nn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Qr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=V5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(nn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+nn(-.5,.5),vy:o.vy*.5+nn(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=V5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Qr.length<Do.max+12&&Qr.push(n);e.globalAlpha=1}function Qk(e){requestAnimationFrame(Qk);const t=QO();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of UO){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&jO(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Do.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=OO(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;GO(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(zO(t,u,f,o.meche),VO(u,f,o.bout==="droite",o.meche))}JO(t)}function WO(){z5||NO()||typeof requestAnimationFrame!="function"||(z5=!0,requestAnimationFrame(Qk))}function HO(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function jk(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Nx(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function YO(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function Gk(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function XO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:jk(r,i).trim(),boite:c,st:i})}return t}function Yp(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:jk(n,i),boite:s,st:i}}function zk(e,t){if(typeof requestAnimationFrame!="function")return null;const n=XO(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:B,st:R}of n){M.font=Nx(R),"letterSpacing"in M&&(M.letterSpacing=YO(R)),M.fillStyle=R.color;const F=M.measureText(T),q=parseFloat(R.fontSize)||16;M.fillText(T,B.left,Gk(F,q,B.top,B.height))}const x=M.getImageData(0,0,f,d).data,w=[],A=[];let L=1/0,E=-1/0,C=1/0,P=-1/0;for(let T=0;T<d;T++)for(let B=0;B<f;B++)(x[(T*f+B)*4+3]??0)<=8||(w.push(B),A.push(T),T<L&&(L=T),T>E&&(E=T),B<C&&(C=B),B>P&&(P=B));if(!w.length)return null;const S=HO(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:w,ys:A,haut:L,bas:E,gauche:C,droite:P,lignes:S}}function Vk(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Al=qe.fil;function KO(e,t,n,o,r,s,i,a,c,u){const f=Al.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function ZO(e){const t=Al.effrite;return t.de+e/Math.max(1,Al.points-1)*t.duree}function eU(e,t){const n=(t-1-e.tb)*N;if(n<0)return[];const o=[];for(let r=0;r<Al.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<ZO(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function J5(e){return e.manges.every(Boolean)}function Jk(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*N/Al.minceEn));return e.larg*(1+(Al.mince-1)*n)}const Wk=Math.PI*2;function Qx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Fi(e){return Math.abs(Qx(e))}function ec(e){if(Qx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function jx(e){return Math.max($e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Gx(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function tU(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function Hk(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function zx(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*Wk;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function u1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function nU(e){return mF($e.pas)*e}function Yk(e,t){return{parts:Math.max($e.partsMin.rond,Math.round(Wk*e/t)),anneaux:Math.max($e.anneauxMin,Math.round(e/t))}}function oU(e,t,n,o){const{parts:r}=Yk(n,o);return zx(e,t,n,Math.max(jx(n),3*r))}function Xk(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*$e.bougeX*a:0,m=h%s?(i()-.5)*$e.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function Kk(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function rU(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const sU=1e-6;function iU(e,t){const n=t.length/2,o=Qx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<sU)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),w=f(b,M);if(x>=0&&h.push(m,g),x>=0!=w>=0){const A=x/(x-w);h.push(m+(b-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const aU=1e-6,cU=64;function _g(e,t,n,o){const[r,s,i,a]=Hk(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of Xk(r,s,i,a,c,u,o)){const h=iU(d,e);h.length&&Fi(h)>aU&&f.push(h)}if(f.length>=n||c*u>=cU)return f;c++,u++}}function lU(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function W5(e,t,n,o){if(rU(e))return _g(e,t,n,o);const[r,s]=Gx(e),i=Math.max(n,Math.round(lU(e)/t)),a=Math.max($e.anneauxMin,Math.round(Math.sqrt(Fi(e)/Math.PI)/t));return Kk(r,s,e,i,a,o)}function H5(e,t,n,o,r){const{parts:s,anneaux:i}=Yk(n,o);return Kk(e,t,oU(e,t,n,o),s,i,r)}function Xp(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function uU(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Xp(e)&&!e.ar}function fU(e){return Xp(e)&&!!e.ar||e.t==="heart"}const Vx=2;function f1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Jf(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Wf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function dU(e,t,n,o){return hU(e,t,nU(n),o).map(ec)}function hU(e,t,n,o){const r=e.y??0,s=$e.partsMin;if(e.t==="dot"&&!e.ar)return H5(e.x,r,(e.s??0)*.5,n,o);if(Xp(e)&&!e.ar)return W5(Zk(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of ms(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...Xk(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??pe,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[..._g(f,n,s.forme,o),..._g(d,n,s.forme,o)]}case"bomb":return H5(e.x,r,Jf(e),n,o);case"bombsq":{const i=Wf(e),a=u1(e.x-i,r-i,2*i,2*i,3,$e.pointsCoin);return W5(a,n,s.carre,o)}default:return[]}}function Zk(e){return ec(eL(e))}function eL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return zx(e.x,t,n*.5,jx(n*.5));case"square":return u1(e.x-n/2,t-n/2,n,n,4,$e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return u1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,$e.pointsCoin)}default:return[]}}function pU(e,t){const n=e.y??0;if(Xp(e))return[eL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of ms(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=tL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??pe;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Jf(e);return[zx(e.x,n,o,jx(o))]}case"bombsq":{const o=Wf(e);return[u1(e.x-o,n-o,2*o,2*o,3,$e.pointsCoin)]}default:return[]}}function tL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const Y5=24,mU=22,Og=[12,21],nL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Og.join(" ")}${nL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function oL(e,t,n,o){const r=o/Y5,s=a=>t+(a[0]-Y5/2)*r,i=a=>n+(a[1]-mU/2)*r;e.moveTo(s(Og),i(Og));for(const[a,c,u]of nL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Jx=1.2;function G0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Hf(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(V.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function rL(e,t,n,o,r,s,i=Ap.lavis,a=ri.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,G0(r,i.centre)),f.addColorStop(.75,G0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),oL(e,t,n,o),e.fill(),e.globalAlpha=u*s*ri.opacite,e.strokeStyle=Hf(r,ri.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const gU=(e,t,n)=>e+(t-e)*n,yU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function xo(e,t,n,o,r,s,i){const a=Ao.duree/N*(.7+.6*r())*(o.sorte==="obstacle"?Ao.obstacle:1),c=(r()-.5)*2*Ao.ecart,u=Ao.loin*s*(.4+.6*r()),f=(r()-.5)*2*Ao.tourne,d=n*N/Ao.grandit,h=i===void 0?1:Ao.grain*gU(Ao.petit,1,yU(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function sL(e){return!1}function iL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Ao.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function bU(e,t){return 0}function X5(e,t){return 0}function Zn(e){return e/Z.ecranRef}const Ws=$e.obstacles;function ai(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function su(e,t){if(e.t==="couloir")return ms(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??pe;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function aL(e,t,n){return su(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function xU(e,t){let n=1/0;for(const[o,r,s,i]of su(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function K5(e,t,n){let o=n?1/0:-1/0;for(const r of su(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function vU(e,t,n){return su(e,n).every(o=>o[2]<=t)}function Sr(){const e=wl(ze,!1),t=O.origine,n=O.largeur||l.width,o=O.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:px(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Ia(e,t,n){return _a(e,t+e.ox,n+e.oy)}function _a(e,t,n){return qF(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Ug=3;let Bd=null;function MU(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Bd&&Bd.cle===o)return Bd.t;const r=Math.max(1,Math.ceil(n/Ug)),s=[];for(let a=0;a<=r;a++)s.push(Ia(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil($e.bordNoir*s.length)-1)];return Bd={cle:o,t:i},i}function Z5(){return l.gcPhase!=="montee"||l.gcT<ze?!1:l.gcT>=MU(Sr())}function wU(e,t,n){const o=[];for(const[r,s,i,a]of su(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/Ug)),p=Math.max(1,Math.ceil((d-u)/Ug));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function AU(e,t){let n=1/0;for(const[r,s,i,a]of su(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Oe.proche*LF(n-mx(t.H),t.dmax);return TF(o)}function CU(e,t,n=l.gcT,o=!1,r=0){const s=AU(e,t);if(s>n+r)return s;const i=wU(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=Ia(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function $c(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:ai(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??ai(e):ai(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function cL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ee()?$c(e,"palit",o,o,n):uU(e)?$c(e,"fendu",o,-1,n):fU(e)&&!(e.t==="heart"&&e.rare)?$c(e,"entier",o,-1,n):$c(e,"palit",o,o,n)}function lL(e){if((e.t==="bomb"||e.t==="bombsq")&&f1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function kU(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||lL(o),!o.gc)){if(!aL(o,e,t)){o.dead=!0;continue}o.gc=cL(o,n,!1)}}function LU(e,t,n){lL(e),t.x0=e.x,t.y0=ai(e);for(const o of dU(e,l.height,Zn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function uL(){return 1-(1-xs())*rs()}function Ng(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function EU(e){return e.t==="gate"?(e.flash??0)>0?La:Xe:V}function Qg(e,t){const n=wl(l.gcT,!1);return n.r>Ws.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Ws.margeSphere}function fL(e,t,n,o,r,s,i=0){const a=l.height,c=dL(t,-o,-r),u=i?c:tU(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=Gx(u),h=uL();return l.gcPremier.pieces.push({sorte:"eclat",p:xo(f+O.origine.x,d+O.origine.y,n,{sorte:"obstacle"},s,Zn(a),Fi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:qe.elan*o,encre:Ng(EU(e),h),terne:Ng(Xe,h),trait:i}),!0}function SU(e,t,n,o,r){const s=uL(),i=Ng(Xl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:xo(n+O.origine.x,o+O.origine.y,t,{sorte:"obstacle"},r,Zn(l.height)),rang:-1,larg:(e.s??0)*Jx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:ri.large})}function PU(e){const[t,n,o,r]=Hk(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function dL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function TU(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Sr();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=$c(c,"palit",t,t);else if(aL(c,n,o)&&vU(c,n,o))c.gc=cL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-ai(c);if(u.px=c.x,u.py=ai(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Jo(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=CU(c,a,t,!m,m?$e.fleches/N:0);m?g-t<=$e.fleches/N&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round($e.fleches/N)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=K5(c,o,u.sorte==="entier"),p=s&&(xU(c,o)<Ws.pres||f>0&&h<Ws.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*N>=qe.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*N>=Ws.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&LU(c,u,e);const m=c.x-u.x0,g=ai(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=dL(M.poly,m,g),[A,L]=Gx(w);if(M.tb===1/0&&t>=u.tb&&(b||Ia(a,A,L)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Qg(A,L))M.avale=t;else{const E=fL(c,w,t,f,d,e);M.cache=E?t+qe.relais:t}}!(M.avale>=0&&(t-M.avale)*N>=Ws.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!DU(c,u,t,f,d,e)&&f>0&&K5(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Jo(c))&&(c.flash=(c.flash??0)-1)}function DU(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Jx/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(Qg(e.x,i)?t.avale=n:(SU(e,n,e.x-o,i-r,s),t.cache=n+qe.relais),!0)}const a=Zk(e);return PU(a)?(Qg(e.x,i)?t.avale=n:(fL(e,a,n,o,r,s,e.ar?Vx:0),t.cache=n+qe.relais),!0):!1}function BU(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=$c(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function RU(){for(const e of l.obs)e.gc&&(Jo(e)?e.dead=!0:delete e.gc)}function FU(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Wx(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*N/Ws.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*N/qe.palit)):1}function $U(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*N/Ws.avale))}function hL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min($e.fleches/N,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const z0=(e,t,n)=>Math.max(t,Math.min(n,e)),qc=(e,t,n)=>e+(t-e)*n,Hx=e=>{const t=z0(e,0,1);return t*t*(3-2*t)},qU=Math.PI*2,lh=6,ha=.001,V0=.999,IU=ze,pa=ht(Xa),Yx=ht(Mr)+it.reforme/N,_U=Math.ceil(Mr+it.reforme/N);function J0(e,t=!1){if(t)return 0;const n=ht(e);return n<pa?n>=pr()?1:0:(1-z0((n-pa)/(Yx-pa),0,1))**2}function e4(e,t=!1){return t?0:e>=Xa?1:J0(e)}function pL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const Kp=(()=>{const{x0:e,x1:t,y0:n,y1:o}=it.boite,r=it.pas,{queue:s,bec:i}=it.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=z0((d-s)/(i-s),0,1),m=z0(it.hasard*nt(lh,u,f,0)+(1-it.hasard)*p,.001,.999),g=pL(IU,Xa,b=>J0(b)>=m),y=pa+(1-Math.sqrt(m))*(Yx-pa);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=cs,tr:y,an:qU*nt(lh,u,f,1),loin:it.loin+it.plusLoin*nt(lh,u,f,2)})}return a})(),OU=(()=>{const e=new Map;for(const t of Kp){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function UU(e){return OU.get(e)??[]}const Xx=[0,1].map(e=>{const t=it.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:it.oeilDe+it.oeilEn*nt(lh,100+e,o,r)});return n});function Zp(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Hs=2/it.oeil;function NU(e,t=0){const n=(m,g)=>m+(g-m)*e,o=cs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function QU(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function jU(e,t=!1){if(t)return[];const n=ht(e),o=it.revient/N;if(n<pa-o||n>=Yx)return[];const r=[];for(const s of Kp){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function Kx(e){const t=Vo(e).effondrement;return Hx((t-$e.zephyr.rouleDe-it.detacheApres)/it.detacheEn)}function GU(e){const t=it.rentre/N;return Hx((ht(e)-(pa-t))/t)}const jg=pL(gs,Xa,e=>Kx(e)>0);function zU(e,t){const n=Xa-jg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=_x(jg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function VU(e,t){const n=z0(t-jg,0,e.long.length-1);return e.long[Math.floor(n)]}function JU(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:qc(e.xs[r],e.xs[s],i),y:qc(e.ys[r],e.ys[s],i)}}const Yf=e=>3.5*(1+.75*e);function WU(e,t,n,o){const r=Kx(e),s=GU(e);if(r<=.01||s>=V0)return null;const i=VU(o,e),a=cs*t.echelle,c=Yf(t.peur)*t.echelle,u=it.chevauche,f=1-Hx(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=JU(o,m),[y,b]=n[h];return{x:qc(qc(g.x,y,f),t.x,s),y:qc(qc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function t4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const mL=2*Ee.aller+Ee.tenue,HU=Math.max(mL,Ee.retard+1);function YU(e){return e<0||e>=mL?0:e<Ee.aller?t4(e/Ee.aller):e<Ee.aller+Ee.tenue?1:1-t4((e-Ee.aller-Ee.tenue)/Ee.aller)}function XU(e){const t=Math.hypot(1,Ee.haut);return[e*Ee.portee/t,-.35*Ee.portee/t]}function d1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=YU(s),[a,c]=XU(r);return[e+(a-e)*i,t+(c-t)*i]}function gL(e){return e<0?yi:Yl}const KU=9;function ZU(e){l.smoke.push({x:l.birdX+e*KU,y:l.birdY-2,vx:e*Ee.elan,vy:-1.6*Ee.monte,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,pouvoir:e})}function n4(e,t){return e<0?-1:(e===Ee.retard&&ZU(t),e+1>=HU?-1:e+1)}function eN(){if(l.apercu)return;const e=Ax()||t1(l.pretBleu,l.slowGauge,l.slowActive),t=Cx()||t1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:n4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:n4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Zx(){return l.gcPhase==="montee"&&l.gcT>=ze}const W0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Gg=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function yL(){return 1-(1-xs())*rs()}function bL(e,t,n,o,r,s,i,a){const c=o/2,u=ec([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:xo(t+O.origine.x,n+O.origine.y,r,{sorte:"vol"},a,Zn(l.height),Fi(u)),poly:u,v:0,encre:s,terne:i})}function o4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const r4=new Map;function xL(e){const t=r4.get(e);if(t)return t;const n=Kd.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;o4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:o4(c,u,e)})}const s={pas:n,c:r};return r4.set(e,s),s}function tN(e,t,n=l.gcT,o=Sr(),r=Math.random){const{pas:s,c:i}=xL(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ee(),f=W0(gi),d=Gg(W0(Xe),yL());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Ia(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&bL(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function vL(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=qe.relais}function nN(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!vL(e,n,t))return!1;return!0}function oN(e){return e.porte?W0(La):e.pouvoir!==void 0?W0(gL(e.pouvoir)):rx(e.glycine??0)}function rN(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Kd.fil!==0)return;const s=t.fil!==void 0?hv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=oN(t),a=t.pouvoir!==void 0||!!t.porte;bL(e,t.x,t.y,Math.max(Kd.grainMin,Math.min(Kd.grainMax,s)),n,a?i:Gg(i,o),Gg(W0(Xe),o),r)}let wu=new Uint8Array(64);function sN(e,t=l.gcT,n=Sr(),o=Math.random){const r=l.smoke;if(!r.length)return;wu.length<r.length&&(wu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Ia(n,d.x,d.y)<=t?1:0;wu[f]=h,s+=h}if(!s)return;const i=ee(),a=yL(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=wu[f]===1;if(h&&!i&&rN(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>wu[d]!==1)}const iN=e0.bouchee/N;function aN(e=Math.random){l.gcPremier=Xb(),l.gcPremier.heuresEclats=aB(e),l.gcPremier.bandeau=cB(LC(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,ex,e),cN(l.gcPremier)}function cN(e){const t=Sr(),n=vs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=_a(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>jh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=tu(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Yp(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o($f(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,_a(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>jh?1/0:u}}function ML(){l.gcPremier=Xb()}function lN(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?uN(t,n,e):l.gcPhase==="effondrement"&&kN(t,n,e),l.gcPhase==="montee"&&SN(t),bN(t,n),Zx()&&sN(t,n),EN(t,n),vN(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of eU(s,n))gN(t,s,a,i,n,e)}t.fils.some(J5)&&(t.fils=t.fils.filter(s=>!J5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+iN>=n&&(o[r++]=i)}o.length=r}function uN(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=pN(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Cl(e,s)||zg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Cl(e,s)&&tu(s)&&zg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&s4(e,t,n,"tawFerveur")}else s4(e,t,n,"tawPauseBtn")}fN(e,t,n),dN(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&AL(e,t,o);for(const o of e.heuresEclats)o===t&&yN(e,t,n)}function fN(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=tu(i),f=u?Yp(u.n,u.i)?.boite:null,d=vs();c=f&&f.width>0?_a(Sr(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Cl(e,i)&&zg(e,t,n,i)}}}function dN(e,t,n){if(e.heuresCoeurs.size)for(const o of X6(Math.max(0,l.lives),ev(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=$f(o)?.getBoundingClientRect(),i=vs();r=s&&s.width>0?_a(Sr(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&wL(e,t,n,o)}}function s4(e,t,n,o){const r={sorte:"case",id:o};if(!Cl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of kL(r,vs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:xo(i,a,t,{sorte:"bandeau"},n,Zn(l.height))})}}}function vs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function hN(){return ou(l.gcT,!1)}function ev(e){const t=new Set(W$());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function pN(e,t,n){const o=X6(Math.max(0,l.lives),ev(e));return o.length?(wL(e,t,n,o[0]),!0):!1}function wL(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=$f(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=vs();e.pieces.push({sorte:"coeur",p:xo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Zn(l.height)),rang:o,larg:s.width,couleur:LL(getComputedStyle(r).color)??Xl})}function zg(e,t,n,o){const r=tu(o);e.aCacher.push({piece:o,des:t});const s=r?Yp(r.n,r.i):null;if(!s)return;const i=vs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:xo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Zn(l.height)),ch:s.ch,police:Nx(s.st),couleur:H0(Mi(s.st.color)??Hn(V)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function AL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<qe.fil.vide)return;const f=vs(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(KO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,hN(),Zn(O.hauteur),n==="bleue"?yi:Yl,O.largeur>0?mN(Sr()):void 0))}const mN=e=>(t,n)=>Math.min(jh,_a(e,t,n));function gN(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=Jk(t,r)*qe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:xo(a,c,r,{sorte:"cadre"},s,t.s,Fi(b)),poly:ec(b),v:0,encre:Mi(t.couleur)??Hn(t.couleur),terne:Hn(Xe)})}function i4(e,t){return Jo(e)||!!e.gc&&t>=e.gc.tb}function yN(e,t,n){const o=qe.eclats,r=pe/o.mur,s=o.bout*r,i=Zn(l.height),a=[],c=x=>x>o.marge&&x<l.width-o.marge;for(const x of l.obs)if(!(x.t!=="couloir"||x.dead||ss(x)||i4(x,t)))for(const w of ms(x,l.height)){const[A,L,E,C]=w.rect;(c(A)||c(E))&&C-L>=2*s&&a.push({sorte:"pan",o:x,r:w.rect})}for(const x of l.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||ss(x)||x.bouncy||x.libre||i4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[x,w,A,L]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(A))?x:A)-m,h=w+s+n()*Math.max(1,L-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*yl(f.x)-(f.vx0??0))*l.slowMul;const x=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Jf(f);d=f.x+Math.cos(w)*A-m,h=x+Math.sin(w)*A}else{const w=Wf(f),A=Math.floor(n()*4),L=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:L),h=x+(A===2?-w:A===3?w:L)}p=(o.taille+o.tailleEnPlus*n())*i}const g=ec([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=xs();e.pieces.push({sorte:"eclat",p:xo(y+O.origine.x,b+O.origine.y,t,{sorte:"bordDeMur"},n,i,Fi(g)),poly:g.map((x,w)=>x-(w%2?b:y)),v:qe.elan*m,encre:tl(Hn(V),M),terne:tl(Hn(Xe),M)})}function bN(e,t){const n=UU(t),o=Zx();if(!n.length&&!o||ee())return;const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return;let s=l.birdX,i=l.birdY,a=1,c=0;if(r!=="montee"){const P=_x(t,{x:l.birdX,y:l.birdY},qx(!1));if(!P)return;s=P.x,i=P.y,a=P.echelle,c=P.roule}const u=tc(),f=1-c,d=Math.cos(u.rot*f),h=Math.sin(u.rot*f),p=(1+(u.sx-1)*f)*a,m=(1+(u.sy-1)*f)*a,g=NU(c,u.queue),y=rs(),b=1-(1-xs())*y,M=tl(Hn(V),b),x=tl(Hn(Xe),b),w=Mi(gl(wr(),y))??Hn(V),A=H0(tl(w,b)),L=Zn(l.height),E=(P,S)=>{const T=P*p,B=S*m;return[s+T*d-B*h,i+T*h+B*d]},C=P=>{if(!QU(P.x,P.y,g))return;const[S,T]=E(P.x,P.y),B=S+O.origine.x,R=T+O.origine.y,F=P.s*a/2,q=ec([-F,-F,F,-F,F,F,-F,F]);let $=0;const j=()=>nt(6,P.i,50,$++);e.pieces.push({sorte:"miette",p:xo(B,R,t,{sorte:"zephyr"},j,L,Fi(q)),poly:q,encre:M,terne:x,lisere:A})};for(const P of n)e.noirZephyr.has(P.i)||C(P);o&&xN(e,t,E,C)}function xN(e,t,n,o){const r=Sr();for(const c of Kp){if(c.tb<=t||e.noirZephyr.has(c.i))continue;const[u,f]=n(c.x,c.y);Ia(r,u,f)>t||(e.noirZephyr.set(c.i,t),o(c))}const s=pl(t),i=Zp(s),a=Yf(s);for(let c=0;c<2;c++){const[u,f]=i[c],d=Xx[c];for(let h=0;h<d.length;h++){const p=100*c+h;if(e.noirYeux.has(p))continue;const[m,g]=n(u+d[h].u*a,f+d[h].v*a);Ia(r,m,g)<=t&&e.noirYeux.set(p,t)}}}function vN(e,t,n){const o=CL(t);if(!(!o||ee()))for(const r of o.segs)r.vole&&r.tb===t&&wN(e,t,n,r,o)}function CL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Yc-1)return null;const n=l.gcCadre,o=O.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=MN(n,e)}function MN(e,t){const n=O.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:KF),c=e?.encre??(s&&Mi(s.borderTopColor))??Hn(V),u=tl(Hn(Xe),xs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=vs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=ZF(m,Math.max(0,p-a/2),qe.cadre.pas),y=Sr();d=t$(g,(b,M)=>_a(y,b,M),Yc,fC),e&&(d=n$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function wN(e,t,n,o,r){const s=ec(o$(o,r.largeur));e.pieces.push({sorte:"eclat",p:xo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Zn(l.height),Fi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function AN(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Cl(e,t){return J$(t)||e.aCacher.some(n=>AN(n.piece,t))}function a4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function c4(e,t,n){const o=Yp(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Nx(o.st),couleur:H0(Mi(o.st.color)??Hn(V)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function kL(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=tu(e),o=n?c4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=$f(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...a4(o,t),rang:e.rang,larg:o.width,couleur:LL(getComputedStyle(n).color)??Xl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=c4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...a4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:H0(Mi(r.borderTopColor)??Hn(V)),barres:H0(Mi(r.color)??Hn(V))}]}default:return[]}}function CN(e=Math.random){qp();const t=l.gcPremier,n=vs(),o=[],r=d=>{if(Cl(t,d))return;const h=kL(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=LC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=$e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:gs+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*Z.effondrement/N),fait:!1}))}function kN(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||AL(e,t,r.cote);continue}if(!Cl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:xo(i,a,t,{sorte:"bandeau"},n,Zn(l.height))})}}}}function LN(){for(const e of l.gcPremier.restes)e.fait=!0}function EN(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+qe.relais?!0:(Lg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function SN(e){const t=Math.max(0,l.lives);for(const n of ev(e))n>=t&&PN(e,n,!1)}function PN(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):H$(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Mi(e){return Nk(e)}function LL(e){const t=Mi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Hn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function tl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function H0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const EL=["montee","effondrement","entree","tube","choix","retour"],ma=e=>EL.indexOf(e),TN=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function DN(){if(!Bi()){if(l.gcOuverture>=0){++l.gcOuverture>=Pk&&RN();return}!l.gcGarde&&Gh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Ka()),l.flightFrames>=l.gcA&&!Kb(l)&&BN()}}function BN(){Bi()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Ka())}function RN(){Bi()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=G6(Fh("tube"),!1,vr.duree),l.gcTube.avance=TL(gs),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,aN(),Ka())}const FN={effondrement:gs,entree:sC,tube:Mr};function $N(e){l.gcPhase=e;const t=FN[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{kU(),CN(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&$p(),l.relic&&l.relic.trem===void 0&&Ka(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,cx(.4));break}case"entree":BU(),LN();for(const n of TN)Lg({sorte:"case",id:n});Lg({sorte:"nom"});break;case"tube":{ML(),FU();const n=l.gcTube??(l.gcTube=G6(Fh("tube"),!1,vr.duree));if(H6(n,0),n.peur=$e.zephyr.peurTube,!ee()){const o={x:l.birdX,y:l.birdY};ZD(n,Rk(o,qx(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=LO(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Ep(),vx(),D("tawStick")?.classList.add("on");break}}function SL(e){D("taw")?.classList.toggle("cadre-casse",e)}function PL(){return D("taw")?.querySelector(".g-cadre")??null}let Ic=-1;function qN(e){const t=PL();if(e>=1){Ic>=0&&t?.style.removeProperty("border-color"),Ic=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Ic&&(Ic=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Vg(){const e=ee();l.gcPhase==="retour"&&qN(yC(ys(),e)),SL(E$(l,e))}function IN(){SL(!1),Ic>=0&&PL()?.style.removeProperty("border-color"),Ic=-1}function i0(e){for(;ma(l.gcPhase)<ma(e);)$N(EL[ma(l.gcPhase)+1])}function _N(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(Hp(e)?$a:ls)/1e3;return e.verdict*N>=be.encre+t}function ON(){em();const e=w6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const UN=gs;function TL(e){return(ht(e)+1-ht(Mr))*G.vitesse*N}function NN(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>UN||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function QN(){if(!fx()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=G.chute-1}}function jN(){l.gcMort=-1,l.lives=0,as(),Ri.onDeath()}function GN(){const e=l.gcChoix;if(!e||!Hp(e))return;const t=be.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function zN(e){if(!Bi())return!1;l.gcT++,NN(),ma(l.gcPhase)<ma("tube")&&(i0(HF(l.gcT).phase),lN(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(H6(l.gcTube,TL(l.gcT)),l.gcTube.peur=pl(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(iB(t,e),t.chutes>n&&QN(),l.gcMort>=0)return l.gcMort--===0?(jN(),!0):!1;t.sortie>=0&&i0("choix"),l.gcChoix&&qO(l.gcChoix),_N()&&i0("retour")}if(l.gcPhase==="retour"){const n=wg();if(++l.gcRetour,!n&&wg()&&GN(),l.gcRetour>=l$)return ON(),!1}return Vg(),!1}function Ase(e){if(!(!Bi()||ma(l.gcPhase)>=ma(e)||l.gcMort>=0)){if(e==="choix"){i0("tube"),Vg();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-G.profondeur-kp(t.allure,t.fin)*N/2);return}i0(e),CL(),Vg()}}function em(){RU(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcCadre=null,ML(),vx(),SC(null),D("tawStick")?.style.removeProperty("opacity"),IN();for(const e of Jg)e()}const Jg=[];function Xf(e){Jg.includes(e)||Jg.push(e)}const Wg=Math.PI*2,uh=()=>(O.hauteur||Z.ecranRef)/Z.ecranRef;function DL(e){const t=ou(0,e);return{x:t.x,y:t.y}}function VN(e,t){const n=O.largeur,o=O.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function tv(e){if(e)return null;const t=pO(l);if(t<0||!O.largeur||!O.hauteur)return null;const n=DL(e),o=VN(n.x,n.y),r=gO(t,o,uh());return r?{o:r,x:n.x,y:n.y,anneaux:yO(r,o)}:null}function l2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const l4=new WeakMap;function JN(e){let t=l4.get(e);return t||(t=document.createElement("canvas"),l4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function BL(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Wg),o>0&&e.arc(t,n,o,0,Wg,!0)}function u4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),BL(e,r,s,a,u),e.clip();for(const[x,w,A,L]of c){const E=Math.max(x,g),C=Math.max(w,y),P=Math.min(A,b),S=Math.min(L,M);if(P-E<.5||S-C<.5)continue;const T=r+(E-r)/h,B=s+(C-s)/h;e.drawImage(t,T*p,B*m,(P-E)/h*p,(S-C)/h*m,E,C,P-E,S-C),Jp(e.canvas,(P-E)*p,(S-C)*m)}e.restore()}function RL(e,t,n,o,r,s,i){if(!s.length)return;const a=Ak(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];u4(e,a,t,n,o,r,g,0,l2(o,r,g.a,g.b,t,n))}e.restore();return}const c=JN(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=l2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)u4(c,a,t,n,o,r,m,m.a,l2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",BL(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),Jp(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function WN(e,t,n,o){const r=kt.point,s=xO(l,uh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Wg);const i=Math.min(1,s.coeur/(r.coeur*uh()));e.lineWidth=2*r.contour*uh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function HN(e,t,n,o=ee()){if(l.gcOuverture<0)return;const r=tv(o);r&&RL(e,t,n,r.x,r.y,r.anneaux,!1)}function YN(e,t,n){if(l.gcOuverture<0)return;const o=tv(ee());if(!o)return;const r=O.origine;RL(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const XN="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",a0=new Map;function f4(){for(const e of a0.keys())e.style.removeProperty("translate");a0.clear()}function KN(){const e=l.gcOuverture>=0?tv(ee()):null,t=e?D("lavisFond"):null;if(!e||!t){a0.size&&f4();return}const n=t.getBoundingClientRect();for(const o of Xn(XN)){let r=a0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},a0.set(o,r),Xf(f4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?ch(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function ZN(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ee(),n=DL(t);WN(e,n.x-O.origine.x,n.y-O.origine.y,t)}const eQ=60,tQ=5e3;let nv="",Hg=null,kc=null,ar=null,ot=null,ov=null,Y0=null,rv="",kl=-1/0,Yg=-1/0,ga=null,X0=!1,d4=0,h4=0,p4=!1;const lo=[],_c=[];function Xg(){ot&&(ot.width=0),ot=null,ov=null,Y0=null,rv="",ar=null,kc=null,nv="",Hg=null,kl=-1/0,Yg=-1/0,ga=null,lo.length=0,_c.length=0}const nQ=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function oQ(){return nQ()&&l.gcT>=ze-eQ?!0:(nv&&Xg(),!1)}const rQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function FL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function m4(e,t,n){ot||(ot=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);ot.width=Math.max(1,Math.ceil(e*o)),ot.height=Math.max(1,Math.ceil(t*o));const r=ot.getContext("2d");if(!r){ot=null;return}r.setTransform(o,0,0,o,0,0),ov=n.peindre(r),Y0=n.teinte,rv=FL(Y0(e/2,t/2)),ar&&jF(ar,n.astres),kl=ze-1,lo.length=0,_c.length=0}const Zt=new Float32Array(8),sQ={};function iQ(e,t){const n=ar,{i0:o,i1:r}=OF(n,kl,e);if(kl=e,r<=o||!ot)return;const s=ot.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Zn(t);for(let a=o;a<r;a++){const c=n.ordre[a];oC(n,c,Zt),s.moveTo(Zt[0],Zt[1]);for(let y=2;y<8;y+=2)s.lineTo(Zt[y],Zt[y+1]);if(s.closePath(),!n.envol[c])continue;_F(n,c,Zt);const u=(Zt[0]+Zt[2]+Zt[4]+Zt[6])/4,f=(Zt[1]+Zt[3]+Zt[5]+Zt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Zt[y]-u,h[y+1]=Zt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=xo(u,f,d,{sorte:"ciel"},Yr(UF(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||lo.push({p:m,poly:h,couleur:FL(Y0?Y0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function aQ(e){let t=0;for(const r of lo)r.fin>e?lo[t++]=r:_c.push(r.p);lo.length=t;const n=e0.bouchee/N;let o=0;for(const r of _c)r.tb+r.T>e-n&&(_c[o++]=r);_c.length=o}function cQ(e,t,n,o){p4||(Xf(Xg),p4=!0);const r=l.gcT;if((Hg!==l.gcDefile||e!==d4||t!==h4)&&(Xg(),Hg=l.gcDefile,d4=e,h4=t,nv=`${e}x${t}`),!ar){if(kc||(kc=IF(e,t,ou(ze),sQ,j8(Oe.envol*Oe.densite),tQ)),r>=ze){for(let i=kc.next();;i=kc.next())if(i.done){ar=i.value;break}}else if(r!==Yg){Yg=r;const i=kc.next();i.done&&(ar=i.value)}}return ga=r,X0=o,r<ze||!ar?{pouls:0,peint:!1}:r>pr()&&!lo.length?(ot&&(ot.width=0),ot=null,{pouls:X5(),peint:!0}):((!ot&&r<=pr()||ot&&r<kl)&&m4(e,t,n()),!o&&ot&&r>kl&&iQ(Math.min(r,pr()),t),aQ(r),{pouls:X5(),peint:!0})}const lQ=[...ns.echos,[0,Ao.opacite]],uQ={x:0,y:0,e:0,rot:0,u:0,vers:0},dc=new Map;function fQ(e,t,n,o,r){const s=o.e*(1+ns.etire*o.u*o.u)*n,i=o.e*(1-ns.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function g4(e,t,n,o){const r=ga;let s=0;for(const i of t){if(o&&(r-i.p.tb<ns.echoDes*i.p.T||!sL(i.p)))continue;const a=iL(i.p,r-o*i.p.T,n.x,n.y,uQ);a&&(s||e.beginPath(),fQ(e,i.poly,1,a,0),s++)}return s>0}function y4(){return!X0&&ot?ot:null}function dQ(e,t,n,o){const r=ga??l.gcT;if(Q_(e,t,n),ot){const s=e.globalAlpha;X0&&(e.globalAlpha=s*(1-rQ((r-ze)/(pr()-ze)))),e.drawImage(ot,0,0,ot.width,ot.height,0,0,t,n),e.globalAlpha=s}return o&&!X0&&lo.length&&hQ(e,o),ov}function hQ(e,t){for(const s of dc.values())s.length=0;for(const s of lo){let i=dc.get(s.couleur);i||(i=[],dc.set(s.couleur,i)),i.push(s)}for(const[s,i]of dc)i.length||dc.delete(s);const n=rv||lo[lo.length>>1].couleur,o=e.globalAlpha,r=gF();for(const[s,i]of lQ)if(!(s&&!r)){if(e.globalAlpha=o*i,s){g4(e,lo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of dc)g4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function pQ(){return!ar||ga===null?null:X0?ga>=pr():QF(ar,ga)}const mQ={x:0,y:0,e:0,rot:0,u:0,vers:0},K0=[...ns.echos,[0,Ao.opacite]],b4=new WeakMap;function gQ(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(e0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=bU(s.p))}return Math.min(e0.poulsMax,e+o*e0.pouls)}function yQ(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)kQ(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*N/qe.palit;i<=0||(e.globalAlpha=i,u2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){xQ();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Kt((r-s.p.tb)*N/qe.efface);if(i<=0)continue;e.globalAlpha=i,u2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}sL(s.p);for(let i=0;i<K0.length;i++){const[a,c]=K0[i];if(a)continue;const u=iL(s.p,r-a*s.p.T,t.x,t.y,mQ);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){vQ(i,a>0,s,u,f);continue}e.globalAlpha=c,u2(e,s,u,f)}}MQ(e)}e.restore()}function bQ(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<Yc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Kt((o-Yc)/(fC-Yc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const sv=K0.map(()=>[new Map,new Map,new Map]),$L=new WeakMap;function xQ(){for(const e of sv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function vQ(e,t,n,o,r){const s=AQ(n),i=CQ(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=sv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&$L.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+ns.etire*o.u*o.u),d=o.e*(1-ns.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function MQ(e){for(let t=0;t<K0.length;t++){const n=K0[t][1],o=sv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Vx,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?$L.get(s):void 0;u&&(e.globalAlpha=n*it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=u,e.stroke())}}}}function u2(e,t,n,o){const r=n.e*(1+ns.etire*n.u*n.u),s=n.e*(1-ns.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=b4.get(t);i===void 0&&(i=Gk(e.measureText(t.ch),t.corps,-t.h/2,t.h),b4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":rL(e,0,0,t.larg,t.couleur,1,Ap.cueilli,t.bord??qe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const f2=8,x4=new WeakMap,Rd=new Map,wQ=512;function AQ(e){let t=x4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},x4.set(e,t)),t}function CQ(e,t,n){const o=Math.max(0,Math.min(f2-1,Math.floor(n*f2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Rd.get(s),r===void 0){const i=o/(f2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Rd.size>=wQ&&Rd.clear(),Rd.set(s,r)}t.crans[o]=r}return r}function kQ(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*N/qe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=Jk(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const je=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],ie=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Pt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Oo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function wi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const ya=1-zt.part,Kg=Math.min(zt.passage,zt.part/2),h1={midi:ya/2,crepuscule:ya,minuit:ya+zt.part/2},Fd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:h1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:h1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:je(e.haut),bas:je(e.bas),encre:je(e.encre),soleil:je(e.soleil)}));function qL(e){let t=0;for(;t<Fd.length-2&&e>Fd[t+1].h;)t++;const n=Fd[t],o=Fd[t+1],r=Oo((e-n.h)/(o.h-n.h));return{haut:ie(n.haut,o.haut,r),bas:ie(n.bas,o.bas,r),encre:ie(n.encre,o.encre,r),soleil:ie(n.soleil,o.soleil,r)}}function Kf(e){return e<=ya?0:Math.min(Oo((e-ya)/Kg),Oo((1-e)/Kg))}const IL=je("#EEF1F5"),_L=je("#1E2947"),LQ=ie(IL,_L,zt.haut),EQ=ie(IL,_L,zt.horizon),OL=je("#141A33");function Ll(e,t,n,o=0){const r=TQ(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Zg(r.haut,SQ,Rt.fonceHaut*o,Rt.encreCiel),bas:Zg(r.bas,PQ,Rt.fonceBas*o,Rt.encreCiel),contraste:r.contraste*(1+.15*o)}}const SQ=je("#0F1426"),PQ=je("#232B45"),v4=je(V);function Zg(e,t,n,o){if(M4(v4,ie(e,t,n))>=o)return ie(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;M4(v4,ie(e,t,a))>=o?r=a:s=a}return ie(e,t,r)}function UL(e){return Zg(e,OL,Rt.nuee,Rt.encreMin)}function NL(e,t){return t<=0||e.nuit<=0?e:{...e,haut:ie(e.haut,UL(e.haut),hR(t))}}function TQ(e,t,n){const o=qL(e),{trou:r}=t;let s=ie(o.haut,je("#F2D6CC"),n*Xr.force),i=ie(o.bas,je("#F7E4DC"),n*Xr.force*.8),a=ie(o.encre,je("#5C1A10"),n*Xr.encre);s=ie(s,je("#D9D7CF"),r*.9),i=ie(i,je("#E6E4DD"),r*.7),a=ie(a,je("#0B0B07"),r);const c=Ya();let u=o.soleil;if(c>0){const p=bi.ciel;s=ie(s,je(p.haut),p.forceHaut*c),i=ie(i,je(p.bas),p.forceBas*c),a=ie(a,je(p.encre),p.forceEncre*c),u=ie(u,je(p.soleil),p.forceSoleil*c)}const f=Kf(e),d=Bt.contraste*(1+.6*r)*(1-iv(t))*(1+(zt.monts-1)*f);if(f<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:u,contraste:d,hautJour:s};const h=(p,m,g)=>{const y=ie(p,g,f),b=M=>Math.min(255,y[M]*m[M]/Math.max(1,p[M]));return[b(0),b(1),b(2)]};return{nuit:f,haut:h(o.haut,s,LQ),bas:h(o.bas,i,EQ),encre:h(o.encre,a,OL),soleil:u,contraste:d,hautJour:s}}function p1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function M4(e,t){const n=p1(e),o=p1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const DQ=qL(h1.midi).haut;function ey(e,t){const n=(p1(e.haut)+.05)/(p1(DQ)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-zt.suit*(1-w4(o)/w4(t))}function w4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const QL=.28,BQ=.163;function jL(e){return 1-zt.teinte*Math.min(1,Math.max(0,e))}function wr(){const e=Rf(),t=NL(Ll(O.heure,{trou:0,defi:O.etats.defi},0,e),e),n=ey(t,QL)/jL(t.nuit);return je(Ne).map(o=>Math.min(255,Math.round(o*n)))}function RQ(e,t){const n=((e+t)/zt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const mo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function FQ(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function iv(e){const{paliDefi:t,paliDedale:n}=Bt;return e.defi*(t+(n-t)*(e.dedale??0))}const av=667,Zf=375,GL=16,oa=Math.ceil(Math.max(GL,fe.trait.long)*fe.rouge.couchee*1.3)+4,zL=4,$Q=Math.max(GL,fe.trait.long*1.5)+4;function qQ(e){return 1+fe.profondeur*(e-.5)}const IQ=Math.ceil(fe.gouttes*2*(1+fe.rideaux.part)),ty=10,m1=31,ro=(()=>{const e=wi(m1),t=wi(m1+2);return Array.from({length:IQ},()=>{const n=fe.trait.court+e()*(fe.trait.long-fe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(fe.plans-1,Math.floor(s*fe.plans)),kz:qQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function _Q(){const e=ro.length,t=wi(m1+1),n=wi(m1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:VL(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function VL(e){return fe.coups.tous*60*(.5+e())}let JL=WB();const O={defile:0,image:0,heure:Bt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:wi(Bt.graine+1),allure:Bt.allureCalme,largeur:av,hauteur:Zf,pouvoirs:{bleu:0,rouge:0},pluie:_Q(),couloirs:HI(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function g1(e=Date.now()){const t=e/1e3/Bt.duree;y1=ny!==void 0?ny:UQ()?h1.minuit:null,O.heure=y1??t%1,O.jours=Math.floor(t)%zt.lunaison}let y1=null;const OQ=ya+Kg*bi.soiree;let d2=!1,ny;function Cse(e,t=Date.now()){ny=e,g1(t)}function UQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function WL(e){const{monte:t,tient:n,retombe:o}=Xr;return e<0?0:e<t?Oo(e/t):e<t+n?1:1-Oo((e-t-n)/o)}function NQ(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:H.active||H.injecting||l.injecting||A5()?1:0,dedale:A5()?1:0}}function QQ(){const e=O.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});O.vols.push({x:O.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function jQ(e,t){const n=O.hauteur,o=mo[e],r=uv(n)[e].pts,s=tE(t+O.defile*o.vit,fv(e,n))/(n/Zf);return r[Math.min(r.length-1,Math.round(s/2))].y}function GQ(){const e=O,t=wi(Bt.graine+2+l.defisGagnes),n=pn.plan,o=[.7,1,1.4][n],r=e.largeur*pn.depuis,s=Math.ceil((pn.oiseaux-1)/2)*12*o,i=Array.from({length:pn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:jQ(n+1,r-m*pn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(av*(1-pn.depuis)+40+s),u=Math.round(pn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*pn.cime,duree:u,oiseaux:i}}function zQ(e,t,n){const o=n-t.rang*pn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Oo(r*3),c=pn.serre+(1-pn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(pn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Oo(o/14)*Oo((e.duree-o)/10)}}function VQ(){const e=O;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ee()&&(e.feteAttente=pn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Fx()?GQ():e.fete&&++e.fete.age>pn.etale+e.fete.duree&&(e.fete=null)}function JQ(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Bt.allureCalme}function WQ(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function HL(e,t){return{lx:e+2*oa,ly:t+zL+$Q}}function YL(){const e=Math.min(2,O.largeur*O.hauteur/(av*Zf));return Math.min(ro.length,Math.round(fe.gouttes*e*(1+lR())))}function XL(e){const t=e/fe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return fe.penche+fe.sautes*n}function b1(e,t){return Oo((e-t*fe.tour)/(1-fe.tour))}function HQ(){const e=O.pluie,t=fe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:O.largeur+oa+t*.5,w:t,a:fe.coups.force*(.6+.4*e.alea()),v:fe.coups.vitesse*(.8+.4*e.alea())})}function cv(e){let t=0;for(const n of O.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function KL(e){const t=fe.rideaux.largeur,n=(e+O.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+O.image*7e-4)}function YQ(e,t){let o=0;for(let r=0;r<48;r++)o+=KL(e+(r+.5)/48*t);return o/48}function h2(e){const t=(e+.5)/fe.plans,n=fe.profondeur;return{encre:Math.min(.95,fe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function ZL(){return Math.min(ro.length,Math.ceil(YL()*(1+fe.rideaux.part))+ty)}function XQ(e){const t=O,n=t.pluie,o=1/(fe.fondu*60),r=WQ();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=XL(t.image),i=.55+.45*u8(),a=(ix()-X.penteMin)/(X.penteMax-X.penteMin),c=fe.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=HL(t.largeur,t.hauteur),d=ee();!d&&--n.prochainCoup<=0&&(HQ(),n.prochainCoup=VL(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-oa)),d&&(n.coups=[]),n.rideau+=s*1.7+fe.emport*e;const h=YL(),p=YQ(-oa,u),m=d?0:fe.flotte.ampleur*.55,g=Math.PI*2/(fe.flotte.rythme*60),y=ZL();for(let b=0;b<y;b++){const M=ro[b],x=b1(t.pouvoirs.bleu,M.tour),w=b1(t.pouvoirs.rouge,M.tour)*(1-x),A=1-x-w,L=n.x[b]*u-oa,E=n.coups.length?cv(L):0,C=1.7*(1+2*fe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+fe.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,B=A*C+w*i*T,R=A*(S-P*C)-w*i*c*T,F=A*(1+fe.profondeur*(1.2*M.z-.6))+w,q=R+(x*fe.bleu.remonte-F*fe.emport)*e,$=n.x[b]+q/u,j=n.y[b]+B/f;n.x[b]=$-Math.floor($),n.y[b]=j-Math.floor(j),n.bleu[b]=x,n.rouge[b]=w,n.couche[b]=B>.01?R/B:0;const U=fe.rideaux.part*(KL(n.x[b]*u-oa)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+ty/2-b)/ty))}}function KQ(){const e=O;e.image++;const t=1/(Bt.passage*60),n=NQ();for(const i of["trou","defi","dedale"])e.etats[i]+=Math.max(-t,Math.min(t,(n[i]??0)-e.etats[i]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Xr.monte+Xr.tient+Xr.retombe&&(e.coupAge=-1)),e.allure+=(JQ()-e.allure)*Bt.lissage;const o=e.allure*(1-Bt.freinDefi*e.etats.defi);e.defile+=o,y1===null&&$0.hiver?(e.heure=OQ,d2=!0):d2?(d2=!1,g1()):e.heure=y1??e.heure+1/(Bt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%zt.lunaison);const r=Fx();cR(Kf(e.heure),e.largeur,e.defile,r),!ee()&&e.alea()<Bt.vols/3600&&!r&&QQ();for(const i of e.vols)i.x-=.35+o*mo[i.plan].vit*2;e.vols=e.vols.filter(i=>i.x>-400),VQ(),XQ(o),KI(e.couloirs),GB();const s=Ya();s>0&&HB(JL,{largeur:e.largeur,hauteur:e.hauteur,image:e.image,allure:o,pente:XL(e.image),souffle:cv,bleu:e.pouvoirs.bleu,rouge:e.pouvoirs.rouge,reduit:ee()},s)}let Dr=null;function lv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function A4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let $d=null;function uv(e){if($d&&$d.H===e)return $d.plans;const t=wi(Bt.graine),n=mo.map((o,r)=>{const s=FQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return $d={H:e,plans:n},n}const ZQ=14,ej=e=>(30+150*(1-Bt.brume))*(e/375),tj=()=>.06+.3*(1-Bt.brume);function nj(e){return 1+Bt.flou*e.flouMul*.5}function oj(e,t,n){const o=nj(e),r=lv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])A4(i,a,h,0,n),i.fill();const c=ZQ,u=ej(n),f=tj(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])A4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function rj(e){return ie(je(bi.neige.teinte),e.bas,bi.neige.nuit*e.nuit)}function sj(e,t){if(Dr&&Dr.W===e&&Dr.H===t)return Dr;const n=lv(e,t);if(!n)return null;let o=Dr&&Dr.H===t?Dr.masques:null;if(!o){const r=uv(t);o=[];for(let s=0;s<mo.length;s++){const i=oj(mo[s],r[s],t);if(!i)return null;o.push(i)}}return Dr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Dr}let qd=null;function eE(e){if(qd&&qd.H===e)return qd.m;const t=e/Zf,n=uv(e),o={vit:mo.map(r=>r.vit),periode:mo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return qd={H:e,m:o},o}function fv(e,t){return mo[e].periode*(t/Zf)}const tE=(e,t)=>(e%t+t)%t;function nl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=fv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-tE(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Pt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let p2=null;const m2=new WeakMap;function nE(e){if(!m2.has(e)){if(!p2){const t=lv(160,160);if(!t)return null;const n=wi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);p2=t[0]}m2.set(e,e.createPattern(p2,"repeat"))}return m2.get(e)??null}const C4=je(yi),k4=je(Yl);function oE(e,t,n,o,r=El){const s=O.pluie,i=ZL(),{lx:a,ly:c}=HL(t,n),u=C=>s.x[C]*a-oa,f=C=>s.y[C]*c-zL,d=(C,P,S=1)=>{const T=u(C),B=f(C);e.moveTo(T,B),e.lineTo(T-s.couche[C]*P*S,B-P)},h=VI(),{x:p,y:m}=O.origine,g=C=>!!h?.dedans(u(C)-p,f(C)-m,ro[C].l*ro[C].kz),y=C=>s.bleu[C]===0&&s.rouge[C]===0,b=yk(),M=Ya();if(M>0&&b<1){const{bleu:C,rouge:P}=O.pouvoirs,S=bi.neige;XB(e,JL,t,n,{blanc:r,encre:o,pigment:C>0||P>0?ie(ie(r,C4,S.pigment*C),k4,S.pigment*P):null,vis:(T,B)=>YB(M,B)*(1-b1(b,B)),cache:(T,B)=>!!h?.dedans(T-p,B-m,2)})}const x=Math.max(b,M);if(x>=1)return;const w=x>0?C=>s.vis[C]*(1-b1(x,ro[C].tour)):C=>s.vis[C];e.lineCap="round";for(let C=0;C<fe.plans;C++){const{encre:P,epaisseur:S}=h2(C);e.lineWidth=S,e.strokeStyle=Pt(o,P),e.beginPath();for(let T=0;T<i;T++){const B=ro[T];B.plan===C&&w(T)===1&&y(T)&&!g(T)&&d(T,B.l*B.kz)}if(e.stroke(),h&&h.k<1){e.strokeStyle=Pt(o,P*(1-h.k)),e.beginPath();for(let T=0;T<i;T++){const B=ro[T];B.plan===C&&w(T)===1&&y(T)&&g(T)&&d(T,B.l*B.kz,1-h.k)}e.stroke()}}for(let C=0;C<i;C++){const P=w(C);if(P<=0||P>=1||!y(C))continue;const S=ro[C],{encre:T,epaisseur:B}=h2(S.plan),R=g(C)?1-(h?.k??0):1;R<=0||(e.lineWidth=B,e.strokeStyle=Pt(o,T*P*R),e.beginPath(),d(C,S.l*S.kz,R),e.stroke())}if(O.pouvoirs.bleu<=0&&O.pouvoirs.rouge<=0)return;const A=ie(o,C4,fe.pigment),L=ie(o,k4,fe.pigment),E=fe.bleu.point;e.strokeStyle=Pt(L,fe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let C=0;C<i;C++)s.rouge[C]===1&&w(C)===1&&d(C,ro[C].l);e.stroke(),e.fillStyle=Pt(A,fe.bleu.encre),e.beginPath();for(let C=0;C<i;C++){if(s.bleu[C]!==1||w(C)!==1)continue;const P=u(C),S=f(C);e.moveTo(P+E,S),e.arc(P,S,E,0,7)}e.fill();for(let C=0;C<i;C++){const P=s.bleu[C],S=s.rouge[C],T=w(C);if(T<=0||P===0&&S===0||(P===1||S===1)&&T===1)continue;const B=ro[C],R=h2(B.plan),F=1-P-S,q=ie(ie(o,A,P),L,P<1?S/(1-P):0),$=T*(F*R.encre+P*fe.bleu.encre+S*fe.rouge.encre),j=B.l*(F*B.kz+S);j>.3&&(e.strokeStyle=Pt(q,$),e.lineWidth=F*R.epaisseur+P*.7+S*.9,e.beginPath(),d(C,j),e.stroke()),P>0&&(e.fillStyle=Pt(q,$),e.beginPath(),e.arc(u(C),f(C),Math.max(.35,E*P),0,7),e.fill())}}function ij(e,t,n,o){const r=t.k;e.strokeStyle=Pt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=O.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function aj(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=zQ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Pt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function rE(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/ya));return{sx:e*.72,sy:t*(.42-.22*o+.3*Kf(n)),mx:e*.2,my:t*.2}}function cj(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function lj(){return!!l.dlLab||Fx()||l.gcOuverture>=0}function uj(){const e=ee()?0:WL(O.coupAge),t=Ll(O.heure,O.etats,e,Rf());return[...t.bas,...t.encre,255*iv(O.etats),...I_(l,pQ())]}function fj(e){return e<.7?Oo(e/.7):Oo((1-e)/.3)}function sE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function ol(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=sE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Pt(r,.55*Bt.brume*fj(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function dj(e,t,n,o,r){const{W:s,H:i,bx:a}=t;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.globalAlpha=1,a.clearRect(0,0,s,i),oE(a,s,i,n,r),a.globalCompositeOperation="destination-in",a.drawImage(o,0,0,o.width,o.height,0,0,s,i),a.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,s,i)}function hj(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=sE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),ol(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function pj(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=mo[n],d=O.defile*f.vit,h=ie(r,s,Math.min(1,i*f.prof));if(a){const w=m$(n,o);if(w<=0)return;nl(e,t,n,d,h,0,w),ol(e,f,c,u,r,w);return}const p=eE(u),m=u/Fg,g=p$(n,o,c,u,k_(p,n)*m);if(!g)return;if(g.sec){nl(e,t,n,d,h),ol(e,f,c,u,r);return}const y=ge.monts,b=ie(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=ie(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:fv(n,u),crete:w=>C_(p,n,w/m)*m,perle:M,grain:null};nl(e,t,n,d,b,0,1,w=>J_(w,c,u,{...x,grain:nE(w)},g)),ol(e,f,c,u,r,g.brume)}function iE(e,t,n,o,r,s,i,a){const c=O,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,Pt(g)),w.addColorStop(1,Pt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=Kf(c.heure),{sx:L,sy:E,mx:C,my:P}=rE(n,o,c.heure);if(A<.99&&(e.fillStyle=Pt(ie(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(L,E,46*p,0,Math.PI*2),e.fill()),m>.01&&zt.lueur>0){const T=zt.lueurPortee*p,B=e.createRadialGradient(C,P,6*p,C,P,T);for(let R=0;R<=8;R++)B.addColorStop(R/8,Pt(El,.55*zt.lueur*m*Math.pow(1-R/8,2)));e.fillStyle=B,e.fillRect(C-T,P-T,T*2,T*2)}const S=ie(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Pt(ie(S,El,m)),cj(e,C,P,16*p,RQ(c.jours,c.heure)),e.fill(),ig(e,n,o,u,p,1),nl(e,t,1,c.defile*.04,ie(y,b,Math.min(1,x*.35)),o*.7),MR(e,n,o,u,UL(g),a,c.defile,c.image),w8(e,u,p,0,y,c.defile,f),w}const g2=8;function mj(e,t,n,o,r,s,i){const a=O,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Kf(a.heure),{sx:y,sy:b,mx:M,my:x}=rE(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,L=ie(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),C=ie(ie(f,d,Math.min(1,p*1.7)*(1-r*.7)),El,c),P=zt.lueurPortee*m;return{peindre:S=>iE(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const B=(Math.min(g2-1,Math.floor(Math.max(0,T/n)*g2))+.5)/g2;let R=ie(u,f,B);w>0&&Math.hypot(S-y,T-b)<w&&(R=ie(R,L,E));const F=Math.hypot(S-M,T-x);return c>.01&&zt.lueur>0&&F<P&&(R=ie(R,El,.55*zt.lueur*c*Math.pow(1-F/P,2))),F<16*m&&(R=C),R},astres:{sx:y,sy:b,rs:w,mx:M,my:x,rl:A}}}function gj(e,t,n){if(t<1||n<1)return;const o=sj(t,n);if(!o)return;const r=O,s=ee(),{trou:i}=r.etats,a=iv(r.etats),c=a/Bt.paliDedale,u=s?0:WL(r.coupAge),f=Rf(),d=Ll(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=dO(n,r.defile,()=>eE(n),s),M=oQ()?cQ(t,n,()=>mj(o,t,n,u?Ll(r.heure,r.etats,0,f):d,c,i,f),s):null,x=N_(e,t,n,r.origine,gQ(M?.pouls??0,s));if(x?.couvre){e.save(),j_(e,x,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Rt.defi*r.etats.defi),L=fR(A,w),E=M?.peint?dQ(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):iE(e,o,t,n,d,{lueurs:L,attenue:A},{ef:c,et:i},f),C=l.gcPhase==="retour"?ys():null,P=rj(d);for(let B=0;B<mo.length;B++){const R=mo[B];if(C!==null)pj(e,o,B,C,m,g,y,s);else if(!b)nl(e,o,B,r.defile*R.vit,ie(m,g,Math.min(1,y*R.prof))),ol(e,R,t,n,m);else if(!b.parti[B]){const q=ie(m,g,Math.min(1,y*R.prof)),{dec:$,opacite:j}=b,U=y4();nl(e,o,B,$[B],q,0,j[B],null,U),U?hj(e,o,R,m,j[B],U):ol(e,R,t,n,m,j[B])}const F=ie(m,g,Math.min(1,y*(R.prof+.25)));for(const q of r.vols)q.plan===B&&ij(e,q,n,F);r.fete&&r.fete.plan===B&&aj(e,r.fete,ie(m,g,Math.min(1,y*(R.prof+.25)*pn.encre))),B===0?(ig(e,t,n,L,w,.35),w8(e,L,w,1,m,r.defile,A)):B===1&&ig(e,t,n,L,w,.12)}const S=y/(1-a)*bn.encre;if(s_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:mo.map(B=>Pt(ie(m,g,Math.min(1,S*B.prof)))),image:r.image}),!s){const B=ie(ie(m,g,Math.min(1,y*1.8)),Hh,.5*dR(L)),R=b?y4():null;R?yk()<1&&dj(e,o,B,R,P):oE(e,t,n,B,P);const F=ie(m,g,Math.min(1,y/(1-a)*1.8));i_(e,r.couloirs,r.origine.x,r.origine.y,q=>Pt(F,q))}const T=nE(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){bQ(e,s),yQ(e,x.sphere,s);const B=Ix(l,s);iO(e,t,n,x.sphere,B),G_(e,x,t,n,Pt(g)),aO(e,t,n,x.sphere,B)}if(HN(e,t,n,s),i>.01){const B=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=B,e.fillRect(0,0,t,n)}if(u*Xr.bords>.005){const B=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);B.addColorStop(0,"rgba(150,30,20,0)"),B.addColorStop(1,`rgba(150,30,20,${(.18*u*Xr.bords).toFixed(3)})`),e.fillStyle=B,e.fillRect(0,0,t,n)}C!==null?W_(e,t,n,C,p,m,El,s):x&&Mk(e,x,t,n),e.restore()}const El=je(Ne),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function tc(){return MB(l.smokeTimer,l.agite,l.penche)}function yj(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function bj(e){const[t,n]=SB(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function xj(e){const t=tc(),[n,o]=e==="queue"?bj(t.queue):PB[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function L4(e,t,n,o,r){const[s,i]=xj(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function vj(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),L4("queue",o.queue,Pe.vie,Pe.eventail,n);const r=yj(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);L4(r.de,o.filPointe,i,a,n)}function Sl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function dv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function aE(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function cE(e){return 1-dv((Sl(e)-aE(e))/Pe.bascule.fondu)}function lE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function Mj(e){return dv(lE(e))}function wj(){const e=Pe.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=aE(n);if(Sl(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=hv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,uE(n))-i),a:Sp*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(Sl(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function Aj(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function Cj(e){return O.pluie.coups.length?cv(e+(O.largeur-l.width)/2):0}function kj(){if(ee())return;const e=Pe.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?Aj(n):Sl(n),e.depart),r=Cj(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=dv(lE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function hv(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(Sl(e),Pe.courbe))*uE(e)*(1-Pe.bascule.amincit*(1-cE(e)))}function Lj(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function uE(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Sl(e),t.depart)*(2*r-1)}function Ej(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const w=r[m],A=hv(w)/2;s.push([w.x-M*A,w.y+b*A]),i.push([w.x+M*A,w.y-b*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}function Sj(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=Math.max(0,Math.min(1,((e-n)*i+(t-o)*a)/c));return[n+i*u,o+a*u]}function Pj(e,t,n){const o=t.length/2;let r=!0,s=0,i=e,a=1/0;for(let d=0;d<o;d++){const h=t[2*d],p=t[2*d+1],m=t[(2*d+2)%(2*o)],g=t[(2*d+3)%(2*o)],y=(m-h)*(e[1]-p)-(g-p)*(e[0]-h);y!==0&&(s===0?s=Math.sign(y):Math.sign(y)!==s&&(r=!1));const b=Sj(e[0],e[1],h,p,m,g),M=(b[0]-e[0])**2+(b[1]-e[1])**2;M<a&&(a=M,i=b)}const c=Math.sqrt(a);if(r){if(c<1e-9)return e;const d=(i[0]-e[0])/c,h=(i[1]-e[1])/c;return[i[0]+d*n,i[1]+h*n]}if(c>=n||c<1e-9)return e;const u=(e[0]-i[0])/c,f=(e[1]-i[1])/c;return[i[0]+u*n,i[1]+f*n]}function Tj(e,t,n,o,r){const s=e[0]-t,i=e[1]-n,a=Math.hypot(s,i),c=o+r;return a>=c?e:a<1e-9?[t,n-c]:[t+s/a*c,n+i/a*c]}const Id=(e,t,n,o)=>[e,t,n,t,n,o,e,o];function Dj(e,t){if(e.dead||Jo(e)||e.tnS!==void 0&&e.tnS<1||e.tnR)return null;const n=e.y??0;switch(e.t){case"couloir":return{polys:Zl(e,t).map(([o,r,s,i])=>Id(o,r,s,i)),disques:[]};case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??pe,a=o-r,c=o+r;return{polys:[[e.x,a,e.x+i,a,e.x+i/2,o-s/2],[e.x,c,e.x+i/2,o+s/2,e.x+i,c]],disques:[]}}case"batt":return{polys:[[...ox(e)]],disques:[]};case"bomb":return{polys:[],disques:[[e.x,n,7]]};case"bombsq":return{polys:[Id(e.x-8,n-8,e.x+8,n+8)],disques:[]};case"bar":{const o=(e.w??0)/2,r=(e.h??0)/2;return{polys:[Id(e.x-o,n-r,e.x+o,n+r)],disques:[]}}case"square":{const o=(e.s??0)/2;return{polys:[Id(e.x-o,n-o,e.x+o,n+o)],disques:[]}}case"dot":return{polys:[],disques:[[e.x,n,(e.s??0)*.5]]};case"diamond":return{polys:[],disques:[[e.x,n,(e.s??0)*.6]]};default:return null}}function Bj(e,t,n,o=l.obs,r=l.height){const s={polys:[],disques:[]};for(const i of o){const a=Dj(i,r);if(a){for(const c of a.polys){let u=1/0,f=-1/0,d=1/0,h=-1/0;for(let p=0;p<c.length;p+=2)u=Math.min(u,c[p]),f=Math.max(f,c[p]),d=Math.min(d,c[p+1]),h=Math.max(h,c[p+1]);e<u-n||e>f+n||t<d-n||t>h+n||s.polys.push(c)}for(const c of a.disques)Math.hypot(c[0]-e,c[1]-t)<c[2]+n&&s.disques.push(c)}}return s}function Rj(e,t,n){let o=e;for(const r of t.polys)o=Pj(o,r,n);for(const[r,s,i]of t.disques)o=Tj(o,r,s,i,n);return o}const pv=()=>({vue:0,pans:null,phase:0,ax:NaN,ay:NaN}),rl=pv(),Us=pv();function fE(e,t,n){const o=e*n.sx,r=t*n.sy,s=Math.cos(n.rot),i=Math.sin(n.rot);return[n.x+o*s-r*i,n.y+o*i+r*s]}function Fj(e,t){return Te.pans.map((n,o)=>{const r=n.maillons+1,s=new Float64Array(r),i=new Float64Array(r);for(let a=0;a<r;a++)s[a]=e-a*n.maillon,i[a]=t+a*(.6+.4*o);return{x:s,y:i,px:s.slice(),py:i.slice()}})}function dE(e){Object.assign(e,pv())}function $j(){dE(rl)}function hE(){dE(Us)}function pE(e,t,n,o,r,s,i=0,a=null){const c=1/Te.fondu;e.vue=t>e.vue?Math.min(t,e.vue+c):Math.max(t,e.vue-c);const u=e.pans?.[0],f=!e.pans||!u||Math.hypot(u.x[0]-n,u.y[0]-o)>40;f&&(e.pans=Fj(n,o));const d=f||Number.isNaN(e.ax)?0:n-e.ax,h=f||Number.isNaN(e.ay)?0:o-e.ay;e.ax=n,e.ay=o;const p=Te.vif,m=Math.min(p.plafond,Math.hypot(d,h)+p.decor*i),g=ee(),y=Te.flotte.ampleur*(1+p.ampleur*m),b=e.phase;e.phase+=Te.flotte.rythme*(1+p.rythme*m);const M=(w,A,L)=>{const E=w-A*p.onde;return[.35*Math.cos(2*E+L),Math.sin(E+L*1.7)]};e.pans.forEach((w,A)=>{const L=Te.pans[A],E=w.x.length;w.px[0]=w.x[0],w.py[0]=w.y[0],w.x[0]=n,w.y[0]=o+A*.8;for(let C=1;C<E;C++){const P=w.x[C],S=w.y[C],T=C/(E-1),[B,R]=M(e.phase,C,A),[F,q]=M(b,C,A),$=g?0:y*T*(R-q),j=g?0:y*T*(B-F);w.x[C]=P+(P-w.px[C])*Te.amorti-r-p.traine*d+j,w.y[C]=S+(S-w.py[C])*Te.amorti+s-p.traine*h+$,w.px[C]=P,w.py[C]=S}for(let C=0;C<(a?2:1);C++){for(let P=1;P<E;P++){const S=w.x[P]-w.x[P-1],T=w.y[P]-w.y[P-1],B=Math.hypot(S,T)||1,R=L.maillon/B;w.x[P]=w.x[P-1]+S*R,w.y[P]=w.y[P-1]+T*R}if(a)for(let P=1;P<E;P++){const[S,T]=a(w.x[P],w.y[P]);w.x[P]=S,w.y[P]=T}}})}function qj(){const e=Ya();if(e<=0&&rl.vue<=0){rl.pans&&$j();return}const t=tc(),[n,o]=fE(Te.noeud[0],Te.noeud[1],{x:l.birdX,y:l.birdY,rot:t.rot,sx:t.sx,sy:t.sy}),r=l.gcPhase!=="none"?0:e,s=l.currentSpeed*l.slowMul,i=Math.max(...Te.pans.map(f=>f.maillons*f.maillon)),a=Bj(n,o,i+8),c=Te.glisse,u=a.polys.length||a.disques.length?(f,d)=>Rj([f,d],a,c):null;pE(rl,r,n,o,Te.vent+Te.ventAllure*s,Te.poids,s,u)}function Ij(e){const t=Ya();if(t<=0&&Us.vue<=0){Us.pans&&hE();return}Us.pans||(Us.vue=t);const[n,o]=fE(Te.noeud[0],Te.noeud[1],{x:e.cx,y:e.cy,rot:e.th,sx:e.sx,sy:e.sy}),r=Te.spectateur;pE(Us,t,n,o,r.vent,r.poids)}function mE(e,t,n,o=null){const r=t.pans;!r||t.vue<=.01||(e.save(),o&&(e.beginPath(),e.arc(o.x,o.y,o.r*Te.cocon,0,Math.PI*2),e.clip()),e.globalAlpha=n*t.vue,e.lineCap="round",e.lineJoin="round",r.forEach((s,i)=>{const a=Te.pans[i],c=s.x.length;e.strokeStyle=Te.teinte;for(let m=1;m<c;m++){const g=(m-.5)/(c-1);e.lineWidth=a.large+(a.bout-a.large)*g,e.beginPath(),e.moveTo(s.x[m-1],s.y[m-1]),e.lineTo(s.x[m],s.y[m]),e.stroke()}const u=s.x[c-1]-s.x[c-2],f=s.y[c-1]-s.y[c-2],d=Math.hypot(u,f)||1,h=u/d,p=f/d;e.lineWidth=.6,e.beginPath();for(const m of[-.8,0,.8]){const g=s.x[c-1]-p*m,y=s.y[c-1]+h*m;e.moveTo(g,y),e.lineTo(g+h*2.2,y+p*2.2)}e.stroke()}),e.restore())}function gE(e,t){if(!t.pans||t.vue<=.01)return;const{x0:n,x1:o}=Te.bande;e.save(),e.globalAlpha*=t.vue,e.clip(),e.fillStyle=Te.teinte,e.fillRect(n,-12,o-n,24),e.strokeStyle=Te.maille,e.lineWidth=.5,e.beginPath();for(const r of[n+.9,(n+o)/2,o-.9])e.moveTo(r,-12),e.lineTo(r,12);e.stroke(),e.restore(),e.save(),e.globalAlpha*=t.vue,e.fillStyle=Te.teinte,e.beginPath(),e.ellipse(Te.noeud[0],Te.noeud[1],1.9,1.5,.4,0,Math.PI*2),e.fill(),e.restore()}function _j(e,t){mE(e,rl,t)}function Oj(e){gE(e,rl)}let Ft=Tt;function yE(e,t){const n=Ft;Ft=e;const o=t();return Ft=n,o}function tr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=tx(e),s=nx(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Ft;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Ft=h/n;const p=t();return l.birdX=f,l.birdY=d,Ft=h,p}function bE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return zh(l.birdX,l.birdY,Ft,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return zh(l.birdX,l.birdY,Ft,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Ft+n)*(Ft+n)}function xE(){const{birdX:e,birdY:t}=l,n=Ft*.7;return[[e,t],[e-Ft,t],[e+Ft,t],[e,t-Ft],[e,t+Ft],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function mv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??pe,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of xE())if(ng(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||ng(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function Uj(e){const t=ox(e);for(const[n,o]of xE())if(ng(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function gv(e){return Zl(e,l.height).some(([t,n,o,r])=>zh(l.birdX,l.birdY,Ft,t,n,o-t,r-n))}function E4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Ft+t)*(Ft+t)}function Nj(e,t){return zh(l.birdX,l.birdY,Ft,e.x-t,(e.y??0)-t,t*2,t*2)}function vE(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??pe;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Re()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Re()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function Qj(){Si("ramassable");const e=l.width+22;l.relic={x:e,y:vE(e,13),s:13,bob:0,rot:0}}function jj(){Si("ramassable");const e=l.width+22;l.braise={x:e,y:vE(e,11),s:11,bob:0,rot:0}}const oy={taille:15,pousse:2.4};function Gj(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<oy.taille}function zj(e){if(!tr(e,()=>bE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Tt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||is(e),e.vx0=r*oy.pousse,e.vy0=s*oy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function Vj(){if(l.svPhase==="none"){Zb(l)||(l.svTimer--,l.svTimer<=0&&Jj());return}l.svT++,l.svPhase==="salve"&&l.svT>=mn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=mn.repit&&(l.svPhase="none",l.svT=0,Tf(l,"sv"))}function Jj(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Ka(),$p()}function Wj(){return l.svPhase==="repit"}function Hj(e){return Math.max(mn.intervalleMin,Math.round(e/mn.cadence))}function Yj(){return Math.max(mn.mecheMin,q8(Wn(mn.pres,mn.loin)))}function Xj(e){const t=e<mn.carrees,n=t?e/mn.carrees:(e-mn.carrees)/(1-mn.carrees),o=n<mn.gigognes?"gigogne":n<mn.gigognes+mn.muettes?"muette":"simple";return{carree:t,variante:o}}function Kj(e,t,n,o,r=mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function Zj(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const S4={meche:Yj,hauteur:(e,t)=>Kj(e,Zj(),t,l.height-t)};function eG(){Si("decor");const{carree:e,variante:t}=Xj(Re());e?nh(t,S4):th(t,S4)}function tG(){l.bouOn=!1,l.bouT=0,l.bouPh=0,jB()}function nG(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=X.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function ME(){Cx()&&nG()}function ry(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function oG(e){return yE(X.r,()=>tr(e,()=>e.t==="gate"?mv(e):gv(e)))}function wE(e){const t=e.w??pe,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Zl(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function yv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:gD})}function rG(e){const[t,n]=wE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},sx(Math.atan2(n-l.birdY,t-l.birdX),.75),F0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function sG(e,t){const n=e.w??pe,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(bC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function AE(e,t){const[n,o]=wE(e),r=t.length;e.t==="couloir"?Ag(e,t):sG(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(X.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),m3(a.x,a.y??0),m3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;F0(n,o,s,0,1),sx(Math.atan2(o-l.birdY,n-l.birdX),1),ax(n,o,X.trophMur),yv(X.ptsMur,n,o)}function iG(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||is(e),e.tnTouche=1,e.vx0=t*X.push,e.vy0=n*X.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*X.r,s=l.birdY+n*X.r,i=!e.bouCompte&&e.bouLife===void 0;sx(Math.atan2(n,t),i?.6:.25),F0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,ax(r,s,X.trophObjet),yv(X.ptsObjet,r,s))}function aG(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ss(t)||Jo(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&oG(t)&&rG(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=X.r+ry(t);r>=s||iG(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function cG(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function lG(){const e=UB().length,t=Math.min(X.popRMax,X.popR0+X.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ss(o)||Jo(o)||!cG(o))continue;if(o.t==="couloir"||o.t==="gate"){yE(t,()=>tr(o,()=>o.t==="gate"?mv(o):gv(o)))&&AE(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+ry(o))continue;if(i<t*X.popDetruit){o.dead=!0,F0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(ax(o.x,o.y??0,X.trophObjet),yv(X.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||is(o),o.tnTouche=1;const a=1-i/(t+ry(o));o.vx0=r/i*X.push*(.8+.9*a),o.vy0=s/i*X.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,X.popRepit),cx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;F0(l.birdX+Math.cos(r)*X.r,l.birdY+Math.sin(r)*X.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/X.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function uG(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,cx(.4)):(l.bouPh+=X.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/X.dur),aG(),l.bouT<=0&&(l.bouOn=!1,lG())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=X.fisDur&&AE(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));QB()}function fG(){l.slowWave=Gt.dur,l.slowGraine=Math.random()}function Pl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function x1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Gt,a=l.height,c=Pl(e/i)*Pl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function CE(e){const{veines:t,veineL:n}=Gt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function kE(){return Gt.dur-l.slowWave}const dG=new Set(["mote","dislo","bcercle","betoile","batt"]);function LE(e,t,n,o){return Pl((l.width-e)/n)*Pl(t/o)}function hG(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||dG.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of ms(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??pe),a=LE(o.x,i,Gt.ecluseAmont,Gt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??pe,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=P4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ua(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:P4(r,i,c)})}return{ecluses:t,cailloux:n}}function P4(e,t,n){const o=n+Gt.caillouPad;return LE(e,t,o*Gt.caillouAmont,o*Gt.caillouAval)}function sy(e,t,n,o,r){return e<t?Pl(1-(t-e)/o):e>n?Pl(1-(e-n)/r):1}function iy(e,t,n){const o=Gt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*sy(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*sy(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:bv(t,r,n)}}function pG(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Gt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function bv(e,t,n){const o=Gt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-sy(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function EE(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Gt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function mG(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Gt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function gG(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Gt,r=mG(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=kE();let p=f;for(let b=0;b<3;b++)p=f-x1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+x1(p,u,h),y=iy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:EE(CE(p),m,h)*bv(u,f+y.y-g,e)})}}function yG(e,t){const{caillouPousse:n,caillouPousseR:o}=Gt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function bG(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Gt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=kE();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=CE(g.ligne),b=iy(g.ligne+x1(g.ligne,g.hx,m),g.hx,t),M=pG(h*(u+(f-u)*y)*b.vite,p,b.serre),x=M.u;let w=g.hx+x,A=g.x+x;const L=w>l.width;L&&(w-=l.width,A-=l.width);const C=iy(g.ligne+x1(g.ligne,w,m),w,t).y-g.hy,P=L?C:Math.max(-2,Math.min(Gt.glisse,C));g.y+=P,g.x=A,g.hx=w,g.hy+=P,g.lum=EE(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,T=g.y-l.birdY,B=S*S+T*T;if(e&&B<d&&B>.01){const R=Math.sqrt(B),F=(1-R/r)*s;g.vx+=S/R*F,g.vy+=T/R*F}e&&yG(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=bv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function xG(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=hG();e&&(gG(t),l.slowWave--),bG(e,t)}const SE=Math.PI/180;function $o(e,t=0,n=1){return e<t?t:e>n?n:e}function T4(e){const t=$o(e);return t*t*(3-2*t)}function tm(e=He.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Xt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return $o(1-(o-n)/Math.max(1,r-n))*t.fade}function vG(e){return He.loin*Math.pow(He.pres/He.loin,$o(e))}function PE(){if(l.apercu)return 0;if(l.tnPhase==="warn")return He.pressent*Math.min(1,l.tnWarn/Xd);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(He.pressent+(1-He.pressent)*tm())}function TE(e=!1){return e?PE():l.peur.effroi}function MG(e,t,n=!1){const o=TE(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Xt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return DE(e,t,a/u,c/u,o)}function DE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const c0=["Non","!"],v1=.3,BE=5,RE=3.5,FE=Gb,cr=3,D4=56,B4=20;function ay(e,t,n,o){return e*(t+n+o*v1)+Math.max(0,e-1)*2*o*v1}function wG(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*v1,i:1}),s+=t+n+3*o*v1;return r}function $E(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function R4(e){if(Math.cos(e)<-.9)return!1;const t=FE+$E(e,D4,B4)+He.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=cr+D4/2,s=cr+B4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function AG(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*He.eventail*SE;let c=a;if(!R4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&R4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function CG(e=Math.random){const{peur:t}=l;t.effroi+=(PE()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=tm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/vG(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<He.maxi&&AG(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<He.duree)}}function kG(e,t,n,o){const r=$o(e.age/He.duree),s=1+He.grossit*e.p,i=He.corps*s,a=t*s+2*BE,c=i+2*RE,u=1-Math.pow(1-r,3),f=T4(e.age/5),d=FE+$E(e.a,a,c)*f+He.elan*e.loin*u;return{x:$o(e.x+Math.cos(e.a)*d,cr+a/2,n-cr-a/2),y:$o(e.y+Math.sin(e.a)*d,cr+c/2,o-cr-c/2),l:a,h:c,corps:i,echelle:f*(1+He.rebond*Math.sin(Math.PI*$o(e.age/11))),rot:e.penche*He.penche*SE*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-T4((r-.6)/.4))}}function LG(e){return e<=0?0:e<.34?1:e<.67?2:3}function qE(e,t,n,o){const r=He.corps+2*RE,s=t-18-r<cr,i=e+12+n>o-cr;return{x:$o(i?e-12-n/2:e+12+n/2,cr+n/2,o-cr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const EG=BE;function SG(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=$o(r-c-5,0,7);if(u<1.5)return null;const f=a?$o(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:$o(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Z0(e,t=0,n=1){return e<t?t:e>n?n:e}function y2(e){const t=Z0(e);return t*t*(3-2*t)}function PG(){return l.injecting||l.dlLock?0:tm(Ut.portee)}function TG(e){return Ut.videLoin*Math.pow(Ut.videPres/Ut.videLoin,Z0(e))}function DG(e){return Ut.cadLoin*Math.pow(Ut.cadPres/Ut.cadLoin,Z0(e))}function BG(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Xt()*1.5,r-Gb),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function RG(){return Math.floor(Ut.plafond*l.avale.entree)}function FG(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=PG();o>0&&n.entree===0&&(n.entree=l.souffle);const r=RG(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/TG(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Ut.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/DG(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Ut.maxi&&(n.charge=Math.max(0,n.charge-1),BG(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ut.chute)}function $G(e){const t=Z0(e.age/Ut.chute),n=Xt()*cn.dessin*.7,o=Ut.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ut.tours*2*Math.PI*Math.pow(r,1.2),a=y2(e.age/5)*(1+.3*Math.sin(Math.PI*Z0(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=Gb+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Ut.corps*(1+Ut.grossit*e.q),echelle:a*(1-.85*y2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-y2((t-.82)/.18)}}function IE(e){return`−${e}`}function qG(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Ut.corps,o),texte:IE(t.perdu)}}function xv(e,t=0,n=1){return e<t?t:e>n?n:e}function _E(){return Xt()*cn.dessin*1.3}function IG(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=_E()+Nn.plein,o=Math.max(n+1,Nn.portee*Xt());return Math.pow(xv(1-(t-n)/(o-n)),Nn.monte)*e.fade}function _G(e){const t=l.happe;t.age++;const n=IG(),o=n>t.e,r=o?Nn.tension:Nn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Nn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=xv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const OG=-3;function UG(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-OG,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Nn.partie)*Math.min(1,y/8);let M=o*Nn.longueur*b;if(M>0){const A=Math.max(0,r-s-Nn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*Nn.pince*f*b*(.4+.6*xv(M/10));return w-=Nn.courbe*M*M/28,a||(w+=Nn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function NG(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return UG({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:_E(),age:o.age,reduit:t})}const QG=9;function jG(){l.serieAge=0,K$()}function GG(){l.smoke.push({x:l.birdX-QG,y:l.birdY,vx:-1.6,vy:0,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,porte:!0})}function zG(){const e=l.serieAge;e<0||(e%Um.ecart===0&&GG(),l.serieAge=e+1>(Um.bouffees-1)*Um.ecart?-1:e+1)}function VG(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function JG(e){const t=(e%sn.cadence+sn.cadence)%sn.cadence/sn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function WG(e){return 1+sn.ampleur*JG(e)}const F4=8;function HG(e){const t=[];for(const n of[0,sn.anneau*sn.second]){const o=(e-n)/sn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:F4+(sn.rayon-F4)*r,encre:sn.encre*(1-VG(o)),trait:sn.trait*(1-.6*o)})}return t}const YG=Math.ceil(sn.anneau*(1+sn.second));function OE(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const $4=8;function XG(e){const t=e/zn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:$4+(zn.rayon-$4)*n,encre:zn.encre*(1-OE(t)),trait:zn.trait*(1-.6*t)}}function KG(e){return e<0||e>=zn.rentre?null:OE(e/zn.rentre)}function ZG(e){return e>=zn.yeuxApres&&e<zn.yeuxApres+zn.yeux}const ez=Math.max(zn.anneau,YG,zn.rentre,zn.yeuxApres+zn.yeux);function b2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function UE(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=_h;if(e<t){const g=b2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*b2(h),a:f*(h<d?1:1-b2((h-d)/(1-d)))}}function tz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function nz(){if(tz())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Lc=[];function oz(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function NE(){const e=l.coeursPerdus;for(;Lc.length>e.length;)Lc.shift()?.remove();for(;Lc.length<e.length;)Lc.push(oz());e.forEach((t,n)=>{const o=UE(t.age),r=Lc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function rz(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>_h.elan&&(t.glisse+=_h.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>UE(t.age)!==null)}(Lc.length||l.coeursPerdus.length)&&NE()}function vv(){l.coeursPerdus=[],NE(),NR()}const sz=8;function QE(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>sz,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,w=x*x;for(let A=Math.max(0,Math.floor(g-x));A<=Math.min(n-1,Math.ceil(g+x));A++)for(let L=Math.max(0,Math.floor(m-x));L<=Math.min(t-1,Math.ceil(m+x));L++){const E=A*t+L;(L-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(x/2),L=g-Math.floor(w/2);for(let E=Math.max(0,L);E<Math.min(n,L+w);E++)for(let C=Math.max(0,A);C<Math.min(t,A+x);C++){const P=E*t+C;c(P)&&(a[P]=y,b.push(P))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const C of h){const P=C%t,S=Math.floor(C/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>x&&(x=S)}const w=h.length||1,A=m/w+.5,L=g/w+.5;let E=0;for(const C of h){const P=Math.hypot(C%t+.5-A,Math.floor(C/t)+.5-L);P>E&&(E=P)}return{pixels:h,cx:A,cy:L,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function iz(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const az=2;function jE(e,t=1024){const n=az,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function cz(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function cy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(cz(e,t,n,o,r)),i.putImageData(a,0,0),s}function GE(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const fh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function lz(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ve.lancer*(1-Math.exp(-r/Ve.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=fh(1-o/Ve.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(fh(o/.14),fh((1-o)/.45))}}function zE(e){return e*Ve.ecart}function uz(e){return zE(Math.max(0,e-1))+Ve.effrite+Ve.vie[1]}const fz={cote:40,haut:220,bas:20};function x2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const M1=new Set;function dz(){for(const e of M1)e.boucle.stop(),e.cv.remove();M1.clear()}function hz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function VE(e,t,n){if(hz())return!1;const o=zk(e,fz);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=QE(a,i,o.ch,f,{forme:"rond",petite:Ve.petite*s,grande:Ve.grande*s},Math.random),h=GE(a,i,f,o);if(!h||!d.length)return!1;const p=jE(d),m=cy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const B=S.cx/s,R=S.cy/s,F=iz(S.cy,o.lignes),q=o.lignes[F],$=q?(q.haut+q.bas)/2/s:R,j=(o.gauche+o.droite)/2/s,U=Math.atan2(R-$,B-j)+(Math.random()-.5)*.8,Y=Ve.eclat[0]+Math.random()*(Ve.eclat[1]-Ve.eclat[0]),W=Math.max(1.2,2*S.rayon/s),oe=fh((W-Ve.petite)/Math.max(.5,Ve.grande-Ve.petite));g.push({b:{x:B,y:R,d:W,depart:zE(F)+Math.random()*Ve.effrite,vie:Ve.vie[0]+Math.random()*(Ve.vie[1]-Ve.vie[0]),ex:Math.cos(U)*Y,ey:Math.sin(U)*Y,vitesse:Ve.montee*(.7+.6*oe)*(.85+.3*Math.random()),balance:Ve.balance*(.5+.5*oe)*(.7+.6*Math.random()),rythme:Ve.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=yn(x2("--muted"),Ve.cerne.gris),M=yn(x2("--bad"),Ve.cerne.faux),x=x2("--surface"),w=yn(x,Ve.reflet),A=yn(x,0),L=uz(o.lignes.length);let E=0;const C=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:B,faux:R}of g){const F=lz(S,E);if(!F)continue;const q=S.d*F.s/2;if(F.encre>0){r.globalAlpha=F.encre;const Y=T.x1-T.x0+1,W=T.y1-T.y0+1,oe=Y/s*F.s,ue=W/s*F.s;r.drawImage(m,B.x,B.y,Y,W,F.x+(T.x0/s-S.x)*F.s,F.y+(T.y0/s-S.y)*F.s,oe,ue)}if(y(T)||F.cerne<=0)continue;r.globalAlpha=.9*F.cerne;const $=F.x-.36*q,j=F.y-.4*q,U=r.createRadialGradient($,j,0,$,j,q*.6);U.addColorStop(0,w),U.addColorStop(.6,w),U.addColorStop(1,A),r.fillStyle=U,r.beginPath(),r.arc(F.x,F.y,q,0,Math.PI*2),r.fill(),r.strokeStyle=R?M:b,r.lineWidth=.75,r.beginPath(),r.arc(F.x,F.y,Math.max(.1,q-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Ti({step(){E+=1e3/Kn;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<L?!0:(P.boucle.stop(),P.cv.remove(),M1.delete(P),!1)},draw:C}),Vk(o,n),C(),M1.add(P),P.boucle.start(),!0}let ve=null,JE=null,nm=0,Ns=0,om=!1,w1=1,ly=[],dh=0;const WE=560,HE=320,pz=WE+HE,YE=1e3;function ef(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function mz(e,t){tS(),nm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();JE=o,ve=document.createElement("div"),ve.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=bl(t),s.style.setProperty("--mult-l",`${bz(t)}ch`),ve.append(r,s),ve.classList.add("descente"),t>1&&ve.classList.add("withmult","porte");const i=ve;setTimeout(()=>i.classList.remove("descente"),qh.descente+100),document.body.appendChild(ve);const a=ve.getBoundingClientRect().width;ef(ve,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function gz(){return ve}function XE(e,t){ve&&(ve.classList.add("en-paire"),ef(ve,e,t))}function yz(e){if(!ve)return;const t=e.getBoundingClientRect();t.width>0&&XE(t.left+t.width/2,t.top)}function bz(e){return Math.max(bl(Math.max(1,e)).length,...AC.map(t=>bl(t).length))}function xz(e){if(!ve)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();ve.offsetWidth,ef(ve,n.left+n.width/2,n.top)}function vz(){return JE}function Mz(){ve?.classList.add("withmult")}function KE(e){if(om){w1=e;return}const t=ve,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=bl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!rm()&&(n.offsetWidth,n.classList.add("saut"))}const ZE=840;function rm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function wz(e){Mv(),ve&&(om=!0,ly=[setTimeout(()=>wv(e,!0),qh.descente+qh.lecture)])}function Mv(){for(const e of ly)clearTimeout(e);ly=[],om=!1,w1=1}function Az(e){eS(e),Mv();const t=ve,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(wv(e),!0)}function wv(e,t=!1){const n=ve,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++dh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(ve!==n||r!==dh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),om=!1;const f=w1;w1=1,f>1&&KE(f)};if(rm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(ve!==n||r!==dh)return;const f=Math.min(1,(performance.now()-c)/ZE),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function Cz(){ve?.classList.add("acquis")}function eS(e){nm=Math.max(0,Math.floor(e))}const kz=620;function Lz(e){const t=ve,n=t?.querySelector("b");if(!t||!n)return;const o=g6(nm,e),r=parseInt(n.textContent??"",10)||0;if(Ns&&cancelAnimationFrame(Ns),Ns=0,rm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),q4(n,{nombre:5,retard:80,teinte:"faux"}),q4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(ve!==t)return;const a=Math.min(1,(performance.now()-s)/kz),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Ns=a<1?requestAnimationFrame(i):0};Ns=requestAnimationFrame(i)}function Ez(e){const t=ve?.querySelector("b");t&&(t.textContent=String(e))}const $n={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function q4(e,t={}){if(rm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??$n.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=$n.min+Math.pow(Math.random(),1.6)*($n.max-$n.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=$n.eclatMin+Math.random()*($n.eclatMax-$n.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-($n.monteeMin+Math.random()*($n.monteeMax-$n.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*$n.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*$n.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+$n.etalement+50)}}function Sz(){if(!ve)return;const e=ve;ve=null,VE(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},YE)}function tS(){Ns&&cancelAnimationFrame(Ns),Ns=0,Mv(),dh++,nm=0,ve&&(ve.remove(),ve=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function Pz(e){if(!ve){e();return}const t=ve;ve=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,ef(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,ef(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},HE)},WE)}const ut={setMult:KE,start:mz,toEl:xz,origine:vz,showMult:Mz,porterFerveur:wz,valider:Az,fondre:wv,miser:eS,entamer:Lz,acquire:Cz,setValue:Ez,bloc:gz,placer:XE,suivre:yz,evaporate:Sz,kill:tS,home:Pz};function nS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function I4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const oS=e=>Math.min(5,Math.max(1,e));function rS(e){return Pf(Math.round(oS(e.p)))}function sS(e){return e.mode==="ressort"?e.cible:rS(e)}function Tz(e,t,n){e.v=t,e.cible=Pf(Math.round(oS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function Dz(e,t){e.v=0,e.cible=t,e.mode="ressort"}function sm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const _4=4;function Bz(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/_4;for(let i=0;i<_4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(sm(e,e.cible),!1):!0}function Rz(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const Fz=1/60;let Qe=nS(),uy=null,l0=!1,tf=!1,fy=1,im=0,dy=[],iS=()=>{},Oc=null,v2=0,O4=0,hc=1,ks=[],lr=0;function Av(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Cv=()=>im*st.repere,u0=()=>st.ecart;function $z(e){ne(e),dy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),dy.push({el:n,u:t})}}function qz(){const e=D("tiLuCorps");e&&!Av()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(st.vibre)}catch{}}function aS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=o0(e)),n&&(n.textContent=bl(_0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${o0(e)}, mise ${bl(_0(e))}`)}function nf(){const e=Cv();for(const n of dy){const o=Rz(n.u,Qe.p,st.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/st.fondu),i=e-o.y*u0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=rS(Qe);t!==fy&&(fy=t,aS(t),qz(),iS(t))}function hh(){uy??=Ti({step:()=>Bz(Qe,Fz,st.raideur,st.amorti),draw:nf}),uy.start()}function hy(e){if(Tz(Qe,e,st.elan),Av()){sm(Qe,Qe.cible),nf();return}hh()}function Iz(e,t){const n=e-t.getBoundingClientRect().top,o=st.rayon,r=Math.max(-1,Math.min(1,(Cv()-n)/(o*u0())));return Pf(Math.round(Math.min(5,Math.max(1,Qe.p+o*Math.asin(r)))))}function _z(e){e.addEventListener("pointerdown",n=>{if(!(!l0||tf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Oc=n.pointerId,Qe.mode="tire",Qe.v=0,hc=Qe.p,v2=O4=n.clientY,ks=[{t:n.timeStamp,y:n.clientY}],hh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Oc||Qe.mode!=="tire")return;const o=n.clientY-v2;for(v2=n.clientY,hc+=o*st.sensibilite/u0(),Qe.p=I4(hc,st.elastique),ks.push({t:n.timeStamp,y:n.clientY});ks.length>2&&n.timeStamp-(ks[0]?.t??0)>100;)ks.shift()});const t=n=>{if(n.pointerId!==Oc||(Oc=null,Qe.mode!=="tire"))return;if(Math.abs(n.clientY-O4)<4){Dz(Qe,Iz(n.clientY,e)),Av()?(sm(Qe,Qe.cible),nf()):hh();return}const o=ks[0],r=ks[ks.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),hy(s*st.sensibilite/u0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{l0&&(im=e.clientHeight,cS(),nf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!l0||tf)return;Qe.mode!=="tire"&&(hc=Qe.p),Qe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;hc-=o*st.molette/u0(),Qe.p=I4(hc,st.elastique),hh(),lr&&clearTimeout(lr),lr=setTimeout(()=>{lr=0,hy(0)},130)},{passive:!1})}let U4=!1;function cS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${st.largeur}px`),t("--repere",`${Cv()}px`),t("--lu-echelle",String(st.badge)),t("--cran-echelle",String(st.cranEchelle)),t("--cran-ms",`${st.cranMs}ms`),t("--jouer-d",`${st.bouton}px`),t("--jouer-y",`${im*st.boutonHaut}px`),t("--jouer-bord",`${st.boutonBord}px`)}function Oz(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(U4||(U4=!0,_z(t)),iS=e,im=t.clientHeight,cS(),$z(n),Qe=nS(1),fy=1,tf=!1,l0=!0,aS(1),nf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function Uz(){lr&&(clearTimeout(lr),lr=0),Qe.mode==="tire"&&hy(0),tf=!0,Oc=null;const e=sS(Qe);return D("tiRoulette")?.classList.add("valide"),e}function Nz(){return sS(Qe)}function Qz(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function lS(){l0=!1,tf=!1,Oc=null,lr&&clearTimeout(lr),lr=0,uy?.stop(),sm(Qe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ce=Jn.vitrail,Fe=AD,Ai=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Lo=(e,[t,n])=>Ai((e-t)/(n-t)),Uo=e=>{const t=Ai(e);return t*t*(3-2*t)},A1=e=>{const t=Ai(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},py=e=>1-(1-Ai(e))**3;function M2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function jz(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ai(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const ra=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function Gz(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const N4=(1+Math.sqrt(5))/2,zz=(()=>{const e=[];for(const t of[-1,1])for(const n of[-N4,N4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),ci=e=>zz[e],kv=(()=>{const e=(r,s)=>{const i=ci(r),a=ci(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function uS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Ec=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],To=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],jr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],C1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],fS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],f0=e=>jr(e,1/(Math.hypot(...e)||1));function Q4(e,t,n,o){const r=Ec(e,t),s=Math.cos(o),i=Math.sin(o);return To(t,To(To(jr(r,s),jr(fS(n,r),i)),jr(n,C1(n,r)*(1-s))))}function my(e,t){const[n,o,r]=kv[e],s=[ci(n),ci(o),ci(r)].map(c=>uS(c,t.a)),i=f0(To(To(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function Vz(e,t,n,o,r,s){const i=Fe.petale,[a,c,u]=kv[e],[f,d,h]=[ci(a),ci(c),ci(u)].map(U=>uS(U,t.a)),p=(U,Y)=>{const W=jr(To(U,Y),.5);return jr(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,Y,W)=>{const oe=f0(fS(Ec(Y,U),Ec(W,U)));return C1(oe,To(To(U,Y),W))<0?jr(oe,-1):oe},x=Math.floor(ra(e+.5)*3)%3,[w,A,L]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=f0(Ec(A,w)),C=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*ra(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*ra(e+.8)));let P=i.angle*o+C;Math.hypot(...Q4(L,w,E,.1))<Math.hypot(...L)&&(P=-P);const S=U=>{const Y=Ec(U,w),W=Ec(Y,jr(E,C1(Y,E)));return Q4(To(U,jr(W,i.pointe*s+i.effile*o)),w,E,P)},[T,B,R,F,q,$]=[f,d,h,m,g,y].map(S),j=(U,Y,W)=>({pts:[b(U),b(Y),b(W)],n:M(U,Y,W)});return{faces:[j(T,F,$),j(F,B,q),j($,q,R),j(F,q,$)],bord:[T,F,B,q,R,$].map(b),bord0:[f,m,d,g,h,y].map(b),n:f0(To(To(f,d),h))}}function dS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function j4(e){return 1-(1-Uo(Lo(Math.min(e,ce.monte[1]),ce.monte)))**1.65}function iu(e,t){const n=j4(t),o=1-n,r=Math.min(t,ce.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ce.rayonLache+(e.rayon-ce.rayonLache)*A1(Lo(t,ce.serre)),sx:1,sy:1,a:.03*r+2.4*j4(r)}}function gy(e,t){if(t<0||t>=ce.casse)return null;const n=iu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function G4(e,t){const n=iu(e,t);return[n.cx,n.cy]}const am=e=>e-ce.pose[0];function yy(e){const t=am(e);if(t<=0)return 0;const n=e-(ce.casse-2*Fe.souffle.periode);return Uo(t/Fe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Fe.souffle.periode))}function Jz(e,t){const n=am(t),o=n<=0?0:Uo(n/Fe.murmure.entree);let r=0,s=0,i=0;for(const a of Fe.murmure.vagues){const c=a.tour*n+a.ph,u=f0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=C1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Fe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function Wz(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function Hz(e,t){const n=Ih,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function Yz(e,t){const n=ce.escortes,[o,r]=e.p0,s=Hz(n,t),i={...iu(e,ce.pose[1]),cx:o,cy:r,r:ce.rayonLache},a=c=>{const u=my(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return kv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:ce.pose[0]+(ce.pose[1]-ce.pose[0])*u/(n-1),col:s[u]}))}function hS(e,t,n,o){const r=am(o),s=Uo((o-t.arrivee)/12),i=.42+.58*A1(Lo(o,ce.ferme)),a=py((o-t.arrivee)/Fe.nait),c=(Fe.petale.min+(1-Fe.petale.min)*yy(o))*s,u=Vz(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=Jz(u.n,o),m=1+(Fe.souffle.ampl*yy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Fe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Fe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Uo(r/Fe.chaos.entree)*s;u.faces.forEach((b,M)=>{const x=b.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*ra(w))+6.28*ra(w+.3))+.4*Math.sin(r*(.11+.05*ra(w+.7))+6.28*ra(w+.9)),L=Math.max(0,A-Fe.chaos.seuil)/(1-Fe.chaos.seuil)*y*Fe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let C=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(C,P)<.5)&&(C=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(C,P)||1,T=C/S*L,B=P/S*L;(x?e.dos:e.devant).push({pts:b.pts.flatMap(R=>{const F=g(R);return[F[0]+T,F[1]+B]}),col:t.col,a:Ai(2*a),dos:x})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function Xz(e,t,n){const o={dos:[],devant:[]};if(n>=ce.casse||!e.escortes.length)return o;const r=iu(t,n);for(const s of e.escortes)n>=s.arrivee&&hS(o,s,r,n);return o}function Kz(e,t,n){const o=ce.casse-1,r=iu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=hS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function Zz(e){const t=Fe.feuille;e.t++;const n=Uo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Fe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function pS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function eV(e,t){const n=Fe.rond;e.touche&&(e.x-=e.vent*Uo(e.t/45));const o=pS(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],L=o[(w+1)%r];o.push([(A[0]+L[0])/2,(A[1]+L[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*u+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function tV(e,t,n,o){const r=am(n);if(n>=ce.casse||r<=10)return;const s=Fe.miette,i=n-(ce.casse-2*Fe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Fe.souffle.periode===Fe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=iu(t,n),u=1+Fe.souffle.ampl*yy(n),f=e.escortes.filter(d=>n>=d.arrivee&&my(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=my(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function nV(e,t,n,o,r){Number.isFinite(o)&&tV(e,n,o,r),o===ce.casse&&e.escortes.length&&Kz(e,n,r);for(const i of e.feuilles)Zz(i),e.rond&&eV(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Fe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function oV(e,t){const n=[];for(const o of e.feuilles){const r=pS(o).flat(),s=jz(o.teinte,o.col,Uo(o.t/20));n.push({pts:r,col:s,a:Ai((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:Gz(o.x,o.y,o.s,o.rot),col:o.col,a:Ai((t.hauteur-6-o.y)/40)});return n}function rV(e,t,n,o){const r=dS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ce.casse){if([s.cx,s.cy]=G4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ce.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ce.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ce.monte[0]?.35*Lo(t,[0,ce.ferme[1]]):0,t>=ce.monte[0]&&t<ce.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Lo(t,[ce.monte[0],ce.arret[0]]))),t>=ce.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ce.elan[0]){const b=A1(Lo(t,ce.elan));s.th=n.th+M2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*x],A=[w[0]-M*4*b-x*6*b,w[1]-x*4*b+M*6*b];let L=A;if(t>=ce.touche[0]){const E=py(Lo(t+1,ce.touche));L=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ce.touche[1]&&(s.peur=.6*Uo(Lo(t,[ce.touche[1],ce.casse]))),s.q={libre:!0,K:L,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=G4(r,ce.casse),f=ce.lance[1]-ce.casse,d=ce.casse+f,h=[u[0],u[1]+Fe.pese/2*f*f],p=b=>r.thTouche+M2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-ce.casse;m.cx=u[0],m.cy=u[1]+Fe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),w=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),L=Math.exp(-b/14);let E=c+L*((A-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const C=A1(Lo(t,ce.raccord));E+=(c-E)*C;const P=a+w*(1-C);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const S=Math.PI/2-E;m.th=S+M2(S,p(f))*.65**b;const T=w*(1-C)/x;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<ce.lance[1]){const b=py(Lo(t+1,ce.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Uo(Lo(t,ce.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Uo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const of=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),lt=(e,t,n)=>e+(t-e)*n,xt=e=>{const t=of(e);return t*t*(3-2*t)},Et=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Uc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(xt(e/n),xt((t-e)/n)),z4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,sV=e=>Math.min(z4((e%197+197)%197),z4((e%431+431)%431-14)),cm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function mS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function gS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function V4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Au=3,Cu=20,k1=3.5,iV=Jn.debut,aV=Jn.arrivee,Ar=Jn.vitrail.debut,rf=Ar+Jn.vitrail.duree,cV=128,yS=e=>e>=rf?e-(rf-cV):e,Lv=e=>e>=Ar&&e<rf;function lm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Po(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:k1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Ds(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function sf(e,t){if(Lv(t))return rV(e,t-Ar,sf(e,Ar-1),sf(e,rf));const n=yS(t),o=lm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Et(f,0,10);return Ds(o,s,d,lt(24,i,xt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Po(s,{tours:2.5,R:2.6-.5*Et(f,0,12)}),o.peur=.3*(1-xt(f/30)),o.reg=cm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Uc(f,20,6);return Ds(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-xt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Po(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=xt(f/14);return Ds(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Po(s,{tours:lt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*xt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=xt((f-9)/5);return o.q={...Po([lt(h[0],s[0],p),lt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Ds(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Po(s,{tours:1.5,extTours:xt(f/6),R:2.4}),o.peur=lt(.9,.2,xt(f/22)),o.reg=[0,-1],o.oG=1-.95*Et(f,26,33),o.oD=1-.95*Et(f,29,36),o}if(n<266+Au*Cu){const f=n-266,d=Math.floor(f/Cu),h=f%Cu/Cu,p=d%2?1:-1,m=c-4,g=(m-i)/Au,y=(k1-1.5)/Au,b=xt(h/.6),M=m-g*(d+b);Ds(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Et(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Po(s,{tours:1.5+y*(d+b),R:lt(2.4,2.1,(d+b)/Au)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Au*Cu);return Ds(o,s,0,i),o.sx=1+.04*Et(u,0,6)-.05*Et(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Et(u,1,14),o.q=Po(s),o.reg=[0,0],o}function lV(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=V4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:iV,v:0,pose:lm(),fumee:[],rnd:o,vitrail:Wz(),chemin:null,rndVerre:V4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Nc(r),r}function uV(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Jn.suitGeste?e.geste:e.geo.centre}function fV(e){let t=0;for(const n of e.inclins)t+=n.a*Uc(e.v-n.v0,n.d,10);return t}function bS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function dV(e){const t=lm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=sV(n),t.reg=e.regard,e.reduit)return Ds(t,r,0,o.tige),t.q=Po(r,{tours:k1}),t.rieur=e.content||e.reactions.some(g=>hV(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=fV(e),c=o.tige,u=2.1,f=k1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Et(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=xt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-xt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Et(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*of(y/2)),c+=2*Et(y,0,8),t.peur=Math.max(t.peur,.75*of(y/2)*(1-xt((y-4)/18))),u-=.3*Et(y,2,22);const b=Uc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,lt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Uc(M,50,8),t.douteY=2*xt(M/12))}else if(g.type==="penche"&&y<80){const b=Uc(y,76,16);a+=.22*b;const M=Et(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Et(y,34,42)+Et(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Uc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Et(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Et(y,34,52)+Et(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=xt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=lt(u,1.8,m),f+=.8*m,t.sx=lt(t.sx,.965,m),t.sy=lt(t.sy,1.02,m),t.oG=lt(t.oG,.72,m),t.oD=lt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<bS(g.type))&&(t.rieur=1),Ds(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Po(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function hV(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function pV(e){const t=lm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=xt(n/8);return t.cx=lt(r.cx,i[0],a),t.cy=lt(r.cy,i[1],a),t.th=lt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Po(s)),t.reg=cm(o[0]-t.cx,o[1]-t.cy),t}if(n<Jn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=xt((n-8)/48),f=mS(i,a,c,o,u),d=gS(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=lt(lt(Math.PI/2,h,xt((n-8)/10)),0,xt((u-.75)/.25));const p=Et(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-xt((n-10)/16);return s&&m>0&&(t.q=Po(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Nc(e){if(e.mode==="arrivee"){const t=sf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?pV(e):dV(e)}function li(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const by=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function ba(e,t=.3){return(e.rnd()-.5)*2*t}function ph(e,t,n,o){li(e,[t.cx+ba(e,3),t.cy+12],n+ba(e),o+ba(e),{vie:20,r0:2.2,a:.32})}function J4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();li(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function mV(e,t){if(e.t<Ar&&e.t%3===0){const o=by(t);li(e,[o[0],o[1]+ba(e,1.5)],-.5,0)}if(Lv(e.t))return;const n=yS(e.t);n===150&&li(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&ph(e,t,0,1.3),(n===328||n===332||n===336)&&li(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function gV(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?ph(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?J4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?ph(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&ph(e,t,.2,1),o===76&&J4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&li(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function yV(e,t){const n=e.retourU;if(n>=9&&n<13&&li(e,by(t),-1.3*Math.cos(t.th)+ba(e),-1.3*Math.sin(t.th)+ba(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=by(t);li(e,[o[0],o[1]+ba(e,1.5)],-.6,0)}}function W4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Ar:1/0;if(t===0&&!e.vitrail.choisi){const n=sf(e.geo,Ar-1),o=sf(e.geo,rf);e.chemin=dS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=Yz(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||nV(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function bV(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<bS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=uV(e),o=e.pose,r=n==="joueur"?[0,0]:cm(n[0]-o.cx,n[1]-o.cy);e.regard=[lt(e.regard[0],r[0],.3),lt(e.regard[1],r[1],.3)]}function xV(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Ar;if(t<Jn.vitrail.ferme[1])return null;const n=gy(e.chemin,t);if(!n)return null;const o=gy(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function vV(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&W4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=aV?(e.mode="vie",e.regard=[0,0],e.pose=Nc(e)):(e.pose=Nc(e),mV(e,e.pose)),W4(e)):e.mode==="vie"?(bV(e),e.pose=Nc(e),gV(e,e.pose)):(e.retourU++,e.retourU>=Jn.retour&&(e.mode="fini"),e.pose=Nc(e),e.mode==="retour"&&yV(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,xS(e)):e.attente--))}function xS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Nc(e)}function MV(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function vS(e,t){e.geste=t,e.gesteDepuis=e.v}function wV(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Jn.retour-1;o<0?xS(e):e.attente=o}function AV(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function CV(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=V,Pp(e,t.queue),e.fill(),gE(e,Us),AV(e,t),e.restore()}function kV(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,w=mS(i,u,f,a,x),A=gS(i,u,f,a,Math.min(.999,Math.max(.001,x))),L=cm(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:w[0]+L[0]*E,y:w[1]+L[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const w=x/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=of(1-(c-13)/60,.55,1),y=M=>d[M].helice?lt(1.3,2.4,of((m-1-M)/10)):lt(3,2.4,M/h)*lt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,w)=>{const A=d[M-1],L=d[M];e.strokeStyle=w,e.lineWidth=x,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(L.x,L.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),V)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${wr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=V,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w)+1,x);for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w),V)}}function LV(e,t){e.fillStyle=Xe;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function EV(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=V,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function w2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=wx(t.col),e.fill(),e.globalAlpha=1}}function SV(e,t){const n=t.pose;LV(e,t);const o=t.mode==="arrivee"&&Lv(t.t)&&t.chemin?Xz(t.vitrail,t.chemin,t.t-Ar):null;if(o)for(const s of o.dos)w2(e,s);kV(e,n,t.geo.K0[1]);const r=o&&t.chemin?gy(t.chemin,t.t-Ar):null;if(mE(e,Us,1,r),CV(e,n),EV(e,n),o)for(const s of o.devant)w2(e,s,k6.devant);for(const s of oV(t.vitrail,t.geo))w2(e,s)}const Ys=16,PV=30,MS=e=>Math.max(Ys,Math.min(PV,Math.floor(e)));let Nt=null,Lt=null,Xs=null,xy=null,vy=[0,0];function TV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ed(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function wS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function DV(){const e=ed();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function AS(e,t){const n=ed();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function CS(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?AS(t.left+t.width/2,t.top+t.height/2):null}function L1(e){if(!Nt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=AS(e.clientX,e.clientY);t&&vS(Nt,t)}function kS(){if(!Nt)return;const e=CS(document.activeElement);e&&vS(Nt,e)}function BV(e){Nt&&MV(Nt,e.signal,CS(e.cible))}function RV(e){if(!Lt||!Xs)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=MS(e.top),o=Math.round(e.width+2*Ys),r=Math.round(e.height+Ys+n),s=`${e.left-Ys}px`,i=`${e.top-n}px`;Lt.style.left!==s&&(Lt.style.left=s),Lt.style.top!==i&&(Lt.style.top=i),(Lt.width!==Math.round(o*t)||Lt.height!==Math.round(r*t))&&(Lt.width=Math.round(o*t),Lt.height=Math.round(r*t),Lt.style.width=`${o}px`,Lt.style.height=`${r}px`),Xs.setTransform(t,0,0,t,t*Ys,t*n)}function FV(){const e=Nt;if(!e)return;const t=ed();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){au();return}if(Xs&&Lt){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};RV(n);const o=MS(n.top);Xs.clearRect(-Ys,-o,n.width+2*Ys,n.height+Ys+o),SV(Xs,e),Mx(Xs)}}function $V(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=ed(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const LS=Ti({step(){Nt&&(Nt.vitrail.rond=Nt.vitrail.feuilles.length?$V():null,vV(Nt),Ij(Nt.pose))},draw:FV});function qV(){const e=Nt?xV(Nt):null;return e?{...e,x:e.x-vy[0],y:e.y-vy[1]}:null}function IV(e,t){au();const[n,o]=wS();vy=[n,o];const{w:r,h:s}=DV(),i=Kl()?Jn.coinTel:Jn.coin,a=ed()?.r.top??125;Nt=lV({F:[e+n,t+o],K0:[i,.75],tige:Jn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:TV()}),l.spectateur=!0,Lt=document.createElement("canvas"),Lt.className="zspectateur",Lt.setAttribute("aria-hidden","true"),document.body.appendChild(Lt),Xs=Lt.getContext("2d"),xy=H.ecouter(BV),document.addEventListener("pointerdown",L1,{capture:!0,passive:!0}),document.addEventListener("pointermove",L1,{capture:!0,passive:!0}),document.addEventListener("keydown",kS,{capture:!0}),LS.start()}function _V(e,t,n){if(!Nt)return;if(!(n>0)){au();return}const[o,r]=wS();wV(Nt,[e+o,t+r],n/1e3*60)}function au(){LS.stop(),xy?.(),xy=null,document.removeEventListener("pointerdown",L1,{capture:!0}),document.removeEventListener("pointermove",L1,{capture:!0}),document.removeEventListener("keydown",kS,{capture:!0}),Lt?.remove(),Lt=null,Xs=null,Nt=null,hE(),l.spectateur=!1}const rn=wD;function H4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const A2=e=>Math.abs(e)<.001?0:e;function C2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=A2(t.bx*rn.amorti),t.by=A2(t.by*rn.amorti),t.bs=A2(t.bs*rn.amorti))}function OV(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=rn.amorti,n.by*=rn.amorti,n.bs*=rn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function UV(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*rn.biais*Math.abs(m)*i,f+=h*g*rn.biais*Math.abs(m)*i,[u,f]}function NV(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<rn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+rn.epaisseur+o.s*.5;if(a>=c+rn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=UV(d,h,u,f,a,c),g=H4(o);g.bx+=p*rn.prise,g.by+=m*rn.prise,g.bs+=z((p*-f+m*u)*rn.prise*rn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(rn.sortieMax,c-a);if(r!==null){const m=H4(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const af=e=>{const t=z(e,0,1);return t*t*(3-2*t)},My=e=>1-(1-z(e,0,1))**3;function QV(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const ES=2.5*fn.depassement;function jV(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(fn.etalement*z(o,0,1))}function GV(e){const t=fn.elan*fn.trajet/(3+ES),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function zV(e,t,n){const o=e.arc;if(!o)return;const r=z(t/fn.trajet,0,1),s=QV(r,ES),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*My(r);const u=o.r0+(e.spin??.08)*fn.trajet*.6*My(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*af((r-.6)/.4)}function SS(e){return 1-af(e/fn.trajet)}function wy(e){const t=(e+3)/fn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:fn.tache*My(t),pigment:fn.pigment*.32*(1-af(t*.9-.1)),eclat:1-af(t*1.5)}}const PS=e=>e+fn.diffusion;function VV(e,t){const n=fn.diffusion*.35;return af((e-(t-n))/n)}function JV(e){const t=e/fn.bondPas;return t<=0||t>=1?1:1+fn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Cn=[],Yi=null,d0=null;function WV(){const e=new URLSearchParams(location.search).get("defi");return fl.find(t=>t===e)??null}function kse(e){d0=e}function TS(){Cn=[],Yi=null,d0=WV()}function HV(){Si("sac"),Cn=Ht(fl);const e=Cn[Cn.length-1];if(Cn.length>1&&e===Yi){const t=Re()*(Cn.length-1)|0;Cn[Cn.length-1]=Cn[t],Cn[t]=e}}function YV(){return Cn.length||HV(),d0?(Yi=d0,d0=null,Cn=Cn.filter(e=>e!==Yi),Yi):(Yi=Cn.pop(),Yi)}const Ay={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let no=null,Pn=null,On=null,qn=null,Bo=null,en=null;const DS=1.2,BS=1.4;let E1=2.4,Cy=0,RS=0,ky=!1,FS={x:0,y:0};function XV(){Pn=null}function KV(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function mh(e,t){return`${L6} ${e}px ${t}`}function Ly(e){try{e.letterSpacing=E6}catch{}}function ZV(e,t,n,o){try{const r=KV(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,pD));Ly(i),i.font=mh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*mD);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=mh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Ly(i),i.font=mh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let w=1;w<f;w+=y)h[(x*f+w)*4+3]>120&&b.push([w-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function $S(){return Ih[Math.random()*Ih.length|0]}function eJ(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,FS={x:e.x,y:e.y},l.shards=[])}function tJ(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Zl(o,e))t.push([r,a,c,o.w??pe]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??pe]),t.push([r,s+i/2,s+a,o.w??pe])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:$S()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function nJ(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??$S()})}}function oJ(){if(!no)return;const e=z(l.shards.length,170,460),t=ZV(l.injName,no.w,no.h,e);if(!t||!t.points.length){l.shards=[];return}E1=Math.max(1.6,t.step*.68),Pn={cx:no.cx,cy:no.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{On=document.createElement("canvas"),On.width=Math.round(t.pw*DS*n),On.height=Math.round(t.ph*BS*n),qn=On.getContext("2d"),Bo=document.createElement("canvas"),Bo.width=On.width,Bo.height=On.height,en=Bo.getContext("2d")}catch{On=null,qn=null,Bo=null,en=null}nJ(l.shards,t.points.length,l.width,l.height,FS);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=no.cx+m[0],p.ty=no.cy+m[1],p.keep=!0,p.cf=p.col??V,p.depart=jV(m[0],c,Math.random()),p.pose=p.depart+fn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-no.cy,d.x-no.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Cy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),ky=US(),RS=PS(Cy)+(ky?0:fn.bondPas)}const k2=new Map;function Y4(e,t){const n=`${e}${t?"+":""}`;if(k2.has(n))return k2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return k2.set(n,o),o}function qS(e,t,n,o){Ly(e),e.font=mh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=V,e.fillText(t.txt,n,o)}function rJ(e){if(Pn){if(l.injPhase==="mot"){sJ(e,Pn);return}l.injPhase==="tirage"&&(e.save(),qS(e,Pn,Pn.cx,Pn.cy),e.restore())}}function sJ(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=wy(n-h.pose);if(p.pigment<=.005)continue;const m=Y4(h.cf??V,!1);if(!m)continue;const g=E1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Y4("#000000",!0);if(!en||!Bo||!qn||!On||!o)return;const r=window.devicePixelRatio||1,s=t.pw*DS,i=t.ph*BS,a=t.cx-s/2,c=t.cy-i/2,u=PS(Cy);qn.setTransform(1,0,0,1,0,0),qn.clearRect(0,0,On.width,On.height),qn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=E1*wy(n-h.pose).rayon;p<=0||qn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=VV(n,u);f>0&&(qn.globalAlpha=f,qn.fillStyle="#000",qn.fillRect(0,0,s,i),qn.globalAlpha=1),en.setTransform(1,0,0,1,0,0),en.globalCompositeOperation="source-over",en.clearRect(0,0,Bo.width,Bo.height),en.setTransform(r,0,0,r,0,0);const d=ky?1:JV(n-u);en.translate(s/2,i/2),en.scale(d,d),qS(en,t,0,0),en.globalCompositeOperation="destination-in",en.setTransform(1,0,0,1,0,0),en.drawImage(On,0,0),en.globalCompositeOperation="source-over",e.drawImage(Bo,a,c,s,i)}function IS(){D("tiScoreSlot")?.classList.remove("on"),lS(),l.tapArm=!1}function iJ(){D("tawInject")?.classList.add("on")}function aJ(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function cJ(){IS();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}no={cx:r,cy:s,w:n,h:o}}let xa=0,sl=0,cf=!1;const lJ=qh.attente;function _S(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function uJ(e,t,n){return Math.floor(_S(e,t)*_0(n))}function OS(){xa&&clearTimeout(xa),sl&&clearTimeout(sl),xa=0,sl=0}function US(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function NS(){xa&&clearTimeout(xa),xa=0,!(cf||!l.injecting)&&(cf=!0,D("tiScoreSlot")?.classList.add("on"),Ri.onStake(Math.floor(l.souffle),Math.max(1,l.mult),_0(Nz())))}function fJ(e){cf&&ut.setMult(_0(e))}function dJ(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(Oz(fJ),OS(),cf=!1,l.tapArm=!0,xa=setTimeout(NS,lJ))}function X4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function hJ(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function K4(e){const t=qV();t&&NV(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?SS(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function pJ(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/dD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=fD&&(l.relic=null,tJ(),IV(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)X4(n,.994,e,t),C2(n);if(K4(null),l.injT>=hD){cJ();const n=YV();l.chosenKey=n,l.injName=Ay[n].toUpperCase(),oJ(),IS(),iJ(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){hJ(o,n),C2(o);continue}const r=o.depart??0;if(n<r){X4(o,.95,e,t),C2(o);continue}o.arc||GV(o),zV(o,n-r,E1),OV(o,SS(n-r)),o.a=wy(n-(o.pose??0)).eclat}K4(n),n>=RS&&(l.shards=[],On=null,qn=null,Bo=null,en=null,no=null,dJ())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<C6),l.injPhase!=="tirage"}function mJ(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=Uz();NS(),l.mise=uJ(l.souffle,l.mult,e);const t=ut.valider(l.mise),n=l.chosenKey,o=()=>{if(sl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){sl=setTimeout(o,400);return}Ri.onLaunch(n,e)}},r=US()?0:st.lancer+(t?ZE:0);return r>0?sl=setTimeout(o,r):o(),!0}function QS(){OS(),lS(),cf=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,no=null,Pn=null,On=null,qn=null,Bo=null,en=null}function gJ(){const e=D("tawCanvas");if(!Pn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Pn.txt,fs:Pn.fs,fam:Pn.fam,weight:L6,track:E6,x:t.left+Pn.cx,y:t.top+Pn.cy}}catch{return null}}const Je={active:!1,dx:0,dy:0,cote:0},lf=Math.PI/180;function jS(e,t){const n=e*lf,o=t*lf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function GS(e,t){const n=t*lf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function zS(e){return{pitch:Math.atan2(e.y,e.z)/lf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/lf}}function Ey(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Sy(e){const t=(Math.abs(e)-ea.mort)/ea.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ea.courbe)}function yJ(e,t){let n=Sy(Ey(e.roll,t.roll)),o=Sy(Ey(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function VS(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function JS(){return(Math.round(VS())%360+360)%360}const Tl=new Map;let Z4=null,Xi=[],ew=0;function WS(){Tl.clear(),Xi=[],Je.dx=0,Je.dy=0,Je.cote=0}function bJ(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function gh(e){D("taw")?.classList.toggle("prise",e)}function xJ(e,t,n=performance.now()){if(e===null||t===null)return;const o=JS(),r=zS(GS(jS(e,t),o));o!==Z4&&(Z4=o,Xi=[],Je.dx=0,Je.dy=0,Je.cote=0,gh(!1));let s=Tl.get(o);if(!s){if(Xi.length||(ew=n,gh(!0)),Xi.push(r),n-ew<ea.prise){tw();return}s=bJ(Xi),Tl.set(o,s),Xi=[],gh(!1)}const i=yJ(r,s);Je.dx+=(i.dx-Je.dx)*ea.lissage,Je.dy+=(i.dy-Je.dy)*ea.lissage,Je.cote+=(Sy(Ey(r.roll,s.roll))-Je.cote)*ea.lissage,Math.abs(Je.dx)<.02&&(Je.dx=0),Math.abs(Je.dy)<.02&&(Je.dy=0),Math.abs(Je.cote)<.02&&(Je.cote=0),tw()}function tw(){Je.active||(Je.active=!0,D("taw")?.classList.add("tilt"))}let nw=!1,ow=!1,_i=null;const S1=new Set;function rw(){ow||(ow=!0,window.addEventListener("deviceorientation",vJ))}function vJ(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(S1.size){const n=zS(GS(jS(e.beta,e.gamma),VS()));for(const o of S1)o(n,t)}xJ(e.beta,e.gamma,t)}function P1(){if(_i)return _i;if(typeof matchMedia!="function"||!matchMedia(Df).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(rw(),_i=Promise.resolve(!0),_i):(_i=t.call(e).then(n=>(n==="granted"&&rw(),n==="granted")).catch(()=>(_i=null,!1)),_i)}function HS(e){return S1.add(e),()=>S1.delete(e)}function MJ(e){Tl.clear(),Tl.set(JS(),{...e}),Xi=[],gh(!1)}function YS(){return Tl.size>0}function wJ(){if(nw||(nw=!0,!matchMedia(Df).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){P1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||P1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Ln={u:!1,d:!1,l:!1,r:!1},En={active:!1,dx:0,dy:0};function AJ(){let e=0,t=0,n=0;const o=Ln.l||Ln.r||Ln.u||Ln.d;return En.active?(e=En.dx,t=En.dy,n=e):o||!Je.active?(Ln.l&&(e-=1),Ln.r&&(e+=1),Ln.u&&(t-=1),Ln.d&&(t+=1),n=e):(e=Je.dx,t=Je.dy,n=Je.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function um(){Ln.u=!1,Ln.d=!1,Ln.l=!1,Ln.r=!1,En.active=!1,En.dx=0,En.dy=0}function sw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let iw=!1;function CJ(e){iw||(iw=!0,Ko(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return ME(),t.preventDefault(),!0;const n=sw(t);return n?(Ln[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=sw(t);n&&(Ln[n]=!1)}),Nb(um),wJ(),LJ(),kJ(e),EJ(e))}function kJ(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function LJ(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(En.dx=0,En.dy=0):(En.dx=u/d,En.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}En.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,En.active=!1,En.dx=0,En.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function EJ(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():ME()})}function pc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:fx()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(nz(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,qf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:Mp})),l.lives<=0?(Ri.onDeath(),!0):!1)}function SJ(){const e=Math.floor(l.souffle);l.souffle=0,Ru(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:Mp}),l.mult>1&&(l.mult=1,qf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Ri.onDeath()}function PJ(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*gB(R0())*K6(l.width)*L$(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function TJ(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*yl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function DJ(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*yl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<an+s?(a=2*(an+s)-a,r<0&&(r=-r)):a>t-an-s&&(a=2*(t-an-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ss(u)||Jo(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??pe;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const w=Math.sqrt(y);b=m/w,M=g/w;const A=s-w;i+=b*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,L=a-d[1],E=d[3]-a,C=Math.min(w,A,L,E);C===w?(b=-1,M=0,i=d[0]-s):C===A?(b=1,M=0,i=d[2]+s):C===L?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&_8(e)}const Bs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function BJ(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Bs.ecart+0,y:l.birdY+t*Bs.ecart+o,vx:e*Bs.elan,vy:t*Bs.elan,life:Bs.vie,maxLife:Bs.vie,r0:2,a:.26,glycine:n})}function aw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=AJ();$I(e,t,n);const r=!l.apercu&&!l.dlLock&&(!ta()||wg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,w=t/n,A=oi*(l.injecting?.45:1)*Math.min(1,n),L=x<0?pB(l.currentSpeed*l.slowMul):1,E=l.birdX,C=l.birdY;l.birdX=z(l.birdX+x*A*L,Se,l.width-Se),l.birdY=z(l.birdY+w*A,an+Se,l.height-an-Se),s=(l.birdX-E)/(oi*L),i=(l.birdY-C)/oi}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=wB(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=CB();r&&l.smokeTimer%Bs.tous===0&&s<-.35&&BJ(1,0,c),kj(),wj(),qj();for(const x of l.smoke)x.vx===void 0?x.x-=Pe.derive:(x.x+=x.vx-(x.derive??Bs.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;l.smoke=l.smoke.filter(x=>x.life>0),vj(r,i,c),xG(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/zb),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!ml("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/vD)),!l.injecting&&!l.dlLock&&!ml("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/MD)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?Zu.relique:l.slowActive?Zu.ralenti:1;if(l.frein=xB(l.frein,u),l.slowMul=l.frein*l.bouVit,PJ(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(F$(),$$(SJ)||(Vj(),DN(),zN(o))))return!1;qp(),PC();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const x=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(ZT-1)*x*l.tn.fade}const d=f*l.bouVit*dB(l.width,l.height)*(l.apercu?cD:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),_$();const h=l.progress+hB(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*aD),g=!l.injecting&&!Kb(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!Z5());g&&!Gh(l)&&wC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=uD&&(Qj(),l.relicTimer=A6)),y&&l.mult<Y2&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(jj(),l.braiseTimer=rD)),l.spawnTimer<=0&&(!l.injecting&&aF()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!Wj()&&!ta()&&!Z5()&&(l.svPhase==="salve"?eG():uF()),l.spawnTimer=l.svPhase==="salve"?Hj(m):m));for(const x of l.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)TJ(x);else if(x.bouncy)DJ(x);else if(x.libre){const w=(x.plaqT??0)>0?l.tnScroll:yl(x.x);x.x+=((x.vx0??0)-l.currentSpeed*w)*l.slowMul,x.y=(x.y??0)+(x.vy0??0)*l.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*l.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*l.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(x.t==="couloir"?l.tnScroll:yl(x.x)),A=0;x.vx0&&(w+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(A=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=w*l.slowMul,x.y=(x.y??0)+A*l.slowMul}if(ZR(),I$(),q$(),uG(),k$()&&TU(),l.obs=l.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<l.width+80),!l.injecting&&!ta()){for(const x of l.obs)if(!(x.dead||x.inerte||ss(x)||Jo(x))){if(x.t==="gate"){if(tr(x,()=>mv(x))&&pc())return!1;const w=x.cy??0,A=x.gap??0,L=x.w??pe;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+L/2<=l.birdX)if(x.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;l.progress+=E,l.souffle+=E,x.flash=16,l.floats.push({x:x.x+L/2,y:w,t:`+${E}`,life:42,col:La}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:x.x+L/2,y:w-22,t:"+50",life:60,col:La}),jG()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(tr(x,()=>Uj(x))&&pc())return!1}else if(x.t==="couloir"){if(tr(x,()=>gv(x))&&pc())return!1;!x.passe&&x.x+(x.w??pe)<=l.birdX&&(x.passe=!0,l.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,tr(x,()=>E4(x,7))&&pc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[4,3,4];rg(x).map((L,E)=>[(w[E]??4)*Math.cos(L),(w[E]??4)*Math.sin(L)]).forEach((L,E)=>{x.nested&&E===1?l.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:B3(x.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,...Jh("bomb")}):l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,tr(x,()=>Nj(x,8))&&pc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[8.5,6,8.5];rg(x).map((L,E)=>[(w[E]??8.5)*Math.cos(L),(w[E]??8.5)*Math.sin(L)]).forEach((L,E)=>{if(x.nested&&E===1){l.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:B3(x.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97,...Jh("bombsq")});return}l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),tr(x,()=>E4(x,(x.s??0)*.5))){x.dead=!0;const w=l.lives<(x.rare?ex:ao);w&&l.lives++,l.apercu||(l.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},w&&X$())}}else if(Gj(x))zj(x);else if(tr(x,()=>bE(x))&&pc())return!1}}for(const x of l.floats)x.y-=.6,x.life--;l.floats=l.floats.filter(x=>x.life>0),rz(),UR(),l.cueillette&&++l.cueillette.age>=ez&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!ta()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const x=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(Zx()&&tN(b,x)||b.noir)nN(b)&&(l.braise=null);else if(hg(b))b.trem=(b.trem??0)+1,b.rot+=dr.vrille*b.trem/Math.max(1,dr.tremble),b.trem>=dr.tremble&&xC();else{const w=l.birdX-b.x,A=l.birdY-b.y,L=Tt+b.s*.7;w*w+A*A<L*L&&(l.braise=null,l.mult=Math.min(Y2,l.mult+1),qf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:gi}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(hg(M))M.trem=(M.trem??0)+1,M.trem>=Er.tremble&&vC();else{const x=l.birdX-M.x,w=l.birdY-M.y,A=Tt+M.s*.7;x*x+w*w<A*A&&l.dlPhase==="none"&&!Bi()&&!Gh(l)&&Ri.onRelicCaptured()}return hF(),rq(),eN(),zG(),CG(),FG(ee()),_G(ee()),vq(),tI(),pJ()}let cw=null,Ki=null,lw=!1;function uw(e,t){t!==lw&&(lw=t,e?.classList.toggle("plie",t))}function RJ(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==cw&&(cw=e,Ki=e.getContext("2d")),!Ki)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return Ki.setTransform(s,0,0,s,0,0),Ki.clearRect(0,0,o.width,o.height),Ki.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Rs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Ev(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function fw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Py(e,t,n,o){if(o<=n||e.length<2)return[];const r=[fw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(fw(e,t,o)),r}function nr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function FJ(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Ev(e);return Py(e,r,0,r[r.length-1]*t)}function dw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function hw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:nr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function $J(e,t,n,o,r,s,i){const a=Math.min(o+Ge,t.boite.x1+r),c=Nf(e),u=[];for(let L=s;L<a;L+=3)u.push(L);for(const L of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])L+r>s&&L+r<a&&u.push(L+r);u.push(a),u.sort((L,E)=>L-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const L of u){const E=L-r;if(L>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...hw(h,r,d),...dw(h,r,a).slice(1)),g.push(...hw(p,r,d),...dw(p,r,a).slice(1));break}L>f-d||(m.push([L,Of(e,n,E)]),g.push([L,Uf(e,n,E)]))}const M=e.xPente-c+r,x=L=>L>=Np?L:0,w=x(z(M-s,0,i)),A=x(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:b<0?g.length:b}}function qJ(e,t,n,o,r,s,i){const a=u=>jC(t,u[0]-r,u[1]),c=t.grille?void 0:u=>mI(t,u[0]-r,u[1]);return oI(IJ($J(e,t,n,o,r,s,i)),Np,!0,void 0,a,c)}function IJ(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...nr(i,[0,-1],[1,0],o),...s(t,e.nH),...nr(a,[1,0],[0,1],r),...nr(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...nr(c,[-1,0],[0,-1],o),nr(i,[0,-1],[1,0],o)[0]]}function _J(e,t,n){const o=-Ge,r=e+Ge,s=-Ge,i=t+Ge,a=Math.max(0,n-Ge),c=[[o,t/2],...nr([o,s],[0,-1],[1,0],a),...nr([r,s],[1,0],[0,1],a),[r,t/2]],u=Ev(c),f=u[u.length-1];return c.push(...nr([r,i],[0,1],[-1,0],a),...nr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ge-a+Math.PI*a/2}}function OJ(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=_J(t,n,o),c=Ev(s),u=c[c.length-1],f=(1-r)*a,d=[Py(s,c,f,i-f),Py(s,c,i+f,u-f)];for(const h of d)Rs(e,h)}function UJ(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),uw(t,!1);return}e.style.display="block";const r=RJ(e,t);if(!r||!Ki)return;uw(t,!0);const s=Ki,{width:i,height:a}=l;s.strokeStyle=V,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=Qf(),h=o.ploie,p=Math.max(0,r.rayon-Ge);if(c==="arrivee"){const m=ee(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Rs(s,qJ(n,o,a,i,l.dlS,g,p));const y=m?1:jf(n);for(const b of o.murs){const M=HC(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,Rs(s,FJ(b.base,m?1:M).map(([x,w])=>[x+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of i1(o,d,f))Rs(s,m);for(const m of o.murs)Rs(s,Fa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Rs(s,UC(g));const m=te.sortie;pw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...i1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Fa(g.base,g.graine,d,f,h,10),g.graine])];if(u-te.effondre<NJ)for(const[g,y]of m)Rs(s,XS(g,y));l.lives>0&&u>=rr.recadre&&pw(s,i,a,r.rayon,(u-rr.recadre)/(rr.recadreFin-rr.recadre));return}}const NJ=120;function pw(e,t,n,o,r){const s=Wo(r/.45),i=Wo((r-.4)/.45),a=Math.max(0,o-Ge);if(i<=0&&s>0){const c=(t/2+Ge-a)*s;for(const u of[-Ge,n+Ge])Rs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&OJ(e,t,n,o,i)}function XS(e,t){const n=Math.max(0,l.dlT-te.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function QJ(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){zJ(e,t);return}let[o,r]=Ra(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ee()||!m?1:z(jf(m)*1.5,0,1)}else n==="porte"?i=Wo((l.dlT/te.porte-.35)/.65):n==="effondre"&&([o,r]=XS([[o,r]],.5)[0]);if(s<=.01)return;const a=da(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?V:Ne,p=h===V?Ne:V;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ne,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=V,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const jJ=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function GJ(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Xe,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function zJ(e,t){const n=l.dlT,o=te.sortie,r=ee(),s=JC(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Wo(n/30):.7;GJ(e,s.x,s.y,s.r,s.tourne,f,V,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...VJ(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:da(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=V,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=da(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=da(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Xe;for(const d of jJ){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Xe,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function VJ(e){const[t,n]=Ra(e,e.sortie);return{x:t,y:n}}const JJ=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function WJ(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=V,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=V,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Xe;const i=a=>r[a];for(const[a,c,u]of JJ){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Ty=rr,Dy=Vs,wn=(e,t)=>e[t];function HJ(e,t){return ri.large*(1-t*(1-z((1-e)/.2,.35,1)))}const _d=new Float32Array(ko),Od=new Float32Array(ko);function YJ(e,t,n){const o=t.t;if(o>=Dy.retraitFin)return;const r=wn(t.qx,0),s=wn(t.qy,0),i=wn(t.qx,ko-1),a=wn(t.qy,ko-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Ty.accroche?1:Mt((o-Dy.lache)/8);for(let p=0;p<ko;p++){const m=p/(ko-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);_d[p]=wn(t.qx,p)+u*g,Od[p]=wn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(ko-1,p+1),b=wn(_d,y)-wn(_d,g),M=wn(Od,y)-wn(Od,g),x=Math.hypot(b,M)||1,w=m*HJ(p/(ko-1),d)/2;return[wn(_d,p)-M/x*w,wn(Od,p)+b/x*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<ko;p++)e.lineTo(...h(p,1));for(let p=ko-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function XJ(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function KS(e,t,n,o){if(t.t<Ty.accroche||t.t>=Dy.mue+Ty.efface)return;e.save(),e.globalAlpha*=1-ER(t.t);const r=wn(t.qx,0)-t.vuX,s=wn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])XJ(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,ri.large,o);e.restore()}function KJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,YJ(e,t,n),KS(e,t,!1,n),e.restore())}function ZJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,KS(e,t,!0,n),e.restore())}const mw=Math.PI*2;function gw(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=Ik(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=V,e.beginPath(),f.forEach((w,A)=>{const[L,E]=h(w,d);A?e.lineTo(L,E):e.moveTo(L,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[L,E]=h(A,d),[C,P]=h(A,A.z);e.moveTo(L,E),e.lineTo(C,P)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,L]=h(f[w],f[w].z);w?e.lineTo(A,L):e.moveTo(A,L)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,mw),e.fillStyle=Ne,e.fill(),e.lineWidth=1.3,e.stroke();const b=f[p-1],[M,x]=h(b,b.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,x,r*1.2,0,mw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function eW(e,t,n){const o=e.pts[t],r=o[o.length-1];return Ik(e,t,n)(r,r.z)}function By(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=Ox(t,c,n),f=_O(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ge.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,gw(e,t,c,f.faux?Mp:V,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,gw(e,t,c,S6,3,IO(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const tW=8,nW=350,oW=.0015,rW=16,yw="Quel tunnel as-tu parcouru ?",bw="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",sW="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",iW="Juste, c’était celui-là.",aW="Non : c’était celui en vert.";function Ls(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function cW(e){const t=Ls("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ls("div","tc-tete"),o=Ls("button","btn btn-retour tc-retour","Retour");o.type="button";const r=Ls("div","tc-textes"),s=Ls("p","tc-question",yw),i=Ls("p","tc-aide",bw);r.append(s,i);const a=Ls("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=Ls("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&Ux(u,m)})),a.addEventListener("click",()=>{u&&Ok(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&Uk(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,b=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,x=Hp(p);d(s,M?String(x):"question",()=>{s.textContent=M?x?iW:aW:yw,s.classList.toggle("juste",M&&x),s.classList.toggle("faux",M&&!x)});const w=M?b:p.grand>=0?sW:bw;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const L=_k(p);d(a,`${M},${L}`,()=>{h(a,!M),a.disabled=!L}),c.forEach((E,C)=>{const S=C<p.pts.length&&(p.grand<0||p.grand===C)?Ox(p,C,m):null,T=S?S.cx-m.x-rW/2:0,B=S?S.caseY-m.y:0,R=p.coche===C,F=M&&C===p.choisi&&!x,q=M&&C!==p.choisi;d(E,`${!!S},${T},${B},${R},${M},${F},${q}`,()=>{h(E,!!S),S&&(E.style.transform=`translate(${T}px, ${B}px)`),E.setAttribute("aria-checked",String(R)),E.disabled=M,E.classList.toggle("faux",F),E.classList.toggle("pale",q)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,ne(t),t.remove()}}}function lW(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[b,M]=a(p),x=j5(m,g,b,M),w=x>=0&&TO(m,g,b,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:x,surCase:w},x>=0&&G5(m,x)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){RO(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>tW&&(s.glisse=!0),s.glisse&&(DO(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){Ux(g,m.i);return}const b=performance.now();i&&b-i.t<nW&&i.i===m.i?(Uk(g,m.i),i=null):i={t:b,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[b,M]=a(p),x=j5(m,g,b,M);x<0||(G5(m,x),BO(m,x,Math.exp(-p.deltaY*oW)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const ZS=.05;function T1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of Kp){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+ZS;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function e9(e,t,n,o,r=ZS,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=Xx[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Hs/2)*o-r,c+(d.v-Hs/2)*o-r,Hs*o+2*r,Hs*o+2*r)}}e.clip()}function uW(e,t,n,o,r){if(t.echelle<=.01)return;const s=Yf(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ha){e.beginPath();for(const c of Xx[n])c.h<=r||e.rect(t.x+(c.u-Hs/2)*s-.1,t.y+(c.v-Hs/2)*s-.1,Hs*s+.2,Hs*s+.2);e.clip()}e.fillStyle=Ne,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=V,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=V,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function t9(e,t,n,o,r,s,i,a=!1){const c=jU(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=V,e.fill(),e.globalAlpha*=it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let yh=null;function fW(e,t,n){const o=`${e.x}|${e.y}|${n}`;return yh?.cle!==o&&(yh={cle:o,ch:zU(e,t)}),yh.ch}Xf(()=>{yh=null});let Ro=null,Ry=null,h0=null;const Oa=(e,t)=>({x:0,y:0,w:e,h:t});function n9(){const e={rogne:Vp(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<_U&&!ee()?{...e,balle:dW}:e}function dW(e,t,n,o,r){const s=l.gcT,i=o/cs;t9(e,s,t,n,i,l.height,Ne);const a=J0(s);if(!(a>=V0)){if(a<=ha){r();return}e.save(),T1(e,a,t,n,i),r(),e.restore()}}let An=null;function hW(){const e=D("cassureFond"),t=O.largeur,n=O.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!An||An.canvas!==e){const s=e.getContext("2d");if(!s)return null;An={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(An.l!==t||An.h!==n||An.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),An.l=t,An.h=n,An.dpr=o);const{ctx:r}=An;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function o9(){An&&(An.canvas.width=0,An.canvas.height=0,An=null)}function pW(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&zp(n)<1;if(!n||!r){o9();return}const s=hW();if(s){if(s.translate(O.origine.x,O.origine.y),o==="effondrement"||o==="entree"){gW(s,e,t);return}$g(s,n,Oa(e,t),n9()),mW(s,()=>F_(s,n,Vp()))}}Xf(o9);function mW(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function gW(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Oa(t,n),i=e.globalAlpha;if(ee()){const T=Vo(r).entree;if(T<=0)return;e.globalAlpha=i*T,$g(e,o,s,n9()),e.globalAlpha=i;return}const a=uC(r);if(a<yW)return;const c=wl(r,!1),u=wl(Math.max(gs,r-nO),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=nu(s),d=c.r/wk(),h=Vp(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(T,B)=>[f.cx+(T-c.x)/d,f.cy+(B-c.y)/d],[M,x]=b(p,m),[w,A]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),$g(e,o,s,{rogne:{x:M,y:x,w:w-M,h:A-x},rayonMax:u.r/d*(1+bW),zephyr:!1,lueur:Dk(r)}),e.restore();const L=h.x-u.x,E=h.x+h.w-u.x,C=h.y-u.y,P=h.y+h.h-u.y;Math.max(Math.hypot(L,C),Math.hypot(E,C),Math.hypot(L,P),Math.hypot(E,P))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const yW=.01,bW=.05;function xW(e){const t=D("lavisFond")?.clientHeight||l.height;return Xh(e,t).y-O.origine.y}function vW(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=ys();if(ee()){By(e,o,Oa(t,n),Mg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=O.origine.y;By(e,o,Oa(t,n),1,!1,(c,u)=>g$(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function MW(e,t){const n=l.gcChoix;if(!n)return null;const o=Ox(n,n.iVrai,Oa(e,t)),[r,s]=eW(n,n.iVrai,o);return{x:r,y:s}}let Ni={masque:"",stick:"",bandeau:""};function wW(e,t,n){if(l.gcPhase!=="retour")return;const o=ys(),r=ee(),s=l.gcChoix,i=D("tawCanvas");if(Ro&&s&&i){const u=xW(o),f=ge.page.masque,d=r?Mg(o)<=0:u-f>=n;Ro.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(Mg(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ni.masque&&(Ni.masque=h,Ro.racine.style.maskImage=h,Ro.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ni.bandeau&&(Ni.bandeau=a,SC((u,f)=>M$(u,f,o,r)));const c=(r?o>=pC.main?1:0:w$(o)).toFixed(2);if(c!==Ni.stick){Ni.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function AW(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Oa(t,n),s=l.gcChoix;if(!s)return!0;const i=ee(),a=EO(o,i);By(e,s,r,a,i);const c=D("tawCanvas");return c&&CW(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,bh()),!0}function CW(e){return Ro||(Ro=cW(e.parentElement??document.body),Ry=lW(e,()=>({ch:l.gcChoix,b:Oa(l.width,l.height),ouvert:bh()})),h0=t=>{const n=l.gcChoix;if(!(!n||!bh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")FO(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||$O(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",h0,!0),Ro.racine.addEventListener("click",t=>{bh()||(t.preventDefault(),t.stopPropagation())},!0),Ro)}function bh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&SO(l.gcTube)}function kW(){Ro?.retirer(),Ro=null,Ry?.(),Ry=null,h0&&window.removeEventListener("keydown",h0,!0),h0=null}function LW(){kW(),Ni={masque:"",stick:"",bandeau:""}}Xf(LW);let v,xh=null;function wo(e){return xh??e}function EW(e){v=e}let xw=!1,vw=!1;function SW(e,t){if(e===xw&&t===vw)return;xw=e,vw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function D1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function PW(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;D1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;D1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function r9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function s9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);r9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function i9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);r9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Fy(e,t){v.fillStyle=e;for(let n=0;n<4;n++)s9(t,n);v.fillStyle=Hf(e,.35);for(let n=0;n<4;n++)i9(t,n)}function TW(e,t,n){v.fillStyle=e,s9(t,n),v.fillStyle=Hf(e,.35),i9(t,n)}function a9(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function DW(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function $y(e,t){if(e.muet)return;const n=rg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*il;v.save(),v.globalAlpha=o,v.strokeStyle=V,v.fillStyle=V,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*DW(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Ud(e){return e==="mote"?Ea:gi}function BW(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-wp/2)}function c9(e,t,n,o,r,s=Ap.lavis){rL(v,e,t,n,o,r,s)}function l9(e){const{couleur:t,alpha:n}=oh(e*Er.terniT,Xl);return{couleur:t,alpha:n,queue:Hf(t,ri.encre),alphaQueue:n*ri.opacite}}function RW(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=l9(e.terni);KJ(v,e,t,n)}function FW(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=l9(e.terni);ZJ(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,c9(0,0,e.largeur,t,e.a*n),v.restore())}function qy(e){const t=e.y??0;if(e.t==="bomb"){const o=Jf(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Wf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function $W(e){const t=e.gc,n=Wx(e),o=l.gcT,r=e.x-t.x0,s=ai(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?La:wo(Xe):wo(V),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&Mw(a.poly,r,s);v.fill();for(let a=i?va:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||u9($U(u))!==a||(c||v.beginPath(),Mw(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/va,v.fill())}v.globalAlpha=n,il=n*hL(e),(e.t==="bomb"||e.t==="bombsq")&&il>0&&$y(e,qy(e)),il=1,v.globalAlpha=1}const va=8;function u9(e){return Math.max(0,Math.min(va,Math.round(e*va)))}function Mw(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let il=1,_u=1;function Iy(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?La:wo(Xe);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??pe;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Fy(gn(Ud("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:oh(e.terni,gn(gi),dr),o=n?n.couleur:gn(Ud("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:oh(e.terni,gn(gi),dr),o=n?n.couleur:gn(Ud("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?TW(o,s,e.branche):Fy(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:gn(Ud("mote")),alpha:1}:oh(e.terni,gn(Ea)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=wp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=wo(Xe);const n=ox(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=wo(V);for(const{cote:n,rect:o}of ms(e,l.height)){const[r,s,i,a]=o,c=tL(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=wo(V),v.strokeStyle=wo(V),v.lineWidth=2;const n=Jf(e);v.beginPath(),v.arc(e.x,t,n,0,7),f1(e)?v.stroke():v.fill(),$y(e,qy(e));return}if(e.t==="bombsq"){v.fillStyle=wo(V),v.strokeStyle=wo(V),v.lineWidth=2;const n=Wf(e);D1(e.x-n,t-n,n*2,n*2,3),f1(e)?v.stroke():v.fill(),$y(e,qy(e));return}if(e.t==="heart"){const n=e.rare?Ea:Xl,o=e.rare&&!ee()?WG(e.battu??0):1,r=(e.s??0)*Jx*o;c9(e.x,t,r,n,1,Ap.cueilli),e.rare&&(v.globalAlpha=.75*_u,v.strokeStyle=Hf(n,.35),v.lineWidth=.8,v.beginPath(),oL(v,e.x,t,r+sn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=wo(V),v.strokeStyle=wo(V),v.lineWidth=2,PW(e)}function qW(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function ww(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*qW(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const Aw=new WeakMap;function IW(e){const t=Xt()*cn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*cn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=V;const i=t*nD+bx()*cn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(Aw.get(e)??0)+1;Aw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,ww(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,ww(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function Cw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ne,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=V,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=V,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function f9(e,t,n=1){Cw(2,-5,e,t,n),Cw(2,5,e,t,n)}function _W(){v.strokeStyle=Ne,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function kw(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=V,v.lineWidth=1,v.lineJoin="round",v.fillStyle=G0(Ne,He.papier),D1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=SG(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ne,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=Sv(r),v.fillStyle=V,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(c0[0]).width,M=v.measureText(c0[1]).width,x=-ay(s,b,M,r)/2;for(const w of wG(s,b,M,r))v.fillText(c0[w.i],x+w.x,.5);v.restore()}function Sv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function OW(){if(l.apercu)return;const{bulles:e}=l.peur,t=ee(),n=t?LG(tm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=Sv(He.corps);const o=v.measureText(c0[0]).width,r=v.measureText(c0[1]).width;if(t){const s=ay(n,o,r,He.corps)+2*EG,i=qE(l.birdX,l.birdY,s,l.width);kw(i.x,i.y,s,i.h,He.corps,n,0,1,1,i.tx,i.ty)}else{const s=ay(1,o,r,He.corps);for(const i of e){const a=kG(i,s,l.width,l.height);kw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function Lw(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=Sv(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ne,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=V,v.fillText(e,0,.5),v.restore()}function UW(){if(!l.apercu){if(ee()){const e=qG(qE(l.birdX,l.birdY,0,l.width).h);e&&Lw(e.texte,e.x,e.y,Ut.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=$G(e);Lw(IE(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function NW(){const e=l.cueillette;if(!e||ee())return;const t=KG(e.age);t!==null&&Iy({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ea:Xl,o=XG(e.age);for(const r of e.rare?HG(e.age):o?[o]:[])v.strokeStyle=G0(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const mc=[2,80,87],vh=[40,171,186],QW=[74,145,159],uf=()=>Ip(QW),_y=[1,99,111],Ew=[24,102,113],d9=[15,109,122],jW=[171,211,235],GW=[3,79,88],xn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,zW=18;function ln(e,t){const n=1/(xs()||1),o=Math.min(255,(mc[0]+(vh[0]-mc[0])*e)*n),r=Math.min(255,(mc[1]+(vh[1]-mc[1])*e)*n),s=Math.min(255,(mc[2]+(vh[2]-mc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Pv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Ks(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?qB(u,r,s):[0,0],h=e*(1+t*(.5+.5*Pv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function B1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Zs(e,t=!0){const n=e.length,o=B1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=B1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function Sw(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*Pv(u-n*1.7,t*1.4))*o,0,1),d=B1(e,a===0?i-1:a-1,a),h=B1(e,a,c),p=e[a];v.strokeStyle=ln(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let L2=null;function VW(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function JW(){if(l.bouOn){const e=l.bouPh,t=X.r,n=X.dur-l.bouT-(ee()?0:X.ondeImplo),o=z(n/zW,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=X.endWin){const x=l.bouT/X.endWin,w=3+Math.round(x*15),A=.92-.62*(1-x)*(1-x);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*x*x,a=(1-x)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,xn(uf(),0)),h.addColorStop(.66,xn(uf(),(.06*r).toFixed(3))),h.addColorStop(.88,xn(_y,(.18*r).toFixed(3))),h.addColorStop(1,xn(_y,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=Ks(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=ln(.06,.2*r),Zs(y),Zs(Ks(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=Ks(t*p,.3+a,e*.85+.6,m,g,f),M=Ks(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=ln(.22,.42*r),Zs(b),Zs(M,!1),v.fill("evenodd"),Sw(b,e*.85,m,i,r,1.1),Sw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const w=x/22*6.2832+m*.8,A=.5+.5*Pv(w,e*.7+x*.13),L=(.86+.04*Math.sin(e*.9+x))*t,E=L+(.1+.12*A)*t,C=.16*Math.sin(e*.6+x*1.7),P=z(A*i,0,1);v.strokeStyle=ln(P,(.1+.3*P)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*L,Math.sin(w)*L);const S=w+C,T=(L+E)/2;v.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(w+C*.4)*E,Math.sin(w+C*.4)*E),v.stroke()}L2??=VW();for(const x of L2){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const w=x.r+.07*Math.sin(e*1.3+x.ph*2),A=z((w-.76)/.4,0,1)*i;v.fillStyle=ln(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(x.a)*w*t,Math.sin(x.a)*w*t,x.s,0,7),v.fill()}v.restore()}else L2=null;nH(),rH(),sH(),aH()}function WW(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ee()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=xn(uf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,xn(Ew,0)),r.addColorStop(1,xn(Ew,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const HW={bleue:yi,rouge:Yl};function YW(){if(!ee())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=G0(gn(HW[e.cote]),Number((ct.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function XW(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,X.r*.8,l.birdX,l.birdY,X.chaleurR);return e.addColorStop(0,xn(vh,.95)),e.addColorStop(.25,xn(uf(),.8)),e.addColorStop(.6,xn(_y,.35)),e.addColorStop(1,xn(d9,0)),e}function KW(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function ZW(e){const t=X.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??pe;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function eH(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function tH(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/X.fisDur,0,1),o=e.w??pe,r=eH(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of ms(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=ln(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function nH(){if(l.bouOnde<0||!l.bouOn||ee())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=X.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<X.ondeImplo){const a=l.bouOnde/X.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Zs(Ks(f,.08,s*.9,s*.3)),v.strokeStyle=ln(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,xn(jW,(.85*d).toFixed(3))),h.addColorStop(.5,xn(uf(),(.45*d).toFixed(3))),h.addColorStop(1,xn(d9,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-X.ondeImplo)/X.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;Zs(Ks(u,.1,s*.9,s*.3)),v.fillStyle=ln(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=ln(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Zs(Ks(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=ln(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function oH(e,t){if(e===0){a9(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function rH(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),oH(e.forme,e.s),v.globalAlpha=t,v.fillStyle=V,v.fill(),v.fillStyle=ln(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function sH(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=ln(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Xe):(v.globalAlpha=1,v.fillStyle=ln(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function iH(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?xn(GW,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function aH(){if(l.bouPop<0)return;const e=l.bouPop/c8,t=1-(1-e)*(1-e)*(1-e),n=X.r+(l.bouPopR*1.05-X.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=ln(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Zs(Ks(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=ln(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function cH(){const{braise:e}=l;if(!e)return;v.save();const t=gn(gi);v.fillStyle=t;const n=e.noir?[]:hx(e,dr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!ee()?N8(e.trem,dr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=xL(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{vL(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Fy(t,e.s),v.restore()}function lH(){const{relic:e}=l;if(!e)return;v.save();const t=gn(Ea);if(!l.injecting){v.fillStyle=t;for(const r of hx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!ee()?N8(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=BW(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=wp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function uH(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=gn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=gn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function fH(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function dH(){if(l.shards.length){v.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of fH(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?wx(e.col):V,v.fill(),v.restore()}}v.restore()}}function hH(){if(l.pulses.length){v.save(),v.strokeStyle=V,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/C6;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function pH(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let E2=!1;function mH(){v.globalAlpha=1;for(const e of Ej(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>r8(i.glycine??0,i.life/i.maxLife*cE(i)*s8(Sp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function gH(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=NF(l.gcT);if(t<=.01)return;const n=gl(wr(),rs()),o=Oe.lisere.largeur;for(let r=va;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ss(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?u9(Wx(a)):va)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&f1(a))!==s)){for(const u of pU(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Oe.lisere.force*t*r/va,v.lineWidth=s?Vx+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function h9(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=V,v.strokeStyle=V,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(yH()||xH()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!E2){E2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),h9(e),v.restore(),E2=!1;return}const n=CI();if(l.dlBoule>0||n>0){EH(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const x=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/x)%2===1}const r=l.rebuildT>0?1-l.rebuildT/M6:1;if(l.rebuildT>0){v.save(),v.fillStyle=V;for(let x=0;x<11;x++){const w=x*.5712+r*.9,A=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const L=2.2+x*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(w)*A,l.birdY+Math.sin(w)*A),v.rotate(w+r*3),a9(0,0,L),v.fill(),v.restore()}v.restore()}_j(v,v.globalAlpha),v.save(),v.translate(l.birdX,l.birdY);const s=tc();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const x=r-1,A=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(A,A),v.globalAlpha*=Math.min(1,r*1.9)}const i=ee(),a=l.gcPhase==="montee"?p9(l.gcT,i):0,c=l.gcPhase==="montee"?Tv(l.gcT,i):0,u=l.gcPremier,f=l.gcT-qe.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?x=>(u.noirZephyr.get(x)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(x,w)=>(u.noirYeux.get(100*x+w)??1/0)<=f:void 0,g=a>ha||d;g&&(v.save(),T1(v,a,0,0,1,h));const y=NG(s.rot,i);y?(v.beginPath(),TB(s.queue).forEach((x,w)=>{const[A,L]=y(x);w?v.lineTo(A,L):v.moveTo(A,L)}),v.closePath()):Pp(v,s.queue),o?v.stroke():v.fill();const b=l.gcPhase==="montee"&&i?rC(l.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Bx,v.strokeStyle=gl(wr(),rs()),v.stroke(),v.globalAlpha=x,v.strokeStyle=V,v.lineWidth=1.5}g&&v.restore(),o||Oj(v);const M=c>ha||p;if(M){v.save();const x=l.gcPhase==="montee"?pl(l.gcT):0;e9(v,c,Zp(x),Yf(x),void 0,m)}if(l.stunTimer>0)v.strokeStyle=V,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=l.cueillette!==null&&ZG(l.cueillette.age),w=l.gcPhase==="montee",A=w?pl(l.gcT):TE(i);if(x)_W();else if(A>.01){const L=w?m9(wl(l.gcT,i),l.birdX,l.birdY,1,A):MG(...d1(l.lookX,l.lookY),i),E=y?(C,P)=>{const[S,T]=y([C,P],Nn.yeux);return[S-C,T-P]}:void 0;Bf(v,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:He.yeux),L,E)}else{const[L,E]=d1(l.lookX,l.lookY);f9(L,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function p9(e,t){return e<Xa?J0(Math.max(0,e-qe.relais),t):J0(e,t)}function Tv(e,t){return e<Xa?e4(Math.max(0,e-qe.relais),t):e4(e,t)}function yH(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ee(),t={x:l.birdX,y:l.birdY},n=qx(e),o=_x(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&S2(o,0,o.alpha*(1-o.roule)),o.roule>0&&S2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=gl(wr(),rs());t9(v,r,o.x,o.y,o.echelle,l.height,s);const i=Kx(r)>.01;return S2(o,o.roule,o.alpha,p9(r,!1),i),i&&bH(o,t,n),!0}function bH(e,t,n){const o=l.gcT,r=pl(o),s=tc(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Zp(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=fW(t,n,oO()),p=WU(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=Tv(o,!1);m>=V0||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>uW(v,g,y,r,m)),v.restore())}function xH(){if(l.gcPhase!=="retour")return!1;const e=ys(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ee()?v$(e,t,n):x$(e,MW(l.width,l.height)??t,t,n);return o&&vH(o),!0}function vH(e){const t=tc();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Pp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,dx(v,e.roule,cs,t.queue)}v.fillStyle=V,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ge.reserve.filLarg)/n,v.strokeStyle=V,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=wr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=d1(l.lookX,l.lookY);f9(r,s,t.ouv)}else Bf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function S2(e,t,n,o=0,r=!1){if(o>=V0)return;const s=tc(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>ha;a&&(v.save(),T1(v,o)),v.fillStyle=V,dx(v,t,cs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Bx/e.echelle,v.strokeStyle=gl(wr(),rs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:Vo(l.gcT).entree,u=pl(l.gcT),f=e.croise?0:Tv(l.gcT,!1);c<1&&!r&&f<V0&&(v.globalAlpha=n*(1-c),f>ha&&(v.save(),e9(v,f,Zp(u),Yf(u))),Bf(v,Math.max(s.ouv,Math.min(1,u*3)),u,m9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ha&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&T1(v,o,e.x,e.y,e.echelle),pk(v,e.x,e.y,cs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:gl(wr(),rs()),liseA:e.lisere}),v.restore())}function m9(e,t,n,o,r){const[s,i]=d1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return DE(s,i,a/u*o,c/u*o,r)}function Nd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const MH=[-2.05,-1.35,-.7,-.05,.6,1.25],wH=[-1.75,-.85,.25],AH=10,CH=8,kH=60;function LH(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=V,v.lineCap="round",v.lineWidth=1,MH.forEach((s,i)=>{if((Math.floor(o/CH)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,wH.forEach((s,i)=>{const a=kH,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ne,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function EH(e,t){const n=te.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=AR(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Nd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Nd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/AH),b=Nd(y)*Math.PI*2,M=.55+.45*Nd(y+71),x=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),L=d*(1-.18*w);if(CR(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,L),v.rotate(u),v.fillStyle=V,dx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Bf(v,1-o,h,x),v.restore()}v.restore(),LH(m,g,h),a>0&&WJ(v,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function fm(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),pW(e,t),AW(v,e,t)){r5();return}vW(v,e,t),WW(e,t),iH(),YW(),OW();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),gH();const o=XW();for(const r of l.obs){if(r.dead||ss(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){$W(r);continue}r.gc&&(_u=Wx(r),il=_u*hL(r),v.globalAlpha=_u);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=tx(r),c=nx(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}Iy(r);const i=r.bouChaud??0;if(i>0||o&&KW(r)&&ZW(r)){const a=v.globalAlpha;i>0?(xh=ln(i,1),v.globalAlpha=a*i):(xh=o,v.globalAlpha=a*l.bouFond),Iy(r),xh=null,v.globalAlpha=a}r.bouFis&&tH(r),s&&v.restore(),r.gc&&(_u=1,il=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=z(r.life/et.eclatVie,0,1),v.fillStyle=V,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&IW(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=gn(yi),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),SW(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),uH(),cH(),lH(),rJ(v),dH(),hH(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||S6,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",mH();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?La:r.pouvoir===void 0?EB(i):gn(gL(r.pouvoir));const a=r.bulle?Mj(r):1,c=r.life/r.maxLife*a*s8(r.a??Sp,i);if(r.bulle){const u=Lj(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,r8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}pH(l.slowMotes,gn(yi)),QJ(v),RW(),NW(),UW(),cO(v,e,t),h9(n),FW(),JW(),r5(),YN(v,e,t),KN(),UJ(),Mx(v,rs()),ZN(v),wW(v,e,t)}const Pw=24,Tw=8;function SH(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Se+Pw,c=n-Se-Pw;for(let u=t*.2;u<=t*.4;u+=Tw)for(let f=a;f<=c;f+=Tw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,PH(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function PH(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of ms({...e,x:t},r))a=Math.min(a,TH(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Se,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/oi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Se}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Se}function TH(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Se}let Oi=null,Dw=null;function g9(){if(Oi)return Oi;const e=k("tawCanvas");return Oi=Ub(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,Se,t-Se),l.birdY=z(l.birdY,an+Se,n-an-Se)}),EW(Oi.ctx),l.width=Oi.width,l.height=Oi.height,Oi}const y9=XT(()=>b9());function DH(){const e=x6(),t=e?performance.now():0;fm(),e?.("vol",performance.now()-t)}function bo(){return Dw??=Ti({step:y9.pas,draw:DH}),Dw}const Bw=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function b9(){if(!l.apercu)return aw();const e=Bw.map(n=>l[n]),t=aw();return Bw.forEach((n,o)=>{l[n]=e[o]}),t}const BH=40;function RH(e){Fv({garderTenue:!0},!0),dm(),l.apercu=!0,e&&FH(e(l.width,l.height)),bo().start()}function FH({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+BH)/t),fm()}function $H(e){if(!l.apercu)return;const t=SH(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function qH({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,k9(),(ni.actif||Bv!==null)&&(Tf(l,null),TS()),(!e||!YS())&&WS(),Rv(),qp())}function Dv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function x9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",bo().stop(),um(),D("tawPauseOverlay")?.classList.add("on"),Dv(!0))}function v9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Dv(!1),bo().start())}function Oy(){l.injecting||l.apercu||(l.phase==="play"?x9():l.phase==="paused"&&v9())}function Lse(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",bo().stop(),um(),!0)}function Ese(){l.phase==="paused"&&(l.phase="play",bo().start())}function Sse(){return l.phase!=="paused"||(l.phase="play",b9(),fm(),l.phase!=="play")?!1:l.injecting?(bo().start(),!1):(l.phase="paused",!0)}function Pse(e){y9.regler(e)}let Bv=null;function Tse(e){Bv=e}function IH(){l.apercu||Ax()&&(l.slowActive=!0,l.slowTimer=zb,fG())}let Mh=0;const _H=["left","top","width","height"];function M9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function w9(e){for(const t of _H)e.style.removeProperty(t)}function R1(){Mh&&window.clearTimeout(Mh),Mh=0;const e=k("tawStage");e.classList.remove("part","revient"),w9(e)}function OH(){R1();const e=k("tawStage"),t=()=>{R1(),e.classList.remove("show"),dm()};if(!M9(e))return t();e.classList.add("part");const n=Ob(e);if(!(n>1))return t();Mh=window.setTimeout(t,n)}let wh=0;function p0(){wh&&window.clearTimeout(wh),wh=0;const e=k("tawResult");e.classList.remove("part"),w9(e)}function UH(){p0();const e=k("tawResult"),t=e.classList.contains("show")&&M9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Ob(e);return n>1?(wh=window.setTimeout(p0,n),!0):(p0(),!1)}const A9="distance",C9="duree",Rw={libre:"Vol terminé",jour:"Vol du jour"};function NH(){l.phase="over",l.live=!1,bo().stop(),vv(),em(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,ni.actif){const n=ni.finir(e);Go("#tawResult .g-over-title").textContent=Rw.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ni.resultat().meilleur}`)}else{const n=qm("zephyr",e);qm(A9,l.progress);const o=Math.floor(l.dureePas/Kn);qm(C9,o),At.noterVol({duree:o,score:e,distance:l.progress}),Go("#tawResult .g-over-title").textContent=Rw.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Ku("zephyr")}`)}OH(),p0(),k("tawResult").classList.add("show")}function dm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function Rv(){D("tawStick")?.classList.add("on")}function QH(){bo().stop(),au(),vv(),em(),_b(null),H.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,um(),R1(),p0(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),dm()}function k9(){const e=ni.commencer();_b(e??Bv),H.jour(e!==null),GT()}function jH(){_b(null)}function Fv({garderTenue:e=!1}={},t=!1){const n=UH();R1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=g9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),au(),vv(),em(),t?jH():k9(),mB(),tG(),V$(),QS(),TS(),l.phase="play",l.live=!0,(!e||!YS())&&WS(),mr("tawScore",0),mr("tawSouffle",0),qf(!1),as(),PC(),Rv(),D("tawPauseOverlay")?.classList.remove("on"),Dv(!1)}function L9(){bo().start()}function E9(e={}){Fv(e),L9()}function GH(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function zH(){XV(),fm()}function VH(){bo().stop(),l.phase="suspended"}function JH(e,t=0,n=0,o=e){aJ(),D("tiScoreSlot")?.classList.remove("on"),QS();const r=o?g6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,as(),l.relicTimer=A6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Ep(),_V(l.birdX,l.birdY,t);const i=Math.round(w6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),Rv(),bo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,bo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,qf(!1)),!o){Ru(0),mr("tawScore",Math.floor(l.score)),as(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Ru(r),m&&ut.suivre(m);const g=t>0?Math.max(200,t-pz):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-x,3);mr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(ut.setValue(A),Ru(A),m&&ut.suivre(m),x<1){requestAnimationFrame(b);return}mr("tawScore",p),ut.setValue(0),Ru(0),ut.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let Fw=!1;function WH(){if(Fw)return;Fw=!0,g9(),MC({onDeath:NH,onRelicCaptured:eJ,onStake:(t,n,o)=>{dm(),ut.start(t,n),requestAnimationFrame(()=>ut.toEl("tiScoreSlot")),n>1?ut.porterFerveur(_S(t,n)):ut.setMult(o)}}),CJ({togglePause:Oy,activateSlow:IH,fireTirage:mJ}),k("tawAgainBtn").addEventListener("click",()=>E9());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Oy()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),v9())}),Nb(()=>{l.phase==="play"&&x9()}),qp()}function HH(e){l.gaugesHeld=e}const Vt={install:WH,start:E9,preparer:Fv,envol:L9,placeDeDepart:GH,apercu:RH,choisirDepart:$H,finApercu:qH,stop:QH,suspend:VH,togglePause:Oy,resumeFromInjection:JH,arreterSpectateur:au,holdGauges:HH,nameInfo:gJ,hideName:zH,features:wC};function Dn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Uy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function YH(e,t,n){return n?!!(Dn(e)===n||t.some(o=>Dn(o)===n)||n.length>=4&&(Uy(n,Dn(e))<=2||t.some(o=>{const r=Dn(o);return r.length>=4&&Uy(n,r)<=2}))):!1}function XH(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function S9(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const KH=5,ZH=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function $i(e){return Math.max(1,Math.min(KH,e|0))}function eY(e,t){e&&(t!=null&&(e.textContent=String(t)),ka(e,"juice-pop"))}function tY(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function $v(e){return e?.querySelector(":scope > .juice-combo")??null}function td(e,t,n=!1){if(!e)return;let o=$v(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=$i(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),ka(o,"bump"),n&&ka(o,"shake")}function P9(e,t){$v(e)?.classList.toggle("warn",t)}function nc(e){const t=$v(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function nY(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function oc(e){const t=e.combo??0,n=$i(t);if(e.scoreEl&&e.scoreValue!=null&&eY(e.scoreEl,e.scoreValue),e.host&&td(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&tY(o,r,s);const i=ZH.find(a=>a.at===t);i&&nY(i.label)}let P2=null;function T9(){return P2??=Ib(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw P2=null,e}),P2}const oY=`[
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
]`,rY=`{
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
}`,sY=`{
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
`,or=JSON.parse(oY),iY=JSON.parse(rY),aY=JSON.parse(sY);function D9(e){return iY[e]??null}function cY(e){return aY[e]??null}function Ou(e){return e!==""&&e!=="—"}function lY(e){return Ou(e)?e.split(" et "):[]}const $w={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function uY(e,t){return $w[e.kind]===$w[t.kind]}function qw(e,t){return Dn(e.title)===t||e.accepted.some(n=>Dn(n)===t)}function fY(e,t,n){return YH(e.title,e.accepted,t)?qw(e,t)?!0:!n.some(o=>o!==e&&qw(o,t)):!1}function rc(e,t){k(e).addEventListener("click",()=>{H.active||t()})}const F1=new Set;function B9(e){return F1.add(e),()=>F1.delete(e)}function Dse(e){for(const t of F1)e?t.figer():t.rendre()}function Bse(){for(const e of[...F1])e.ecouler()}function nd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return B9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const T2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],dY=["1","2","3","4","5","6","7","8","9","0"],hY=["W","X","C","V","B","N","'","-"],qv="⌫",Iw="123",pY="ABC";function mY(e,t){return t===qv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function gc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===qv&&n.setAttribute("aria-label","Effacer"),n}function Qd(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function R9(e,t){const n=Qd(T2[0].map(c=>gc(c))),o=gc(Iw,"large");e.append(n,Qd(T2[1].map(c=>gc(c))),Qd([...hY.map(c=>gc(c)),gc(qv,"large")]),Qd([o,gc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?dY:T2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?pY:Iw};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=mY(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Df),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const gY="(orientation: landscape) and (max-height: 500px)",yr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},F9=42,yY=24,al=e=>Math.min(1,Math.max(0,e)),Ny=e=>e*e*(3-2*e),$9=e=>1-(1-e)**3;function sa(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function q9(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function I9(){return matchMedia(gY).matches}function bY(e,t,n,o=yr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return al((e-t*s)/r)}function xY(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,F9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function _9(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function O9(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function Iv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function vY(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function U9(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/yr.duree):Math.max(n,t-c/yr.retour)},i=Ti({step(){return s(1e3/Kn),t!==n},draw:r}),a=c=>{n=c,q9()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){I9()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*yr.retour):0,pas(c){s(c),r()}}}function MY(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:sa(e,s,1)*t,y:sa(e,s,2)*n,rayon:n*.5+sa(e,s,4)*n*.45,retard:sa(e,s,3)*.32}))}function wY(e,t){const{style:n}=e.el;if(t<=0){N9(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-Ny(al((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(yr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),Iv(n);return}n.filter=`blur(${(Ny(al(t*1.7))*yr.flou).toFixed(2)}px)`,O9(n,_9(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*$9(al((t-o.retard)/.62))}))))}function N9(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),Iv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function Q9(e,t){let n=[];return U9({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=xY(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:MY(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>wY(r,bY(o,s,n.length)))},rendre(){for(const o of n)N9(o),o.eau.remove();n=[]}})}function AY(e,t,n=yY){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+sa(f,d,7)*.4)*a,p=r+(f+.3+sa(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function CY(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function kY(e,t){let n=null,o=[];return U9({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=AY(r,CY(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,F9-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+sa(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-yr.ecart);n.style.opacity=(1-Ny(al((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(yr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),O9(n.style,_9(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*$9(al((r-i.d*yr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),Iv(n.style),delete n.dataset.eau),n=null,o=[]}})}const $1=new WeakMap;function j9(e){const t=$1.get(e);t!==void 0&&clearTimeout(t),$1.delete(e)}function G9(e){j9(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function hm(e,t=!1){j9(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!I9()||q9()){e.classList.remove("part"),ne(e);return}e.classList.add("part"),$1.set(e,setTimeout(()=>{$1.delete(e),e.classList.remove("part"),ne(e)},yr.listePart))}const LY={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function EY(e,t,n,o=Math.random){const r=LY,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,u.w,u.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const jd=2e4,z9=45e3,_w=4e3,Ow=.45,SY=2400,PY=2600,TY=3800,DY=2e3,BY=2400,RY=[0,.2,.4,.55,.7];let pm=!1,Qi=[],Ho=null,m0=0,Hr=0,Yn=!1,g0=0,$r=0,y0=3,q1=0,qo=!1,ur=0,I1=!0,_v=0,We=!1,ei=[],_1=0,Fs=0,Qy=[],mm=[],ff=0,$s=[];const O1=new Set,Ua=Q9(()=>k("stage"),()=>$s.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function FY(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function $Y(){const e=We?RY[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,_v/8);return{cap:Ow-(Ow-.2)*e,start:_w+(8e3-_w)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function qY(){if(We){const t=or.filter(n=>n.tier===H.level);return $h("pixele",t.length?t:or,n=>n.title)}Qi.length||(Qi=Ht(or.map((t,n)=>n)));let e=Qi.pop();return Ho&&or[e].title===Ho.title&&Qi.length&&(Qi.unshift(e),e=Qi.pop()),or[e]}function IY(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=EY(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const _Y=/[a-z0-9\u00c0-\u024f]/i;function V9(e){return _Y.test(e)}function OY(e){const t=[...e].map(V9),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Ht(n.filter(i=>!o(i)));return r.concat(s)}function UY(e,t){return t>0&&e>=t?1:0}function NY(e){Qy=[...e].map(n=>({ch:n,letter:V9(n)})),mm=OY(e),ff=0;const t=k("amask");t.style.setProperty("--mask-n",String(Qy.length)),t.classList.remove("rate")}function jy(){const e=new Set(mm.slice(0,ff)),t=k("amask");ne(t),Qy.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function QY(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),O1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);O1.add(a)})}function J9(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function Ov(){for(const e of O1)clearInterval(e);O1.clear()}function jY(e){const t=document.createElement("span");t.className="flag";const n=cY(e);return n?(t.innerHTML=n,t):(T9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function GY(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=D9(e.val)??"";else if(e.kind==="pays")t.append(...lY(e.val).map(jY),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?S9(n):n}return t}function b0(){Ho=qY();const e=Ho;cancelAnimationFrame(Hr),Yn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",Na(),Ua.oublier(),t.focus(),NY(e.title),jy();const n=XH(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Ou),r=[];n.forEach((y,b)=>{const M=n.length>1?SY*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:PY}),Ou(e.year)&&r.push({kind:"year",val:e.year,at:TY}),Ou(e.studio)&&r.push({kind:"studio",val:e.studio,at:DY}),D9(e.title)&&r.push({kind:"motif",val:e.title,at:BY}),Ou(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=jd-6e3,a=Ht(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),Ov();const c=k("stage");ne(c),$s=[{kind:"categorie",val:S9(e.kind),at:0},...a].map(y=>{const b=GY(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),IY($s);const f=$Y(),d=We?0:Math.floor(mm.length*f.cap);let h=!1;m0=performance.now();let p=0,m=m0;const g=y=>{if(Fs){m=y,Hr=requestAnimationFrame(g);return}const b=y-m0,M=Math.min(1,b/jd),x=Ua.enCours();x||(p+=y-m),m=y;let w=0;We?w=W9(y):k("timebar").style.width=`${100-M*100}%`;const A=k("score").parentElement;if(P9(A,Yn&&(We?w:M)>.82&&$r>=2),!x)if(b>=jd-f.finalWin){if(!h){h=!0;for(const C of $s)C.shown=!0,C.gone=!1,C.el.classList.add("in"),C.kind==="year"&&J9(C.el,C.val)}}else for(const C of $s)!C.shown&&p>=C.at&&(C.shown=!0,C.el.classList.add("in"),C.hideAt=p+FY(C.kind)*f.flashMul,C.kind==="year"&&QY(C.el,C.val)),C.shown&&!C.gone&&p>=C.hideAt&&(C.gone=!0,C.el.classList.remove("in"));const L=p-f.start,E=We?UY($s.filter(C=>C.shown).length,$s.length):L<=0?0:Math.min(d,Math.floor(d*Math.min(1,L/(jd-f.start))));if(E>ff&&(ff=E,jy()),We?w>=1:M>=1){Dl(!1);return}Yn&&(Hr=requestAnimationFrame(g))};Hr=requestAnimationFrame(g)}function W9(e){const t=Math.min(1,(e-_1)/z9);return k("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function H9(e){!Fs&&W9(e)>=1||(Hr=requestAnimationFrame(H9))}function Uw(){if(ur=0,We&&H.ecoule){qo=!0,k("go").disabled=!0,Vy();return}b0()}function Dl(e){if(!Ho)return;const t=Ho;Yn=!1,cancelAnimationFrame(Hr);const n=e&&Ua.enCours();Na(e);const o=e?0:Ua.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(At.reconnaitre("pixele",t.title),At.mesurer("pixele",Math.round(performance.now()-m0)));const r=k("score").parentElement;P9(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||We,e||(k("go").textContent="Suivant"),Ov();for(const a of n?[]:$s)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&J9(a.el,a.val);if(ff=mm.length,jy(),k("amask").classList.toggle("rate",!e),We||(k("timebar").style.width="0%"),e){$r++;const c=100*(We?1:$i($r));g0+=c,_v++,$r>q1&&(q1=$r),oc({scoreEl:k("score"),scoreValue:g0,gain:c,host:r,combo:$r,perfect:!0}),k("result").className="result bad",ne(k("result")),We&&(ei.push(!0),zy(),ts(ei)&&(qo=!0,k("go").disabled=!0,Vy())),qo||(ur=setTimeout(Uw,o+$a))}else $r=0,nc(r),y0--,bs("aLives",y0,We?_t:3),k("result").className="result bad",ne(k("result")),We?(ei.push(!1),zy(),s=ts(ei)||H.ecoule,s||(ur=setTimeout(Uw,o+ls))):s=y0<=0;k("score").textContent=String(g0),k("streak").textContent=String($r),We&&!qo&&!s&&(Hr=requestAnimationFrame(H9)),s&&(qo=!0,k("go").disabled=!0,ur=setTimeout(()=>{ur=0,Vy()},o+ls))}function Gy(e){if(!Yn||!Ho)return;const t=Dn(e);if(t){if(fY(Ho,t,or)){Dl(!0);return}Dl(!1)}}let ui=[],Eo=-1;function Na(e=!1){hm(k("sug")),ui=[],Eo=-1,e||Ua.fermer()}function Y9(){const e=k("sug");ne(e),ui.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Eo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function zY(){const e=Dn(k("answer").value),t=Ho;if(!Yn||!t||e.length<1){Na();return}if(ui=or.filter(n=>uY(n,t)&&Dn(n.title).includes(e)).slice(0,6),!ui.length){Na();return}Eo=-1,Y9(),G9(k("sug")),Ua.ouvrir()}function Nw(e){const t=ui[e];t&&(k("answer").value=t.title,Na(!0),Gy(t.title))}function zy(){const e=D("aRemain");if(!e)return;if(!We){e.style.display="none";return}const t=Wa(ei);e.textContent=Ha(t),e.style.display="",H.showDiamonds(t)}function Vy(){qo=!0,Yn=!1,cancelAnimationFrame(Hr),k("go").disabled=!0,k("answer").disabled=!0;const e=We&&!H.ecoule&&Hl(ei);Za("aOver",e);const t=k("aOverSub");ne(t),We?(H.report(e),k("aOverScore").textContent=`${ei.filter(Boolean).length} / ${Pi}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${g0}`,t.style.display="",t.append(`Série max ${q1}`)),We||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function X9(){ur&&clearTimeout(ur),ur=0}function K9(){X9(),We=H.active,ei=[],g0=0,$r=0,_v=0,y0=We?_t:3,q1=0,qo=!1,k("score").textContent="0",k("streak").textContent="0",td(k("score").parentElement,0),bs("aLives",y0,We?_t:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,Qi=[],Yn=!1,k("result").textContent="",k("result").className="result",zy()}function Jy(){pm=!0,K9(),I1=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",_1=performance.now(),b0()}function VY(){pm=!0,I1=!0,K9(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function JY(){X9(),pm=!1,Yn=!1,cancelAnimationFrame(Hr),Ov(),Na(),hm(k("sug"),!0),Ua.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let Qw=!1;function WY(){if(Qw)return;Qw=!0;const e=k("answer");e.addEventListener("input",zY),R9(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&Nw(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{qo||I1||ur||(Yn?e.value.trim()?Gy(e.value):Dl(!1):b0())}),k("aGoBtn").addEventListener("click",Jy),rc("aOverAgain",Jy),Ko(t=>{if(!pm)return!1;if(ur)return t.key==="Enter";if(qo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(I1)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Eo+=t.key==="ArrowDown"?1:-1,Eo<0&&(Eo=ui.length-1),Eo>=ui.length&&(Eo=0),e.value=ui[Eo].title,Y9(),!0):t.key==="Escape"?(Na(),!0):t.key!=="Enter"?!1:n&&Eo>=0?(t.preventDefault(),Nw(Eo),!0):Yn?(e.value.trim()?Gy(e.value):b0(),!0):(b0(),!0)},{section:"game",allowWhileTyping:!0})}function HY(){qo||!Yn||!Ho||Dl(!1)}function YY(){qo||!Yn||!Ho||Dl(!0)}B9({figer(){We&&!Fs&&(Fs=performance.now())},rendre(){if(!Fs)return;const e=performance.now()-Fs;Fs=0,m0+=e,_1+=e},ecouler(){if(!We)return;Fs=0,_1=performance.now()-z9-1}});const XY={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:VY,stop:JY,begin:Jy,passer:HY,reussir:YY},od=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],KY=od.length,Uv=3,Z9=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Wy=Z9.length,ZY=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],jw={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},eX=4e4;let Uu=0,ia=1,U1=Uv,Zi=0,ft=!1,ti=[],No=2,Qs=2,Ma=[],fs=[],Io=0,dt="idle",eP=0;const N1=new Set;function Nv(e,t){const n=setTimeout(()=>{N1.delete(n),e()},t);N1.add(n)}function cu(){for(const e of N1)clearTimeout(e);N1.clear()}const gm=nd({fillId:"mtimeFill",duration:eX,onExpire:()=>{!ft||dt==="over"||Xy(!1)}}),tP=e=>Z9[Math.min(e,Wy)-1];function tX(e){const t=tP(e)[2];return e<=Wy?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Wy)))}const Gw=e=>25*e;function nX(e){const t=H.level,n=ZY[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function oX(e){return Cp([...Array(od.length).keys()]).slice(0,e)}const D2=e=>`var(${od[e].jeton})`;function Hy(){const e=k("mhud");ne(e);const t=Wa(ti);if(ft){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ha(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),bs("mLives",U1,ft?_t:Uv),ft&&H.showDiamonds(t)}function rX(){const e=k("mgrid");ne(e),e.style.gridTemplateColumns=`repeat(${Qs},1fr)`,e.style.width=jw[Qs]??jw[4];for(let t=0;t<No;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{dt==="recall"&&(Io=t,Ci())}),e.appendChild(n)}}function Ci(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),dt==="observe"){t.style.backgroundColor=D2(Ma[n]);return}if(dt==="reveal"){t.style.backgroundColor=D2(Ma[n]),fs[n]===Ma[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=fs[n];t.style.backgroundColor=r>=0?D2(r):"transparent",dt==="recall"&&n===Io&&t.classList.add("m-cur")})}function sX(){const e=k("mswatches");ne(e),od.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>rP(n)),e.appendChild(o)})}function nP(e){for(const t of Xn("#mswatches button"))t.disabled=e}function Yy(){cu();const e=ft?nX(Math.min(ti.length,2)):tP(ia);No=Math.min(e[0],KY),Qs=e[1],Ma=oX(No),fs=new Array(No).fill(-1),Io=0,dt="idle",rX(),Hy(),Ci(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),ne(k("mbanner")),Nv(oP,950)}function oP(){if(k("mstartBtn").classList.add("hidden"),dt="observe",eP=performance.now(),Ci(),ne(k("mbanner")),ft){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}Nv(ym,tX(ia))}function zw(){dt==="observe"&&(k("mstartBtn").classList.add("hidden"),ym())}function ym(){dt="recall",fs=new Array(No).fill(-1),Io=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,nP(!1),ne(k("mbanner")),Ci()}function rP(e){dt==="recall"&&(fs[Io]=e,Io=Math.min(No-1,Io+1),Ci())}function Q1(){if(dt!=="recall")return;dt="reveal",k("mvalidBtn").disabled=!0,nP(!0);let e=0;for(let r=0;r<No;r++)fs[r]===Ma[r]&&e++;Ci();const t=e===No;t&&At.mesurer("memoire",Math.round(performance.now()-eP));const n=Ma.findIndex((r,s)=>fs[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){Uu++;const r=Gw(ia)*e*(ft?1:$i(Uu));Zi+=r,k("mtotal").textContent=String(Zi),oc({scoreEl:k("mtotal"),scoreValue:Zi,gain:r,host:o,combo:Uu,perfect:!0})}else Uu=0,Zi+=Gw(ia)*e,k("mtotal").textContent=String(Zi),nc(o),U1--,Hy();if(ft&&(ti.push(t),Hy()),!t){const r=k("mbanner");ne(r);const s=document.createElement("b");s.textContent=`${e}/${No}`,r.append(s," cases")}ft&&ts(ti)&&gm.pause(),Nv(()=>{if(ft){if(ts(ti)){Xy(Hl(ti));return}ia++,Yy();return}if(U1<=0){Xy(!1);return}t&&ia++,Yy()},t?$a:ls)}function Xy(e){cu(),gm.stop(),dt="over",ft||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),ne(k("mbanner"))),Za("mresult",e),ft?(H.report(e),k("mgain").textContent=`${ti.filter(Boolean).length} / ${Pi}`):k("mgain").textContent=`Total ${Zi} points`,k("mroundName").textContent="",ft||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function sP(){cu(),ft=H.active,ti=[],ia=ft?5:1,U1=ft?_t:Uv,Zi=0,Uu=0,td(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",ft),k("mresult").classList.remove("show"),sX(),k("mswatches").classList.remove("hidden"),Yy(),gm.start(ft)}function iX(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function aX(){cu(),gm.stop(),dt="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),ne(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function iP(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",sP()}let Vw=!1;function cX(){Vw||(Vw=!0,k("mstartBtn").addEventListener("click",()=>{ft?zw():oP()}),k("mvalidBtn").addEventListener("click",Q1),rc("mnextBtn",sP),k("mGoBtn").addEventListener("click",iP),Ko(e=>{if(ft&&dt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),zw(),!0;if(dt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(No/Qs);let o=Math.floor(Io/Qs),r=Io%Qs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Qs-1,r+1));const s=o*Qs+r;return s<No&&(Io=s),Ci(),!0}if(t==="Enter")return e.preventDefault(),Q1(),!0;if(t==="Backspace")return e.preventDefault(),fs[Io]=-1,Ci(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=od.length&&(e.preventDefault(),rP(n-1)),!0}return!1},{section:"memoire"}))}function lX(){!ft||dt==="over"||dt==="reveal"||(cu(),k("mstartBtn").classList.add("hidden"),dt!=="recall"&&ym(),Q1())}function uX(){!ft||dt==="over"||dt==="reveal"||(cu(),k("mstartBtn").classList.add("hidden"),dt!=="recall"&&ym(),fs=[...Ma],Q1())}const fX={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:iX,stop:aX,begin:iP,passer:lX,reussir:uX};let B2=null;function aP(){return B2??=Ib(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw B2=null,e}),B2}function dX(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const hX=1.5,pX=1.04;function mX(e){const[t,n,o,r]=e,s=Qv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function Qv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*hX,Math.max(t,n)*pX)}const gX=.1,yX=.1,Jw=new WeakMap;function cP(e){let t=Jw.get(e);return t||(t=bX(e.d),Jw.set(e,t)),t}function bX(e){const t=xX(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*gX),r=Ww(o.map(c=>c.boite)),s=wX(r),i=Qv(r)*yX,a=t.filter(c=>o.includes(c)||AX(c.boite,s)||CX(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:Ww(a.map(c=>c.boite))}}function xX(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:MX(f),aire:vX(f)})}return t}function vX(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function MX(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function Ww(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function wX(e){const[t,n,o,r]=e,s=Qv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function AX(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function CX(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const lP=["contour","drapeau","capitale"],uP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),kX=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function LX(e){return lP.filter(t=>!(t==="capitale"&&uP.has(e.fr))&&!(t==="drapeau"&&kX.has(e.fr)))}function EX(){const e=new URLSearchParams(location.search).get("forme");return lP.find(t=>t===e)??null}function SX(e,t=Re){const n=LX(e),o=EX();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function PX(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return uP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const Hw=2,TX=4;function DX(e,t,n){const o=Dn(e);if(!o)return null;const r=t.find(c=>Dn(c.fr)===o);if(r)return r;if(o.length<TX)return null;const s=c=>Uy(o,Dn(c.fr));if(n&&s(n)<=Hw)return n;let i=null,a=Hw+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const jv=[1e3,750,500,300,150],BX=45e3,Yw="http://www.w3.org/2000/svg";let Nu=0,un=null,Kr=0,dn=!1,Bl=0,x0=0,Gv=[],Xw=null,Rl=3,aa=0,go=!1,Be=!1,Qa=[],Cr=!1,fP=0,uo=[],j1=new Map,dP={},Ky=0;const G1=new Set;function z1(e,t){const n=setTimeout(()=>{G1.delete(n),e()},t);G1.add(n)}function hP(){for(const e of G1)clearTimeout(e);G1.clear()}const zv=nd({fillId:"ctimeFill",duration:BX,onExpire:()=>RX()});function RX(){!Be||go||!un||(dn=!0,go=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,ki(),Vv(un.fr,!0,!0),nc(Go("#carte .g-hud")),z1(()=>{Cr||xm()},ls))}function Zy(){return Go("#carte .g-hud")}function bm(){k("cHudTotal").textContent=String(Bl),k("ctotal").textContent=String(Bl),bs("cLives",Rl,Be?_t:3)}function pP(){const e=D("cRemain");if(!e)return;if(!Be){e.style.display="none",e.textContent="";return}const t=Wa(Qa);e.textContent=Ha(t),e.style.display="block",H.showDiamonds(t)}function FX(e){return DX(e,uo,un)}function Vv(e,t,n=!1){const o=k("cmask");ne(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Gr=[],So=-1,mP=null;const rd=kY(()=>k("cshape").querySelector("svg"),()=>mP),sd=Q9(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function ki(e=!1){hm(k("csug")),Gr=[],So=-1,!e&&(rd.fermer(),sd.fermer())}function gP(){const e=k("csug");ne(e),Gr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===So&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function $X(){const e=Dn(k("canswer").value);if(!Be||dn||e.length<1){ki();return}if(Gr=uo.filter(t=>Dn(t.fr).includes(e)).slice(0,6),!Gr.length){ki();return}So=-1,gP(),G9(k("csug")),rd.ouvrir(),sd.ouvrir()}function ku(e){if(!Be||dn)return;const t=FX(e);t&&Jv(t===un)}function Jv(e){ki(e),dn=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?J1(!0,jv[Kr]):(Rl--,bm(),J1(!1,0))}function qX(){const e=j1.get(H.level)??[];return $h("carte",e.length?e:uo,t=>t.fr)}function yP(){const e=k("cstages");ne(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Kr&&(r.className="on"),e.appendChild(r)}const t=k("chint");ne(t);const n=document.createElement("b");n.textContent=String(jv[Kr]),t.append(n," pts en jeu")}function IX(e){const t=Gv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function Kw(e){const t=k("cchoices");ne(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>jX(n,o)),t.appendChild(o)}}function _X(){if(!un)return;const e=un;if(Be){const o=j1.get(e.tier)??[];let r=Ht(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Ht(uo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}Kw(Ht([e,...r]));return}const t=aa<=6?4:aa<=9?5:6;let n;if(aa<=3)n=Ht((j1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Ht(uo.filter(r=>r!==e&&r.cont===e.cont));if(aa>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Ht(uo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Ht(uo.filter(o=>o!==e&&!n.includes(o))))),Kw(Ht([e,...n.slice(0,t-1)]))}function OX(e){const t=cP(e),[n,o,r,s]=t.vb;mP=t.vb;let i;if(Be)i=mX(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");ne(a);const c=document.createElementNS(Yw,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(Yw,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function UX(e){const t=k("cshape");ne(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(dP[e.fr]??"")}`,t.appendChild(n)}function NX(e){const t=k("cshape");ne(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function QX(e,t){rd.oublier(),sd.oublier(),t==="drapeau"?UX(e):t==="capitale"?NX(e):OX(e)}function bP(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=x0<Gv.length?"":"hidden")}function V1(){if(dn=!1,Kr=0,x0=0,aa++,Be)un=qX();else do un=LD(uo);while(uo.length>1&&un.fr===Xw);const e=un;Xw=e.fr;const t=SX(e);if(Gv=PX(e,t),QX(e,t),fP=performance.now(),ne(k("cclues")),yP(),Be){Vv(e.fr,!1),ki(),ne(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,z1(()=>{!Cr&&Be&&!dn&&o.focus()},60)}else _X();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),bP(),k("cnextBtn").textContent="Suivant",bm()}function xP(){if(!(Kr>=4)){for(Kr++,yP();x0<Kr;)IX(x0),x0++;bP()}}function jX(e,t){if(!dn){if(e===un){dn=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;J1(!0,jv[Kr]);return}t.classList.add("wrong"),t.disabled=!0,Rl--,bm(),Rl<=0||Kr>=4?(dn=!0,J1(!1,0)):xP()}}function J1(e,t){if(!un)return;const n=un,o=e?0:Math.max(rd.retourRestant(),sd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(At.reconnaitre("carte",n.fr),At.mesurer("carte",Math.round(performance.now()-fP))),!Be&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Be&&Vv(n.fr,!0,!e),!e&&!Be)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Be||(Nu++,r=t*$i(Nu)):Nu=0,Bl+=r,bm(),e?oc({scoreEl:k("cHudTotal"),scoreValue:Bl,gain:r,host:Zy(),combo:Be?0:Nu,perfect:!0}):nc(Zy()),Be){Qa.push(e),pP(),go=ts(Qa),z1(()=>{Cr||(go?xm():V1())},o+(e?$a:ls));return}if(e){z1(()=>{Cr||V1()},o+$a);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(hO);const s=k("cgain");ne(s),s.className="pts",Rl<=0&&(go=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function xm(){zv.stop(),hP(),Be||k("cresult").classList.remove("show");const e=Be&&!H.ecoule&&Hl(Qa);Za("cOver",e),Be?(H.report(e),k("cOverScore").textContent=`${Qa.filter(Boolean).length} / ${Pi}`,ne(k("cOverSub"))):(k("cOverScore").textContent=`Total ${Bl} points`,k("cOverSub").textContent=`${aa} pays affrontés`),k("cOver").classList.add("show")}function eb(){Be=H.active,Qa=[],Cr=!1,Rl=Be?_t:3,Bl=0,aa=0,go=!1,Nu=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",Be),k("cTotalWrap").style.display=Be?"none":"",ki();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,ne(k("cmask")),pP(),td(Zy(),0),V1(),zv.start(Be)}function vP(){return Promise.all([aP(),T9()]).then(([e,t])=>{uo.length||(uo=e,j1=dX(e),dP=t)})}function MP(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",uo.length){eb();return}const e=++Ky;Be=H.active,Qa=[],un=null,go=!1,Cr=!1,dn=!0,vP().then(()=>{e===Ky&&!Cr&&!go&&eb()},()=>{})}function GX(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function zX(){dn=!0,Cr=!0,Ky++,ki(),hm(k("csug"),!0),rd.oublier(),sd.oublier(),zv.stop(),hP(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let Zw=!1;function VX(){if(Zw)return;Zw=!0;const e=k("canswer");e.addEventListener("input",$X),R9(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),So+=t.key==="ArrowDown"?1:-1,So<0&&(So=Gr.length-1),So>=Gr.length&&(So=0),e.value=Gr[So].fr,gP();return}if(t.key==="Escape"){ki(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Be||Cr||dn))){if(o&&So>=0){const r=Gr[So];e.value=r.fr,ku(r.fr);return}ku(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Gr[Number(n.dataset.i)];o&&(e.value=o.fr,ku(o.fr))}),k("cgo").addEventListener("click",()=>{Be&&ku(e.value)}),k("cmoreBtn").addEventListener("click",()=>{dn||xP()}),k("cnextBtn").addEventListener("click",()=>{go?xm():V1()}),rc("cOverAgain",eb),k("cGoBtn").addEventListener("click",MP),Ko(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!Be||Cr||dn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),ku(e.value),!0),{section:"carte",allowWhileTyping:!0})}function JX(){if(!(!Be||go)){if(!un){go=!0,xm();return}dn||Jv(!1)}}function WX(){!Be||go||!un||dn||Jv(!0)}const HX={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:GX,stop:zX,begin:MP,passer:JX,reussir:WX},v0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],wP=e=>`var(${e.jeton})`,AP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];AP.map(e=>e.tries);const CP=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],YX=75e3;let Qu=0,W1=0,H1=0,qt=3,Li=5,wa=6,tb=!1,Y1=[],_o=[],Vn=[],Fn=!1,Fl=0,vm=!1,Tn=0,X1=3,ds=!1,$t=!1,Aa=!1;const eA=e=>Re()*e|0,Mm=nd({fillId:"ktimeFill",duration:YX,onExpire:()=>{!$t||ds||(Fn=!0,Aa=!1,ds=!0,nc(Go("#code .g-hud")),Wv(),Yv())}});function Wv(){const e=D("kRemain");if(!e)return;if(!$t){e.style.display="none",e.textContent="";return}const t=Wa(ds?[Aa]:[],1);e.textContent=Ha(t),e.style.display="",H.showDiamonds(t)}function nb(){k("kHudTotal").textContent=String(Fl),k("ktotal").textContent=String(Fl);const e=D("kHudTotalWrap"),t=D("kLives");if($t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),bs("kLives",X1,3)}function XX(){if(tb)return Array.from({length:qt},()=>eA(Li));const e=Array.from({length:Li},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=eA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,qt)}function KX(e){let t=0;const n=new Array(v0.length).fill(0),o=new Array(v0.length).fill(0);for(let s=0;s<qt;s++)e[s]===Y1[s]?t++:(n[Y1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<v0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function df(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=v0[e];n.style.backgroundColor=wP(o),n.setAttribute("aria-label",o.name)}return n}function ZX(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<qt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function eK(){return qt<=3?38:qt===4?36:qt===5?34:30}function tK(){return qt<=4?10:9}function tA(e){for(let t=0;t<qt;t++){const n=Vn[t],o=n!=null?df(n):df(-1,"slot");t===Tn&&o.classList.add("sel"),o.addEventListener("click",()=>{Fn||(Tn=t,id())}),e.appendChild(o)}}function id(){const e=k("kboard");ne(e),$t?(e.style.setProperty("--kpeg",`${eK()}px`),e.style.setProperty("--kgap",`${tK()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(wa)),t.style.setProperty("--k-long",String(qt)),t.style.setProperty("--k-couleurs",String(Li));for(let o=0;o<wa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<_o.length){const a=_o[o];r.classList.add("done");for(const c of a.g)i.appendChild(df(c));r.appendChild(i),r.appendChild(ZX(a.fb.ex,a.fb.co))}else if(o===_o.length&&!Fn)r.classList.add("active"),tA(i),r.appendChild(i);else{for(let a=0;a<qt;a++)i.appendChild(df(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(ne(n),!Fn&&_o.length<wa){const o=document.createElement("div");o.className="k-pegs",tA(o),n.appendChild(o)}k("kokBtn").disabled=Fn||Vn.includes(null)||Vn.length!==qt}function nK(){const e=k("kpalette");ne(e);for(let t=0;t<Li;t++){const n=v0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=wP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>kP(t)),e.appendChild(o)}}function nA(){for(let e=0;e<qt;e++)if(Vn[e]==null)return e;return-1}function kP(e){if(Fn||e>=Li||((Tn<0||Tn>=qt)&&(Tn=nA()),Tn<0))return;Vn[Tn]=e;const t=nA();t>=0&&(Tn=t),id()}function oA(){if(!Fn){if(Vn[Tn]!=null)Vn[Tn]=null;else for(let e=Tn-1;e>=0;e--)if(Vn[e]!=null){Vn[e]=null,Tn=e;break}id()}}function rA(){if(Fn||Vn.includes(null))return;const e=Vn.map(o=>o),t=KX(e);_o.push({g:e,fb:t});const n=t.ex===qt;Vn=new Array(qt).fill(null),Tn=0,(n||_o.length>=wa)&&Hv(n),id()}function LP(){const e=$t?AP[Math.min(4,Math.max(0,H.level-1))]:CP[W1];qt=e.len,Li=e.colors,wa=e.tries,tb=e.repeats,!$t&&H1>0&&(wa=Math.max(7,wa-H1)),Y1=XX(),_o=[],Vn=new Array(qt).fill(null),Tn=0,Fn=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(ne(t),!$t){const n=document.createElement("b");n.textContent=String(qt);const o=document.createElement("b");o.textContent=String(Li),t.append(n," cases · ",o,tb?" couleurs · répétitions":" couleurs · sans répétition")}nK(),id(),Mm.start($t)}function Hv(e){Mm.stop(),Fn=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,_t),e&&At.mesurer("code",_o.length),$t||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(_o.length-1)*120):0;e?(Qu++,t*=$t?1:$i(Qu)):Qu=0,Fl+=t,nb();const n=Go("#code .g-hud");if(e?oc({scoreEl:k("kHudTotal"),scoreValue:Fl,gain:t,host:n,combo:$t?0:Qu,perfect:!0}):nc(n),$t){Aa=e,ds=!0,Wv(),Yv();return}k("kverdict").textContent=e?`résolu en ${_o.length} essai${_o.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");ne(o);for(const s of Y1)o.appendChild(df(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(X1--,nb()),e&&(W1<CP.length-1?W1++:H1++),X1<=0&&(ds=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function Yv(){Mm.stop(),$t||k("kresult").classList.remove("show"),Za("kOver",Aa),$t?(H.report(Aa),k("kOverScore").textContent=`${Aa?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${Fl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function EP(){$t=H.active,Aa=!1,W1=0,H1=0,Fl=0,X1=3,ds=!1,vm=!0,Qu=0,k("kPlayArea").classList.toggle("kdefi",$t),k("kOver").classList.remove("show"),td(Go("#code .g-hud"),0),Wv(),nb(),LP()}function SP(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",EP(),k("kTotalWrap").style.display=$t?"none":""}function oK(){vm=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function rK(){vm=!1,Fn=!0,Mm.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let sA=!1;function sK(){sA||(sA=!0,k("keraseBtn").addEventListener("click",oA),k("kokBtn").addEventListener("click",rA),k("knextBtn").addEventListener("click",()=>{ds?Yv():LP()}),rc("kOverAgain",EP),k("kGoBtn").addEventListener("click",SP),Ko(e=>!vm||Fn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Li?(kP(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),oA(),!0):e.key==="Enter"?(rA(),!0):!1,{section:"code"}))}function iK(){!$t||Fn||ds||Hv(!1)}function aK(){!$t||Fn||ds||Hv(!0)}const cK={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:oK,stop:rK,begin:SP,passer:iK,reussir:aK},lK=["+","−","×","÷"],uK=3,R2=["calcul","voles","symboles"],Xv=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],fK=Xv.length;function wm(e){return Xv[PP(e)-1]}function PP(e){return Math.min(fK,Math.max(1,Math.floor(e)||1))}function dK(e,t="calcul"){const n=wm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function hK(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const TP=Math.max(...Xv.map(e=>String(hK(e)).length));function Es(e,t){return Co(Math.min(e,t),Math.max(e,t))}function ob(e,t){const n=wm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Es(o,n.addMax-o),s=Es(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Es(Math.min(2*o,n.addMax),n.addMax),s=Es(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Es(n.tableMin,n.tableMax),s=Es(n.multMin,n.multMax);return Co(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Es(n.tableMin,n.tableMax),s=Es(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function DP(){let e=[];return()=>(e.length===0&&(e=Ht(lK)),e.pop())}function pK(e){return`${e.a} ${e.op} ${e.b}`}const mK=400,gK=200;function BP(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const F2=e=>String(e).split("").map(Number);function yK(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(BP(u,t,f)===d&&++o>1)return o}return o}function iA(e,t){const n=t.map((o,r)=>[e,r]);return Ht(n).slice(0,Math.max(1,t.length-1))}function aA(e,t){const n=[F2(e.a),F2(e.b),F2(e.answer)],o=[iA(0,n[0]),iA(1,n[1])],r=Ht([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),yK(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function bK(e,t){const n=wm(e).trous;for(let o=0;o<mK;o++){const r=o<gK?n:Co(1,n),s=aA(ob(e,t),r);if(s)return s}for(;;){const o=aA(ob(e,t),1);if(o)return o}}function xK(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const RP=["rond","triangle","carre","etoile"],cA=["+","−","×"],lA=999,vK=400;function uA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=BP(n,o,t[e.symboles[r+1]])}),n}function MK(e,t,n){const o=Array.from({length:e},()=>Co(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Co(0,2)]];for(let b=1;b<e;b++){const M=Co(0,b-1),x=cA[Co(0,2)],w=Co(0,1)?[b,M]:[M,b],A=uA({symboles:w,ops:[x]},o);if(!(A>=1)||A>lA)return null;i.push({symboles:w,ops:[x],resultat:A})}const a=(b,M,x)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(b)&&w.symboles.includes(M)&&(!x||w.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Co(0,f.length-1)],p=cA.filter(b=>!a(d,h,b)),m=p[Co(0,p.length-1)],g={symboles:Co(0,1)?[d,h]:[h,d],ops:[m]},y=uA(g,o);return!(y>=0)||y>lA?null:{valeurs:o,formes:Ht(RP).slice(0,e),indices:i,question:g,reponse:y}}function wK(e){const t=wm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,RP.length);r>=2;r--)for(let s=0;s<vK;s++){const i=MK(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const AK={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function CK(e){const t=o=>o.symboles.map((r,s)=>AK[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function kK(e,t,n){switch(e){case"calcul":{const o=ob(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=bK(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=wK(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function LK(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function Kv(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function EK(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function SK(e){switch(e.epreuve){case"calcul":return pK(e.calcul);case"voles":return xK(e.voles);case"symboles":return CK(e.symboles)}}const PK=" ";function br(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function hf(e,t,n=!1){const o=br(e||PK,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function FP(e,t,n){const o=n?hf(e.reponse,n,!0):hf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String($P)),o}const $P=TP,Lu="http://www.w3.org/2000/svg";function qP(e){const t=document.createElementNS(Lu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Lu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Lu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Lu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Lu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function IP(e){const t=br("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function TK(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=IP(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(hf(String(a),n));else{const f=t[u];r.append(hf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(br(` ${e.calcul.op} `,"co-op")),i===1&&r.append(br(" = ","co-op"))}),r}function fA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(qP(e.formes[o]));const s=t.ops[r];s&&n.append(br(s,"co-op"))}),n}function DK(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(fA(o,a),br("=","co-op"),br(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(FP(e,t,n)),r.append(fA(o,o.question),br("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(qP(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function BK(e,t,n,o){switch(ne(e),t.epreuve){case"calcul":{const r=t.calcul,s=IP(`${r.a}${r.b}`.length+6+$P);s.append(String(r.a),br(` ${r.op} `,"co-op"),String(r.b),br(" = ","co-op"),FP(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(TK(t.voles,n,o));return;case"symboles":e.appendChild(DK(t,n,o))}}function RK(e,t,n){if(ne(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(hf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const FK=120,dA=700,$K=75e3;let ju=0,Jt=!1,ja=1,Am=0,pf=3,Qt=!1,Ga=[],rb=0,rt=null,Yo=!1,Cm=null,sb=0,_P=DP(),fr="",ib=0,Zv=0;const K1=new Set;function km(e,t){const n=setTimeout(()=>{K1.delete(n),e()},t);return K1.add(n),n}function ad(){for(const e of K1)clearTimeout(e);K1.clear(),fi=null,Gu=null}const Lm=nd({duration:$K,onExpire:()=>{Jt&&cd(!1)}});function mf(){return k("co_frame")}function OP(){mf().classList.remove("on")}function eM(){if(!rt)return;const e=mf();BK(e,rt,fr,Cm),e.setAttribute("aria-label",SK(rt)),e.classList.add("on")}function UP(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function NP(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let fi=null,Gu=null,QP=0,jP=0,tM=0;function GP(e,t=e){Qt||(NP(e,!1,t>0?e/t:1),fi&&clearTimeout(fi),QP=t,jP=Date.now()+e,fi=km(()=>{Jt&&cd(!1)},e))}function qK(){fi&&(clearTimeout(fi),tM=Math.max(0,jP-Date.now())),fi=null}const IK=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function _K(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");ne(e);for(const t of IK){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>ab(t)),e.appendChild(n)}Z1("")}function Z1(e){fr=e,RK(k("co_entry"),Jt?rt:null,e),rt&&mf().classList.contains("on")&&eM()}function ab(e){if(!(!Jt||Yo||!rt)){if(Zv=performance.now(),e==="⏎"){Kv(rt,fr)&&nM();return}if(e==="⌫")Z1(fr.slice(0,-1));else if(fr.length<LK(rt,TP))Z1(fr+e);else return;OK()}}function OK(){if(Gu&&clearTimeout(Gu),Gu=null,!rt||!Kv(rt,fr)){!fi&&!Qt&&Jt&&!Yo&&GP(Math.max(tM,1),QP);return}qK(),NP(dA,!0),Gu=km(nM,dA)}function nM(){!Jt||Yo||!rt||cd(EK(rt,fr))}function oM(e){k("co_ask").textContent=e}function UK(){const e=D("co_remain");if(!e)return;if(!Qt){e.style.display="none";return}const t=Wa(Ga);e.textContent=Ha(t),e.style.display="",H.showDiamonds(t)}function rM(){bs("co_lives",pf,Qt?_t:3),UK()}function zP(){if(!Jt)return;ad();const e=R2[Qt?Math.min(Ga.length,R2.length-1):sb%R2.length];sb++;const t=kK(e??"calcul",ja,_P);rt=null,Yo=!1,Cm=null,OP(),oM(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),Qt||UP(),km(()=>NK(t),FK)}function NK(e){Jt&&(rt=e,ib=performance.now(),Zv=ib,tM=0,_K(),eM(),GP(dK(ja,e.epreuve)))}function QK(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&rt&&(t.textContent=`${fr||"—"} → ${rt.reponse}`)}function cd(e){if(!(!Jt||Yo)){Yo=!0,ad(),UP(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&At.mesurer("compte",Math.round(Zv-ib)),rt&&(Cm=e?"juste":"faux",QK(e),eM());for(const t of Xn("#co_keys .co-key"))t.style.pointerEvents="none";if(oM(""),e){ju++;const t=ja*(Qt?1:$i(ju));Am+=t,Qt||rb++,oc({gain:t,anchor:k("co_stage"),combo:ju,perfect:!0})}else ju=0,pf--;Qt&&Ga.push(e),rM(),Qt||(ja=PP(1+Math.floor(rb/uK))),km(()=>{if(!Jt)return;(Qt?ts(Ga)||H.ecoule:pf<=0)?jK():zP()},e?$a:ls)}}function jK(){Jt=!1,Lm.stop(),ad(),Qt||k("co_zone").classList.remove("show");const e=Qt&&!H.ecoule&&Hl(Ga);Za("co_result",e),Qt?(H.report(e),k("co_finalScore").textContent=`${Ga.filter(Boolean).length} / ${Pi}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${Am}`,k("co_finalLevel").textContent=`Niveau ${ja}`),k("co_result").classList.add("show")}function VP(){OP(),ne(mf()),mf().removeAttribute("aria-label"),oM(""),Z1(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),ne(k("co_keys"))}function cb(){Qt=H.active,Ga=[],rb=0,ja=Qt?H.level:1,Am=0,pf=Qt?_t:3,Jt=!0,ju=0,rt=null,Yo=!1,Cm=null,sb=0,_P=DP(),VP(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),rM(),Lm.start(Qt),zP()}function GK(){Jt=!1,Lm.stop(),ad(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),VP(),ja=1,Am=0,pf=3,rM()}function zK(){Jt=!1,Lm.stop(),ad(),k("co_result").classList.remove("show")}let hA=!1;function VK(){hA||(hA=!0,k("co_goBtn").addEventListener("click",cb),rc("co_againBtn",cb),Ko(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):Jt&&!Yo&&rt&&Kv(rt,fr)?(e.preventDefault(),nM(),!0):!1:!Jt||Yo||!rt?!1:e.key==="Backspace"?(e.preventDefault(),ab("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),ab(e.key),!0):!1,{section:"compte"}))}function JK(){!Jt||Yo||!rt||cd(!1)}function WK(){!Jt||Yo||!rt||cd(!0)}const HK={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:GK,stop:zK,begin:cb,passer:JK,reussir:WK},YK=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,XK=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,KK=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,ZK=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,eZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",tZ=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,nZ=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,oZ=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,rZ=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,sZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",iZ=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,aZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",cZ=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,lZ=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,uZ=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,fZ=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,dZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",hZ=""+new URL("ori-rvMasorS.svg",import.meta.url).href,pZ=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,mZ=""+new URL("per-C3XGuirF.svg",import.meta.url).href,gZ=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,yZ=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,bZ=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,xZ=""+new URL("uma-CazFfclM.svg",import.meta.url).href,vZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",MZ=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,wZ=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,AZ=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,CZ=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,kZ=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,LZ=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,EZ=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,SZ=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,PZ=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,TZ=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,DZ=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,BZ=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,RZ=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,FZ=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,$Z=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,qZ=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,IZ=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,_Z=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,OZ=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,UZ=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,NZ=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,QZ=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,jZ=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,GZ=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,zZ=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,VZ=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,JZ=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,WZ=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,HZ=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,YZ=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,XZ=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,KZ=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,ZZ=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,eee=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,tee=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,nee=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,oee=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,ree=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,see=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,iee=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,aee=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,cee=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,lee=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,uee=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,fee=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,dee=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,hee=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,pee=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,mee=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,gee=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,yee=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,bee=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,xee=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,vee=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Mee=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,wee=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Aee=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Cee=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,kee=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Lee=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Eee=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,See=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Pee=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Tee=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Dee=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Bee=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Ree=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Fee=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,$ee=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,qee=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Iee=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,_ee=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Oee=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Uee=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Nee=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Qee=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,jee=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Gee=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,zee=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Vee=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Jee=Object.assign({"../assets/constellations/and.svg":YK,"../assets/constellations/aql.svg":XK,"../assets/constellations/aur.svg":KK,"../assets/constellations/boo.svg":ZK,"../assets/constellations/cas.svg":eZ,"../assets/constellations/cep.svg":tZ,"../assets/constellations/cma.svg":nZ,"../assets/constellations/crb.svg":oZ,"../assets/constellations/cru.svg":rZ,"../assets/constellations/crv.svg":sZ,"../assets/constellations/cyg.svg":iZ,"../assets/constellations/del.svg":aZ,"../assets/constellations/dra.svg":cZ,"../assets/constellations/gem.svg":lZ,"../assets/constellations/her.svg":uZ,"../assets/constellations/leo.svg":fZ,"../assets/constellations/lyr.svg":dZ,"../assets/constellations/ori.svg":hZ,"../assets/constellations/peg.svg":pZ,"../assets/constellations/per.svg":mZ,"../assets/constellations/sco.svg":gZ,"../assets/constellations/sgr.svg":yZ,"../assets/constellations/tau.svg":bZ,"../assets/constellations/uma.svg":xZ,"../assets/constellations/umi.svg":vZ,"../assets/monuments/aboussimbel.webp":MZ,"../assets/monuments/alhambra.webp":wZ,"../assets/monuments/angkor.webp":AZ,"../assets/monuments/arc.webp":CZ,"../assets/monuments/basile.webp":kZ,"../assets/monuments/bigben.webp":LZ,"../assets/monuments/borobudur.webp":EZ,"../assets/monuments/brandebourg.webp":SZ,"../assets/monuments/carcassonne.webp":PZ,"../assets/monuments/chambord.webp":TZ,"../assets/monuments/chichen.webp":DZ,"../assets/monuments/citeinterdite.webp":BZ,"../assets/monuments/colisee.webp":RZ,"../assets/monuments/djenne.webp":FZ,"../assets/monuments/eiffel.webp":$Z,"../assets/monuments/gizeh.webp":qZ,"../assets/monuments/goldengate.webp":IZ,"../assets/monuments/himeji.webp":_Z,"../assets/monuments/liberte.webp":OZ,"../assets/monuments/machupicchu.webp":UZ,"../assets/monuments/moais.webp":NZ,"../assets/monuments/msm.webp":QZ,"../assets/monuments/muraille.webp":jZ,"../assets/monuments/neuschwanstein.webp":GZ,"../assets/monuments/notredame.webp":zZ,"../assets/monuments/pantheon.webp":VZ,"../assets/monuments/parthenon.webp":JZ,"../assets/monuments/persepolis.webp":WZ,"../assets/monuments/petra.webp":HZ,"../assets/monuments/pise.webp":YZ,"../assets/monuments/pontcharles.webp":XZ,"../assets/monuments/pontdugard.webp":KZ,"../assets/monuments/potala.webp":ZZ,"../assets/monuments/sagrada.webp":eee,"../assets/monuments/saintesophie.webp":tee,"../assets/monuments/shwedagon.webp":nee,"../assets/monuments/stonehenge.webp":oee,"../assets/monuments/tajmahal.webp":ree,"../assets/monuments/templeduciel.webp":see,"../assets/monuments/towerbridge.webp":iee,"../assets/portraits/bach.webp":aee,"../assets/portraits/balzac.webp":cee,"../assets/portraits/baudelaire.webp":lee,"../assets/portraits/beethoven.webp":uee,"../assets/portraits/berlioz.webp":fee,"../assets/portraits/bernhardt.webp":dee,"../assets/portraits/catherine2.webp":hee,"../assets/portraits/chopin.webp":pee,"../assets/portraits/curie.webp":mee,"../assets/portraits/darwin.webp":gee,"../assets/portraits/dumas.webp":yee,"../assets/portraits/eiffel.webp":bee,"../assets/portraits/einstein.webp":xee,"../assets/portraits/elisabeth1.webp":vee,"../assets/portraits/freud.webp":Mee,"../assets/portraits/galilee.webp":wee,"../assets/portraits/hugo.webp":Aee,"../assets/portraits/lavoisier.webp":Cee,"../assets/portraits/lincoln.webp":kee,"../assets/portraits/liszt.webp":Lee,"../assets/portraits/louis14.webp":Eee,"../assets/portraits/lovelace.webp":See,"../assets/portraits/marie-antoinette.webp":Pee,"../assets/portraits/marx.webp":Tee,"../assets/portraits/mendeleiev.webp":Dee,"../assets/portraits/mozart.webp":Bee,"../assets/portraits/napoleon.webp":Ree,"../assets/portraits/newton.webp":Fee,"../assets/portraits/nightingale.webp":$ee,"../assets/portraits/pasteur.webp":qee,"../assets/portraits/rembrandt.webp":Iee,"../assets/portraits/rousseau.webp":_ee,"../assets/portraits/sand.webp":Oee,"../assets/portraits/shakespeare.webp":Uee,"../assets/portraits/sissi.webp":Nee,"../assets/portraits/tesla.webp":Qee,"../assets/portraits/tolstoi.webp":jee,"../assets/portraits/van-gogh.webp":Gee,"../assets/portraits/verne.webp":zee,"../assets/portraits/voltaire.webp":Vee}),Wee={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Hee=(()=>{const e={};for(const[t,n]of Object.entries(Jee)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Yee(e){const t=Wee[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Xee(e){const t=Yee(e);return t?Hee[t]??null:null}function Kee(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const JP=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Zee(e,t,n=JP){const o=ete(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return $h("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return $h("pansophie",a.length?a:i,c=>c.id)}function ete(){const e=new URLSearchParams(location.search).get("famille");return JP.find(t=>t.famille===e)?.famille??null}function tte(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Re()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const nte=3,ote=5,rte=45e3;let Ms=!1,Bn=!1,$l=1,ld=3,sM=0,zu=0,ql=[],lb=0,Il=null,za=!1,ub=null,WP=0;const ep=new Set;function ste(e,t){const n=setTimeout(()=>{ep.delete(n),e()},t);ep.add(n)}function ud(){for(const e of ep)clearTimeout(e);ep.clear()}const lu=nd({duration:rte,onExpire:()=>{Ms&&!za&&fd(null)}});function ite(){const e=k("pa_remain");if(!Bn){e.style.display="none";return}const t=Wa(ql);e.textContent=Ha(t),e.style.display="",H.showDiamonds(t)}function iM(){bs("pa_lives",ld,Bn?_t:3),ite()}function aM(){return Xn("#pa_props .pa-prop")}function HP(e){const t=e?Xee(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Kee(e.famille)}function YP(){if(!Ms)return;ud();const e=Zee($l,ub);Il=e,ub=e.famille,za=!1,k("pa_question").textContent=e.question,HP(e);const t=k("pa_props");ne(t),tte(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>fd(r)),t.append(r)}),WP=performance.now(),lu.resume()}function fd(e){if(!Ms||za||!Il)return;za=!0,lu.pause();const t=Il,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of aM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&At.mesurer("pansophie",Math.round(performance.now()-WP)),n){zu++;const r=$l*(Bn?1:$i(zu));sM+=r,Bn||lb++,oc({gain:r,anchor:k("pa_lecture"),combo:zu,perfect:!0})}else zu=0,ld--;Bn&&ql.push(n),iM(),Bn||($l=Math.min(ote,1+Math.floor(lb/nte))),ste(ate,n?$a:ls)}function ate(){if(!Ms||!za)return;(Bn?ts(ql)||H.ecoule:ld<=0)?cte():YP()}function cte(){Ms=!1,lu.stop(),ud();const e=Bn&&!H.ecoule&&Hl(ql);Za("pa_result",e),Bn?(H.report(e),k("pa_finalScore").textContent=`${ql.filter(Boolean).length} / ${Pi}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${sM}`,k("pa_finalLevel").textContent=`Niveau ${$l}`),k("pa_result").classList.add("show")}function XP(){k("pa_question").textContent="",ne(k("pa_props")),HP(null)}function fb(){ud(),Bn=H.active,$l=Bn?H.level:1,ld=Bn?_t:3,sM=0,zu=0,ql=[],lb=0,Il=null,za=!1,ub=null,Ms=!0,XP(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),iM(),lu.start(Bn),YP()}function lte(){Ms=!1,lu.stop(),ud(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),XP(),$l=1,ld=3,Bn=!1,iM()}function ute(){Ms=!1,lu.stop(),ud(),k("pa_result").classList.remove("show")}function fte(){fd(null)}function dte(){if(!Il)return;const e=aM().find(t=>t.textContent===Il?.bonne)??null;e&&fd(e)}let pA=!1;function hte(){pA||(pA=!0,k("pa_goBtn").addEventListener("click",fb),rc("pa_againBtn",fb),Ko(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!Ms||za||!/^[1-4]$/.test(e.key))return!1;const t=aM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),fd(t),!0):!1},{section:"pansophie"}))}const pte={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:lte,stop:ute,begin:fb,passer:fte,reussir:dte},Me={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},mte=-Math.SQRT1_2,gte=-Math.SQRT1_2,Vu=Me.vitesse*Me.duree+1;function yte(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Vu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,w=b*b+M*M-e.R*e.R;if(x<0&&w>-.001){const A=x*x-w;if(A>0){const L=-x-Math.sqrt(A);L>1e-6&&L<g&&(g=L,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=Vu){g=Vu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(Vu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,L=(i-e.cy)/e.R,E=a*A+c*L;a-=2*E*A,c-=2*E*L,u.coups.push({s:f,ang:Math.atan2(L,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function KP(e,t=Me.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=yte(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function bte(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function ZP(e){return e<0||e>=Me.duree?0:Math.pow(1-e/Me.duree,1.6)}function e7(e){const t=Me.clapotis;return[{delai:0,nb:Me.anneaux,ecart:Me.ecart,amp0:1,k0:0},{delai:e.retour/Me.vitesse,nb:t.anneaux,ecart:Me.ecart*t.ecart,amp0:t.part*(1-Me.amorti),k0:2}]}function t7(e,t){const n=ZP(t);if(n<=0)return[];const o=[],r=Me.vitesse;for(const s of e7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Vu)continue;const u=Me.encre*s.amp0*Math.pow(Me.decroit,i)*n;if(u<.004)continue;const f=Math.max(Me.traitMin,Me.trait*(1-Me.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function xte(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Me.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of t7(e,t)){for(let m=0;m<r;m++)c[m]=bte(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*mte+y.uy*gte;if(x*=1-Me.reflets*.5*w,w>.15){const A=Me.filet;n(!0,d*.9,Math.min(1,Me.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,b.x-b.ux*A,b.y-b.uy*A)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function vte(e,t){const n=Me.cases,o=Me.tau,r=Me.vitesse,s=1-Me.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of t7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Me.encre*.3)))*Me.flex;return i}function Mte(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function wte(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Me.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,L,E,C,P)=>{h[A]=L-t/2,p[A]=E-t/2,m[A]=C,g[A]=P},b=(A,L,E,C)=>y(A,L+s*Math.cos(C),E+s*Math.sin(C),-Math.cos(C),-Math.sin(C)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let L=A*d,E=0;for(;E<7&&L>=M[E];)L-=M[E++];E===0?y(A,s+L,0,0,1):E===1?b(A,o-s,s,-Math.PI/2+L/s):E===2?y(A,o,s+L,-1,0):E===3?b(A,o-s,r-s,L/s):E===4?y(A,o-s-L,r,0,-1):E===5?b(A,s,r-s,Math.PI/2+L/s):E===6?y(A,0,r-s-L,1,0):b(A,s,s,Math.PI+L/s)}const x=(A,L,E)=>A<s?-c*(s-A)/s:A>L-s?E+c*(A-(L-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const L=A.x+t/2,E=A.y+t/2,C=A.cote===0?x(L,o,i):A.cote===1?i+c+x(E,r,a):A.cote===2?i+a+2*c+x(o-L,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(C/u*f)%f+f)%f}}}const Eu=1e3/240;function Ate(e,t){const n=Me.cadre,{n:o,pas:r}=t,s=Math.ceil(Me.duree/Eu),i=new Float32Array((s+1)*o),a=1-Me.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of e7(e))if(Number.isFinite(A.delai))for(let L=0;L<A.nb;L++){const E=A.amp0*Math.pow(Me.decroit,L),C=A.delai+L*A.ecart;for(const P of e.rais)for(const S of P.bords){const T=C+S.s/Me.vitesse;if(T>=Me.duree)break;const B=Math.round(T/Eu)*o,R=t.indice(S),F=E*ZP(T)*Math.pow(a,S.b);for(let q=-u;q<=u;q++){const $=B+(R+q+o)%o;i[$]=i[$]+F*f[q+u]}}}const d=Eu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let S=0;S<o;S++){const T=y[S],B=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*B-p*p*T))/(1+m)+i[(A-1)*o+S]*d}const L=Math.min(1,Math.max(0,(Me.duree-A*Eu)/n.fin)),E=L*L*(3-2*L),C=A%2===0;for(let S=0;S<o;S++){const T=b[S]*E;Math.abs(T)>w&&(w=Math.abs(T)),C&&(x[A/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let A=0;A<x.length;A++)x[A]=x[A]/w*n.creux;return{n:o,pas:Eu*2,lignes:M,table:x}}function Cte(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let M0=0,Ah=!1;function n7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function cM(){Ah=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function o7(){M0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(M0),M0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),cM()}function r7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Gd=null;function s7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Gd?.cle===i)return Gd;const a=wte(e,r,s);return Gd={cle:i,contour:a,ondulation:Ate(n??KP(e),a)},Gd}function kte(){if(n7())return;const e=r7();e&&s7(e.scene,e.cadre)}function Lte(){if(o7(),n7())return!1;const e=r7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=KP(e.scene),{contour:p,ondulation:m}=s7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),w=x.borderTopColor,A=parseFloat(x.borderTopWidth)||1.5,L=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Ah=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const C=()=>{d.beginPath();for(let R=0;R<p.n;R++){const F=g[R],q=p.x[R]+p.nx[R]*F,$=p.y[R]+p.ny[R]*F;R===0?d.moveTo(q,$):d.lineTo(q,$)}d.closePath()},P=new Map,S=(R,F,q,$,j,U,Y)=>{if(q<.004)return;const W=Math.min(1,Math.round(q*48)/48);if(W<=0)return;const oe=`${R?1:0}|${F.toFixed(2)}|${W}`;let ue=P.get(oe);ue||(ue={papier:R,w:F,a:W,pts:[]},P.set(oe,ue)),ue.pts.push($,j,U,Y)},T=performance.now(),B=()=>{const R=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),R>=Me.duree){M0=0,n.classList.remove("sur-echo"),cM();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Ah&&(Cte(m,R,g),C(),d.clip()),P.clear(),xte(h,R,S),d.lineCap="butt",d.lineJoin="round";for(const oe of P.values()){d.strokeStyle=oe.papier?yn(L,oe.a):yn(b,oe.a),d.lineWidth=oe.w,d.beginPath();const ue=oe.pts;let Le=NaN,I=NaN;for(let _=0;_<ue.length;_+=4)(ue[_]!==Le||ue[_+1]!==I)&&d.moveTo(ue[_],ue[_+1]),Le=ue[_+2],I=ue[_+3],d.lineTo(Le,I);d.stroke()}d.restore(),Ah&&(C(),d.strokeStyle=yn(w,1),d.lineWidth=A,d.stroke());const F=n.getBoundingClientRect(),q=F.width/s.width||1,$=(F.left+F.width/2-r.left)*c-u,j=(F.top+F.height/2-r.top)*c-f,U=(F.width-M*q)/2*c,Y=vte(h,R),W=Me.contour;d.beginPath();for(let oe=0;oe<=W;oe++){const ue=-Math.PI+2*Math.PI*oe/W,Le=U-Mte(Y,ue)*q;oe===0?d.moveTo($+Le*Math.cos(ue),j+Le*Math.sin(ue)):d.lineTo($+Le*Math.cos(ue),j+Le*Math.sin(ue))}d.closePath(),d.strokeStyle=yn(b,1),d.lineWidth=M*q*c,d.stroke(),M0=requestAnimationFrame(B)};return B(),!0}const Ete=[[2e3,3200],[3400,5e3],[5200,6800]],mA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let tp="A",hs=0,xr="idle";function kr(e){xr=e,k("pstage").dataset.phase=e}let gA=0,_l=3,Zr=0,jt=!1,Ju=1,ji=0,Ch=0,Va=[],db=[];const np=new Set;function lM(e,t){const n=setTimeout(()=>{np.delete(n),e()},t);np.add(n)}let kh=null;function i7(e,t){uM(),kh=setInterval(e,t)}function uM(){kh!==null&&(clearInterval(kh),kh=null)}function ws(){for(const e of np)clearTimeout(e);np.clear(),uM()}function Ste(){if(jt){const e=mA[H.level-1]??mA[0],t=db[Math.min(db.length-1,Zr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Zr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Zr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Pte(){const e=D("pRemain");if(!e)return;if(!jt){e.style.display="none",e.textContent="";return}const t=Wa(Va);e.textContent=Ha(t),e.style.display="",H.showDiamonds(t)}function fM(){k("pHudRounds").textContent=String(Zr);const e=D("pHudRoundsWrap");e&&(e.style.display=jt?"none":""),bs("pLives",_l,jt?_t:3),Pte()}function a7(){Lte()||ka(k("pwave"),"go")}function Tte(){ka(k("psquare"),"pulse")}function cl(e){return(e/1e3).toFixed(2).replace(".",",")}function dM(){ws(),kr("countdown");const e=Ste();tp=e.blind?"B":"A",Ju=e.mul,ji=e.tol,hs=e.lo+Math.floor(Re()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=jt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),i7(()=>{t--,t>=1?(k("pnum").textContent=String(t),kte()):(uM(),Dte())},jt?1e3:760)}function Dte(){kr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=tp==="A"?cl(0):"",a7();const e=Date.now();tp==="A"&&i7(()=>{const t=Date.now()-e;t<hs&&(k("pnum").textContent=cl(t))},40),lM(Bte,hs)}function Bte(){ws(),kr("wait"),tp==="A"&&(k("pnum").textContent=cl(hs)),Tte(),lM(()=>{k("pnum").textContent="",kr("ready")},600)}function yA(){if(xr==="ready")kr("running"),k("pnum").textContent="",a7(),gA=Date.now();else if(xr==="running")kr("result"),hM(Date.now()-gA);else return!1;return!0}function Rte(e,t){const n=k("prows");ne(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Fte(e,t,n,o){const r=k("prows");ne(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${cl(hs)} s · toi ${cl(n)} s · écart ${i}${cl(Math.abs(o))} s${a}`,r.append(s,c)}function hM(e){ws();const t=e-hs,n=Math.abs(t)/hs;let o,r="";if(ji>0){const i=Math.abs(t);i<=ji*.2?(o="Parfait",r="good"):i<=ji*.4?(o="Excellent",r="good"):i<=ji*.7?o="Bien":i<=ji?o="Presque":o="Loin"}else n<=.04*Ju?(o="Parfait",r="good"):n<=.08*Ju?(o="Excellent",r="good"):n<=.15*Ju?o="Bien":n<=.25*Ju?o="Presque":o="Loin";Zr++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&At.mesurer("parfait",Math.abs(t)),s?(Ch++,oc({scoreEl:k("pHudRounds"),scoreValue:Zr,host:k("pHud"),combo:jt?0:Ch,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(Ch=0,_l--,nc(k("pHud"))),jt&&Va.push(s),fM(),jt){const i=ji*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Rte(s,a)}else Fte(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",jt){lM(()=>{ts(Va)?c7():dM()},ls);return}k("pnextBtn").textContent=_l<=0?"Voir le score":"Suivant"}function c7(){ws(),cM(),jt||k("presult").classList.remove("show");const e=jt&&Hl(Va);Za("pOver",e),jt?(H.report(e),k("pOverScore").textContent=`${Va.filter(Boolean).length} / ${Pi}`):k("pOverScore").textContent=`${Zr} instants saisis`,k("pOver").classList.add("show")}function $te(){ws(),kr("idle"),_l=3,Zr=0,Va=[],fM(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function qte(){ws(),o7(),kr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function hb(){jt=H.active,Va=[],_l=jt?_t:3,Zr=0,Ch=0,db=Ht(Ete),k("parfait").classList.toggle("pdefi",jt),fM(),dM()}let bA=!1;function Ite(){bA||(bA=!0,k("pgoBtn").addEventListener("click",hb),k("pnextBtn").addEventListener("click",()=>{_l<=0?c7():dM()}),rc("pOverAgain",()=>{k("pOver").classList.remove("show"),hb()}),Go("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||yA()&&e.preventDefault()}),Ko(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||xr!=="ready"&&xr!=="running"?!1:(e.preventDefault(),yA(),!0),{section:"parfait",allowWhileTyping:!0}),Nb(()=>{xr!=="idle"&&ws()}))}function _te(){!jt||xr==="idle"||xr==="result"||(ws(),kr("result"),hM(hs*3))}function Ote(){!jt||xr==="idle"||xr==="result"||(ws(),kr("result"),hM(hs))}const Ute={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:$te,stop:qte,begin:hb,passer:_te,reussir:Ote},Nte=.995,pb=e=>parseFloat(e)||0;function op(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){op(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&op(n,t))}return t}function Qte(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+pb(t.borderTopWidth),{bas:o}=op(e,{haut:1/0,bas:n});return o>n?o-n+pb(t.paddingBottom):0}function jte(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?pb(getComputedStyle(n).paddingBottom):0)}function Gte(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=op(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function zte(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=jte(e),o=Qte(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Nte)return;const s=Math.round(Gte(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let xA=!1;function Vte(){if(xA)return;xA=!0;const e=Xn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=zte(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||vY(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Sn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Ui=1/240,vA=.25,Jte=12;class l7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Sn.longueur*o/Sn.segments;this.reprendre(Array.from({length:Sn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>vA&&(this.t=t-vA);this.t+Ui<=t;)this.t+=Ui,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Sn.segments,i=Sn.longueur*n/s,a=Math.max(0,1-Sn.air*Ui),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Sn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Ui*Ui,f.y+=h+Sn.poids*n*Ui*Ui}for(let u=0;u<Jte;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Ss=e=>Math.round(e*100)/100;function u7(e){if(e.length<2)return"";const t=e;let n=`M${Ss(t[0].x)} ${Ss(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Ss(t[r].x)} ${Ss(t[r].y)} ${Ss(s.x)} ${Ss(s.y)}`}const o=t[t.length-1];return`${n}L${Ss(o.x)} ${Ss(o.y)}`}function Wte(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Sn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(u7(t))),e.beginPath(),e.arc(r.x,r.y,Sn.epais*Sn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Qc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Lh={tenu:0,souplesse:.5,suit:1.4},Wu=[12,18.5],Hte=12-2.6,so={trait:1,tranche:.7,ecrit:.6},rp=new WeakSet,mb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return rp.add(n),n},zd=([e,t])=>[24-e,t],pM=e=>{const t=[zd(e[0]),zd(e[1]),zd(e[2]),zd(e[3])];return rp.has(e)&&rp.add(t),t},Yte=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],MA=[Yte,mb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],mb([12,20.8],[12,16.2])],wA=[mb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],sp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],AA=[pM(sp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Xte=[[12,20.8],[12,22.4]],Kte=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],f7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Zte=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},d7=e=>e*e*(3-2*e),CA=e=>Math.max(0,Math.min(1,e));function $2(e,t){const n=[];for(const o of e){const r=rp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(f7(o,s/r))}return t&&n.pop(),n}function h7(e){const t=CA(Math.abs(e-Wu[0])/Hte);return d7(CA((t-Lh.tenu)/(1-Lh.tenu)))**Lh.souplesse}function p7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-Wu[0],s=t-Wu[1],i=Math.cos(o),a=Math.sin(o);return[Wu[0]+r*i-s*a,Wu[1]+r*a+s*i]}const q2=(e,t)=>p7(e,t*h7(e[0]));function ene(){const e=sp[0],t=e[3],n=Zte(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Qc.descente];return[r,[r[0],r[1]+Qc.galbeCol],[t[0]+n[0]/o*Qc.galbeEcrit,t[1]+n[1]/o*Qc.galbeEcrit],t]}const m7=ene(),tne=pM(m7);function kA(e,t){const n=t*h7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(p7(f7(e,s),n*s**Lh.suit))}return o}function g7(e,t){const n=(c,u,f=!1)=>({pts:$2(c,f).map(d=>q2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:$2(c.map(pM),f).map(d=>q2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:$2([c],!1).map(f=>q2(f,-t)),k:u,ferme:!1}),s=[n(MA,so.trait,!0),o(MA,so.trait,!0),...wA.map(c=>n([c],so.tranche)),...wA.map(c=>o([c],so.tranche)),...sp.slice(1).map(c=>n([c],so.ecrit)),...AA.slice(1).map(c=>r(c,so.ecrit))],i=kA(m7,e),a=kA(tne,-t);return{pages:s,ecrits:[n([sp[0]],so.ecrit),r(AA[0],so.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function y7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*d7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const LA=e=>Math.round(e*1e3)/1e3;function zr(e,t=!1){return"M"+e.map(n=>`${LA(n[0])} ${LA(n[1])}`).join("L")+(t?"Z":"")}const qr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},EA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],SA=1.5*24/qr.taille,PA=[12,22.4],nne=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,one=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function TA(e,t=!1){const n={dy:0,aile:0,reflets:EA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/qr.soufflePeriode)*one(0,.8,e);n.dy=-3*o,n.aile=qr.pages*o;const r=e-qr.premierReflet;if(r>=0){const s=r%qr.periode;EA.forEach((i,a)=>{const c=(s-a*qr.refletEcart)/qr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+nne(c)*(i.a-i.de),long:qr.refletLong*i.l})})}return n}let gb=!1,DA=0,Vd=!1;const Jd=new l7;let Eh=null;function rne(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/qr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),sne(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let BA=0;function sne(e,t){if(t===BA)return;BA=t;const n=g7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",zr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",zr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",zr(y7(i,SA,SA*so.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",zr(n.gomme,!0))}function ine(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:PA[0]+a.x*o,y:PA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",u7(r)),s?.setAttribute("stroke-width",String(Sn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Sn.epais*Sn.noeud*o))}function ane(e){Eh=e}function cne(e,t){if(e&&!gb&&(DA=t,Vd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Eh&&!Vd?Jd.reprendre(Eh,{x:0,y:0},0):Jd.pendre({x:0,y:0},0),Eh=null),gb=e,!e)return;const n=(t-DA)/1e3;rne(TA(n,Vd)),Vd||Jd.avancer(n,o=>({x:0,y:TA(o).dy})),ine(Jd.points())}function lne(){gb=!1}const Qo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},b7="http://www.w3.org/2000/svg",une="retour",Su="RETOUR",Ja=11,RA=1.3,fne=.2*11,dne=[3.7,13,22.1,32.1,42.5,52.5],hne=56.2,x7=e=>e*e*(3-2*e),FA=e=>1-(1-e)**3,jc=e=>Math.max(0,Math.min(1,e)),yb=e=>e*Math.PI/180;function pne(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function mne(){return Math.min(Qo.largeur,Qo.largeur*(1-Math.cos(yb(Qo.ouverture))))}function $A(e,t){const n=Qo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ja+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*mne(),vy:a+n.fuiteY*n.hauteur}}function gne(e,t){const n=Qo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ja};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ja};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function yne(e,t,n,o){const r=Qo;if(o<0)return{x:e.lettres[t],y:Ja,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=jc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-x7(jc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Hu(e){return{angle:Qo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ja,sx:1,sy:1,opacite:1,dedans:!1}))}}function v7(e){return Math.max(...e.map((t,n)=>n*Qo.decalage+t.duree))}function bne(e){const t=Qo;return v7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function xne(e,t,n){const o=Qo,r=v7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Hu(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>yne(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ja,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-jc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*jc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=jc((n-a)/o.reouverture);return{angle:o.ouverture*FA(u),lettres:e.lettres.map(f=>({x:f,y:Ja-o.revient*(1-FA(u)),sx:1,sy:1,opacite:x7(jc(u*1.4-.25)),dedans:!1}))}}function Mo(e,t){const n=document.createElementNS(b7,e);return n.setAttribute("class",t),n}function Ps(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const vne=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Mne(e){const t=Qo;ne(e),e.setAttribute("aria-label",une);const n=document.createElementNS(b7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Mo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Mo("rect","");o.append(s);const i=Mo("rect","porte-embrasure"),a=Mo("g","porte-lettres"),c=Mo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Su].map(P=>{const S=Mo("text","porte-lettre");return S.textContent=P,S}),f=Mo("path","porte-trait"),d=Mo("path","porte-trait"),h=Mo("circle","porte-poignee"),p=Mo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=dne,g=hne;function y(){const P=Mo("text","porte-lettre porte-mesure");n.append(P);const S=B=>(P.textContent=B,P.getComputedTextLength?.()??0),T=S(Su);if(T>0){const B=Number.parseFloat(getComputedStyle(P).letterSpacing),R=Number.isFinite(B)?B:fne;g=T-R,m=[...Su].map((F,q)=>S(Su.slice(0,q))+(S(Su[q])-R)/2)}P.remove()}let b=$A(g,m),M=[],x=0;function w(){b=$A(g,m),M=b.lettres.map((T,B)=>gne(b,B)),x=bne(M);const P=t.perspective*t.largeur*Math.sin(yb(t.ouverture)),S=b.yB+P+t.trait;Ps(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*RA,height:S*RA})}function A(P){const{x0:S,xR:T,yT:B,yB:R}=b,F=yb(P.angle),q=T-t.largeur*Math.cos(F),$=t.perspective*t.largeur*Math.sin(F),j=Math.max(0,Math.min(q,T)-S);Ps(i,{x:S,y:B,width:j,height:t.hauteur}),Ps(s,{x:S-30,y:B-3,width:j+30,height:t.hauteur+6}),Ps(d,{d:`M${T} ${B}L${T} ${R}L${q} ${R+$}L${q} ${B-$}Z`}),Ps(f,{d:pne(S,T,q,B,R)});const U=Math.abs(T-q)/t.largeur,Y=.2,W=q+(T-q)*Y,oe=B-$*(1-Y),ue=oe+(R+$*(1-Y)-oe)*t.poigneeY,Le=U>=.2;Ps(h,{cx:W,cy:ue,r:t.poigneeEpais*.75,opacity:Le?1:0}),Ps(p,{x1:W,y1:ue,x2:W+(Math.sign(T-q)||1)*t.poignee*U,y2:ue,"stroke-width":t.poigneeEpais,opacity:Le?1:0}),u.forEach((I,_)=>{const J=P.lettres[_],K=J.dedans?c:a;I.parentNode!==K&&K.append(I),Ps(I,{transform:`translate(${J.x} ${J.y}) scale(${J.sx} ${J.sy})`,opacity:J.opacite})})}let L=0,E=!1;const C=Ti({step(){L+=1},draw(){const P=L*1e3/Kn-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=x;T&&E||(E=T,A(T?Hu(b):xne(b,M,S)))}});return w(),A(Hu(b)),{demarrer(){y(),w(),A(Hu(b)),L=0,E=!0,!vne()&&!C.running&&C.start()},arreter(){C.stop(),A(Hu(b))}}}const ip="http://www.w3.org/2000/svg",gf=" ",es={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},wne={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Yu={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let di=!1,yf=null,Ol="pixele",qs=null,ca="",mM=null,M7=()=>{};function ae(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Pu(e,t,n){const o=document.createElementNS(ip,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Rn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Ei=(e,t,n)=>`${Rn(e)} ${e>1?n:t}`;function ap(e,t,n){const o=ae("p","carnet-legende");return o.append(ae("b","",t),n),e.append(o),o}const Ane=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Cne(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ae("small","","min")),e.append(o,ae("small","","s"))}const kne=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Lne(){const e=ae("div","carnet-vol"),t={duree:Ku(C9),score:Ku("zephyr"),distance:Ku(A9)},n=At.dernierVol;for(const[o,r]of Ane){const s=t[o],i=ae("div","carnet-vol-case");i.append(ae("div","carnet-etq",r));const a=ae("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Cne(a,s):o==="distance"?a.append(Rn(s),ae("small","","m")):a.textContent=Rn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ae("div",u?"carnet-suite battu":"carnet-suite"),d=ae("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ae("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?kne(c):o==="distance"?`${Rn(c)} m`:Rn(c);f.append(d,ae("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${gf}: ${p}`)),i.append(f)}e.append(i)}return e}function Ene(){const{n:e,nuls:t}=At.vols;if(e===0)return null;const n=`sur${gf}${Rn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Rn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ae("div","carnet-nuls",o)}function w7(e,t,n=!1){const o=ae("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ae("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ae("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ca&&(ca="",cp()),gM(e),k("carnetFermer").focus({preventScroll:!0})}),o}function A7(){const e=new Map(or.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:At.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Sne(e){if(e==="pixele"){const t=A7().titres.length;return["films",t>0?Ei(t,"titre","titres"):"titres"]}if(e==="carte"){const t=At.reconnus("carte").length;return["pays",t>0?Ei(t,"pays","pays"):"pays"]}return null}const Pne=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Tne(){const e=ae("div","carnet-liste");for(const t of fl){const n=At.niveaux(t),o=ae("div",t===Ol?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ae("button","carnet-jeu-nom",Ay[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Ol));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Ay[t]}, ${Ei(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ae("span","carnet-jeu-tete");i.append(r);const a=Sne(t);a&&i.append(w7(a[0],a[1]));const c=ae("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ae("i",Pne(u)));o.append(i,c),o.addEventListener("click",()=>Rne(t)),e.append(o)}return e}function Dne(e,t){const{haut:n,rayon:o,bord:r}=Yu,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Yu.pas],c=document.createElementNS(ip,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Pu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Pu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Yu.grains-.1}`}));else{const m=u.gagnes>0;c.append(Pu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Pu("circle","carnet-coeur",{cx:d,cy:h,r:Yu.coeur}))}const p=Pu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function C7(){const e=D("carnetMontee");e&&(ne(e),e.append(Dne(At.niveaux(Ol),e.clientWidth||Yu.largeur)))}const Tu=e=>`moy. ${Rn(e/1e3,1)}${gf}s`,Bne={pixele:Tu,memoire:Tu,carte:Tu,compte:Tu,pansophie:Tu,code:e=>`${Rn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${gf}${Rn(e/1e3,2)}${gf}s`};function k7(){const e=k("carnetDetail");ne(e);const t=ae("div","carnet-anneaux");t.id="carnetMontee";const n=ae("div","carnet-chiffres");for(const o of At.niveaux(Ol)){const r=ae("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ae("span","",Ei(o.joues,"joué","joués")),ae("span","",Ei(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ae("b","",Bne[Ol](o.moyenne)))),n.append(r)}e.append(t,n),C7()}function Rne(e){Ol=e;for(const t of Xn(".carnet-jeu",k(es.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}k7()}function Fne(){const e=k(es.stats);ne(e);const t=ae("div","carnet-sous-vol"),n=Ene();n&&t.append(n),t.append(w7("jour","vol du jour",!0));const o=ae("div","carnet-tete-vol");o.append(Lne(),t);const r=ae("div","carnet-jeux"),s=ae("div","carnet-detail");s.id="carnetDetail",r.append(Tne(),s),e.append(o,r),k7()}function $ne(){const e=k(es.films);ne(e);const{titres:t,annees:n}=A7();if(t.length===0){ap(e,"Aucun titre",` reconnu sur ${Rn(or.length)}`),e.append(ae("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}ap(e,Ei(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Rn(or.length)}`);const o=ae("div","carnet-films");for(const r of t.slice().reverse()){const s=ae("div","carnet-film");s.append(ae("span","carnet-titre",r),ae("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function qne(e){const t=cP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(ip,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(ip,"path");return c.setAttribute("d",t.d),a.append(c),a}function cp(){const e=k(es.pays);ne(e);const t=new Set(At.reconnus("carte")),n=qs?qs.filter(i=>t.has(i.fr)).length:t.size,o=qs?` sur ${Rn(qs.length)}`:"",r=n>0?ap(e,Ei(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):ap(e,"Aucun pays",` reconnu${o}`);if(ca&&t.has(ca)&&r.append(` · ${ca}`),!qs)return;const s=ae("div","carnet-pays carnet-corps");for(const i of qs){if(!t.has(i.fr)){const c=ae("div","carnet-case");c.append(ae("span","carnet-point")),s.append(c);continue}const a=ae("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(qne(i)),a.addEventListener("click",()=>{ca=i.fr;const c=e.scrollTop;cp(),e.scrollTop=c}),s.append(a)}e.append(s)}function Ine(){const e=k(es.jour);ne(e);const t=ae("div","carnet-jour"),n=ni.resultat(),o=ae("div","carnet-ligne");n.essais===0?o.append(ae("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Rn(n.meilleur)}`:"Aucun vol fini",ae("span","",` · ${Ei(n.essais,"essai","essais")}`));const r=ae("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{lp(),ni.armer(),M7()}),t.append(ae("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function gM(e,t=!0){const n=es[e??"stats"],o=es[yf??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(es)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,yf=e,k("carnetTitre").textContent=wne[e??"stats"]}}function qA(){const e=yf;e&&(gM(null),k(es.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function _ne(){return di}function yM(e){cne(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function One(){const e=D("carnet");di||!e||(di=!0,ca="",Fne(),$ne(),cp(),Ine(),qs||aP().then(t=>{qs=t,di&&cp()},()=>{}),gM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),mM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function lp(e=!1){if(!di)return;di=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),mM?.arreter(),lne(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Une(e){M7=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&One()}),mM=Mne(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{yf?qA():lp(!0)}),window.addEventListener("resize",()=>{di&&C7()}),Ko(n=>!di||n.key!=="Escape"?!1:(yf?qA():lp(!0),!0),{section:"home",priority:1})}const Wd={fenetre:450,appui:120,lent:400};function IA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Nne{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Wd.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Wd.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Wd.fenetre&&r.t<=t-Wd.appui);return o.length?IA(o):n.length?IA(n):null}}const Sh=3e3,L7=1.2,bb=60,Ts=20,Or=.75,bf=42*Or,E7=23*Or;function Qne(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const jne=(()=>{const e=Qne(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Sh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=bf/Or;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Or});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Or});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Or});else{const c=(25+e()*33)*Or,u=(9+e()*9)*Or;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function Gne(e,t){return((e.x-t)%Sh+Sh)%Sh-bb}function S7(e,t){const n=[];for(const o of jne){const r=Gne(o,e);r<-bb||r>t+bb||n.push({...o,x:r})}return n}function _A(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function OA(e,t,n,o){for(const r of S7(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+E7;e.fillStyle=Xe;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+bf,i+c*a),e.lineTo(s+bf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=V,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")_A(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Or);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&_A(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const yc=.5;class zne{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ts)*yc),u=Math.ceil((n+2*Ts)*yc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(yc,0,0,yc,Ts*yc,Ts*yc),a.globalAlpha=1,a.clearRect(-Ts,-Ts,t+2*Ts,n+2*Ts),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),OA(a,n,t,o)):OA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const _e=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ul=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Nl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Vne=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function P7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const fo={descente:56,remontee:38,pose:40},dd=(()=>{let e=0;const t={};for(const n of Object.keys(fo))t[n]=e,e+=fo[n];return t.fin=e,t})(),Jne=dd.fin,UA=440,NA=22,Wne=.82;function T7(e,t){const n=dd,o=-t*Wne;if(e<n.remontee){const r=e/fo.descente;return UA+(o-UA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/fo.remontee;return o+(NA-o)*Nl(r)}if(e<n.fin){const r=(e-n.pose)/fo.pose;return NA*(1-Nl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Hne(e,t){const n=P7(),o=dd;if(n.saut=T7(e,t),e<o.remontee){const r=e/fo.descente,s=_e((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/fo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*_e(r),n.sy=.96+.04*_e(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/fo.pose,s=1-_e(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Yne(e,t){const n=dd,o=[],r=T7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?_e(e/fo.descente*1.6):1-_e((e-n.remontee)/fo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(fo.remontee+fo.pose);o.push([0,1/(1+Math.max(0,r)/70),_e((s-.4)/.6)])}return o}const bc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Xne(e){const t=(e%400+400)%400;let n=0;for(;n+1<bc.length&&bc[n+1][0]<=t;)n++;const o=bc[(n+bc.length-1)%bc.length][1],[r,s]=bc[n],i=_e((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function QA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const xb=170,D7=300,Ph=34;function Kne(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(QA(e%197),QA(e%431-14)),peur:0,regard:Xne(e),rieur:!1};if(t&&e>=xb){const r=(e-xb)%D7;if(r<10){const s=_e(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Ph){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Ph+10){const s=Math.sin(Math.PI*(r-Ph)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const kn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},bM=Math.PI/2;function Zne(e){return-bM*Vne((e-kn.rotation)/kn.rotationDuree)}const eoe=!1;function B7(e,t){return 0}function toe(e){const t=(n,o)=>({k:Ul(n/kn.flecheTrace),alpha:1-_e((n-o)/14)});if(e>=kn.fleche&&e<kn.flecheFin+14)return t(e-kn.fleche,kn.flecheFin-kn.fleche);if(e>=kn.rappel){const n=(e-kn.rappel)%kn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function R7(e){return e===270||e===-90?1:-1}const Gi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function F7(e,t=Math.random){const n=()=>({tours:Math.min(Gi.toursMax,Math.floor(t()*(Gi.toursMax+1)))+.25,duree:Math.round(Gi.dureeMin+t()*(Gi.dureeMax-Gi.dureeMin))});return{oiseau:{...n(),tours:Gi.oiseau},lettres:Array.from({length:e},n)}}function noe(e){return 1-(1-Math.max(0,Math.min(1,e)))**Gi.freinage}function $7(e,t,n=.25){return t*n*4*bM*(1-noe(e))}const q7={ecart:5};function ooe(e){return Math.max(0,...e.lettres.map((t,n)=>n*q7.ecart+t.duree))}function roe(e,t,n,o){return $7((t-e*q7.ecart)/o.duree,n,o.tours)}const vb=34;function soe(e,t,n){return(e+t*bM)*(1-Nl(n/vb))}const ioe=34;function aoe(e,t,n){if(!(n||!(t>=0&&t<ioe))){if(t<7){const o=Ul(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const up=60;function coe(e){return e===null||e<=0?1:1-2*_e((e-10)/35)}function xM(e,t){return t.h>0?e.h/t.h:1}function loe(e,t,n,o){const r=xM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of S7(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+bf):d.x;f.push({t:"gate",x:i(p),w:bf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+E7)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function uoe(e,t){return L7/xM(e,t)}function foe(e,t,n){const o=xM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function doe(e){return Nl(e/up)}function hoe(e){return _e((e-up*.4)/(up*.6))}const Dt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function I7(){const e=Dt.touche-Dt.entre,t=Dt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Dt.entre,plane:Dt.entre+e*.38,freine:Dt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const _7=(22.4-12)/24,eo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function I2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Hd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function jA(e){const t=Dt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Dt.ecart+n:e.oiseau.gauche-Dt.ecart-n,a={x:e.cible.x+8*Dt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function poe(e){return[[e.entre,Dt.battements],[e.plane-.06,Dt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function moe(e){return[[e.entre,Dt.ailes],[e.plane-.06,Dt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Dt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function goe(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const xc=1/240;class yoe{constructor(t){this.scene=t}horaire=I7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new l7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+_7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=poe(n),r=Math.ceil((n.fin-n.entre)/xc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*xc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*eo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*xc,a+=2*Math.PI*I2(o,g)*xc}const u=i[Math.round((n.touche-n.entre)/xc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=jA(this.scene),d=[0];let h=Hd(f,0);for(let m=1;m<=400;m++){const g=Hd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/xc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=jA(o),i=Dt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Hd(r,c);const d=Hd(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=I2(moe(n),t);t>n.freine+.08&&t<n.touche&&(p=Dt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=I2(goe(n),t)+p*Math.sin(h);const g=i*26*eo(n.touche-.02,n.touche+.06,t)*(1-eo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const w=.18-.1*eo(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-eo(n.freine-.1,n.freine+.1,t)),b+=-13*eo(n.freine-.06,n.freine+.2,t)*(1-eo(n.touche-.1,n.touche,t));const A=eo(n.plane-.05,n.plane+.15,t)*(1-eo(n.freine-.15,n.freine,t))*eo(o.nom.bas+20,o.nom.bas+110,f),L=2*Math.PI*(t-n.plane)/1.4;u+=Dt.balance*Math.sin(L)*A,b+=7*Math.cos(L)*A,y+=5*Math.cos(L)*A,m-=5*Math.cos(L)*A}else{const w=(C,P)=>t>=C?P*Math.exp(-(t-C)/.08)*Math.cos((t-C)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);x=1-A,M=1+.6*A;const L=(C,P,S)=>t>=C?P*Math.exp(-(t-C)/.28)*Math.sin((t-C)*S):0;if(b=L(n.touche,-11*i,13)+L(n.reTouche,Dt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const C=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*C*C*(3-2*C),f=o.cible.y-9*i*4*C*(1-C)}else u=o.cible.x,f=o.cible.y;const E=eo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=eo(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let GA=null;function boe(){return typeof Path2D>"u"?null:(GA??=Kte.map(e=>new Path2D(e)),GA)}let vc=null;function xoe(e){return vc??=document.createElement("canvas"),(vc.width!==e.width||vc.height!==e.height)&&(vc.width=e.width,vc.height=e.height),vc.getContext("2d")}function voe(e,t,n,o,r){const s=boe();if(!s||t.fini)return;const i=xoe(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+_7*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=g7(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(zr(w.pts,w.ferme)));i.lineWidth=c*so.tranche,i.stroke(new Path2D(zr(Xte))),i.globalCompositeOperation="destination-out";const x=new Path2D(zr(M.gomme,!0));i.lineWidth=c+2*Qc.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*so.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(zr(w.pts)));for(const w of M.bords)e.fill(new Path2D(zr(y7(w,c,c*so.ecrit),!0)));e.translate(0,Qc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}function O7(e,t,n,o,r,s){if(s<=.005)return;const i=kD,a=Math.max(o*i.large,r*i.largeMin),c=r*i.calotte,u=r*i.bord,f=a/2;e.save(),e.globalAlpha*=s,e.translate(t,n+r*i.enfonce),e.rotate(i.penche),e.fillStyle=Te.teinte,e.beginPath(),e.moveTo(-f*.92,-u),e.bezierCurveTo(-f*.95,-u-c*1.05,f*.55,-u-c*1.2,f*.92,-u),e.closePath(),e.fill();const d=u*.45;e.fillStyle=Te.maille,e.beginPath(),e.moveTo(-f+d,-u),e.lineTo(f-d,-u),e.quadraticCurveTo(f,-u,f,-u+d),e.lineTo(f,-d),e.quadraticCurveTo(f,0,f-d,0),e.lineTo(-f+d,0),e.quadraticCurveTo(-f,0,-f,-d),e.lineTo(-f,-u+d),e.quadraticCurveTo(-f,-u,-f+d,-u),e.fill(),e.strokeStyle=Te.teinte,e.lineWidth=Math.max(.5,r*.018),e.beginPath();const h=5;for(let m=1;m<h;m++){const g=-f+a*m/h;e.moveTo(g,-u*.85),e.lineTo(g,-u*.15)}e.stroke();const p=r*i.pompon;e.fillStyle=i.pomponTeinte,e.strokeStyle=V,e.lineWidth=Math.max(.5,r*.016),e.beginPath(),e.arc(-f*.05,-u-c*.95,p,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}const jn={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Moe='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',woe=44,U7=30,N7=34,Q7=9;(jn.texte.length-1)*Q7+U7+N7;function Aoe(e,t){return`${e.poids} ${t}px ${Moe}`}function j7(e,t,n){e.font=Aoe(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function zA(e,t,n,o,r){const s=j7(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function VA(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=o.texte===jn.texte?Ya():0,u=j7(e,o,r);let f=t-u/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let d=0;for(const h of o.texte){const p=s-d*Q7,m=Math.max(0,Math.min(1,p/woe)),g=Math.max(0,Math.min(1,(p-U7)/N7)),y=g*g*(3-2*g),b=e.measureText(h).width,M=a?.(d)??0,x=f,w=()=>{m>0&&y<1&&(e.setLineDash([m*r*5,9999]),e.globalAlpha=i*(1-y)*.9,e.strokeStyle=V,e.lineWidth=.7,e.strokeText(h,x,n)),y>0&&(e.setLineDash([]),e.globalAlpha=i*y,e.fillStyle=V,e.fillText(h,x,n))};if(e.save(),M!==0){const A=r*.36;e.translate(f+b/2,n-A),e.rotate(M),e.translate(-(f+b/2),-(n-A))}if(w(),c>0&&h==="H"&&y>0){const A=e.measureText("H").actualBoundingBoxAscent||r*.72;e.globalAlpha=1,O7(e,x+b/2,n-A,b,r,i*y*c)}e.restore(),f+=b+o.esp*r,d++}e.restore()}const Vr=3,xf=20,JA=xf+dd.remontee,Ql=xf+Jne,_2=I7().fin*60,G7=Ql-30,Coe=12,koe=72,z7=60,Loe=40,Eoe=90,Ue={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let hi=null,Lr=null,Mb=null,V7=0,se=0,xe="repos",De=!1,fp=0;const It=1/0;let jl=It,Gl=It,Xo=It,w0=-1,dp=0,J7=Math.random,Ca=F7([...jn.texte].length,J7),vf=0,hp=0,O2=null,jo=It,Em=It,hd=It,pd=It,pp=It,Sm=!1,mp=null,Un=null,pi=null,ho=null,Fo={x:0,y:0},Mf=!1,wf=!1,Qn=null,A0=!1,po=!1,vM=It,Pm=0,Th=1,wb=0,C0=null,Af=!1,mi=null,Cf=!1;function ps(){return typeof matchMedia=="function"&&matchMedia(Df).matches}function Soe(){if(!po)return null;if(mi)return mi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Poe=56;function vn(){const e=Lr?.width??0,t=Lr?.height??0,n=t>e,o=t/2,r=Soe();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Poe:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function W7(e){return e.h/2-11*Vr-(e.port?56:22)}function H7(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Lr||!t)return null;const n=Lr.ctx,o=jn.taille*e.titreEch,r=zA(n,e.cx,jn,o,0),s=zA(n,e.cx,jn,o,[...jn.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Vr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function WA(e,t){if(!De&&e<xf)return null;let n=t.cx,o=t.cy,r=Vr,s;De?s=P7():e<Ql?s=Hne(e-xf,W7(t)):s=Kne(e-Ql,xe==="repos"),n+=s.dx,De||aoe(s,e-jl,ps());let i=0;if(e>=Gl&&e<Xo){const h=e-Gl;i=B7();const p=(h-kn.rotation)/kn.rotationDuree;!De&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Xo;if(a>=0&&!De&&eoe){i=soe(dp,w0,a);const h=Math.abs(dp+w0*(Math.PI/2));if(h>.1&&a<vb){const p=a/vb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-_e(p*1.4)))}}else if(a>=0&&!De&&a<Ca.oiseau.duree){const h=a/Ca.oiseau.duree;i=$7(h,w0,Ca.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*_e((h-.75)/.25))}xe==="calibre"&&e>=jo&&(n+=Fo.x,o+=Fo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Fo.x,Fo.y)/12)));const c=e-hd;!De&&c>=0&&c<z7&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-pd;if(f>=0&&Un)if(f<Ue.elan){const h=_e(f/Ue.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ue.elan)/(Ue.pose-Ue.elan)),p=Nl(h);n=Un.de.x+(Un.vers.x-Un.de.x)*p,o=Un.de.y+(Un.vers.y-Un.de.y)*p,r=Vr+(1-Vr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-_e(h*2)}let d=o+s.dy*(r/Vr)-s.saut*(r/Vr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Toe(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=V,Pp(e,t.o.queue),e.fill(),t.o.rieur?DB(e):Bf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Doe(e,t,n){if(t.ombre<=0)return;const o=se-xf;if(!De&&o>=0&&se<Ql){for(const[i,a,c]of Yne(o,W7(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Vr),3.6*s*(t.s/Vr),0,0,7),e.fill(),e.restore()}function Boe(){const e=[],t=Math.min(jl,se);for(let n=Ql+xb+Ph;n<t;n+=D7)e.push([n,.45]);return ps()||e.push([jl+24,.35]),e}function Roe(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Boe()){const s=se-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Xe;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Ul(i)*(.6+u*.3)),n-2-6*Ul(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Foe(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function $oe(e,t){if(se<Gl)return;const n=(1-vf)*(1-Math.min(1,Math.max(0,se-Xo)/10));if(n<=0)return;const o=se-Gl,r=De?-Math.PI/2:Zne(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=V,e.lineWidth=1,e.lineCap="round";const a=De?1:Math.min(1,o/kn.trace);if(e.setLineDash([a*640,9999]),Foe(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(De?1:_e((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),se>=Xo)return;const c=De?{k:1,alpha:1}:toe(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=V,e.fillStyle=V,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*_e((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function qoe(e,t){if(xe==="calibre"&&se>=jo){const r=se-jo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=V,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Ul(a),0,7),e.stroke(),e.restore()}return}const o=se-hd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-_e(r),e.strokeStyle=V,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Ul(r),0,7),e.stroke(),e.restore()}}function Ioe(e,t){const n=Un?.cadre;if(!n)return;const o=_e(t/.5),r=_e((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=V,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Gc=0,HA=-1;function Y7(e){Math.abs(e-HA)<.004||(HA=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function YA(e,t,n){Gc=1-(1-Gc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function MM(){if(!Lr)return;const e=Lr.ctx,t=vn();e.clearRect(0,0,t.w,t.h),Gc=0;const n=se-pd;let o=n>=0?1-_e((n-Ue.voile[0])/(Ue.voile[1]-Ue.voile[0])):1;if(po){o=Math.min(o,1-_e((se-Em)/Eoe));const i=1-_e((se-vM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Gc=1-(1-Gc)*(1-i*o),e.fillStyle=Ne,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&YA(e,t,o),Mb?.cacher()}else{const i=De?1:_e(se/50);Af=t.port&&ps(),Mb?.dessiner(t.w,t.h,Pm,i*.85,o,Af?"couche":"droit"),o>0&&YA(e,t,o)}n>=0&&!po&&Ioe(e,(n-Ue.cadre[0])/(Ue.cadre[1]-Ue.cadre[0]));const r=Qn&&n<0?Qn.etat(se/60):null;if(De||se>=JA){const i=jn.taille*t.titreEch;if(n<Ue.titre[0]||!Un?.titre)n<Ue.titre[0]&&VA(e,t.cx,t.titreY,jn,i,De?1/0:se-JA,A0?0:1,_oe());else{const a=Nl((n-Ue.titre[0])/(Ue.titre[1]-Ue.titre[0])),c=Un.titre,u={...jn,esp:jn.esp+(c.esp-jn.esp)*a};VA(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,A0?0:1-_e((a-.7)/.3))}}const s=WA(se,t);if(s&&Mf===!1){if(Doe(e,s,t),n<0&&Roe(e,s),$oe(e,t),qoe(e,t),n>=Ue.elan&&n<Ue.pose+12){e.save(),e.fillStyle=Xe;for(let i=1;i<=5;i++){const a=WA(se-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-_e((n-Ue.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Toe(e,s)}r&&Qn&&!r.fini&&!A0&&(Wte(e,Qn.ficelle.points(),Qn.scene.taille/48,V),voe(e,r,Qn.scene.taille,1.5,V)),Y7(Gc)}function _oe(){const e=se-Xo;if(!(De||!(e>=0)||e>ooe(Ca)))return t=>roe(t,e,w0,Ca.lettres[t])}let Ab="";function X7(e){const t=D("accueilMot");if(!t)return;let n="",o="";xe==="tourne"?n="Tourne ton téléphone":xe==="calibre"&&se>=jo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):xe==="note"&&(n="C’est noté"),t.classList.toggle("attend",xe==="calibre"&&!De&&se-jo<Loe);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Ab)return;Ab=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Ooe(){if(vn().port&&ps()){K7();return}Z7()}function K7(){xe="tourne",Gl=se,Em=It,Xo=It,vf=hp=0,O2=null,C0=null,ho?.(),ho=Sm?HS(e=>{if(xe!=="tourne")return;O2??=e.roll,C0=e.roll-O2;const t=Math.abs(C0);hp=Math.max(0,Math.min(1,(t-12)/30))}):null}function Z7(){if(!Sm||Cf){Lb(KA());return}xe="calibre",jo=se+KA(),Em=jo,pi=new Nne,pp=It,ho?.(),ho=HS((e,t)=>{xe!=="calibre"||!pi||se<jo||(pi.ajouter(e,t),pp=se)})}function eT(e){if(!hi||!Lr||xe==="depart"||xe==="parti")return;const t=!De&&ps()&&!e.port;if(t&&!po){const n=Af;Af=!1;const o=R7(iT());hi.ouvrirApercu(n?(r,s)=>Uoe(e,o,r,s):void 0),po=!0,vM=n?-It:se,D("taw")?.classList.add("apercu","entree-titre"),nT()}else!t&&po&&(Tm(),D("taw")?.classList.remove("apercu","entree-titre"),hi.fermerApercu(),po=!1)}function XA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Uoe(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=XA("#tawCanvas",s,i),u=XA("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return mi={t:se,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:loe(Pm,a,f,t),allure:uoe(a,f)}}const wM=()=>document.querySelector("#taw .g-cadre"),tT=()=>document.querySelector("#taw .g-bande");function nT(){if(!mi)return;const e=se-mi.t,t=wM(),n=tT();if(e>=up||!t){Tm();return}const{canevas:o,ecran:r,origine:s}=mi,i=doe(e),a=foe(i,r,o),c=hoe(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Tm(){mi=null,D("taw")?.classList.remove("liaison");const e=wM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=tT();t&&(t.style.opacity="")}function Noe(e){const t=wM();if(!mi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Qoe(){const e=Math.max(0,se-wb);if(wb=se,De)return;const t=xe==="tourne"&&Sm?coe(C0):1;Th+=(t-Th)*.3,Pm+=L7*Th*e}let Cb=!1;function oT(e){const t=Cb&&!e.port;Cb=e.port,!(!t||!ps())&&(xe==="repos"||xe==="demande"||xe==="tourne")&&rT()}function rT(){dp=xe==="tourne"?B7():0,Xo=se,w0=R7(iT()),Ca=F7([...jn.texte].length,J7)}function KA(){return Xo===It?0:Math.max(0,Xo+Ca.oiseau.duree+Coe-se)}function sT(e){A0=ps()&&!e.port&&xe!=="repos"&&xe!=="demande"}function kb(){Qoe(),oT(vn()),eT(vn()),nT(),wf&&xe==="repos"&&se>=G7&&gp();const e=vn();if(xe==="demande")mp!==null&&(De||ps()||se-jl>=24)&&Ooe();else if(xe==="tourne")vf+=(hp-vf)*.3,e.port||(Xo===It&&rT(),ho?.(),ho=null,Z7());else if(xe==="calibre"&&pi){if(e.port&&ps()){K7();return}const t=pi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Fo={x:Fo.x+(n.x-Fo.x)*.3,y:Fo.y+(n.y-Fo.y)*.3},se-jo>koe&&pp===It&&(ho?.(),ho=null,Lb())}else if(xe==="note")se-hd>=(De?20:z7)&&Lb();else if(xe==="depart"){const t=se-pd,n=D("taw");po&&t>=Ue.voile[0]&&n?.classList.remove("apercu"),t>=Ue.titreReel&&n?.classList.remove("entree-titre"),t>=Ue.bande&&n?.classList.remove("entree-bande"),t>=Ue.pose&&!Mf&&(Mf=!0,po?Vt.finApercu({garderTenue:Cf}):Vt.envol()),t>=Ue.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ue.fin&&aT()}}function iT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function joe(){if(xe!=="calibre"||!pi||se<jo)return;const e=pi.reference(performance.now());e&&MJ(e),Cf=!0,ho?.(),ho=null,xe="note",hd=se,Fo={x:0,y:0}}function Lb(e=0){if(!hi)return;if(xe="depart",pd=se+e,po){Vt.choisirDepart(Ue.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Un=Noe(ZA);return}if(De){hi.ouvrirVol(Cf),Vt.envol(),Mf=!0,aT();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),hi.ouvrirVol(Cf),Un=ZA()}function ZA(){const e=vn(),t=Vt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function aT(){xe="parti",Y7(0),Tm(),po=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(fp),ho?.(),ho=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),hi?.fermerAccueil()}function cT(e){if(xe==="parti"||(se=De?se+1:(e-V7)/1e3*60,kb(),xe==="parti"))return;if(sT(vn()),Qn&&se<_2&&(Qn.scene=H7(vn())??Qn.scene),Qn?.avancerFicelle(se/60),Qn&&se>=_2){const n=Qn.relaisFicelle();n&&ane(n)}MM(),X7(vn());const t=D("accueilJouer");t&&(t.disabled=xe!=="repos"),yM(xe==="repos"&&!wf&&(De||se>=Math.max(Ql,_2))),fp=requestAnimationFrame(cT)}function gp(){if(!(xe!=="repos"||_ne())){if(yM(!1),!De&&se<G7){wf=!0,P1();return}wf=!1,jl=se,xe="demande",mp=null,P1().then(e=>{Sm=e,mp=e,De&&kb()}),De&&kb()}}function Goe(){if(!Lr)return;Lr.measure(),Cb=vn().port,cancelAnimationFrame(fp),De=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,V7=performance.now(),se=0,xe="repos",jl=Gl=Xo=jo=Em=hd=pd=It,vf=hp=0,dp=0,A0=!1,pp=It,mp=null,Un=null,pi=null,Mf=!1,wf=!1,po=!1,vM=It,Tm(),Pm=0,Th=1,wb=0,C0=null,Af=!1,D("taw")?.classList.remove("apercu"),Fo={x:0,y:0},Ab="",D("accueilMot")?.classList.remove("on"),ni.quitter(),lp();const e=De?null:H7(vn());Qn=e?new yoe(e):null,yM(De),MM(),fp=requestAnimationFrame(cT)}function zoe(e){hi=e,Mb=new zne(k("accueilFond")),Lr=Ub(k("accueilCanvas"),()=>{xe!=="parti"&&(eT(vn()),sT(vn()),oT(vn()),MM(),X7(vn()))}),k("home").addEventListener("click",gp),k("home").addEventListener("pointerdown",joe),Ko(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(gp(),!0),{section:"home"})}const Voe=new Set(["parfait"]),Joe=8e3;let zl=null,k0=0,to=null;function lT(){return zl?D(zl.section):null}function uT(){return!!lT()?.querySelector(".g-over.show")}function Woe(){to?.classList.remove("on")}function Hoe(){if(k0=0,!zl||uT())return;const e=lT()?.querySelector(".g-cadre");e&&(to||(to=document.createElement("button"),to.type="button",to.className="link g-passe",to.textContent="Je passe",to.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Yoe()})),to.parentElement!==e&&e.appendChild(to),to.offsetWidth,to.classList.add("on"))}function Yoe(){const e=zl;!e||uT()||e.passer()}function Xoe(e){AM(),!Voe.has(e.key)&&(zl=e,k0=setTimeout(Hoe,Joe))}function AM(){k0&&clearTimeout(k0),k0=0,Woe(),to?.remove(),zl=null}const yp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Koe(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=gt.vie[0]+(gt.vie[1]-gt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=gt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(gt.monte[0]+(gt.monte[1]-gt.monte[0])*a),M=gt.frein,x=gt.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*gt.flotte*yp(f*2),L=t/u;return{x:e.x+y*w/M+A,y:e.y+x*f+(b-x)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:L<.75?1:1-(L-.75)/.25}}const Zoe=gt.effrite+gt.vie[1],ere={cote:150,haut:140,bas:260};let Dh=null;function Eb(){Dh?.boucle.stop(),Dh?.cv.remove(),Dh=null}function tre(){return Ih.map(e=>wx(e,1))}function nre(e,t){return gt.effrite*yp(e+(t-.5)*.25)}function ore(e,t){const n=yp(e/(t*gt.vert));return{vire:n*n*(3-2*n),installe:yp(e/gt.installe)}}const rre=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function sre(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ire(e){if(Eb(),sre())return!1;const t=zk(e,ere);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=QE(s,r,t.ch,m,{forme:"papier",petite:gt.petit*o,grande:gt.grand*o,long:gt.long},Math.random),y=GE(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=jE(g),x=tre(),w=g.map((S,T)=>{const B=S.cx/o,R=S.cy/o,F=[0,0,0,0,0,0,0].map(()=>Math.random()),q=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:B,y:R,ox:h,oy:p,h:F},m:S,place:M.places[T]??{x:0,y:0},depart:nre(Math.hypot(B-h,(R-p)*2)/b,Math.random()),teinte:q,papier:S.pixels.length>=o*o,parti:!1}}),A=cy(s,r,g,M),L=cy(s,r,g,M,S=>rre(w[S]?.teinte??"#16160F"));if(!A||!L)return!1;let E=0;const C=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of w){const T=Koe(S.p,E-S.depart);if(!T)continue;const B=gt.vie[0]+(gt.vie[1]-gt.vie[0])*S.p.h[2],{vire:R,installe:F}=ore(E-S.depart,B),q=S.m,$=q.x1-q.x0+1,j=q.y1-q.y0+1,U=$/o,Y=j/o,W=q.x0/o-S.p.x,oe=q.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*F),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*F),R<1&&(n.globalAlpha=T.alpha*(1-R),n.drawImage(A,S.place.x,S.place.y,$,j,W,oe,U,Y)),!(R<=0))if(S.papier){n.globalAlpha=T.alpha*R*(1-R),n.drawImage(L,S.place.x,S.place.y,$,j,W,oe,U,Y),n.globalAlpha=T.alpha*R,n.fillStyle=S.teinte;const ue=q.long?2:3,Le=q.long?4.5:3,I=U+(ue-U)*R,_=Y+(Le-Y)*R;n.fillRect(-I/2,-_/2,I,_)}else n.globalAlpha=T.alpha*R,n.drawImage(L,S.place.x,S.place.y,$,j,W,oe,U,Y)}n.globalAlpha=1},P=Ti({step(){E+=1e3/Kn;for(const S of w)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<Zoe?!0:(Eb(),!1)},draw:C});return Vk(t,"zconfettis"),C(),Dh={boucle:P,cv:t.cv},P.start(),!0}const are=420,e6=280,cre=50,Dm=380,CM=160,Mc=560,fT=180,dT=CM+20+Dm,U2=dT+fT,Is=CM+20+Dm,Sb=are,lre=380,N2=170,Du=1900,hT="rgba(22,22,15,0.08)",pT="var(--slow)",mT="var(--bouclier)",sc=new Map,Pb=new Map;let yo=null,gT=null;function ure(e,t){for(const n of e)sc.set(n.key,n);gT=t}function Tb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function kM(){D("defiBanner")?.classList.remove("on")}let js=null,Vl=!1,L0=null,_s=null,LM="0%",bp="0%",Db=0;function fre(){Vl&&Bm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),L0=e.parentElement,!L0))return;_s=document.createElement("div"),_s.dataset.zspacer="1",_s.style.height=`${o.bottom-n.top}px`,_s.style.width="100%",_s.style.pointerEvents="none",L0.insertBefore(_s,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=hT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Db=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";LM=a(s),bp=a(i),s&&(s.style.height="100%",s.style.background=pT),i&&(i.style.height="100%",i.style.background=mT,i.style.marginLeft="auto"),document.body.append(e,t),js=e,Vl=!0,Vt.holdGauges(!0)}function Bm(){if(Vl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",LM],["tawWipeFill",bp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??L0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}_s?.remove()}D("zTimebar")?.remove(),Vt.holdGauges(!1),js=null,Vl=!1,L0=null,_s=null}let vt=null,Gn=null,Xu=null,ll=null;function dre(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Rm(),vt=document.createElement("div"),vt.id="zHud",vt.style.left=`${o.left}px`,vt.style.top=`${o.top}px`,vt.style.width=`${o.width}px`,vt.style.height=`${o.height}px`,Gn=t.cloneNode(!0),Gn.removeAttribute("id"),Gn.removeAttribute("aria-live"),Gn.style.left=`${r.left+r.width/2-o.left}px`,Xu=n.cloneNode(!0),Xu.removeAttribute("id"),Xu.style.left=`${s.left+s.width/2-o.left}px`,vt.append(Gn,Xu),document.body.appendChild(vt),document.body.classList.add("zhud"),ll=e,e.style.visibility="hidden")}let EM=!1,E0=null;function hre(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function kf(){if(!EM||!vt||!Gn)return;const e=parseFloat(vt.style.left)||0,t=parseFloat(vt.style.top)||0,n=e+(parseFloat(vt.style.width)||0)/2,o=Gn.getBoundingClientRect().width,r=ut.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?hre():0,a=s+i+o;Gn.style.left=`${n+a/2-o/2-e}px`,r&&ut.placer(n-a/2+s/2,t)}function pre(){if(SM(),!(!vt||!Gn)){if(EM=!0,typeof ResizeObserver=="function"){E0=new ResizeObserver(()=>kf()),E0.observe(Gn);const e=ut.bloc();e&&E0.observe(e)}kf()}}function SM(){E0?.disconnect(),E0=null,EM=!1}function mre(){const e=ll,t=vt;kre(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${N2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${N2}ms ease`,t.style.opacity="0"),ll=null,window.setTimeout(()=>{Rm(),e&&(e.style.transition="",e.style.opacity="")},N2)}function Rm(){SM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),ll&&(ll.style.visibility=""),ll=null,vt=null,Gn=null,Xu=null}function PM(){return yo?sc.get(yo)??null:null}function TM(){const e=PM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Bb(e){if(!js||!yo||TM())return;const t=PM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(js.style.transition="top .30s cubic-bezier(.42,0,.18,1)",js.offsetWidth):js.style.transition="none",js.style.top=`${r.top}px`)}function Rb(e){if(!vt||!yo||TM())return;const t=PM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(vt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",vt.offsetWidth):vt.style.transition="none",vt.style.top=`${o.top}px`,kf())}function t6(){Bb(!1),Rb(!1)}function n6(e){return e.filter(t=>t==="plein").length}function o6(e,t){ne(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function gre(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function yre(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const bre={diamonds(e){if(!Gn)return;const t=Gn;if(t.classList.contains("dia")){const n=n6(gre(t));o6(t,e),n6(e)>n&&yre(t),kf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),o6(t,e),t.style.opacity="1",kf()},170)},entame(e){ut.entamer(e)},time(e){const t=js?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ut.acquire(),qre()}};function xre(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function vre(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Mre(){const e=Vt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Vt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Mc}ms ${s}`,`top ${Mc}ms ${s}`,`font-size ${Mc}ms ${s}`,`letter-spacing ${Mc}ms ${s}`,`text-indent ${Mc}ms ${s}`,`font-weight ${Mc}ms ${s}`].join(", "),r.style.left=`${vre(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function wre(){const e=D("tawLives");e&&Xn(".heart",e).forEach((t,n)=>{const o=90+n*cre;t.style.transition=[`transform ${e6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${e6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Are(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=CM+20+Dm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Cre(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Db>0?Db:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Is}ms ease`,f.style.backgroundColor=hT;n.style.transition=`background-color ${Is}ms ease, width ${Is}ms ${r}`,n.style.backgroundColor=pT,n.style.width=LM,o.style.transition=[`background-color ${Is*.6}ms ease`,`width ${Is}ms ${r}`,`margin-left ${Is}ms ${r}`].join(", "),o.style.backgroundColor=mT,o.style.width=bp,o.style.marginLeft=`calc(100% - ${bp})`}function kre(){const e=D("tawLives");if(e)for(const t of Xn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Lre(){const e=D("tawLives");if(e)for(const t of Xn(".heart",e))t.style.transition=[`transform ${Sb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Sb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Ere(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Dm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Sre(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Is}ms ease`,t.style.opacity="1")}}function Jl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Xn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Vl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Xn(".zmorph-title"))o.remove()}let Fb=null;function yT(e="taw"){Lf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Fb=o}function Lf(){Fb?.remove(),Fb=null}let $b=null;function Pre(e,t,n){if(DM(),!e||!t||!(t.width>0))return;const o=Tre(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),$b=o,n?ire(o):VE(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${lre}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Tre(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Xn("[id]",t))n.removeAttribute("id");for(const n of Xn("button",t))n.remove();return t.className="zover",z$(t),t}function DM(){$b?.remove(),$b=null}function Dre(){Bm(),Rm(),Lf(),DM(),Jl(),document.body.classList.remove("zdefi")}let zc=null;const Bre="(orientation: landscape) and (max-height: 500px)";function Rre(e){const t=sc.get(e);if(!t)return;if(BM(),vt){pre();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;zc=document.createElement("div"),zc.className="zscore-slot",n.insertAdjacentElement("afterend",zc);const o=zc,r=ut.origine();window.matchMedia(Bre).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ut.toEl(o))}function BM(){SM(),zc?.remove(),zc=null}function Fre(e){if(Pb.has(e.key))return;const t=D(e.againButtonId);Pb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function bT(e){const t=sc.get(e),n=Pb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function $re(e,t=1){const n=sc.get(e),o=gT;if(!n||!o)return;yo=n.key,Fre(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),FM()},r.style.display="none"),Si("defi"),H.begin(n.key,t),At.ramasser(n.key,t),H.setPresenter(bre),document.body.classList.add("zdefi"),kM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Xoe(n);const u=D(n.section);u&&!Tb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),Rre(n.key),requestAnimationFrame(()=>{Bb(!0),Rb(!0)}),setTimeout(()=>{Bb(!1),Rb(!1)},430)};if(Tb()){i();return}Ef(!0),setTimeout(()=>Ef(!1),U2+480),fre(),yT(),Qz(),xre();const a=Mre();wre(),n.key==="parfait"?Ere():Are();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{dre(),s&&(s.style.transition=`opacity ${fT}ms ease`,s.style.opacity="0")},dT),setTimeout(Lf,U2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Jl,320)):setTimeout(Jl,120)},U2)}let S0=0;function RM(){S0&&window.clearTimeout(S0),S0=0}function qre(){RM(),S0=window.setTimeout(()=>{S0=0,FM()},Q$)}function Ef(e){document.body.classList.toggle("zbascule",e)}let xp=!1,qb=[];function Ire(){for(const e of qb)clearTimeout(e);qb=[],xp=!1}function FM(){if(RM(),!yo||xp)return;const e=yo,t=sc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;AM(),t?.stop(),bT(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(At.clore(i&&r===0),H.setPresenter(null),kM(),Tb()||!Vl){Lf(),r6(e,i,0,r,s),Bm(),Rm(),Jl();return}xp=!0,Ef(!0),yT(t?.section),Pre(n,o,i),r6(e,i,Du,r,s),Jl(),mre(),qb=[window.setTimeout(()=>{e==="parfait"?Sre():Cre()},Du-Is),window.setTimeout(Lre,Du-Sb),window.setTimeout(()=>_re(),Du),window.setTimeout(Lf,Du+380)]}function r6(e,t,n,o=0,r=t){const s=sc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-YE):0;a>0?window.setTimeout(()=>ut.evaporate(),a):ut.evaporate()}BM(),yo=null,Vt.resumeFromInjection(t,n,o,r)}function _re(){xp=!1,Ef(!1),Bm(),DM(),Jl()}function Ore(){Ire(),dz(),Eb(),Vt.arreterSpectateur(),RM(),Ef(!1),AM(),Dre(),ut.kill(),BM(),yo&&(bT(yo),yo=null),H.end(),At.clore(!1),H.setPresenter(null),kM()}let s6=!1;function Ure(){s6||(s6=!0,WO(),window.addEventListener("resize",t6),window.addEventListener("scroll",t6,{passive:!0}),Ko(e=>e.key!=="Enter"||!yo||!TM()?!1:(e.preventDefault(),e.stopPropagation(),FM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Fm=[XY,fX,HX,cK,HK,Ute,pte],$M=["home","taw",...Fm.map(e=>e.section)],xT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Nre(){for(const e of $M){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function $m(){Qre();for(const e of Fm)e.stop();H.injecting?Vt.suspend():(Vt.stop(),ut.kill())}function vT(e){Nre(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=xT[e]??"Déclic"}function Bh(){Ore(),$m(),vT("home"),Goe()}let P0=0;function Qre(){P0&&window.clearTimeout(P0),P0=0,Go("main").classList.remove("cede")}function jre(){if(P0)return;const e=Go("main");if(H.injecting||document.body.classList.contains("zbascule"))return Bh();e.classList.remove("monte"),e.classList.add("cede");const t=Ob(e);if(!(t>1))return Bh();P0=window.setTimeout(()=>{Bh(),e.classList.add("monte")},t)}function Gre(e){$m();for(const t of $M)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Vt.preparer({garderTenue:e})}function zre(e){$m();for(const t of $M)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Vt.apercu(e)}function Vre(){Vt.stop(),k("taw").classList.remove("show")}function Jre(){k("home").style.display="none",document.title=xT.taw??"Déclic"}function Wre(e){const t=Fm.find(n=>n.key===e);t&&($m(),vT(t.section),t.begin())}function Hre(){zoe({ouvrirVol:Gre,ouvrirApercu:zre,fermerApercu:Vre,fermerAccueil:Jre}),ure(Fm,Wre);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",jre);const e=Go("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}const Yre=3,Xre=20;let Ke=null,Kre=0,i6="",Yd=null;function a6(){Ke&&Ke.style.opacity!=="0"&&(Ke.style.opacity="0")}function Zre(){return D("taw")?.querySelector(".g-head h2")??null}function ese(e){const t=e.parentElement,n=tu({sorte:"lettre",rang:Yre});if(!t||!n)return!1;const o=getComputedStyle(e);if(o.visibility==="hidden"||o.display==="none")return!1;const r=document.createRange();r.setStart(n.n,n.i),r.setEnd(n.n,n.i+1);const s=r.getBoundingClientRect();if(!(s.width>0)||(Yd??=document.createElement("canvas").getContext("2d"),!Yd))return!1;Yd.font=o.font;const i=Yd.measureText("H"),a=parseFloat(o.fontSize)||13,c=i.actualBoundingBoxAscent||a*.72,u=i.fontBoundingBoxAscent||s.height*.8,f=i.width||s.width,d=s.left+f/2,h=s.top+u-c;Ke||(Ke=document.createElement("canvas"),Ke.setAttribute("aria-hidden","true"),Ke.style.position="absolute",Ke.style.pointerEvents="none",Ke.style.opacity="0"),Ke.parentElement!==t&&t.append(Ke);const p=Ke.offsetParent??document.body,m=p.getBoundingClientRect(),g=Math.ceil(a*2),y=Math.ceil(a*1.1),b=Math.round(d-g/2-m.left-p.clientLeft),M=Math.round(h-y*.8-m.top-p.clientTop),x=Math.min(2,window.devicePixelRatio||1),w=[b,M,g,y,x,f.toFixed(2),a].join(",");if(w===i6)return!0;i6=w,Ke.style.left=`${b}px`,Ke.style.top=`${M}px`,Ke.style.width=`${g}px`,Ke.style.height=`${y}px`,Ke.width=g*x,Ke.height=y*x;const A=Ke.getContext("2d");return A?(A.setTransform(x,0,0,x,0,0),A.clearRect(0,0,g,y),O7(A,g/2,y*.8,f,a,1),!0):!1}function tse(){const e=Ya();if(e<=0||l.gcPhase!=="none"){a6();return}const t=Zre();if(!t)return;if((Kre++%Xre===0||!Ke)&&!ese(t)){a6();return}const n=String(Math.round(e*100)/100);Ke&&Ke.style.opacity!==n&&(Ke.style.opacity=n)}let Ur=null,Q2=null;function nse(e){if(!lj()||lO())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();O.origine.x=n.left+t.clientLeft-o.left,O.origine.y=n.top+t.clientTop-o.top}function ose(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function rse(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const MT=30,sse=3;let c6=MT,l6="",u6=null;function ise(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=sse)}function ase(e){if(++c6<MT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...uj(),n,t.width,t.height];if(!ise(u6,o)||uR())return;c6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=rse(t.height,n,i);r=ose(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(u6=o,r!==l6&&(l6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function j2(){if(Ur){nse(Ur.ctx.canvas);const e=x6(),t=e?performance.now():0;gj(Ur.ctx,Ur.width,Ur.height),e?.("lavis",performance.now()-t),uO(),ase(Ur.ctx)}tq(),tse()}function cse(){if(Q2)return;const e=k("lavisFond");Ur=Ub(e,(t,n)=>{O.largeur=t,O.hauteur=n,j2()}),O.largeur=Ur.width,O.hauteur=Ur.height,g1(),document.addEventListener("visibilitychange",()=>{document.hidden||g1()}),Q2=Ti({step:KQ,draw:j2}),Q2.start(),j2()}const lse=8,use=90;function fse(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=lse&&n<=use?n:0}function dse(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function f6(e=dse()){document.documentElement.classList.toggle("ampute",fse(e)>0)}let d6=!1;function hse(){d6||(d6=!0,f6(),window.addEventListener("resize",()=>f6()))}function pse(){LT(),Vt.install(),WY(),cX(),VX(),sK(),VK(),hte(),Ite(),MC({onLaunch:$re}),Vt.features.relics=!0,Ure(),Vte(),cse(),hse(),Hre(),Une(gp),Bh(),document.documentElement.classList.add("pret"),vP().catch(()=>{})}pse();Ib(()=>import("./essai-DJ5mKxWu.js"),[],import.meta.url).then(e=>e.installEssai());export{FM as A,R3 as B,Oe as C,q3 as D,yF as E,Qj as F,fl as G,h1 as H,jj as I,mse as J,Kb as K,pc as L,as as M,Ay as N,Ri as O,Zb as P,E9 as Q,gse as R,Kn as S,Sse as T,kse as U,ao as V,wse as W,vse as a,yse as b,Mse as c,pF as d,A8 as e,H as f,Lse as g,Dse as h,Cse as i,Ese as j,ne as k,Ase as l,bse as m,gF as n,z8 as o,xse as p,$0 as q,Pse as r,Tse as s,Fm as t,Ra as u,gp as v,l as w,D as x,RN as y,Bse as z};
