(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const uT="modulepreload",fT=function(e,t){return new URL(e,t).href},TM={},Rb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=fT(f,o),f in TM)return;TM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":uT,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Pu=[];function dT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function hT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Zo(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&hT(i.target)?!1:e(i),priority:n};return Pu.push(s),Pu.sort((i,a)=>a.priority-i.priority),()=>{const i=Pu.indexOf(s);i>=0&&Pu.splice(i,1)}}let DM=!1;function pT(){DM||(DM=!0,document.addEventListener("keydown",e=>{for(const t of Pu)if(!(t.section!==null&&!dT(t.section))&&t.handler(e)===!0)return},!0))}function Yr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function hp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let cl=null,Sh=null;const E0=new Map;function Fb(e){cl=e,E0.clear(),Sh=e===null?null:Yr(hp(`${e}:depart`))}function BM(){return cl!==null}function Ei(e){if(cl===null)return;const t=E0.get(e)??0;E0.set(e,t+1),Sh=Yr(hp(`${cl}:${e}:${t}`))}function Ph(e){if(cl===null)return Math.random;const t=E0.get(e)??0;return E0.set(e,t+1),Yr(hp(`${cl}:${e}:${t}`))}function Be(){return Sh?Sh():Math.random()}const i6="zephyr:",a6=new Map;function Vl(e){try{return localStorage.getItem(i6+e)}catch{return a6.get(e)??null}}function Cf(e,t){try{localStorage.setItem(i6+e,t)}catch{a6.set(e,t)}}function Hu(e){const t=Vl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Rm(e,t){const n=Math.max(0,Math.floor(t));return n<=Hu(e)?!1:(Cf(`best:${e}`,String(n)),!0)}function c6(e){const t=Vl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function mT(){return c6("reussis")}function gT(e){Cf("reussis",JSON.stringify(e))}function yT(){return Vl("reussis")!==null}function bT(){return c6("bandes")}function xT(e){const t=Vl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function vT(e,t){Cf(`vus:${e}`,JSON.stringify(t))}function MT(){const e=Vl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function wT(e){Cf("carnet",JSON.stringify(e))}function AT(){const e=Vl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function RM(e){Cf("jour",JSON.stringify(e))}const ll=["pixele","memoire","carte","code","compte","parfait","pansophie"];function kf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const CT=.2,_t=3;function l6(e,t){const n=Math.max(0,_t-Math.max(0,Math.floor(t)));return Math.round(e*n/_t)}const Si=_t;function Wa(e,t=Si){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ha(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ts(e){return e.length>=Si}function Jl(e){return ts(e)&&e.every(t=>t)}const le={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let au=null;const U2=new Set;function Fm(e,t=null){if(le.active)for(const n of U2)n({signal:e,cible:t})}const Ec=new Map;function FM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!ll.includes(n)||o-t<1||Ec.set(n,kf(o-t))}yT()?FM(mT(),0):FM(bT(),1);function $M(){gT(Object.fromEntries(Ec))}let $m=!1;const Y={get active(){return le.active},get injecting(){return le.injecting},get level(){return le.level},meilleur(e){return Ec.get(e)??0},jour(e){$m=e},get duJour(){return $m},get game(){return le.game},get erreurs(){return le.erreurs},get ecoule(){return le.ecoule},get miseGardee(){return le.outcome!==null&&!le.ecoule&&le.erreurs<_t},get outcome(){return le.outcome},begin(e,t=1){le.active=!0,le.game=e,le.outcome=null,le.level=t,le.chronoBas=!1,le.erreurs=0,le.ecoule=!1},setInjecting(e){le.injecting=e},report(e){le.outcome=e,le.active&&au?.verdict(e),Fm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&le.active&&!le.ecoule&&le.outcome===null&&(le.erreurs=Math.min(_t,le.erreurs+Math.max(1,Math.floor(n))),au?.entame(le.erreurs)),Fm(e,t)},ecouter(e){return U2.add(e),()=>U2.delete(e)},end(){const e=le.outcome===!0;return e&&le.erreurs===0&&le.game&&!$m&&le.level>(Ec.get(le.game)??0)&&(Ec.set(le.game,le.level),$M()),le.active=!1,le.injecting=!1,le.outcome=null,le.game=null,le.level=1,le.erreurs=0,le.ecoule=!1,e},oublierReussis(){Ec.clear(),$M()},setPresenter(e){au=e},showDiamonds(e){le.active&&au?.diamonds(e)},showTime(e){if(!le.active)return;au?.time(e),e<=0&&(le.ecoule=!0);const t=e<=CT;t!==le.chronoBas&&(le.chronoBas=t,Fm(t?"chrono-bas":"chrono-repris"))}},u6=["pixele","carte"],kT=5,N2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Q2=()=>Array.from({length:kT},N2),Br=new Map,Sc=new Map,Gi={pixele:[],carte:[]};let Jr=null,zs={n:0,nuls:0},$i=null;function On(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function IM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function LT(e){if(!Array.isArray(e))return N2();const t=On(e[0]);if(t===0)return N2();const n=On(e[2]),o=n>0?IM(e[3]):0;return{joues:t,gagnes:Math.min(t,On(e[1])),n,somme:o,meilleur:n>0?Math.min(IM(e[4]),o/n):0}}function ET(){const e=MT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!ll.includes(i)||!Array.isArray(a))continue;const c=On(a[0]);c!==0&&Br.set(i,{ramassees:c,gagnees:Math.min(c,On(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!ll.includes(i)||!Array.isArray(a))continue;const c=Q2().map((u,f)=>LT(a[f]));c.some(u=>u.joues>0)&&Sc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Jr={duree:On(o[0]),score:On(o[1]),distance:On(o[2])});const r=e.vols;if(Array.isArray(r)){const i=On(r[0]);zs={n:i,nuls:Math.min(i,On(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of u6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");Gi[i]=[...new Set(c)].slice(-600)}}ET();function sc(){wT({reliques:Object.fromEntries([...Br].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Sc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Jr?{vol:[Jr.duree,Jr.score,Jr.distance]}:{},...zs.n>0?{vols:[zs.n,zs.nuls]}:{},reconnus:Gi})}const At={ramasser(e,t=1){const n=Br.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Br.set(e,n);let o=null;if(!Y.duJour){const r=Sc.get(e)??Q2();Sc.set(e,r),o=r[kf(t)-1]??null,o&&o.joues++}$i={jeu:e,cumul:o},sc()},clore(e){const t=$i;if($i=null,!t||!e)return;const n=Br.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),sc()},mesurer(e,t){const n=$i?.jeu===e?$i.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,sc())},reconnaitre(e,t){$i?.jeu!==e||Gi[e].includes(t)||(Gi[e]=[...Gi[e],t].slice(-600),sc())},compte(e){return Br.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Sc.get(e)??Q2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Br.get(e)?.ramassees??0)>0},noterVol(e){Jr={duree:On(e.duree),score:On(e.score),distance:On(e.distance)},zs.n++,Jr.score===0&&zs.nuls++,sc()},get vols(){return{...zs}},get dernierVol(){return Jr},get ramassees(){let e=0;for(const t of Br.values())e+=t.ramassees;return e},reconnus(e){return Gi[e]},oublier(){Br.clear(),Sc.clear(),Jr=null,zs={n:0,nuls:0};for(const e of u6)Gi[e]=[];$i=null,sc()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Vo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Xn(e,t=document){return Array.from(t.querySelectorAll(e))}function ka(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function $b(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ne(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function qM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function ST(e){return hp(`zephyr:${e}`)}function _M(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Im(e){const t=AT();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:_M(t.meilleur),essais:_M(t.essais)}}let Dr=null;const oi={get actif(){return Dr!==null},armer(e=new Date){Dr=qM(e)},quitter(){Dr=null},commencer(){if(Dr===null)return null;const e=Im(Dr);return RM({...e,essais:e.essais+1}),ST(Dr)},finir(e){if(Dr===null)return!1;const t=Im(Dr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(RM({...t,meilleur:n}),!0)},resultat(e=new Date){return Im(Dr??qM(e))}},PT=.5;function TT(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*PT));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function DT(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function Th(e,t,n,o=Be){const r=xT(e),s=TT(t,n,BM()?OM(e):r,o);return BM()&&OM(e).push(n(s)),vT(e,DT(r,n(s))),s}const j2=new Map;function OM(e){let t=j2.get(e);return t||j2.set(e,t=[]),t}function BT(){j2.clear()}const RT=520,FT=460;function Ib(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||RT,d=e.clientHeight||FT,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let f6=null;function zre(e){f6=e}function d6(){return f6}const Kn=60,Pc=1e3/Kn,UM=5,$T=600,NM=.01,IT=1e-6;function qT(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function _T(e){const t=qT(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Pc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<NM*i)return Pc/i;const a=r/Pc,c=Math.round(a);return c>=2&&Math.abs(a-c)<NM*c?Pc*c:r}function Pi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=$T;)s-=r.shift();const h=_T(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Pc+IT);g>UM?(g=UM,o=0):o=Math.max(0,o-g*Pc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function OT(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const G2=new Set;let QM=!1;function jM(){for(const e of G2)e()}function qb(e){return G2.add(e),UT(),()=>G2.delete(e)}function UT(){QM||(QM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&jM()}),window.addEventListener("blur",jM))}const Se=7,Dt=4,pe=36,an=0,ri=3,h6=.7,S0={largeur:655,hauteur:323,min:.85,max:1.5},Zi={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},_b={reaction:12,allure:.8},z2={garde:40},Ke={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Dh={attente:300,descente:800,lecture:700},st={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},p6=58,Ob=460,cn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},GM={pas:30,devant:40},zM=.35,NT=1.6,QT=6,Vd=70,jT=55,GT=1.4,hd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},m6=6,mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},te={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Ht={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Ii={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},X={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},V2=5,zT=1500,VT=2400,JT=1e3,WT=1300,HT=1.2,YT=.82,XT=1200,g6=1200,KT=60,ZT=60,eD=8,tD=80,fn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},y6=26,Bh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],b6={devant:.55,teinte:.87},ze={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},gt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},x6="500",nD=46,oD=.78,v6="0.022em",V="#16160F",Ne="#FBFBF9",M6="#0F6435",pp="#962F11",rD="#006467",yi="#9468BF",bi="#12649A",Wl="#008A8E",La="#44A766",Ea="#BB8D0C",mp=1.9,Sr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},hr={...Sr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Hl="#AF484D",si={large:.9,encre:.25,opacite:.6},gp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},VM=14.4,sD=240,iD=2700,J2={jusqua:25,ecart:.15,voisins:2},aD=25,sn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},sr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},Rh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},zn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Vs={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Ee={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},qm={bouffees:3,ecart:6},We={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ut={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Ub=22,Qn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ye="#9A9A90",Nb=360,Yu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},cD=1800,lD=2700,jt={dur:Nb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},He={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ae={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ct={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Jn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},uD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},fD={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},kt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},bn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Gt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Rt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},pn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Xr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},fe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},Z={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},mt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},w6={a:360,garde:40},Lt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},JM={debut:1.85,echelon:.8,fondu:.3},ge={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:JM,cadre:{debut:JM.debut,fondu:.6},rampe:1,pluie:1,stick:.3},ul={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ns={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},dD={irregulier:.45,lent:1.6},_e={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},Xu={bouchee:.35,pouls:.012,poulsMax:1.2},Co={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},$e={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Fe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Mr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Jd={braise:.25,fil:3,grainMin:1.5,grainMax:6},it={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Mr.reforme*Mr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},j={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},tn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},pr={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},ao={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},be={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},bt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}},Io={venue:3,retrait:3,depot:40,fonte:10,ciel:{haut:"#D3DBE4",bas:"#E8ECF1",encre:"#1B2433",soleil:"#E9EDF2",forceHaut:.6,forceBas:.5,forceEncre:.35,forceSoleil:.7},cretes:{teinte:"#FBFCFE",ligne:.5,epaisseur:.16,fil:.7,dechire:.45,nuit:.45,plans:[1,1,.8,.45]},neige:{flocons:150,rayon:{loin:.8,pres:2.2},chute:{loin:.25,pres:.75},balance:{ampleur:.45,rythme:2.6},emport:.3,halo:{large:.7,encre:.12},ralenti:.12,balaye:2.4,pigment:.45,plans:3}},rt={teinte:"#C4563B",maille:"#E08A6A",bande:{x0:-2.6,x1:.2},noeud:[-1.4,8.6],pans:[{maillons:6,maillon:3.2,large:2.8,bout:2},{maillons:4,maillon:3,large:2.4,bout:1.8}],amorti:.82,vent:.35,ventAllure:.08,poids:.06,flotte:{ampleur:.35,rythme:.33},fondu:30};function yp(e,t=Be){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Wt(e){return yp(e.slice())}function hD(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Be()*e.length|0]}function ko(e,t){return e+(Be()*(t-e+1)|0)}function Wn(e,t){return e+Be()*(t-e)}const pD=Math.PI*2,A6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Fh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function C6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function k6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return C6();const o=Fh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function L6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function mD(e){const t=Fh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Fh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=A6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function E6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Qb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=A6(r,s);return[i[0]/j.boule,i[1]/j.boule,i[2]/j.boule]}function WM(e,t,n,o=0){L6(k6(t,n),e,e),o%60===0&&mD(e)}function gD(e,t,n){const o=new Float64Array(9);return L6(k6(t,-n),e,o),o}function HM(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const _m=(()=>{const e=tn.couture.forme,t=1-e,n=[];for(let o=0;o<tn.points;o++){const r=o/tn.points*pD;n.push(Fh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function yD(e){return e<.25?0:e<.55?1:2}function bD(e,t){const n=[[],[],[]],o=_m.length;let r=HM(e,_m[o-1]);for(let s=0;s<o;s++){const i=HM(e,_m[s]);i[2]>0&&r[2]>0&&n[yD(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const YM=3,XM=10;function qr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const xD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],vD=(e,t)=>(e%t+t)%t;function MD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[vD(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&xD.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<YM;M++){const x=(M+.25+.5*qr(e,c,g,M))/YM,w=.06+.05*qr(e,c,g,M+7),A=.12+.2*qr(e,c,g,M+3),L=y(x)+(c+.5-y(x))*A*2,E=b(x)+(.5-b(x))*A*2;s.push(y(x-w),b(x-w),L,E,y(x+w),b(x+w))}for(let M=0;M<XM;M++){const x=(M+qr(e,c,g+30,M))/XM,w=y(x),A=b(x),L=c+.5-w,E=.5-A,C=Math.hypot(L,E)||1,P=(qr(e,c,g+40,M)-.5)*1.1,S=Math.cos(P),T=Math.sin(P),R=(L*S-E*T)/C,B=(L*T+E*S)/C,F=.06+.12*qr(e,c,g+50,M);i.push(w,A,w+R*F,A+B*F);for(const _ of[.4,.7]){const $=w+R*F*_,z=A+B*F*_;for(const O of[-.7,.7]){const W=Math.cos(O),H=Math.sin(O);i.push($,z,$+(R*W-B*H)*F*.35,z+(R*H+B*W)*F*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const jb=Math.PI/2,Gb=Math.PI/4,S6=e=>pr.douceur*Math.abs(e)/jb;function wD(e){return e.k==="g"?S6(e.a):e.a>0?ao.bosseLong:ao.plongeLong}function P6(e){return(e.a>0?ao.bosse+ao.fond:-8)*Math.PI/180}const pd=12;function T6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=S6(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=be.relief,i=(t?s.long:wD(r))/pd,a=t?Math.sign(r.a)*s.angle*Math.PI/180:P6(r);for(let c=0;c<pd;c++){const u=a*(Math.sin(Math.PI*(c+1)/pd)-Math.sin(Math.PI*c/pd));n.push({len:i,dth:0,dps:u/i})}}}return n}function AD(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of T6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function zb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return AD(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function D6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const CD=()=>[Gb,jb];function B6(e){const t=CD();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function R6(e){const t={k:"p",a:e()<ao.bosses?1:-1};return t.a=P6(t),t}const F6=e=>e()<pr.pentes?R6(e):B6(e);function kD(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function LD(e){const t=pr.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(F6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=R6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=B6(e));for(let r=0;r<=t;r++)n.d.push(pr.droit*(.6+.8*e()));if(!D6(zb(n,.5,!0)))return n}return kD(n),n}const W2=e=>e.k==="g"?`g${Math.round(e.a/Gb)}`:e.a>0?"m":"d";function KM(e){return e.v.map(W2).join(",")}const cu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Wd=(e,t)=>e[Math.floor(t()*e.length)];function Om(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function ZM(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const e3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function ED(e,t,n){switch(e){case"miroir":{const o=cu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>W2(t.v[s])!==W2(t.v[s+1]));if(!o.length)return null;const r=Wd(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Om(t,Math.floor(n()*t.v.length)),t);case"plus":return ZM(t,Math.floor(n()*(t.v.length+1)),F6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=cu(t,"g");if(!o.length)return null;const r=t.v[Wd(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Gb:jb),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=cu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=cu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Om(t,r);return t}case"deplacee":{const o=cu(t,"p");if(!o.length||t.v.length<2)return null;const r=Wd(o,n),s=t.v[r];Om(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return ZM(t,i,s),t}}}const SD=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function PD(e,t){const n=new Set([KM(e)]),o=[],r=yp([...e3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Wd(e3,t),a=ED(i,SD(e),t);if(!a)continue;const c=KM(a);n.has(c)||D6(zb(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const md=.05;function TD(e){const t=T6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/md)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*md<=a+f;i++){const p=Math.max(0,i*md-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:md,longueur:n}}function $6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function H2(e,t){return $6(e.caps,e.ds,t)}function $h(e,t){return $6(e.pentes,e.ds,t)}const I6=Math.PI/180,Um=.05;function DD(e,t){return $h(e,t)-ao.fond*I6}function BD(e,t){const n=j.vitesse,o=ao.allureFond*n,r=ao.gravite*Math.sin(ao.fond*I6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ao.plancher*n,a=ao.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function RD(e,t,n){const o=t-j.profondeur,r=Math.max(2,Math.ceil(o/Um)+2),s=new Float64Array(r);let i=0,a=j.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+BD(a,DD(e,f+j.profondeur-j.entree))*n);for(;c+1<r&&(c+1)*Um<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:Um,pas:u}}function bp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const N=1/60,Ih=Math.PI*2,P0=(e,t)=>(e%t+t)%t,xp=(e,t,n)=>Math.max(t,Math.min(n,e));function FD(e=j.vitesse){const t=e/j.longueur;return j.rotation*j.cases/t*j.marge}function q6(e,t=!1,n=0){const o=LD(e),r=PD(o,e).map(d=>d.chemin),s=yp([o,...r],e),i=TD(o),a=j.entree+i.longueur,c=RD(i,a,N);let u=j.sansTrou;for(let d=Math.round(n/N);d>0;d--)u+=bp(c,u-j.sansTrou)*N;const f={avance:0,vitesse:j.vitesse,tour:0,vitesseTour:0,roulis:0,balle:C6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(_6(f)),Vb(f),f}function ca(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function ic(e,t,n){const o=ca(e,t);return!!o&&o.trous[P0(Math.floor(n),j.cases)]===1}function _6(e){return P0(-Math.PI/2+e.roulis-e.tour,Ih)/(Ih/j.cases)}function O6(e){return(e.avance+j.profondeur)/j.longueur}function U6(e){return e.avance+j.profondeur-j.entree}function $D(e,t){const n=j.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=xp(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function ID(e,t){const n=j.cases,o=new Uint8Array(n),r=t*j.longueur;if(r<Math.max(j.entree,e.sansTrou)||r>e.fin-pr.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=FD(bp(e.allure,r-j.profondeur));e.motifs.length||$D(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=xp(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=P0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[P0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function N6(e,t){const n=ca(e,t);n&&(n.givre=MD(t,n.trous,ca(e,t-1)?.trous??null,ca(e,t+1)?.trous??null))}function Vb(e){const t=j.longueur;for(;e.suivante*t<e.avance+j.loin+t;)e.rangees.push(ID(e,e.suivante)),e.suivante++,N6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+j.proche;)e.rangees.shift(),e.base++}function Q6(e,t){t>e.avance&&(e.avance=t,Vb(e))}function qD(e,t=j.roulis){return Math.max(-.5,Math.min(j.roulisMax,e*t))}const ir=1-j.boule,_D=Math.round(Mr.duree/N),OD=e=>{const t=xp(e,0,1);return t*t*(3-2*t)};function UD(e,t){const n=-Math.PI/2+t*N;e.elan={x:ir*Math.cos(n),y:ir*Math.sin(n),vx:t*ir*Math.sin(n),vy:-t*ir*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Y2(e){const t=Mr,n=OD((e.pas*N-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-ir-e.y)*n}}function ND(e,t){const n=Mr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<ir)return;const r=e.x/o,s=e.y/o;e.x=r*ir,e.y=s*ir;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const QD=.03;function jD(e,t){const n=Y2(t),o=Math.max(1,Math.round(N/Mr.pas));for(let i=0;i<o;i++)ND(t,N/o);t.pas++;const r=Y2(t),s=Math.hypot(r.x,r.y);if(e.roulis=P0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Ih)-Math.PI,s>ir-QD){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/N;t.w=Qb(e.vitesse,-i,e.roulis)}t.pas>=_D&&(e.elan=null,e.roulis=0)}function GD(e){if(!e.elan)return ir;const t=Y2(e.elan);return Math.hypot(t.x,t.y)}function zD(e){return e.elan?e.elan.w:Qb(e.vitesse,e.vitesseTour,e.roulis)}const t3=Math.ceil(j.grace*j.vitesse*ao.plafond*N/j.longueur)+2;function VD(e,t){for(let n=t-1;n<=t+t3;n++)ca(e,n)?.trous.fill(0);for(let n=t-2;n<=t+t3+1;n++)N6(e,n)}function JD(e,t){const n=xp(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=bp(e.allure,e.avance),e.avance+=e.vitesse*N,Vb(e),e.avance+j.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*j.rotation*Ih,s=1-Math.exp(-N/j.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*N,o?(WM(e.balle,o.w,N,e.age),jD(e,o)):(e.roulis+=(qD(e.vitesseTour)-e.roulis)*(1-Math.exp(-N/.15)),WM(e.balle,Qb(e.vitesse,e.vitesseTour,e.roulis),N,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=O6(e),a=Math.floor(i),c=i-a,u=_6(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=j.peur;g++)if(ic(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-N/.12)),e.elan)return;if(e.chute>=0){++e.chute>=j.chute&&(VD(e,a),e.chute=-1,e.grace=j.grace);return}if(e.grace>0||!ic(e,a,f))return;const p=j.tolerance;d<p&&!ic(e,a,f-1)||d>1-p&&!ic(e,a,f+1)||c<p&&!ic(e,a-1,f)||c>1-p&&!ic(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=j.eclair,e.grace=j.graceImmortel):e.chute=0)}function Jb(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:qh($e.fils.bleue),rouge:qh($e.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function qh(e){return Math.round(e*Z.montee/N)}const _h=qh(1)-1;function j6(e){return Math.min(_h,qh(e))}function WD(e){const t=$e.eclats,n=[];for(let o=0;o<t.n;o++)n.push(j6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function HD(e,t,n,o,r){const s=$e.bandeau,i=[],a=c=>{i.push({c,t:j6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function G6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const YD=["tn","dl","sv"];function Wb(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Oh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-w6.garde*Kn}function Hb(e){return Wb(e)||Oh(e)}function XD(e,t){const n=YD.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function KD(e,t=!1){const[n,o]=t?[hd.premierMin,hd.premierMax]:[hd.ecartMin,hd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Lf(e,t,n=Be){Ei("evenement");const o=XD(t,n),r=KD(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Ef="(hover: none) and (pointer: coarse)";let Nm=null;function Yl(){return Nm===null&&(Nm=typeof matchMedia=="function"&&matchMedia(Ef).matches),Nm}function X2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(S0.max,Math.max(S0.min,n)):1}function z6(e){return Yl()?h6*X2(e,S0.largeur):1}function ZD(e,t){return Yl()?h6*X2(e,S0.largeur)*X2(t,S0.hauteur):1}function eB(){return Yl()?WT:JT}function tB(e){return Yl()?1+2*e/ri:1}const lo=3,Yb=4,l=V6();function V6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:lo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:XT,motesRejetees:[],ondes:[],braise:null,braiseTimer:zT,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:w6.a*Kn,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:Jb(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Lf(e,null),e}function vp(){l.birdX=l.width/3,l.birdY=l.height*.5}function nB(){const{width:e,height:t}=l;Object.assign(l,V6()),l.width=e,l.height=t,vp(),l.currentSpeed=l.targetSpeed=2.4*z6(e)}function G(e,t,n){return e<t?t:e>n?n:e}function Uh(e,t,n,o,r,s,i){const a=G(e,o,o+s),c=G(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function K2(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function Xb(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??pe)/2:e.x}function Kb(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function J6(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function la(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??pe;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function ys(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??pe,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,an,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-an]}),s}function Sf(e,t){return ys(e,t).map(n=>n.rect)}function W6(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const H6={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function T0(){return l.flightFrames/Kn}function Y6(e){return l.flightFrames>=H6[e]*Kn}const Nh={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Vre=Math.max(...Object.values(H6),...Nh.paliers.map(e=>e.a+Nh.montee))*Kn;function oB(e){let t=1;for(const n of Nh.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/Nh.montee);t+=(n.vitesse-t)*o}return t}const Mo=e=>e*Math.PI/180,Z2=[[Mo(-60),0,Mo(60)],[0,Mo(120),Mo(240)],[Mo(90),Mo(180),Mo(270)],[0,Mo(75),Mo(165)],[0,Mo(100),Mo(195)]],rB=Math.PI*(3-Math.sqrt(5)),sB=7,n3=4;function Qh(e){const t=l.fuseTurn++,n=Z2[t%Z2.length],o=t%sB*rB,r=Y6(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%n3===n3-1}}function eg(e){return e.dirs??Z2[0]}function iB(e,t){const n=t-e;return Math.abs(n)<Yu.seuil?t:e+n*(n<0?Yu.entree:Yu.sortie)}function o3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const aB=1.4;function cB(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-aB*Math.max(-1,Math.min(1,n)),ouv:Math.min(o3(e%197),o3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function lB(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Mp=.4;function r3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function uB(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(V2-2));return Vs.premier+(Vs.plafond-Vs.premier)*t}function s3(e,t,n){const o=uB(n),r=o>=e?Vs.montee:Vs.retour;return(e+(o-e)*(r<=0?1:r3(t/r)))*(1-r3((t-Vs.tenue)/Vs.effacement))}function fB(){return l.mult!==l.traineeMult?(l.traineeDe=s3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,s3(l.traineeDe,l.traineeAge,l.traineeMult)}const X6=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),dB=X6(Ye),hB=X6(yi);function pB(e){return e<=0?Ye:`rgb(${Zb(e).join(",")})`}function Zb(e){const t=Math.max(0,Math.min(1,e));return dB.map((n,o)=>Math.round(n+((hB[o]??n)-n)*t))}function K6(e,t){return`rgba(${Zb(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function Z6(e,t){return e*(1+(Vs.encre/Mp-1)*Math.max(0,Math.min(1,t)))}function mB(e=0){return[-11,.75*e]}const gB={haut:[-3,-10],bas:[-3,10]};function wp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function yB(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Pf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function bB(e){e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const e8=800,xB=1.3,vB=8,MB=46,t8=54,n8=36;function i3(e){const t=G(e,0,1);return t*t*(3-2*t)}function Qm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ee(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function wB(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=X.dur-l.bouT-X.ondeImplo,t=i3(e/X.vitIn),n=i3((l.bouT-(X.endWin-X.vitOut))/X.vitOut);return 1+(X.vit-1)*t*n}function ex(e,t){l.bouChocs.push({an:e,t:0,f:G(t,0,1)}),l.bouChocs.length>vB&&l.bouChocs.shift()}function AB(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Qm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Qm(e,i+u),h=Qm(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function Ku(e,t,n,o,r,s,i){l.bouParts.length>=e8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function D0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);Ku("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;Ku("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;Ku("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function a3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;Ku("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function CB(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=X.r*(1+Math.random()*.15);Ku("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function o8(){return X.dur-l.bouT}function r8(){const e=o8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return G(.5+.5*t,0,1)}function tx(){const e=o8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return X.penteMin+(X.penteMax-X.penteMin)*G(.5+.5*t,0,1)}function kB(){if(l.bouOnde>=0&&l.bouOnde<X.ondeImplo)return;const e=r8(),t=G((l.bouVit-1)/(X.vit-1),0,1),n=X.pluie*xB*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=tx(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=e8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function LB(){const e=l.currentSpeed*l.slowMul,t=tx();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function nx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=X.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:X.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:t8})}}function EB(){return l.bouTroph.filter(e=>!e.lache)}function ox(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=t8}}function SB(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function PB(){const e=wB();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(CB(),kB()),LB(),SB();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<MB);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>X.ondeImplo+X.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>n8&&(l.bouPop=-1)}function TB(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const ua={hiver:!1,presence:0,couche:0};function Jre(e,t=!1){ua.hiver=e,t&&(ua.presence=e?1:0,ua.couche=e?1:0)}function DB(){const e=ua;if(!e.hiver&&e.presence<=0&&e.couche<=0)return;if(ee()){e.presence=e.couche=e.hiver?1:0;return}const t=(o,r,s,i)=>{const a=r>o?Math.min(r,o+1/(s*60)):Math.max(r,o-1/(i*60));return Math.abs(a-r)<1e-9?r:a},n=e.hiver?1:0;e.presence=t(e.presence,n,Io.venue,Io.retrait),e.couche=t(e.couche,n,Io.depot,Io.fonte)}function Ap(){return ua.presence}function BB(){return Math.min(ua.couche,ua.presence)}const Xe=Io.neige,RB=667,FB=375,_r=12;function s8(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const i8=71,$B=Xe.flocons*2,zc=(()=>{const e=s8(i8);return Array.from({length:$B},()=>{const t=Math.pow(e(),1.6);return{z:t,plan:Math.min(Xe.plans-1,Math.floor(t*Xe.plans)),r:Xe.rayon.loin+(Xe.rayon.pres-Xe.rayon.loin)*t,chute:(Xe.chute.loin+(Xe.chute.pres-Xe.chute.loin)*t)*(.75+.5*e()),tour:e(),phi:e()*Math.PI*2,om:.7+e()*.6}})})();function IB(){const e=s8(i8+1),t=zc.length,n=new Float32Array(t),o=new Float32Array(t);for(let r=0;r<t;r++)n[r]=e(),o[r]=e();return{x:n,y:o}}function a8(e,t){return{lx:e+2*_r,ly:t+2*_r}}function c8(e,t){const n=Math.min(2,e*t/(RB*FB));return Math.min(zc.length,Math.round(Xe.flocons*n))}function qB(e,t,n){if(n<=0)return;const{lx:o,ly:r}=a8(t.largeur,t.hauteur),s=c8(t.largeur,t.hauteur),i=1-(1-Xe.ralenti)*t.bleu,a=Math.PI*2/(Xe.balance.rythme*60);for(let c=0;c<s;c++){const u=zc[c],f=e.x[c]*o-_r,d=t.reduit?0:t.souffle(f),h=t.reduit?0:Xe.balance.ampleur*(1.2-.5*u.z)*Math.sin(t.image*a*u.om+u.phi),p=u.chute*i*(1+.6*d),m=-.5*t.pente*u.chute-1.4*d,g=Xe.emport*t.allure*(.4+.9*u.z),y=(m+h)*i-g-Xe.balaye*t.rouge*(.6+.8*u.z),b=e.x[c]+y/o,M=e.y[c]+p/r;e.x[c]=b-Math.floor(b),e.y[c]=M-Math.floor(M)}}function _B(e,t){const n=Math.max(0,Math.min(1,(e-t*.9)/.1));return n*n*(3-2*n)}const gd=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function OB(e,t,n,o,r){const{lx:s,ly:i}=a8(n,o),a=c8(n,o),c=r.pigment??r.blanc,u=[],f=Array.from({length:Xe.plans},()=>[]);for(let h=0;h<a;h++){const p=zc[h],m=r.vis(h,p.tour);if(m<=0)continue;const g=t.x[h]*s-_r,y=t.y[h]*i-_r;g<-4||g>n+4||y<-4||y>o+4||r.cache(g,y)||(m<1?u.push(h):f[p.plan].push(h))}const d=(h,p)=>{e.beginPath();for(const m of h){const g=t.x[m]*s-_r,y=t.y[m]*i-_r,b=zc[m].r+p;e.moveTo(g+b,y),e.arc(g,y,b,0,Math.PI*2)}};for(let h=0;h<Xe.plans;h++){const p=f[h];if(!p.length)continue;const m=.75+.25*(h+.5)/Xe.plans;e.fillStyle=gd(r.encre,Xe.halo.encre*m),d(p,Xe.halo.large),e.fill(),e.fillStyle=gd(c,.92*m),d(p,0),e.fill()}for(const h of u){const p=zc[h],m=r.vis(h,p.tour),g=t.x[h]*s-_r,y=t.y[h]*i-_r,b=.75+.25*(p.plan+.5)/Xe.plans;e.fillStyle=gd(r.encre,Xe.halo.encre*b*m),e.beginPath(),e.arc(g,y,p.r+Xe.halo.large,0,Math.PI*2),e.fill(),e.fillStyle=gd(c,.92*b*m),e.beginPath(),e.arc(g,y,p.r,0,Math.PI*2),e.fill()}}const UB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],fl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function ii(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const rx=e=>Math.max(0,Math.min(1,e)),jh=(e,t)=>(e%t+t)%t,Gh=[228,233,246],NB=[174,185,224],QB=[185,166,204],os=375,jB=[.05,.15],tg={retard:30,duree:300},Sa={alea:Yr(Rt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function GB(e){return ii((e-.3)/.6)}function Tf(){return Sa.presence*Rt.charge}function zB(e,t){return e<0?0:e<t.monte?ii((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Hd(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*zB(e.age-o.d,o));return n}function Cp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function c3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Cp(e)}function VB(e,t){const n=os*.27,o=os*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const x=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+x*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function JB(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:os*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=VB(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Rt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Cp(s)}function WB(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:os*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Cp(o)}function HB(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Rt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Cp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:os*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function YB(e,t,n,o=!1){const r=Sa;r.presence=GB(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<tg.retard+tg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ee(),c=i(),u=i(),f=i();if(!o&&c<Rt.lointains/3600*s){const d=WB(i,t,n);r.eclairs.push(a?c3(d):d)}if(!o&&r.calme>Rt.ecart&&u<Rt.eclairs/3600*s*s*1.6){const d=JB(i,t,f<Rt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(c3(d));else{r.eclairs.push(d);const h=Math.round(Rt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(HB(i,d,t))}}}function XB(){let e=0;for(const t of Sa.traits){const n=(t-tg.retard)/60;n>0&&(e+=.6*ii(n/.8)*(1-ii((n-1.5)/3.5)))}return Rt.pluie*(.8*Sa.presence+Math.min(1,e))}function KB(){return Sa.eclairs.length>0}function ZB(e,t){const n=[];if(e<=0)return n;for(const o of Sa.eclairs){const r=Hd(o)*Rt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*ii(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function eR(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const sx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function tR(e){return 1-sx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Tc=3;function nR(e,t,n){const o=Yr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(os/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=rx(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=jh(h,r),x=jh(h+1,r),w=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return w+(A-w)*b}}function jm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([nR(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return rx((u/i-.5)*2.4+.5)}}function oR(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=os*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=ii(a)*Math.min(1,.45+.75*r),u=1-ii((i-o)/120),f=ii(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function rR(e){return{corps:jm(e.graine,e.periode,260,5),detail:jm(e.graine+7,e.periode,70,4),bord:jm(e.graine+13,e.periode,340,3)}}let yd=null,l3=!1;function sR(){if(yd||l3)return yd;const e=[];for(const t of sx){const n=Math.ceil(os*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Tc),r=Math.ceil(n/Tc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return l3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=rR(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=oR(t,f,h*Tc,d*Tc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return yd=e,yd}let ac=null;function l8(e,t){if(ac&&ac.W===e&&ac.H===t)return ac;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Tc),a.height=Math.ceil(t/Tc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(ac={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},ac)}function u8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function f8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let u3=[];function iR(e,t,n){const o=fl(n),r=u3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),h8(i,t.width,t.height,n),u3[e]={cle:o,toile:s},s):null}let f3=null,lu=null,bd=0;const aR=.5/255;function ng(e,t,n,o,r,s){if(!o.length)return;const i=l8(t,n);if(i){if(f3!==o){f3=o,lu=null,bd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?QB:NB;bd=Math.min(1,bd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);lu=u8(lu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,fl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}lu&&bd*s>=aR&&f8(e,i.c,t,n,lu,s)}}function cR(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),d8(e,t,n,o,r,s,i,a)}function d8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-jh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function h8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=fl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function lR(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=sR(),u=l8(t,n);if(!c||!u)return;const f=n/os,d=-(1-Sa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const w=b*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=x+d*.6,L=y.r*f;h=u8(h,{x0:M-L,y0:A-L,x1:M+L,y1:A+L});const E=p.createRadialGradient(M,A,0,M,A,L);for(let C=0;C<=6;C++)E.addColorStop(C/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-C/6,1.6))})`);p.fillStyle=E,p.fillRect(M-L,A-L,2*L,2*L)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),sx.forEach((y,b)=>{const M=c[b],x=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=iR(b,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-jh(w,x);E<t;E+=x)e.drawImage(A,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,d8(g,t,n,M.sombre,x,M.haut*f,w,d),g.globalAlpha=1),cR(u.bx,t,n,M.clair,x,M.haut*f,w,d);const L=u.bx;L.globalCompositeOperation="source-in",L.drawImage(u.a,0,0),h8(L,u.b.width,u.b.height,Gh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&f8(e,u.d,t,n,h)}function uR(e){const t=Hd(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Hd(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Hd(e,n=>!!n.premier)+3*t),avance:e.age<0?rx((e.age+5)/5):1}}const p8=[[9,.05],[4,.13],[1.5,.9]];function m8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of p8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,fl(r,0)),d.addColorStop(1,fl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let d3=new WeakMap;function h3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=p8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),m8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function g8(e,t,n,o,r,s,i){const a=Math.min(1,Rt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=uR(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?UB(Gh,r,.25):Gh;if(e.save(),e.translate(f.x-(s-f.defile0)*jB[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;m8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${fl(y)}|${b}|${g}`;let x=d3.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:h3(m,m.brins.filter(A=>A.niveau===0),y,g,b),branches:h3(m,m.brins.filter(A=>A.niveau!==0),y,g,b)},d3.set(f,x));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,L]of[[x.branches,p],[x.tronc,h]])!A||L<.01||(e.globalAlpha=L,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const y8={actif:!1};function ix(){return y8.actif&&l.lives<=1}const uu=.17,Gm=.43,Ls=.83,Zu=e=>Math.max(0,Math.min(1,e)),Mt=e=>{const t=Zu(e);return t*t*(3-2*t)},p3=e=>{const t=Zu(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function fR(e){const t=Mt(e/uu),n=Zu((e-uu)/(Ls-uu)),o=.8*Mt((e-uu)/(Gm-uu))+.2*Mt((e-Ls)/((1-Ls)*.7)),r=1-Mt((e-Ls)/((1-Ls)*.6)),s=Zu((e-Gm)/(Ls-Gm)),i=Zu((e-Ls)/(1-Ls)),c=-.3*t*(1-p3(n*3))+3*Math.PI*p3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function ax(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function dR(e,t,n,o,r,s){if(r<=0||r>=1||ee())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*Mt(r);e.save(),e.strokeStyle=Ye,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const Q=sr,Lo=26,Jt=Lo,Wr=Q.detache+Q.elan,Dc=Q.hisse+Q.coups*Q.coup,xi=Dc+Q.pose,b8=xi+Q.formation,Jo=b8+Q.tient,x8=Jo+Q.retrait,Vc=x8,zi=Vc+Q.fane,Js={mue:xi,mueFin:b8,lache:Jo,retraitFin:x8,vol:Jo+Q.reprise,feuille:zi,fin:zi+Q.feuille},hR=(()=>{const e=Array.from({length:Q.coups},(o,r)=>r===0?.55:r===Q.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),me=(e,t)=>e[t];function pR(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function v8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*Q.vaEtVient*n;return{dx:Q.balance*Math.sin(r)*o,dy:Q.chute*Math.pow(n,1.3),rot:Q.incline*Math.cos(r)*o,a:n<.5?1:1-Mt((n-.5)/.5),u:n}}const mR=e=>Mt((e-xi)/Q.efface);function gR(e){return e<Jo||e>=Js.vol?0:-3*Math.sin(Math.PI*(e-Jo)/Q.reprise)}function m3(e,t,n,o,r,s){return{t:Q.detache-1,e:s/Q.cadreRef,x0:e,y0:t,large0:n,xBille:G(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Jt),qy:new Float32Array(Jt),qxAvant:new Float32Array(Jt),qyAvant:new Float32Array(Jt),nee:!1,chute:null,glisse:0}}function M8(e,t){const n=Q.queue*e,o=Q.masse*Q.pesanteur*e,r=o/Q.raideur,s=t/2-n-Q.pointe-o/Q.raideurQueue-r;return{L:n,poids:o,bas0:t-Q.tenue*e,haut:s}}function yR(e,t,n,o){const{poids:r,bas0:s,haut:i}=M8(e.e,o),a=r/Q.raideur,c=L=>{const E=hR[L];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<Q.hisse)return{x:e.xBille,y:s,k:Q.raideur,ecrase:0,effort:0};if(t>=Dc){const L=t>=Vc?i+Q.descend*Mt((t-Vc)/Q.fane):i;return{x:n/3,y:L,k:Q.raideur,ecrase:0,effort:0}}const u=Math.min(Q.coups-1,Math.floor((t-Q.hisse)/Q.coup)),f=(t-Q.hisse-u*Q.coup)/Q.coup,d=c(u),h=c(u+1),p=L=>L>0&&L<Q.coups?Q.cede*e.e:0,m=d.y+p(u),g=Q.creux*e.e,y=h.y-Q.depasse*e.e;let b,M,x,w=0,A=0;if(f<.2)w=Mt(f/.2),b=m+g*w,M=d.x,x=Q.raideur*.85;else if(f<.74){const L=(f-.2)/.54;A=Math.sin(Math.PI*L),w=1-Mt(L/.3);const E=Mt(L);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=Q.raideur*1.5}else b=y+(h.y+p(u+1)-y)*Mt((f-.74)/.26),M=h.x,x=Q.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:w,effort:A}}function bR(e,t,n,o){const{L:r,poids:s}=M8(e.e,n),i=t>=Q.accroche&&t<Jo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-Q.freinCoeur*e.vx,f=o.k*(o.y-e.y)-Q.freinCoeur*e.vy;if(i&&t<xi){const d=e.bx-(e.x-Math.sin(e.rot)*Q.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*Q.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,Q.raideurQueue*(p-r)+Q.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/Q.masse*.25)*Q.freinBalance,e.bvy=(e.bvy+(-(b*g)/Q.masse+Q.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function xR(e,t){return e<Q.arret?t*Mt((e-Wr)/(Q.arret-Wr)):e<Jo?t-7:Math.max(.01,(t-7)*(1-Mt((e-Jo)/Q.retrait)))}function vR(e,t,n,o,r,s){if(t<Q.accroche||t>=Jo)return null;if(t<xi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*Mt((t-xi)/Q.formation)]}function MR(e,t,n,o,r,s){if(t<Wr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=Q.queue*e.e,d=xR(t,f)/(Jt-1),h=vR(e,t,n,o,r,s);for(let p=1;p<Jt;p++){const m=(me(i,p)-me(c,p))*.985,g=(me(a,p)-me(u,p))*.985;c[p]=me(i,p),u[p]=me(a,p),i[p]=me(i,p)+m,a[p]=me(a,p)+g+.12}if(t>=Q.arret-4&&t<Q.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Jt-7;g<Jt;g++){const y=(g-(Jt-8))/7;i[g]=me(i,g)+G((p-me(i,g))*.05,-3,3)*y,a[g]=me(a,g)+G((m-me(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Jt-1]=h[0],a[Jt-1]=h[1];else for(let p=1;p<Jt-1;p++)i[p]=me(i,p)+(me(i,p-1)+me(i,p+1)-2*me(i,p))*.3,a[p]=me(a,p)+(me(a,p-1)+me(a,p+1)-2*me(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Jt-1;m++){const g=me(i,m+1)-me(i,m),y=me(a,m+1)-me(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Jt-1&&h?0:1,w=M+x;if(!w)continue;const A=(b-d)/b/w;i[m]=me(i,m)+g*A*M,a[m]=me(a,m)+y*A*M,i[m+1]=me(i,m+1)-g*A*x,a[m+1]=me(a,m+1)-y*A*x}if(!(t<Jo))for(let p=1;p<Jt;p++){const m=me(i,p)-me(i,p-1),g=me(a,p)-me(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=me(i,p-1)+m/y*d,a[p]=me(a,p-1)+g/y*d)}}function g3(e,t,n){const o=G((t-Wr)/(Q.arret-Wr),0,1),r=n-Q.tenue*e.e;return pR([e.x0,e.y0-6*Q.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function w8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===Q.accroche&&(e.bx=me(e.qx,Jt-1),e.by=me(e.qy,Jt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Wr){const g=Mt((o-Q.detache)/Q.elan);e.y=e.y0-6*Q.gonfle*g,e.largeur=e.large0*(1+Q.gonfle*g)}else if(o<Q.arret-6){const[g,y]=g3(e,o,n),[b,M]=g3(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=G(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+Q.gonfle);e.largeur=x+(Q.largeur-x)*Mt((o-Wr)/(Q.arret-Wr))}else if(o<zi){const g=yR(e,o,t,n);r=g.ecrase,s=g.effort,bR(e,o,n,g),e.largeur=Q.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=v8(o-zi,Q.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=Q.masse*Q.pesanteur*e.e,c=o>=Q.accroche&&o<Jo,u=c?G((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=Mt((o-Vc)/Q.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Vc&&o<zi&&(e.largeur=Q.largeur*(1-.12*f));const d=G((o-Q.hisse)/(Dc-Q.hisse),0,1)*Q.coute;if(o<Vc?e.terni=d:o<zi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=Q.arret-6&&o<zi){const g=-Math.atan2(me(e.qx,4)-me(e.qx,0),Math.max(1,me(e.qy,4)-me(e.qy,0)))*.7;e.vise+=(G(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+Q.penche*f;const h=o>=Dc?Mt((o-Dc)/(xi-Dc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/Q.largeur;MR(e,o,t,n,e.x-Math.sin(e.rot)*Q.pointe*e.sy*p,e.y+Math.cos(e.rot)*Q.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Wr&&e.y>=Q.largeur*.75&&(e.relais=o)}function wR(e,t,n){return e.t<xi?[e.vuX,e.vuY]:[t/3,n/2+gR(e.t)]}const yt=sr;function og(e,t,n){return Math.max(t,Math.min(n,e))}function rg(e){const t=og(e,0,1);return t*t*(3-2*t)}function y3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const AR=yt.dessous-yt.detache-yt.elan;function zm(e,t,n,o){const r=og((e-yt.elan)/AR,0,1),s=r*r,i=[0,-6*yt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=y3(i,a,c,u,s),[h,p]=y3(i,a,c,u,Math.max(0,s-.03)),m=og(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+yt.gonfle+(o-1-yt.gonfle)*rg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function CR(e,t,n,o){if(e<yt.elan){const m=rg(e/yt.elan),g=1+yt.gonfle*m;return{dx:0,dy:-6*yt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=yt.flanche-yt.detache;if(e<r)return zm(e,t,n,o);const s=zm(r,t,n,o),i=zm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=yt.tombeDernier-yt.detache,u=Math.min(e,c)-r,f=rg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+yt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=v8(e-c,yt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function kR(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/yt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function LR(e,t){if(ee())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=m3(l.width-30,-20,yt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+yt.sous-c,bas:i.bottom,porte:yt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=m3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Mc=null;function ER(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function A8(e){return e.dernier?CR(e.age,e.cx,e.cy,e.porte):kR(e)}function C8(){const e=l.sauveur,t=e?A8(e):null;if(!e||!t){Mc?.remove(),Mc=null;return}Mc??=ER(),Mc.style.height=`${e.bas}px`;const n=Mc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function SR(){const e=l.sauveur;e&&(e.age++,A8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||w8(t,l.width,l.height),t.t>Js.feuille&&(t.glisse+=Rh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Js.fin&&(l.porteur=null)),(Mc||l.sauveur)&&C8()}function PR(){l.sauveur=null,l.porteur=null,C8()}const B0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],b3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function TR(e){let t=b3[0]?.parts??{};for(const n of b3)e>=n.a&&(t=n.parts);return t}function DR(e,t){const n=B0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of B0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function x3(e,t){const n=B0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of B0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const Vm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",v3=e=>e==="porte"||e==="serie";function kp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function k8(e){return Math.max(0,e-Dt)/2}function BR(e,t){return Math.max(0,e)*ri*_b.allure+k8(t)}function RR(e,t){return Math.max(0,e-k8(t))/(ri*_b.allure)}function FR(e){return e==="haut"?"bas":"haut"}function sg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function $R(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Ke.apres||n)return!1;l.dernierFendu=!0;const o=Be()<.5?"haut":"bas",r=t===1?Wn(Ke.distMin,Ke.distMax):Wn(Ke.foncerMin,Ke.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function IR(e,t){if(e.x-t.dist<=l.birdX+Dt+Ke.gardeFonce)return!1;const n=e.x-t.dist-Ke.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??pe;if(o.x<e.x&&o.x+r>n)return!1}return!0}function qR(e,t){const n=e.x+(e.w??pe),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ke.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=RR(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Dt-c*kp())}return r}function M3(e,t){return t.sens===-1&&!IR(e,t)&&(t.sens=1,t.dist=Wn(Ke.distMin,Ke.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,qR(e,t)),t.dist>=Ke.reculMin)}function _R(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-sg(t.t/Ke.recul))*t.dist}function w3(e){return e.x>l.birdX+Dt+Ke.garde}function A3(){return!l.injecting&&l.tnPhase==="none"}function OR(e,t){const n=e.w??pe,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ke.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ke.eclatVie})}}function UR(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??pe,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=FR(t.cote),t.etat="fini",OR(e,t.cote)}function NR(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??pe,r=n.sens===-1?Ke.declicFonce:Ke.declic;if(t.x+o/2>l.width*r)continue;A3()&&w3(t)&&M3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Ke.presage)continue;A3()&&w3(t)&&M3(t,n)?UR(t,n,e):n.etat="fini"}else{const o=sg(n.t/Ke.recul);n.t=Math.min(Ke.recul,n.t+l.slowMul),t.x+=(sg(n.t/Ke.recul)-o)*n.dist*(n.sens??1),n.t>=Ke.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const ig=["dot","square","diamond","bar"];function L8(e,t){const n=ig[Be()*ig.length|0];if(n==="bar"){const o=Wn(22,50),r=Wn(8,16);return Be()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function QR(e=!1){const t=8+Math.min(8,l.progress*.015)+Be()*12,n=22,o=L8(n+Be()*(l.height-2*n),t);zR(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function jR(e,t){const{width:n,height:o}=l,r=kp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??pe)<=l.birdX-Dt)continue;const y=_R(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Dt))/r,c=s?Math.max(0,i+(s.w??pe)-(l.birdX-Dt))/r:0,u=a-Math.max(_b.reaction,c),f=s?s.cy??o/2:l.birdY,d=BR(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=G(f,t,o-t);return[m,m]}function ag(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function E8(e){return!e.dead&&!e.bouncy&&ig.includes(e.t)}function GR(e,t,n){const o=z2.garde;return n>e.x-o&&t<e.x+(e.w??pe)+o}function zR(e,t){const[n,o,r,s]=la(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!GR(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Dt,g+y/2+i+Dt])}const c=T0()<J2.jusqua?VR():[];if(!a.length&&!c.length)return;const u=l.height,f=J2.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=ag(d,t,u-t,[...a,...h])??ag(d,t,u-t,a);p!==null&&(e.y=p)}function VR(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<J2.voisins;t--){const n=l.obs[t];!n||!E8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function cg(e,t){const[n,o]=jR(e,t),r=Be(),s=l.width,i=l.obs.filter(u=>{if(!E8(u))return!1;const[f,,d]=la(u);return d>s-z2.garde&&f<s+pe+z2.garde}),a=i.map(u=>{const[,f,,d]=la(u);return[f-e-Dt,d+e+Dt]}),c=ag(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=la(u);if(d<=c-e-Dt||f>=c+e+Dt)continue;const h=c-e-Dt-d,p=c+e+Dt-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function JR(e=null){const t=G(l.currentGap+(Be()-.5)*20,60,180),o=cg(t/2,t/2+8),r={t:"couloir",x:l.width,w:pe,cy:o,gap:t},s=$R(r,e);return l.obs.push(r),s}function WR(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Wn(50,100),m=h/2+20,g=f===null?cg(h/2,m+o):G(f+(Be()<.5?-1:1)*Wn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:pe,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=sD,l.serieCD=iD;return}let r=130-Math.min(70,l.progress*.05)-Be()*55;r=G(r,40,130);const i=r/2+20,a=cg(r/2,i+o);l.obs.push({t:"gate",x:t,w:pe,cy:a,gap:r,half:i,scored:!1,flash:0})}const S8=2;function P8(){const e=G(T8(40),50,110),t=Math.max(40,e-60);return Wn(t,e)}function T8(e){return(l.width-(l.birdX+e))/kp()-S8}function C3(e,t){return Math.max(1,Math.min(Wn(45,90),D8(e,t)))}function D8(e,t){const n=kp()+Math.max(0,-t);return(e-(l.birdX+40))/n-S8}function B8(e){const t=Math.max(1,D8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function R8(e,t){const n=e+Be()*(l.height-2*e);return t?t.hauteur(n,e):n}function Yd(e="simple",t){const{dirs:o}=Qh("bomb");l.obs.push({t:"bomb",x:l.width,y:R8(22,t),life:0,fuse:t?t.meche():P8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Xd(e="simple",t){const{dirs:o}=Qh("bombsq");l.obs.push({t:"bombsq",x:l.width,y:R8(30,t),life:0,fuse:t?t.meche():P8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function k3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Be()*(l.height-44),s:e?VM*sn.taille:VM,...e?{rare:!0,battu:0}:{}})}function HR(){const e=pe+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Jm=.02,YR=.03*sn.part;function XR(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=T0()+aD),T0()<l.coeurApres}function KR(){Ei("decor");const e=Be(),t=XR();if(e<Jm)return l.lives<lo&&!t?k3():l.lives===lo&&e<YR&&Y6("coeurRare")?k3(!0):S3(E3(e/Jm));S3(E3(F8(e,Jm,1)))}function F8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const L3=3;function E3(e){const t=TR(T0()),n=x3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return Vm(n)&&l.mursDus.length<L3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=v3(n)&&!r(n)?n:null,u}const s=u=>Vm(u)&&l.couloirCD>0||v3(u)&&l.porteCD>0||r(u);if(!s(n))return n;Vm(n)?l.mursDus.length<L3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of B0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=DR(n,t);return x3(F8(e,a,c),i)}function S3(e){switch(e){case"flottant":case"retour":return QR(e==="retour");case"porte":case"serie":return WR(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=JR(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return Yd("simple");case"gigogne":return Yd("gigogne");case"muette":return Yd("muette");case"carree":return Xd("simple");case"carreeGigogne":return Xd("gigogne");case"carreeMuette":return Xd("muette")}}function ZR(e){const{tn:t}=l;if(!t)return;Ei("afflux");const n=26,o=n+Be()*(l.height-2*n),r=L8(o,e*Wn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Be()<.5?-1:1)*Wn(.42,.84),c=Math.atan2(i,s)+a,u=Wn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function lg(e){return e.trem!==void 0}function cx(e,t=Sr){const n=lg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function $8(e,t=Sr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Kd(e,t=Ea,n=Sr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ye.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function I8(e,t=Sr,n=Ea){for(const o of cx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const eF=Math.max(Sr.terniT,hr.terniT);function tF(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<eF&&t.terni++}const nF=[1,1.5,2];let Lp=1;function Wre(){return Lp}function Hre(e){nF.includes(e)&&(Lp=e)}function q8(e){return e*Lp}function oF(e){return e/Math.sqrt(Lp)}let _8=_e.echos;function rF(){return _8}function Yre(e){_8=e}const sF={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let ug={...sF};function O8(){return ug}function Xre(e){ug={...ug,...e}}function et(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const U8=4,Jc=512,ro=96,N8=1.5,P3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],iF=7,aF=9.4,Q8=.9,j8=1.6,T3=Math.PI*2,Ep=dD;function cF(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function lF(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const uF=1+Ep.irregulier*(Q8+j8),D3=new Map;function fF(e){let t=D3.get(e);if(t)return t;t=new Float32Array(Jc*ro);const n=P3.map(([s,i],a)=>({m:s,a:i,p:et(7,e,a,0)*T3,w:(et(7,e,a,1)-.5)*aF})),o=P3.reduce((s,[,i])=>s+i,0),r=Array.from({length:iF},(s,i)=>({th:et(7,e,10+i,0)*T3,l:.12+et(7,e,10+i,1)*.25,u0:et(7,e,10+i,2),ul:.25+et(7,e,10+i,3)*.4}));for(let s=0;s<Jc;s++){const i=lF(s/Jc*4);for(let a=0;a<ro;a++){const c=a/(ro-1)*N8;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*ro+a]=1+Ep.irregulier*(Q8*u/o+j8*f)}}return D3.set(e,t),t}function dF(e,t,n,o){const r=fF(e),s=cF(t,n)/4*Jc,i=Math.min(ro-1.001,Math.max(0,o/N8*(ro-1))),a=Math.floor(s)%Jc,c=(a+1)%Jc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*ro+u]+(r[c*ro+u]-r[a*ro+u])*f,p=r[a*ro+u+1]+(r[c*ro+u+1]-r[a*ro+u+1])*f;return h+(p-h)*d}function hF(e,t,n,o){return Math.min(1,G8(e,t,n,o))**(1/Ep.lent)}function G8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(dF(o,e,t,r/n)*n)}function pF(e,t){return Math.min(1,Math.max(0,e)/(uF*t))**(1/Ep.lent)}const mF=32,R0=4,Ge=Math.round(_e.de/N),gF=Math.round(_e.fin/N)-Ge,Ws=(()=>{const e=_e.accelere,t=Math.max(N,e.fin-Ge*N),n=gF*N,o=Math.LN2/e.doublement,r=c=>_e.elan.part*-Math.expm1(-c/_e.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*N);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function z8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Ws.length-1;for(;o-n>1;){const i=n+o>>1;Ws[i]<=t?n=i:o=i}const r=Ws[n],s=Ws[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function yF(e){const t=e-Ge;if(t<=0)return 0;const n=Ws.length-1;if(t>=n)return 1;const o=Math.floor(t);return Ws[o]+(Ws[o+1]-Ws[o])*(t-o)}function V8(e){return Ge+Math.round(z8(e))}function bF(e){return Ge+Math.floor(z8(e)-1e-6)}function mr(){return V8(1)}const J8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function W8(e){return _e.pas*e/375}function H8(e,t,n,o,r){const s=e>0&&e<n?(et(R0,e,t,0)-.5)*_e.bouge*r:0,i=t>0&&t<o?(et(R0,e,t,1)-.5)*_e.bouge*r:0;return[e*r+s,t*r+i]}function xF(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const fu=new Map;function lx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=fu.get(o);if(r!==void 0)return r;let s=xF(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,G8(u-n.x,f-n.y,s,U8))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return fu.size>=4&&fu.delete(fu.keys().next().value),fu.set(o,s),s}function B3(e,t,n){const o=Math.min(1,e/_e.elan.part),r=_e.proche*e+(1-_e.proche)*o*et(R0,t,n,2);return V8(r)}function ux(e){return Lt.point.coeur*e/Z.ecranRef}function R3(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return hF(g*M,y*M,i,U8)}function*Y8(e,t,n,o,r,s,i=1/0){const a=e.ny,c=_e.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=R3(e,t,u,f,c,n,o,r);if(d>=_e.morceaux){const h=B3(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,B3(R3(e,t,h,p,1,n,o,r),h,p),1)}}}function vF(e){for(;;){const t=e.next();if(t.done)return t.value}}const du=new Map,MF=4;function wF(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=du.get(o);if(r)return r;const s=W8(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=lx(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=H8(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);vF(Y8({ny:a,sx:u,sy:f},i,n,c,ux(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return du.size>=MF&&du.delete(du.keys().next().value),du.set(o,h),h}function AF(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function CF(e,t,n,o,r,s=!1){const i=wF(n,o,r),a=AF(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*kF(e,t,n,o,r,s=2e3){const i=W8(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let C=0;C<=a;C++){C&&C%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=H8(C,P,a,c,i);f[C*(c+1)+P]=S,d[C*(c+1)+P]=T}}const p=Ge,m=mr()-p,g=lx(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*Y8({ny:c,sx:f,sy:d},a,n,g,ux(t),(C,P,S,T)=>{y[C*c+P]=S,b[C*c+P]=T},Math.max(1,Math.floor(s/(_e.bloc*c))));const M=new Uint8Array(u),x=Math.min(1,r);let w=p;for(let C=0;C<u;C++){C&&C%s===0&&(yield);const P=Math.floor(C/c),S=C-P*c,T=P*(c+1)+S,R=(P+1)*(c+1)+S,B=(f[T]+f[R]+f[R+1]+f[T+1])/4;(d[T]+d[R]+d[R+1]+d[T+1])/4;const F=y[C];if(b[C]){const _=b[C]===1?x*_e.envolFin:x;M[C]=et(R0,P,S,3)<_?1:0}S===c-1&&Math.abs(B-e/2)<mF+i&&(w=Math.max(w,F))}const A=new Int32Array(m+2);for(let C=0;C<u;C++)A[y[C]-p+1]++;for(let C=1;C<A.length;C++)A[C]+=A[C-1];const L=A.slice(0,m+1),E=new Uint32Array(u);for(let C=0;C<u;C++)E[L[y[C]-p]++]=C;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:A,basFini:w}}function X8(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function LF(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function EF(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ge+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function SF(e,t){const n=Math.floor(t/e.ny);return Math.floor(et(R0,n,t-n*e.ny,4)*4294967296)}function PF(e){if(e<Ge)return 0;const t=Math.max(_e.lisere.min/N,_e.lisere.part*(mr()-Ge));return J8((e-Ge)/t)}function K8(e){return e<Ge?0:J8((e-Ge)/(_e.zephyr/N))}function TF(e,t){return t>=e.basFini}function DF(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;X8(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Wc=(e,t,n)=>Math.max(t,Math.min(n,e)),hu=(e,t,n)=>e+(t-e)*n,zh=e=>{const t=Wc(e,0,1);return t*t*(3-2*t)},bs=Math.round(Z.montee/N),Z8=Math.round((Z.montee+Z.effondrement)/N);function BF(e){const t=1-Z.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(Z.accel*o)-1)/(Math.exp(Z.accel)-1)}const F3=(()=>{const t=1-(1-(1-Z.douceur))/2;return Z.accel/(Math.expm1(Z.accel)*t)})(),RF=Math.round(_e.de/N)*N/Z.montee,eC=1.3;function tC(e,t){const o=eC*(1-t)/((1-RF)*Z.montee)*Pa/Math.max(1e-6,e);return Wc((o-F3)/(1-F3),0,1)}function nC(e,t){return t*e+(1-t)*BF(e)}function FF(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;nC(s,t)<e?n=s:o=s}return(n+o)/2}const Pa=Z.effondrement+Z.entree;function $F(){const e=Z.seuil,t=Z.ecranRef,n=Df({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/Z.rMontee),r=Math.log(e.r*n/Z.rMontee)/o,s=Z.montee+Pa,i=tC(o,Lt.point.coeur/Z.rMontee),a=Math.min(Z.montee+FF(r,i)*Pa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/N);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*N,ajout:c}}const Pt=$F(),wr=Math.round((Z.montee+Pa)/N)+Pt.ajout;function ht(e){const t=e*N;if(t<=Pt.a)return e;const n=t-Pt.a;if(n>=Pt.horloge)return e-Pt.ajout;const o=Pt.duree/Pt.horloge,r=Math.PI*n/Pt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Pt.a+Pt.duree*i/Math.PI)/N}const cc={milieu:Pt.milieu,b:Pt.a+Pt.duree};function IF(e){const t=ht(e)*N-Pt.a;return t>0&&t<Pt.duree?Math.sin(Math.PI*t/Pt.duree)**2:0}const Ya=Math.round((Pt.a+Pt.horloge/2)/N);function oC(e){const t=ht(e)*N;return 1-zh((t-(Pt.milieu-Z.seuil.eteint))/Z.seuil.eteint)}const fg=Math.round(_e.de/N);function rC(e){return zh((ht(e)*N-Z.montee)/Pa)}function qF(e){const t=ht(e)*N;if(t<Z.montee)return{phase:"montee",part:Math.max(0,t/Z.montee)};const n=t-Z.montee;if(n<Z.effondrement)return{phase:"effondrement",part:n/Z.effondrement};const o=n-Z.effondrement;return o<Z.entree?{phase:"entree",part:o/Z.entree}:{phase:"tube",part:0}}function Wo(e){const t=ht(e)*N;return{montee:Wc(t/Z.montee,0,1),effondrement:Wc((t-Z.montee)/Z.effondrement,0,1),entree:Wc((t-Z.montee-Z.effondrement)/Z.entree,0,1)}}function Df(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function _F(e,t,n){const o=Wo(e).montee,r=t.h/Z.ecranRef,s=Z.rMontee*r,i=Df(t,n),a=Wo(fg).montee;let c=e>=fg?hu(Lt.point.coeur*r,s,((o-a)/(1-a))**eC):0;const u=Wc((ht(e)*N-Z.montee)/Pa,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*nC(u,tC(g,Lt.point.coeur/Z.rMontee)))}const f=zh(yF(e))**2,d=hu(t.x+t.w*Z.x,t.x+t.w/2,f),h=hu(t.y+t.h*Z.y,t.y+t.h/2,f),p=mr()*N,m=zh((ht(e)*N-p)/Math.max(N,Z.montee+Pa-p));return{x:hu(d,n.x,m),y:hu(h,n.y,m),r:c}}const dg=$e.cadre,OF=(e,t,n)=>Math.max(t,Math.min(n,e)),xd=(e,t,n)=>e+(t-e)*n,Hc=Ge,sC=wr-Math.round(dg.avance/N),iC=wr-1,UF=1.5;function NF(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=OF(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:xd(d,p,y/g),y0:xd(h,m,y/g),x1:xd(d,p,(y+1)/g),y1:xd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function QF(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function jF(e,t,n,o){return e.map((r,s)=>{const i=QF(r);return{...r,tb:Math.min(iC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:et(5,s,0,1)<Math.min(1,dg.envol*q8(dg.densite))}})}function GF(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(iC,Math.max(i.tb,n))}})}function zF(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ti=(e,t,n)=>Math.max(t,Math.min(n,e)),VF=(e,t,n)=>e+(t-e)*n,Xt=e=>{const t=Ti(e,0,1);return t*t*(3-2*t)};function JF(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const WF=JF(.2,.7,.3,1),ai=ge.monts,_n=ge.zephyr,hg=ai.traversee+ai.descente,fx=[0,1,2,3].map(e=>ai.debut+e*ai.ecart),pg=_n.naissanceDebut,mg=pg+_n.naissanceDuree,gg=mg+_n.voyage,aC=gg+_n.deroule,Xl=aC+_n.plane,HF=ge.ciel.debut+ge.ciel.duree,ar=Math.max(fx[3]+hg+ai.sechage,ge.bandeau.debut+ge.bandeau.echelon+ge.bandeau.fondu,ge.cadre.debut+ge.cadre.fondu,Xl+.3,HF+ge.page.lavage+ge.page.retardVrai),YF=Ti(ge.reserve.extinction,Xl,ar-.3),cC={main:Xl},XF=Math.round(ar*60);function Vh(e,t){const n=ge.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ti((e-n.debut)/n.duree,0,1),a=.7*i+.3*Xt(i);return{y:r+(s-r)*a,e:a}}function KF(e,t){const n=ge.ciel;let o=n.debut,r=n.debut+n.duree;if(Vh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;Vh(i,t).y<e?o=i:r=i}return r}function dx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Jh=Math.PI*2,ZF=Jh*dx(5,1,2,3),e$=Jh*dx(5,4,5,6);function t$(e,t){return ge.ciel.ondulation*t*(1/3*Math.sin(Jh*e/(60*t)+ZF)+2/3*Math.sin(Jh*e/(220*t)+e$))}function lC(e){return Xt((e-ge.ciel.debut)/ge.ciel.duree)}function uC(e){return 1-lC(e)}function n$(e,t,n,o,r){const s=fx[e];if(t<s)return null;const i=(t-s-hg)/ai.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ti((t-s)/hg,0,1),u=a*ai.traversee/ai.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Xt(i),seche:!0}}function o$(e,t){return Ti((t-fx[e])/.5,0,1)}function r$(e,t,n,o){const r=KF(t,n)+(o?ge.page.retardVrai:0);return Ti((e-r)/ge.page.lavage,0,1)}function yg(e){return 1-Xt((e-.15)/.4)}const s$=10.5;function i$(e){if(e>=ar)return null;const t=YF,n=1-Xt((e-t)/(.6*(ar-t))),o=1-Xt((e-(t+.3*(ar-t)))/(.7*(ar-t))),r=ge.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function a$(e,t,n,o,r=1){if(e<pg)return null;const s=_n.naissanceRayon/s$,i=i$(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(_n.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<mg){const p=Xt((e-pg)/_n.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Xt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:_n.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<gg){const p=Xt((e-mg)/_n.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:VF(s,1,p),peur:_n.peur*(1-p),regard:f(g,y)}}if(e<aC){const p=(e-gg)/_n.deroule,m=Xt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-_n.souffle*r*Math.sin(Math.PI*Ti(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Xl?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function c$(e,t,n){const o=Xt((e-.6)/.4);if(o<=0)return null;const r=1-Xt((e-(ar-.3))/.3),s=ge.reserve,i=e<Xl?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=ar?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function l$(e,t,n,o=!1){const r=ge.bandeau;return o?n>=r.debut?1:0:WF((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function fC(e,t=!1){const n=ge.cadre;return t?e>=n.debut?1:0:Xt((e-n.debut)/n.fondu)}function u$(e){return Ti((e-Xl)/ge.stick,0,1)}function f$(e){return e<ge.rampe?0:Xt((e-ge.rampe)/(ar-ge.rampe))}function d$(e){return 1-Xt((e-(ar-ge.pluie))/ge.pluie)}function Di(e=l){return e.gcPhase!=="none"}function ea(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function h$(e=l){return e.gcPhase==="montee"&&e.gcT>=fg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Ar(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function xs(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*N:0}function bg(e=l){return e.gcPhase==="retour"&&xs(e)>=cC.main}const Wm=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function dl(e){const t=Wo(e),n=Fe.zephyr,o=Math.max(Wm((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Wm(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Wm((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function p$(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return f$(xs(e));case"effondrement":return 1-Wo(e.gcT).effondrement;default:return 0}}function rs(e=l){return e.gcPhase==="retour"?lC(xs(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-rC(e.gcT)}function m$(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Hc+$e.relais;case"retour":return fC(xs(e),t)<1;default:return!0}}function hl(e,t=l){return ea(t)||Di(t)&&t.gcPremier.coupe[e]}function g$(e,t=l){const n=t.gcPremier.depart[e];if(!Di(t)||n<0)return null;const o=(t.gcT-n)*N/$e.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function pl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ne.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Sp(){return Math.min(l.width,l.height)}function Yt(){return Sp()*cn.coeur/Ob}function y$(){return Sp()*.174}function hx(){return Sp()*cn.portee/Ob}function $3(){return Sp()*cn.rupture/Ob}function b$(){return l.currentSpeed*(cn.vit/2.4)}function ml(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=G((e-t.x)/y$(),0,1);return n+(1-n)*o}function ss(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function x$(e,t,n){J6(e,t,n)}function dC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function xg(e,t){const n=e.w??pe,o=Sf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(dC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function is(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function I3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??pe)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*ml(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),is(x)}function v$(e,t){const n=e.x+(e.w??pe)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(I3(e,n,(i+a)/2,e.w??pe,a-i,1)),u-c>3&&t.push(I3(e,n,(c+u)/2,e.w??pe,u-c,-1))}function Pp(){const{braise:e}=l;e&&(hr.tremble>0?e.trem=0:hC())}function hC(){const{braise:e}=l;if(!e)return;const t=hr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(is({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(is({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}I8(e,t,yi),l.braise=null}function M$(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(is({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Xa(){const{relic:e}=l;e&&(Sr.tremble>0?e.trem=0:pC())}function pC(){const{relic:e}=l;if(!e)return;const t=Sr,n=e.s*.6-mp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(is({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(is({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}I8(e),l.relic=null}function w$(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!Hb(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Xa(),Pp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/Vd),s=e+Yt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=cn.fond*r*l.slowMul;l.birdX=Math.min(e-Se,l.birdX+a/u*f),l.birdY=G(l.birdY+c/u*f,an+Se,t-an-Se);const d=Math.min(1,l.tnWarn/Vd);l.tnScroll=1-(1-zM)*(1-(1-d)*(1-d)),l.tnWarn>=Vd&&(l.tn={x:e+Yt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=b$()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=G(o,-.5,cn.chase)*l.slowMul,n.y=G(n.y,Yt(),t-Yt()),n.ring+=.05*l.slowMul,n.x<-Yt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/jT)),l.tnScroll=1-(1-zM)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Lf(l,"tn"))}function A$(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/hx()),c=Math.max(0,cn.force-cn.fond),u=(cn.fond+c*Math.pow(a,cn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=G(l.birdX,Se,n-Se),l.birdY=G(l.birdY,an+Se,o-an-Se),i<Yt()?l.invulnTimer>0||y8.actif?(l.birdX=G(l.birdX-r/i*(Yt()+6),Se,n-Se),l.birdY=G(l.birdY-s/i*(Yt()+6),an+Se,o-an-Se),!1):(e(),!0):!1}function q3(e,t,n){J6(e,t,n)}function C$(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Ar(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=la(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Ar(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Sf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,w,A;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(w=y,A=-1):h<-.001?(w=b,A=1):y<b?(w=y,A=-1):(w=b,A=1),M<=w?(q3(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&B8(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(q3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=la(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function k$(){const{tn:e}=l;if(!e)return;const t=hx()*1.1,n=Yt(),o=[];for(const r of l.obs){if(r.dead||ss(r))continue;const s=e.x-Xb(r),i=e.y-Kb(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){_3(r)&&(xg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*cn.frag*.06*l.slowMul,(a<$3()||r.fat>=1||_3(r))&&(xg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){M$(r,o),r.dead=!0;continue}}}else x$(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<$3()){v$(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function _3(e){const t=e.w??pe;return e.x+t>l.width||e.x<l.birdX+GM.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=GM.pas)}function L$(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(ZR(Yt()),l.tnAffluxT=QT):l.tnAffluxT=0}const vd=()=>{},Bi={onDeath:vd,onLaunch:vd,onRelicCaptured:vd,onStake:vd};function mC(e){Object.assign(Bi,e)}const gC={relics:!1};function e0(e){return`Niveau ${e}`}const yC=[1,1.5,2,2.5,3];function F0(e){return yC[e-1]??1}function gl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const E$=120,bC=E$+350,S$=600,P$=1e3,T$=bC+S$+P$,Md=new WeakMap;function D$(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function B$(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Md.set(e,(Md.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=e0(t),o.append(r),o.setAttribute("aria-label",n?`${e0(t)} réussi`:e0(t)),!(e instanceof HTMLElement))return;const s=e,i=Md.get(s)??0,a=()=>Md.get(s)===i&&s.isConnected;D$(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},bC)})}function R$(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function vs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Ka(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=Y.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&B$(o,Y.active?Y.level:null,t)}let vg=-1,Wh=-1,$0=-1,Mg=null,Bc=lo;const Ce={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let uo=null;const Ta=()=>D("taw")?.querySelector(".g-head h2")??null;function gr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ce.chiffres.get(e);if(r?.size){ne(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function F$(){vg=-1,Wh=-1,$0=-1,Mg=null,Bc=lo,mx()}function Tp(){const e=Math.floor(l.score);e!==vg&&(vg=e,gr("tawScore",e));const t=Math.floor(l.souffle);t!==Wh&&(Wh=t,gr("tawSouffle",t));const n=l.avale.rougit>0;n!==Mg&&(Mg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==$0&&($0=o,as())}function as(){const e=Math.max(0,l.lives);e>lo&&(Bc=Yb),vs("tawLives",e,Bc,Bc-lo),px(),Bc>lo&&e<=lo&&_$()}function px(){const e=D("tawLives");if(!e||!Ce.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ce.coeurs.has(t.length-1-o)))}function xC(){const e=Ta();if(!e)return[];if(uo===null){uo=e.textContent??"",e.setAttribute("aria-label",uo),ne(e);for(const t of uo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function wg(e){switch(e.sorte){case"coeur":Ce.coeurs.add(e.rang),px();return;case"lettre":{Ce.lettres.add(e.rang),xC()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ce.chiffres.get(e.id)??new Set;t.add(e.rang),Ce.chiffres.set(e.id,t);const n=D(e.id);n&&gr(e.id,n.textContent??"");return}case"case":Ce.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ce.nom=!0,Ta()?.classList.add("parti");return}}function vC(){return[...uo??Ta()?.textContent??""].length}function $$(e){switch(e.sorte){case"coeur":return Ce.coeurs.has(e.rang);case"lettre":return Ce.nom||Ce.lettres.has(e.rang);case"chiffre":return Ce.cases.has(e.id)||!!Ce.chiffres.get(e.id)?.has(e.rang);case"case":return Ce.cases.has(e.id);case"nom":return Ce.nom}}function I$(){return Ce.coeurs}function Bf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Rf(e){if(e.sorte==="lettre"){const t=Ta();if(!t||e.rang<0)return null;if(uo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ce.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function q$(e,t=!0){if(!Ce.coeurs.delete(e)||($0=Math.max(0,l.lives),as(),!t))return;const n=Bf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function O3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function MC(){return Ce.coeurs.size>0||Ce.lettres.size>0||Ce.chiffres.size>0||Ce.cases.size>0||Ce.nom}function mx(){if(!MC())return;const e=Ce.coeurs.size>0,t=[...Ce.chiffres.keys()];if(Ce.coeurs.clear(),Ce.lettres.clear(),Ce.chiffres.clear(),e&&px(),uo!==null){const n=Ta();n&&(n.textContent=uo,n.removeAttribute("aria-label")),uo=null}for(const n of t){const o=D(n);o&&gr(n,o.textContent??"")}for(const n of Ce.cases)O3(D(n));Ce.cases.clear(),Ce.nom&&O3(Ta()),Ce.nom=!1}const Hm=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Ym=!1;function wC(e){if(e===null){if(!Ym)return;Ym=!1;for(const s of Hm)D(s)?.style.removeProperty("opacity");const r=Ta();r&&uo!==null&&!MC()&&(r.textContent=uo,r.removeAttribute("aria-label"),uo=null);return}Ym=!0;const t=xC(),n=t.length+Hm.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),Hm.forEach((r,s)=>o(D(r),t.length+s))}function _$(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Bc=lo,as()},{once:!0}))}function O$(){$0=Math.max(0,l.lives),as();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>lo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Tu(e){Wh=e,gr("tawSouffle",e)}function U$(){const e=D("tawSouffle");e&&(ka(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Ff(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&ka(t,"bump"))}function AC(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||ea(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!hl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!hl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const N$=60;function Q$(){const e=Tf(),t=$L(Cl(U.heure,{trou:0,defi:U.etats.defi},0,e),e);return{jour:Hg(t,IL),gris:Hg(t,vQ),nuit:t.nuit,teinte:qL(t.nuit)}}let I0=1;function Ms(){return I0}function gx(e,t=1){const n=e.canvas;I0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-I0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let U3=-1;function j$(e=document.documentElement){const t=Q$(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*N$),r=t.nuit>0;if(o===U3&&r===e.classList.contains("nuit"))return;if(U3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);I0=1;return}const s=Cl(U.heure,{trou:0,defi:U.etats.defi},0,Tf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),I0=Number((t.teinte*100).toFixed(1))/100}const Hh=new Map;function yx(e,t=Ms()){const n=Math.min(1,b6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Hh.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Hh.set(o,r)),r}function Dp(e,t=Ms()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function gn(e,t=Ms()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Hh.get(n);return o||(o=`#${Dp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Hh.set(n,o)),o}function bx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!hl("bleue")}function xx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!hl("rouge")}function Yh(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function wd(e,t){return e+Math.random()*(t-e)}function G$(e){if(e<0||e>=ct.duree)return 0;if(e<ct.montee)return e/ct.montee;const t=(e-ct.montee)/(ct.duree-ct.montee);return 1-t*t*(3-2*t)}function z$(e){const t=Math.round(wd(ct.vieMin,ct.vieMax)),n=wd(ct.elanMin,ct.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:wd(-.15,.15),vie:t,vieMax:t,r:wd(ct.rMin,ct.rMax),cote:e}}function Yc(e){if(e<0)return 0;const t=Math.min(1,e/ct.course);return(1-Math.cos(Math.PI*t))/2}function N3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ct.course&&(r=-1,o=0)):o>=0&&(o++,n=G$(o),o>=ct.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ct.tombe)),{presence:n,t:o,pret:t,c:r}}function Q3(e,t){if(!(t<0||t>=ct.emission))for(let n=0;n<ct.debit;n++)l.nueeGrains.push(z$(e))}function V$(){const e=Yl(),t=N3({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(bx()||Yh(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=N3({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(xx()||Yh(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,Q3("bleue",l.nueeBleueT),Q3("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ct.frein,s.vy=Math.max(-.35,Math.min(ct.erranceMax,s.vy+(Math.random()-.5)*ct.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const j3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],J$={bleue:j3(bi),rouge:j3(Wl)};function Vi(e,t=1){const[n,o,r]=Dp(J$[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Ag=He.coudeTrait,pu=Ag*.9;function Xm(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function G3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Da(e,t+(n-t)*i/s,o));return r}function W$(e,t,n){const o=vx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(Xm(e,G3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Vi(t.cote),Ag),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));Xm(e,G3(t,t.sBas,i,o),Vi(t.cote),Ag)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Rc(t,i,n),u=Rc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Da(t,t.sBas,o):[a.x,a.y],h=u?Da(t,t.sHaut,o):[f.x,f.y];let p=Vi(t.cote),m=pu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Vi(t.cote,1-.75*Math.min(1,g)),m=pu+(.5-pu)*Math.min(1,g)}else{const g=PC(t,i,n);g>0&&(p=Vi(t.cote,1-.5*g),m=pu+(.6-pu)*g)}Xm(e,[d,h],p,m)}}function H$(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)W$(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Vi(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Vi(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function at(e,t){return e+Math.random()*(t-e)}const Ze={w:He.ref,bord:0,r:He.coudeR,cote:He.coudeCote,rb:He.coinBas,bas:He.basLong};function Y$(e){Object.assign(Ze,e)}function $f(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function CC(e=Ze){const t=$f(e);return t.total>0?t.droit/t.total:1}function X$(e=Ze){const t=$f(e);return t.total>0?(t.droit+t.arc)/t.total:1}function K$(e,t=Ze){const n=$f(t),o=n.droit+n.arc+n.cote*He.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function fa(e,t,n=Ze){const o=$f(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function Z$(e,t){return fa(e,Yc(t)).x/Ze.w}function eI(e,t){return fa(e,Yc(t)).y}function Bp(e){l.filetGrains.length<He.max&&l.filetGrains.push(e)}function tI(e,t){const n=Z$(e,t),o=eI(e,t),r=e==="bleue"?1:-1;for(let s=0;s<He.traineeDebit;s++){const i=Math.round(at(22,46));Bp({cote:e,u:n,y:o+at(-1,1),vx:r*at(0,.35),vy:at(-.25,.45),vie:i,vieMax:i,r:at(.6,1.5)})}}function nI(e){const t=fa(e,1),n=t.x/Ze.w,o=e==="bleue"?1:-1;for(let r=0;r<He.bris;r++){const s=Math.round(at(20,40));Bp({cote:e,u:n,y:t.y,vx:o*at(.2,1.4),vy:at(-.8,1.4),vie:s,vieMax:s,r:at(.8,1.8)})}}function oI(e){if(sI(e),Math.random()>He.fumee)return;const t=Math.round(at(50,95)),n=at(.01,.49);Bp({cote:e,u:e==="bleue"?n:1-n,y:at(-1,1),vx:at(-.12,.12),vy:at(-.22,.22),vie:t,vieMax:t,r:at(.6,1.7)})}function rI(e,t){const n=Ze.bord+t;return{u:(e==="bleue"?n:Ze.w-n)/Ze.w,y:Ze.r+Math.random()*Ze.cote}}function sI(e){if(Ze.cote<=0||Math.random()>He.fumeeCote)return;const t=Math.random()<.5,n=rI(e,t?-at(1,3):at(1,4)),o=Math.round(at(50,95)),r=e==="bleue"?1:-1;Bp({cote:e,u:n.u,y:n.y,vx:r*(t?-at(.02,.1):at(.05,.3)),vy:at(-.15,.15),vie:o,vieMax:o,r:at(.6,1.7),pale:t?1:He.dedans})}function iI(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Yc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-He.coudeTombe),r.a===0&&(r.e=0))}function aI(e){if(l.injecting)return null;const t=g$(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function cI(){const e=ee();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(iI(n,o,r,aI(n)),e)continue;o>0&&tI(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&nI(n),r&&o<0&&oI(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/He.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const z3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),lI={bleue:z3(bi),rouge:z3(Wl)};function ta(e,t){const[n,o,r]=Dp(lI[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let V3=null,kC=0,Nr=null,Xh=!1;function uI(){if(!Nr)return null;const e=Nr.y0-Nr.oy;return{yF:e,r:Ze.r,haut:e+Ze.r,bas:e+Ze.r+Ze.cote,xG:Ze.bord-Nr.ox,xD:Ze.w-Ze.bord-Nr.ox}}let Ad=null;function fI(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;kC=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Nr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return Y$({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(He.basLong,(t/2-m-f)/2))}),d}function dI(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=fI(e,t,n);if(e!==V3&&(V3=e,Ad=e.getContext("2d"),Xh=!1),!Ad)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Xh=!1),Ad.setTransform(r,0,0,r,0,0),{c:Ad,w:t,h:n,y0:o}}function J3(e,t,n,o){const r=fa(t,Yc(n)),s=r.x,i=o+r.y,a=Yc(n),c=Yc(Math.max(0,n-He.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=fa(t,c+(a-c)*y/u),M=fa(t,c+(a-c)*(y+1)/u),x=(y+1)/u;e.strokeStyle=ta(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Cr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ta(t,1)),h.addColorStop(.45,ta(t,.55)),h.addColorStop(1,ta(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Kh(e){const t=l.coudes[e];return t.a>0&&t.e>CC()}function hI(){return!Kh("bleue")&&!Kh("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function W3(e,t,n){const o=l.coudes[t],r=CC();if(!Kh(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=X$(),c=$f(Ze),u=(c.droit+c.arc+c.cote*He.fonduDepuis)/c.total,f=(w,A,L)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/L)),C=[];for(let P=0;P<=E;P++){const S=fa(t,w+(A-w)*P/E);C.push({x:S.x,y:n+S.y})}return C},d=w=>{e.beginPath(),w.forEach((A,L)=>L===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=Cr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=He.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ta(t,s),e.lineWidth=He.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const x=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<x.length;w++){const A=u+(i-u)*(w+.5)/(x.length-1),L=1-K$(A),E=[x[w],x[w+1]];e.strokeStyle=g(o.a*L),e.lineWidth=He.coudeGomme,d(E),e.stroke(),e.strokeStyle=ta(t,s*L),e.lineWidth=He.coudeTrait,d(E),e.stroke()}}function H3(e,t){if(!e)return;const n=Kh(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(Ze.bord+Ze.r-kC).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function Y3(){const e=dI();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");H3(s,"bleue"),H3(i,"rouge");const a=hI()||ea();if(!(a&&!Xh)&&(t.clearRect(0,0,n,o),Xh=!a,!a)){W3(t,"bleue",r),W3(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*He.grainAlpha*(c.pale??1);t.fillStyle=ta(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&J3(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&J3(t,"rouge",l.nueeRougeC,r),Nr&&H$(t,Nr.ox,Nr.oy),gx(t)}}function pI(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Cg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[w,A]=e[b+1],[L,E]=If(M,x,w,A,s,i),C=Math.hypot(L-s,E-i);C<c&&(c=C,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(x-i)<Math.abs(A-i))&&(g=b)}const y=(b,M)=>{const x=[b];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const L=e[w],E=x[x.length-1];if((L[0]!==E[0]||L[1]!==E[1])&&x.push(L),w===g)break;w=(w+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Rp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function kg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function q0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function If(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function Km(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let w=g;w<=y;w++)c[x*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const mI=[];function LC(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:mI}function t0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function gI(e,t,n){const o=e/2,r=t/2;let s=t*Ht.hauteur/2,i=s*Ht.rapport;i>e*Ht.largeur/2&&(i=e*Ht.largeur/2,s=i/Ht.rapport);const a=[];for(let p=2;p<=Ht.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Ht.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function yI(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function bI(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const x=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);u.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[u,f]}function X3(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const K3=(e,t)=>(e+1048576)*2097152+(t+1048576);function xI(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function vI(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Ht.desordre)*t,i+(y+.5+(n()-.5)*Ht.desordre)*t])}const d=Ht.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[C,P]of f)y=Math.min(y,Math.floor(C/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(C/d)),x=Math.max(x,Math.floor(P/d));const w=M-y+1,A=x-b+1,L=Array.from({length:w*A},()=>[]);f.forEach(([C,P],S)=>{L[(Math.floor(P/d)-b)*w+Math.floor(C/d)-y].push(S)});const E=[];return f.map((C,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const R=Math.floor(C[0]/d),B=Math.floor(C[1]/d);E.length=0;for(let _=-1;_<=1;_++)for(let $=-1;$<=1;$++){const z=R+_-y,O=B+$-b;if(z<0||O<0||z>=w||O>=A)continue;const W=L[O*w+z];for(const H of W){const oe=f[H];H!==P&&Math.abs(oe[0]-C[0])<=d&&Math.abs(oe[1]-C[1])<=d&&E.push(H)}}E.sort((_,$)=>_-$);let F=X3(S,C);for(const _ of E){const $=f[_];if(S.length<3||Math.hypot($[0]-C[0],$[1]-C[1])<1e-6)continue;const z=$[0]-C[0],O=$[1]-C[1];z*z+O*O>4*F*(1+1e-9)+1e-6||([S,T]=bI(S,T,C,$,_),F=X3(S,C))}return{x:C[0],y:C[1],poly:S,nb:T}})};let p=h();for(let y=0;y<Ht.detente;y++)f=p.map((b,M)=>b.poly.length>=3?xI(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let A=-1;A<=1;A++)for(let L=-1;L<=1;L++){const E=m.get(K3(M+A,x+L));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const w=[y,b];return m.set(K3(M,x),w),w};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,w)=>{const A=g(x);if(b.length&&b[b.length-1]===A){M[M.length-1]=y.nb[w];return}b.push(A),M.push(y.nb[w])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function MI(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function EC(e,t){return Math.max(Ht.passage*e,2*t+1+2*Ht.ploieMin)}const SC=e=>e/2-1,Cd=3;function Z3(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function wI(e,t,n,o,r,s,i,a=Ht.voronoi){const c=gI(e,t,r),u=o==="voronoi"?vI(c,n*a,r):yI(c,e,t,n),f=u.map(I=>I.poly.length>=3&&c.dedans(I.x,I.y)),d=EC(o==="voronoi"?n*a:n,s),h=(I,q)=>{const J=u[I],K=J.nb[q];return K>=0&&!!f[K]&&MI(J,q)>=d},p=(I,q)=>{const J=u[I].nb[q];return J<0||!f[J]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((I,q)=>{if(!f[q]||m[q]>=0)return;const J=g.length;let K=0;m[q]=J;for(const re=[q];re.length;K++){const ye=re.pop();u[ye].nb.forEach((ke,Ie)=>{h(ye,Ie)&&m[ke]<0&&(m[ke]=J,re.push(ke))})}g.push(K)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,w=1/0,A=[[0,0],[0,0]],L=0;if(u.forEach((I,q)=>{if(!f[q]||m[q]!==y)return;const J=I.poly.length,K=re=>{const[ye,ke]=I.poly[re],[Ie,Ct]=I.poly[(re+1)%J];return p(q,re)&&ke-Ct>=Math.abs(Ie-ye)&&ke>Ct};for(let re=0;re<J;re++){if(!K(re)||K((re-1+J)%J))continue;let ye=re;for(;K((ye+1)%J)&&(ye+1)%J!==re;)ye=(ye+1)%J;const ke=I.poly[re],Ie=I.poly[(ye+1)%J],Ct=ke[1]-Ie[1],de=SC(n);if(de<i+2||Ct<2*de+2||Math.abs(Ie[0]-ke[0])>.6*Ct)continue;const Ot=Math.min(Math.max(I.y,Ie[1]+de+1),ke[1]-de-1),we=(ke[0]+Ie[0])/2+Math.abs(Ot-t/2)*3;if(we>=w)continue;const ks=PM=>[ke[0]+(Ie[0]-ke[0])*(ke[1]-PM)/Ct,PM],Tr=ks(Ot-de),dd=ks(Ot+de),SM=Math.max(Tr[0],dd[0])+de+1;T(I.poly,SM,Tr[1],dd[1])&&S(q,re,ye,Math.min(Tr[0],dd[0])-.5,Ot-de-Cd,Ot+de+Cd)&&(w=we,b=q,M=re,x=ye,A=[Tr,dd],L=SM)}}),b<0)return null;{const I=u[b],q=I.poly.length;if(x!==M){const J=[];for(let ye=0;ye<q;ye++)(M<=x?ye>M&&ye<=x:ye>M||ye<=x)||J.push(ye);const K=J.map(ye=>I.poly[ye]),re=J.map(ye=>ye===M?-1:I.nb[ye]);M=J.indexOf(M),I.poly=K,I.nb=re}}const E=new Uint8Array(u.length);E[b]=1;for(const I=[b];I.length;){const q=I.pop();u[q].nb.forEach((K,re)=>{h(q,re)&&!E[K]&&(E[K]=1,I.push(K))})}u.forEach((I,q)=>{E[q]||(f[q]=!1)});const C=new Int32Array(u.length).fill(-1),P=[];u.forEach((I,q)=>{f[q]&&(C[q]=P.length,P.push({x:I.x,y:I.y,poly:I.poly,nb:[]}))});function S(I,q,J,K,re,ye){for(let ke=0;ke<u.length;ke++){if(!f[ke]||m[ke]!==y)continue;const Ie=u[ke],Ct=Ie.poly.length;for(let de=0;de<Ct;de++)if(!h(ke,de)&&!(ke===I&&(q<=J?de>=q&&de<=J:de>=q||de<=J))&&Z3(Ie.poly[de],Ie.poly[(de+1)%Ct],K,re,ye))return!1}return!0}function T(I,q,J,K){return[J+s,(J+K)/2,K-s].every(re=>q0(I,q,re)&&CI(I,q,re)>=s)}const R=[];u.forEach((I,q)=>{if(!f[q])return;const J=C[q];P[J].nb=I.nb.map((K,re)=>h(q,re)?C[K]:(K>=0&&f[K]&&K>q&&R.push({base:[I.poly[re],I.poly[(re+1)%I.poly.length]],cases:[J,C[K]]}),-1))});const B=[],F=u[b],_=F.poly[M],$=F.poly[(M+1)%F.poly.length];u.forEach((I,q)=>{f[q]&&I.poly.forEach((J,K)=>{!p(q,K)||q===b&&K===M||B.push({a:J,b:I.poly[(K+1)%I.poly.length],i:C[q],pris:!1})})});const z=(I,q)=>Math.abs(I[0]-q[0])<.01&&Math.abs(I[1]-q[1])<.01,O=[_,$];let W=$,H=[$[0]-_[0],$[1]-_[1]];for(let I=0;I<=B.length&&!z(W,_);I++){let q=null,J=1/0;for(const K of B){if(K.pris||!z(K.a,W))continue;const re=[K.b[0]-K.a[0],K.b[1]-K.a[1]],ye=Math.atan2(H[0]*re[1]-H[1]*re[0],H[0]*re[0]+H[1]*re[1]);ye<J&&(J=ye,q=K)}if(!q)return null;q.pris=!0,O.push(q.b),W=q.b,H=[q.b[0]-q.a[0],q.b[1]-q.a[1]]}if(!z(W,_))return null;O[O.length-1]=_;for(const I of B)I.pris||R.push({base:[I.a,I.b],cases:[I.i,I.i]});const{haut:oe,bas:ue}=Cg(O,A),Le=[oe,ue].map(I=>{const[q,J,K]=I,re=Math.hypot(J[0]-q[0],J[1]-q[1])<Ht.recolle,[ye,ke]=re?[J,K]:[q,J];return ke&&ke[0]-ye[0]<-.5*Math.abs(ke[1]-ye[1])?null:ye});if(!Le[0]||!Le[1]||(A=[Le[0],Le[1]],!T(F.poly,L,A[0][1],A[1][1])))return null;{const I=Math.min(A[0][0],A[1][0])-.5,q=A[0][1]-Cd,J=A[1][1]+Cd;for(let K=1;K<O.length;K++)if(Z3(O[K-1],O[K],I,q,J))return null}return{cases:P,cote:n,entree:C[b],contour:kI(O,r),bouche:A,xEntree:L,fixes:R,grille:null,creusage:{suite:Ht.suite,porte:Ht.porte}}}function AI(e,t,n,o,r,s){const i=n,a=SC(n);if(a<r+2)return null;const c=EC(n,o),u=Math.min(t*Ii.hauteur/2,e*Ii.largeur/2),f=Math.max(2,Math.floor(u/i-Ii.coeur)),d=$=>(Ii.coeur+$-1)*i,h=[1,Ii.premier];for(let $=2;$<=f;$++){const z=h[$-1],O=2*Math.PI*(d($)+i/2)/z,W=2*d($)*Math.sin(Math.PI/(2*z));h.push(O>Ii.dedouble*i&&W>=c?z*2:z)}const p=[0];for(let $=1;$<=f;$++)p.push(p[$-1]+h[$-1]);const m=h[f],g=($,z)=>{const O=h[$];return p[$]+(z%O+O)%O},y=$=>m/h[$],b=e/2,M=t/2,x=2*Math.PI/m,w=Math.PI-x/2,A=$=>w+($%m+m)%m*x,L=($,z)=>{const O=A(z);return[b+$*Math.cos(O),M+$*Math.sin(O)]},E=($,z)=>[b+$*Math.cos(z),M+$*Math.sin(z)],C=($,z,O)=>{const W=Math.max(2,Math.ceil((O-z)*x*$/4)),H=A(z),oe=[L($,z)];for(let ue=1;ue<W;ue++)oe.push(E($,H+(O-z)*x*ue/W));return oe.push(L($,O)),oe},P=d(f+1),S=Math.asin(a/P),T=E(P,Math.PI-S),R=E(P,Math.PI+S),B=()=>{const $=Math.max(1,Math.ceil((x/2-S)*P/4)),z=A(0),O=A(1),W=[L(P,0)];for(let H=1;H<$;H++)W.push(E(P,z+(Math.PI-S-z)*H/$));W.push(T,R);for(let H=1;H<$;H++)W.push(E(P,Math.PI+S+(O-Math.PI-S)*H/$));return W.push(L(P,1)),W},F=[];{const $=d(1),z=y(1),O=Array.from({length:Ii.premier},(W,H)=>C($,H*z,(H+1)*z));F.push({x:b,y:M,poly:O.map(W=>W[0]),nb:O.map((W,H)=>g(1,H)),arcs:O,fin:O.flatMap(W=>W.slice(0,-1))})}for(let $=1;$<=f;$++){const z=h[$],O=y($),W=d($),H=d($+1);for(let oe=0;oe<z;oe++){const ue=oe*O,Le=ue+O,I=[],q=[],J=[];if($===f){const Ie=$===f&&oe===0?B():C(H,ue,Le);I.push(Ie[0]),q.push(-1),J.push(Ie)}else{const Ie=h[$+1]/z,Ct=y($+1);for(let de=0;de<Ie;de++){const Ot=C(H,ue+de*Ct,ue+(de+1)*Ct);I.push(Ot[0]),q.push(g($+1,oe*Ie+de)),J.push(Ot)}}I.push(L(H,Le)),q.push(g($,oe+1)),J.push(null),I.push(L(W,Le)),q.push($===1?0:g($-1,Math.floor(oe*h[$-1]/z))),J.push(C(W,ue,Le).reverse()),I.push(L(W,ue)),q.push(g($,oe-1)),J.push(null);const K=[];I.forEach((Ie,Ct)=>{const de=J[Ct];de?K.push(...de.slice(0,-1)):K.push(Ie)});const re=A(ue)+O*x/2,[ye,ke]=E((W+H)/2,re);F.push({x:ye,y:ke,poly:I,nb:q,arcs:J,fin:K})}}const _=[];for(let $=0;$<m;$++){const z=F[g(f,$)].arcs?.[0];_.push({base:z,graine:s(),chute:s(),rebours:!1})}return{cases:F,cote:n,entree:g(f,0),contour:_,bouche:[R,T],xEntree:Math.max(R[0],T[0])+a+1,fixes:[],grille:null}}function CI(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=If(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function kI(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function LI(){const e=uI();if(e)return e;const t=l.width,n=l.height,o=He.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-je,xD:t+je}}let Zh=0;const Lg=(e,t,n)=>e+(t-e)*n,EI=(e,t,n)=>{const o=G((n-e)/(t-e),0,1);return o*o*(3-2*o)},wt=(e,t)=>e+Math.random()*(t-e),he=(e,t)=>e.pts[t],yl=e=>e.cote==="bleue"?-1:1;function SI(e){const t=G(e,0,1);return G(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function PI(e){let t=bl(e);const n=Ax(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Cx(t,n),o++;return Math.max(1,o)}function vx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+je;const t=l.dlLab,n=l.width+je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Da(e,t,n){if(t<e.arc){const o=-Math.PI/2+yl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Rc(e,t,n){const o=he(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function TI(e,t){return EI(e.necrose,e.cede,t)}function PC(e,t,n){return t>=Ae.jonction||n>=e.cede?0:TI(e,n)*(1-t/Ae.jonction*.6)}function DI(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ae.points,c=l.dlFilD,u=Math.round((o<0?Ae.cedeBleue:Ae.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ae.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Da(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=G(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(wt(Ae.boutMin,Ae.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(he(f,g-1).coupe=0),p=g-1}}return f}function BI(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=PI(e),l.dlRetrait={bleue:!1,rouge:!1},Zh=l.dlS,ee())return;const t=LI();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(DI(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function RI(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function Fp(e){l.dlGrains.length<Ae.grains&&l.dlGrains.push(e)}function e5(e,t,n){Fp({k:"fibre",cote:e.cote,x:t-yl(e),y:n,vx:-yl(e)*wt(15,65)/60,vy:wt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function TC(e,t,n,o,r){const s=Math.round(wt(30,42));Fp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:wt(.6,1.3)})}function Eg(e,t,n,o){Fp({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(o?-30:-18,o?30:18)/60,vy:(wt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:wt(.45,1)})}function FI(e,t,n,o){const r=Math.round(wt(Ae.poussiereTientMin,Ae.poussiereTientMax)),s=r+36;Fp({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(-6,6)/60,vy:(wt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:wt(.5,1.1),tient:r,suit:o})}function Sg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)DC(e,r,s,t);e.cote==="rouge"&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,t));const n=1/(60*Ae.sous),o=he(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=he(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?yl(e):-yl(e);s.px=s.x-a*Ae.fouet*i*n}}function DC(e,t,n,o){if(he(e,t).chute===1/0){for(let r=t;r<=n;r++)he(e,r).chute=o;for(let r=t;r<n;r++)he(e,r).mort=o+wt(Ae.boutVieMin,Ae.boutVieMax);t-1===e.iM&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,o))}}function $I(e,t,n){const o=l.height,r=l.dlS,s=vx(e),i=t.xPente-Of(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*G(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=G((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Lg(qf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Lg(_f(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,G(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,G(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=he(e,h).s&&DC(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=he(e,e.iM).s,Sg(e,n))}function II(e,t){for(let s=0;s<=e.fin;s++)he(e,s).chute=Math.min(he(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(wt(3,e.fin-3));he(e,i).coupe=Math.min(he(e,i).coupe,t+Math.round(wt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;he(e,s).mort=t+Lg(Ae.defaitMin,Ae.defaitMax,G(i,0,1))*wt(.85,1)}}function qI(e,t){const n=l.dlS,o=l.dlXG,r=l.width+je,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Of(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[qf,_f]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function _I(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function OI(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=Zh-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+je;for(let f=3;c&&f<=e.fin;f++){const d=he(e,f);if(d.x<u&&q0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of qI(t,c))for(let p=3;p<=e.fin;p++){const m=he(e,p),g=n[p];if(_I([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){he(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)he(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=he(e,f),h=he(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ae.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?FI(e,y+wt(-1.2,1.2),b+wt(-1.2,1.2),a):Eg(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=he(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=wt(10,50)/60;TC(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function UI(e,t,n){const o=e.pts.length-1,r=yl(e),s=1/(60*Ae.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ae.sous;f++){for(let d=0;d<=o;d++){if(Rc(e,d,t))continue;const h=he(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ae.bombe:-r*Ae.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,L]=h.ph;g+=Ae.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Ae.tordY*Math.sin(9.1*u+L)}const b=p?Ae.amortiChute:Ae.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ae.g+y)*i}for(let d=0;d<Ae.iterations;d++){if(a){const h=he(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=he(e,h);if(p.coupe<=t)continue;const m=he(e,h+1),g=c*(1+.9*PC(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ae.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=he(e,h);Rc(e,h,t)?[p.x,p.y]=Da(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Rc(e,f,t)||he(e,f-1).coupe<=t||he(e,f).coupe<=t)continue;const d=he(e,f-1),h=he(e,f),p=he(e,f+1),m=((d.x+p.x)/2-h.x)*Ae.lisse,g=((d.y+p.y)/2-h.y)*Ae.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=he(e,f);Rc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=he(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function NI(e,t,n){const o=vx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*SI(t/Math.max(1,Ae.decolle*l.dlFilD)),e.sHaut>=e.long&&Sg(e,t)):n?$I(e,n,t):Sg(e,t),e.lache<0)){const[s,i]=Da(e,e.sHaut,o);if(e.sHaut>0&&e5(e,s,i),e.sBas<e.long){const[a,c]=Da(e,e.sBas,o);e5(e,a,c)}}t>=e.cede&&he(e,0).chute===1/0&&II(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(UI(e,t,o),e.cote==="rouge"&&n&&OI(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=he(e,Math.floor(Math.random()*Ae.jonction));TC(e,s.x,s.y,wt(-18,18)/60,wt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=he(e,s);if(t<i.chute||i.coupe<=t)continue;const a=he(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Eg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Eg(e,c,u,!0)}}function QI(e,t){for(let n=0;n<e.pts.length-1;n++){const o=he(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function jI(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)NI(r,e,t);l.dlFils=l.dlFils.filter(r=>!QI(r,e));const n=l.dlS-Zh;Zh=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const $p=6,BC=Math.PI/6,t5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Zd(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function n5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function o5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function RC(e,t,n,o,r){const s=n5(e,t,n),i=n5(e,t,o),a=o5(e,t,n),c=o5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const w=x/b,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function Mx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const GI=Math.PI/9;function e1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Mx(e[a-n],e[a],e[a+n]),s>GI))break}return r}function r5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Mx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Zd(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(e1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(e1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...RC(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function s5(e,t,n=$p){const o=Zd(e),r=Zd(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,e1(a,c,-1,u),e1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=Zd(a),h=RC(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const i5=()=>!1;function zI(e,t=$p,n=!1,o=BC,r=i5,s=i5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!t5(c,a))&&i.push(a)}if(n){for(;i.length>2&&t5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return r5([d,...h,d],t,o,r,s)}return i.length<3?i:r5(i,t,o,r,s)}const VI=.12,a5=.14;function c5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function FC(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function JI(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function WI(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=JI(FC(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-a5,Math.min(a5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*VI}}}const je=.75,Ho=e=>{const t=G(e,0,1);return t*t*(3-2*t)};function Ba(){return te.boule+.75}function HI(e){return Math.max(0,(e-2*Ba()-1)/2)}function YI(e,t,n){let o=Math.max(5,Math.floor(t*te.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*te.largeur,r*te.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-te.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+je,xPente:Math.min(u-n,Math.max(n,e*te.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function l5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=t0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-te.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*te.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const XI=["rectangle","grille","voronoi","rond"];function KI(e,t=Be){const n=XI.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*ZI(e,t,n,o,r){if(o==="rond"){const i=AI(e,t,n,Ba(),Se,r);if(i)return{plan:l5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=wI(e,t,n,o,r,Ba(),Se);if(a)return{plan:l5(e,t,a),forme:a};yield}const s=YI(e,t,n);return{plan:s,forme:pI(s)}}let $C=null;function Kre(e){$C=e}function qf(e,t,n){return n>=e.xBouche?null:IC(e,n,t/2-e.demi,e.milieu-e.g)}function _f(e,t,n){return n>=e.xBouche?null:IC(e,n,t/2+e.demi,e.milieu+e.g)}function Of(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function IC(e,t,n,o){const r=Of(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Xc=e=>1<<e;function wx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function u5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of wx(e,s))e.ouvert[s]&Xc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ra(e,t){const n=e.cases[t];return[n.x,n.y]}function eq(e,t){return wx(e,t).filter(([,n])=>e.ouvert[t]&Xc(n)).length}function tq(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const C=t()<o?f.length-1:Math.floor(t()*f.length),P=f[C],S=wx(e,P).filter(([B])=>!u[B]);if(!S.length){f.splice(C,1);continue}const[T,R]=S[Math.floor(t()*S.length)];c[P]=c[P]|Xc(R),c[T]=c[T]|Xc(s[T].nb.indexOf(P)),u[T]=1,f.push(T)}const d=u5({cases:s,ouvert:c},i),h=Array.from({length:a},(C,P)=>P).filter(C=>C!==i&&eq({cases:s,ouvert:c},C)===1).sort((C,P)=>d[P]-d[C]),p=h[Math.floor(h.length*r)]??a-1,m=u5({cases:s,ouvert:c},p),g=kg(e.contour.map(C=>C.base),e.contour.map(C=>C.rebours)),[y,b,M,x]=t0(g),w={x0:y,y0:b,x1:M,y1:x},A=Cg(g,e.bouche);let L=e.cote;s.forEach((C,P)=>{C.poly.forEach((S,T)=>{if(!(c[P]&Xc(T)))return;const R=C.poly[(T+1)%C.poly.length];L=Math.min(L,Math.hypot(R[0]-S[0],R[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:HI(L),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:Km(s.map(C=>t0(C.fin??C.poly)),w,e.cote,0),seauxMurs:Km([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=sq(E,e.fixes,t),E.joints=nq(E.murs,g),e.grille||(E.contour=rq(e.contour,E.joints),E.enroule=Cg(kg(E.contour.map(C=>C.base),E.contour.map(C=>C.rebours)),e.bouche)),E.seauxMurs=Km(E.murs.map(C=>t0(C.base)),w,e.cote,2*Ba()+E.ploie),E}function nq(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=If(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function oq(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function qC(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function rq(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function sq(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ra(e,e.entree),[d,h]=Ra(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[w,A]=b[b.length-1],E=Math.hypot(M-u,x-f)<=Math.hypot(w-u,A-f)?b:[...b].reverse(),[C,P]=E[0],[S,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(C-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Xc(M))return;const x=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[x,w];m(y,b,x[0]<w[0]||x[0]===w[0]&&x[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Fa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*x+.2*T)},A=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=w(S);A.push([i+f*S+p*T,a+d*S+m*T])}return A}const L=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[R,B]=e[P];L.push(L[P-1]+Math.hypot(R-S,B-T))}const E=L[L.length-1];let C=1;for(let P=0;P<=s;P++){const S=P/s,T=S*E;for(;C<e.length-1&&L[C]<T;)C++;const[R,B]=e[C-1],[F,_]=e[C],$=Math.hypot(F-R,_-B)||1,z=P===s?1:(T-L[C-1])/$,O=w(S);A.push([R+(F-R)*z-(_-B)/$*O,B+(_-B)*z+(F-R)/$*O])}return A}function Uf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(G((e-te.mouDebut)/(1-te.mouDebut),0,1),1.2)}function _C(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=G(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function f5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=_C(e,t,s,i,a,c);u&&o(u)}}function OC(e){return Math.ceil(Rp(e)/4)}function iq(e,t,n,o,r){const s=Ba(),i=e.ploie,a=LC(e.seauxMurs,t.x,t.y);for(const c of e.contour)f5(t,s,Fa(c.base,c.graine,n,o,i,OC(c.base)),r);for(const c of a){const u=e.murs[c];f5(t,s,Fa(u.base,u.graine,n,o,i),r)}aq(e,t,s)}function aq(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=If(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=q0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function cq(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*te.elan)*(1-te.frottement),i.vy=(i.vy+o*te.elan)*(1-te.frottement);const a=Math.hypot(i.vx,i.vy);a>te.vMax&&(i.vx*=te.vMax/a,i.vy*=te.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,iq(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+te.rebond)*d*u,i.vy-=(1+te.rebond)*d*f)});return i}function da(e){return e.cote*.42}function lq(e,t,n){const[o,r]=Ra(e,e.sortie);return Math.hypot(t-o,n-r)<da(e)}function t1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Fa(u.base,u.graine,t,n,o,OC(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(qC(e,g[0],g[1])||Mx(p[p.length-2],g,m[1])<=BC)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=s5(s[f],s[u]);continue}const[y,b]=s5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function UC(e,t,n){return kg(t1(e,t,n),e.contour.map(o=>o.rebours))}function NC(e,t,n){const o=te.sortie,r=da(e);if(n<o.effaceFin){const[a,c]=Ra(e,e.sortie),u=G((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=G((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Ho((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=G((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=G((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=G((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Ip(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return uq(h)}function uq(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function fq(e,t,n){return t+n>=e.xGoulot}function dq(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Ho(Math.min(1,e/te.paniqueMonte))}return 0}function hq(e){return e.xEntree-Ba()+.5}function QC(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=qf(e,t,f+m),y=_f(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=G(s,d+i,Math.max(d+i,h-i));return[u,p]}function Ax(e,t){const n=e/(te.arriveeMax-te.freinage/2);return Math.max(.5,t,n)}function Cx(e,t){const n=Math.max(.5,t),o=n*te.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Nf(e){const t=1-l.dlS/bl(e);return G((t-.45)/.5,0,1)}function jC(e,t){return Ho((e-.1-.6*t)/.3)}function pq(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,hn=null,Xa(),Pp()}let hn=null;function mq(){const e=l.width,t=l.height;if(hn&&(hn.W!==e||hn.H!==t)&&(hn=null),!hn){const n=Ph("formeDedale"),o=$C??KI(l.dlForme,n),r=Ph("dedale");hn={W:e,H:t,forme:o,rng:r,essais:ZI(e,t,GC(te.cases),o,r),trace:null}}if(!hn.trace){const n=hn.essais.next();return n.done&&(hn.trace=n.value),!1}return!0}function GC(e){return e[Math.min(l.dlCompte,e.length-1)]}function gq(){const e=mq(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<te.blanc||!e||!hn?.trace)return;const{plan:o,forme:r}=hn.trace;l.dlForme=hn.forme,l.dlPlan=o,l.dlLab=tq(r,hn.rng),hn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=bl(o),l.dlXG=-je,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(GC(te.chrono)*60),l.dlChrono=l.dlChronoMax,BI(o)}function bl(e){return l.width+je-e.xPente+Of(e)+10}function Qf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,RI(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Lf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=p6,l.invulnTimer=90)}function yq(e){(l.dlBoule>0||bq(l.dlS,Ax(bl(e),l.currentSpeed))<=te.mue+te.roulade||fq(e,l.birdX-l.dlS,Se))&&zC()}function bq(e,t){let n=0;for(;e>0&&n<1e4;)e=Cx(e,t),n++;return n}function zC(){const e=l.dlBoule+1/te.mue;l.dlBoule=e>1-1e-9?1:e}function xq(){return Se+(Ba()-Se)*l.dlBoule}function vq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:qf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:_f(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function Mq(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*te.elan)*(1-te.frottement),c.vy=(c.vy+i*te.elan)*(1-te.frottement);const u=Math.hypot(c.vx,c.vy);u>te.vMax&&(c.vx*=te.vMax/u,c.vy*=te.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+te.rebond)*p*d,c.vy-=(1+te.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,w]of vq(e,t,n,o,c.x,a)){const A=_C(c,a,b,M,x,w);A&&f(A)}const[h,p]=QC(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function wq(e,t,n,o){const r=l.birdX,s=l.birdY;yq(e);const i=xq();if(l.dlBoule>0){const a=o>1?1/o:1,c=Mq(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Ip(l.dlRot,c.x-r,c.y-s,te.boule);return}if(o>.001){const a=ri*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=QC(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function Aq(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!Hb(l)&&(l.dlTimer--,l.dlTimer<=0&&pq());return}if(l.dlPeurT++,l.dlPhase==="calme"){gq();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Qf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Cx(l.dlS,Ax(bl(o),l.currentSpeed));const i=1-l.dlS/bl(o);l.dlXG=-je+(hq(o)+je)*i,wq(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/te.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){zC(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=cq(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,Uf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Ip(l.dlRot,u.x-a,u.y-c,te.boule),lq(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*te.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ra(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Ho((s/te.porte-.05)/.4),s>=te.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,Eq(r));return}if(l.dlPhase==="teleporte"){Sq(r,s);return}Cq(s)}function Cq(e){const t=sr;if(e===t.detache&&(ix()||(l.lives--,l.lives>0&&l.coups++),LR(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){kx(e),e>=t.finPartie&&(l.lives=0,as(),Qf(!1),Bi.onDeath());return}e>=t.detache&&!ee()&&l.porteur?kq(e):Lq(e)}function kq(e){const t=sr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)w8(n,o,r);if(e<t.accroche){kx(e);return}const[s,i]=wR(n,o,r);e>t.accroche&&(l.dlRot=Ip(l.dlRot,s-l.birdX,i-l.birdY,te.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+te.boule*3?0:1,e>=Js.mue&&(l.dlBoule=Math.max(0,1-(e-Js.mue)/t.formation)),e>=Js.mueFin&&(l.lookX=0,l.lookY=-1),e>=Js.vol&&Qf(!0)}function Lq(e){const t=sr.repli;if(e<t.remonte){kx(e);return}l.dlEchelle=1,vp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Qf(!0)}function kx(e){e<=te.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+te.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function Eq(e){const t=Uf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...t1(e,t,n).map((r,s)=>c5(r,e.contour[s].chute)),...e.murs.map(r=>c5(Fa(r.base,r.graine,t,n,o,10),r.graine))]}function Sq(e,t){const n=te.sortie,o=NC(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+je+.5}:null;for(const a of l.dlDebris)WI(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=da(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=G((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Ip(l.dlRot,c-l.birdX,0,te.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-G(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Qf(!0)}const qp=-1,VC=-2,d5=new WeakMap;function vi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function Pq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const kd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function Tq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=If(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Dq(e,t){const n=t[0],o=t[t.length-1],r=Pq(t);for(const a of LC(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(kd(u,n)&&kd(f,o)||kd(u,o)&&kd(f,n))return a}let s=VC,i=.05;return e.contour.forEach((a,c)=>{const u=Tq(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function Bq(e,t){const n=Rp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function JC(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=vi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function WC(e,t,n,o){const r=JC(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function HC(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function YC(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function h5(e,t,n){const o=vi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const Rq=.7;function p5(e,t,n){const o=vi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>Rq*Math.abs(i-r)}function jf(e){const t=d5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Rp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?qp:Dq(e,vi(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],x)=>{const[w,A]=p[(x+1)%p.length];m+=b*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=t0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=WC(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:Bq(vi(u,h[1].k),1.5),yc:h[1].y})}),d5.set(e,a),a}function Gf(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-te.effondre):0}function m5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return Nf(e)>0;case"jeu":case"porte":return!0;case"effondre":return Gf()===0;default:return!1}}function _p(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Ho(Nf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Ho(Gf()/(bn.retombee*60));default:return 0}}function Fq(){const e=l.dlLab,t=_p();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=jf(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||q0(u,f-n,d)||q0(u,f-n,d-h))}}const Ld=0,Pg=1,Du=2,Kc=3,tr=bn.gouttes*2,$q=169,g5=1.2,Iq=.035;function XC(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const KC=(()=>{const e=XC(53);return Array.from({length:tr},()=>({l:4+e()*5,v:e()}))})();function qq(){return{lab:null,alea:XC(4321),x:new Float32Array(tr),y:new Float32Array(tr),al:new Float32Array(tr),mode:new Uint8Array(tr).fill(Kc),dir:new Int8Array(tr),cible:new Float32Array(tr),ici:new Int16Array(tr),bord:new Int16Array(tr)}}function ZC(e){return Math.min(tr,Math.round(bn.gouttes*e.cases.length/$q))}function ek(e,t,n,o){return Fa(e.base,e.graine,t,n,o,e.n)}function tk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=ek(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const w=b+(x-b)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:HC(h,t)}function nk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(h5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==qp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return h5(f,p,d)?{i:u,k:p,passe:!0}:null}function _q(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(p5(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=nk(e,t,y.i,y.k,g);if(!x)return null;const w=e.cases[x.i];if(p5(w,x.k,g))return null;x.passe&&b++;const A=t.bords[x.i]?.[x.k];if(A===qp)return{d:b,ligne:vi(w,x.k)};if(A===VC)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=Oq(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const y5=1.5;function Oq(e,t){const[n,o]=YC(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-y5){a=d;continue}a=f===h?u:u+(d-u)*(i-y5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function b5(e){e.lab=null,e.mode.fill(Kc),e.al.fill(0)}function Uq(e){const t=l.dlLab;if(!t){e.lab&&b5(e);return}e.lab!==t&&(b5(e),e.lab=t);const n=_p(),o=Gf()>0,r=jf(t),{cases:s}=t,i=ZC(t),a=Uf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>tk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+KC[p].v*.8)*bn.chute;if(m===Kc){if(n<=0||o||e.alea()>Iq)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],w=r.droite[M]-x,A=Math.min(3,w/4),L=x+A+e.alea()*(w-2*A),E=JC(s[M],L)[0];if(!E)continue;const C=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=L,e.y[p]=(C>=0?h(C,L,E.y):E.y)+2,e.mode[p]=Ld,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Kc:Ld;continue}if(m===Ld){const M=e.x[p];let x=e.y[p]+y;const w=WC(s[b],M,e.y[p],f)?.[1];if(!w)e.mode[p]=Du;else{const A=r.bords[b]?.[w.k];if(A>=0){const L=h(A,M,w.y)-g5;if(x>=L){x=L;const E=_q(t,r,b,w.k,e.alea);E?(e.mode[p]=Pg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=Du}}else x>=w.y&&(A===qp?e.ici[p]=s[b].nb[w.k]:e.mode[p]=Du)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Pg){const M=e.dir[p],x=e.x[p]+M*bn.glisse;let w=b,A=e.bord[p],L=!1;for(let E=0;E<32;E++){const[C,P]=YC(vi(s[w],A));if(M<0?x>=C:x<P)break;const S=nk(t,r,w,A,M);if(!S){L=!0;break}w=S.i,A=S.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=x,L)e.mode[p]=Du;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,x,HC(vi(s[w],A),x))-g5);const C=e.cible[p];(M>0?x>=C:x<=C)&&(e.mode[p]=Ld)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Kc)}}}function Nq(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?Nf(e):1,s:t?l.dlS:0,tau:Gf(),mol:Uf(),q:l.dlJeuT,reduit:ee()}}const x5=14;function Qq(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Rp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function jq(e,t){const n=jf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:jC(t.f,a.rang);d>.001&&i.push(Qq(a.base,d));continue}const c=ek(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=x5*(1-Math.exp(-u/x5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const ok=5;function Gq(e,t,n,o){const r=jf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:tk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+bn.respire*.35*Math.sin(n*.021+i*1.7),p=bn.brumeHaut*e.cote*h*(1-o/ok),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function zq(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[UC(e,t.mol,t.q)]}const wn=16,Zm=8,e2=4;let Rr=null;function Vq(e,t){if(!Rr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Rr={c:n,x:o}}return(Rr.c.width!==e||Rr.c.height!==t)&&(Rr.c.width=e,Rr.c.height=t),Rr.x}function mu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function Jq(e,t){const n=l.dlLab,o=l.dlPlan,r=_p();if(!n||!o||r<=.001)return;const s=jf(n),i=Nq(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?UC(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:zq(n,i))mu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?Ho(c/(bn.retombee*60)):0,M=u?1:1+(bn.resserre-1)*(1-r),x=bn.portee*n.cote*(a?M:1)*(1+1.2*b),w=a?.35+.65*r:1-b,A=2/bn.flou,L=Math.ceil((h+2*wn)*A),E=Math.ceil((p+2*wn)*A),C=Vq(L,E);if(!C||!Rr)return;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.globalAlpha=1,C.clearRect(0,0,L,E),C.setTransform(A,0,0,A,(wn-f)*A,(wn-d)*A);const P=s.droit||c>0?null:y??n.tour;P&&(C.save(),mu(C,[P]),C.clip()),C.strokeStyle="#000",C.fillStyle="#000",C.lineCap="butt",C.lineJoin="round";const{couches:S,debout:T}=jq(n,i);for(let B=0;B<Zm;B++){const F=(B+1)*x/Zm;C.globalAlpha=.04+.42*(1-B/Zm),C.lineWidth=F,mu(C,S,0,F/2),C.stroke()}for(let B=0;B<e2;B++){const F=(B+1)*x*.5/e2;C.globalAlpha=(.06+.5*(1-B/e2))*bn.debout,C.lineWidth=F,mu(C,T,-F/2,0),C.stroke()}for(let B=0;B<ok;B++)C.globalAlpha=bn.brume*.24*(a?r:1),mu(C,Gq(n,i,t.image,B)),C.fill();P&&C.restore();const R=C.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,F)=>R.addColorStop(F/Math.max(1,t.teintes.length-1),B)),C.globalCompositeOperation="source-in",C.globalAlpha=1,C.fillStyle=R,C.fillRect(f-wn,d-wn,h+2*wn,p+2*wn),e.globalAlpha=w,e.drawImage(Rr.c,0,0,(h+2*wn)*A,(p+2*wn)*A,m+f-wn+i.s,g+d-wn,h+2*wn,p+2*wn),e.globalAlpha=1}function Wq(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Gf()>0?1:_p();if(a<=0)return;const c=ZC(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Kc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=KC[p].l;e.moveTo(g,y),t.mode[p]===Pg?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===Du?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(bn.encreGouttes*a*d/f),e.stroke())}}const t2=2026,Hq=7e3,Yq=2200,Ed=1500,v5=10,Zc=.4,Xq=2,Kq=8e6;function Zq(e,t,n){return n*Zc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function e_(e,t,n){const o=e*2*t*(1+2*Zc),r=Math.min(Xq,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(Kq/o)):r}function*t_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Zc),i=e_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=Yr(t2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=bt.fond,c.fillRect(0,0,r,s);const d=(b,M,x,w,A)=>{for(const L of[0,-s,s])if(!(L&&(M+L+x<=0||M+L-x>=s)))for(const E of[-r,0,r]){const C=c.createRadialGradient(b+E,M+L,0,b+E,M+L,x);C.addColorStop(0,`rgba(${w},${A})`),C.addColorStop(1,`rgba(${w},0)`),c.fillStyle=C,c.fillRect(b+E-x,M+L-x,2*x,2*x)}},h=b=>Zq(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?bt.nebuleuses[0]:bt.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?bt.lueurs[0]:bt.lueurs[1],.07),b%v5===v5-1&&(yield)}for(let b=0;b<Hq;b++){const M=u()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?bt.etoiles[0]:bt.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,x,u()<.94?.8:1.5,u()<.94?.8:1.5),b%Ed===Ed-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,bt.poussiere,.5)}yield;for(let b=0;b<Yq;b++){c.fillStyle=`rgba(${bt.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%Ed===Ed-1&&(yield)}const p=r*.3,m=n*Zc+n*.22,g=n*.07;n_(c,r,s,{x:p,y:m,r:g},Yr(t2+1)),yield,o_(c,p,m,g,i,Yr(t2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Zc,densite:i}:null}function n_(e,t,n,o,r){const s=bt.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?bt.etoiles[0]:bt.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function o_(e,t,n,o,r,s){const i=bt.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=bt.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=bt.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[w,A,L]of i.mers){const E=h.createRadialGradient(w*o,A*o,0,w*o,A*o,L*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((w-L)*o,(A-L)*o,2*L*o,2*L*o)}for(let w=0;w<i.crateres;w++){const A=s()*a,L=Math.sqrt(s())*.9,E=Math.cos(A)*L*o,C=Math.sin(A)*L*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,C,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,C,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,C,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=w=>{const A=e.globalAlpha;e.globalAlpha=A*w,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=A};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let w=0;w<x;w++){const A=i.terminateur+i.flou*(w/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),A>=0?M.ellipse(0,0,Math.max(.001,A*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-A*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Fr=bt.filantes;function r_(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Fr.periode),r=Math.max(0,Fr.periode-Fr.duree),s=o*Fr.periode+et(8,o,0,0)*r,i=(e-s)/Fr.duree;if(i<0||i>1)return null;const a=et(8,o,1,0)<.5?-1:1,c=.25+et(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Fr.course*t,h=a>0?t*(.08+et(8,o,3,0)*.55):t*(.37+et(8,o,3,0)*.55),p=n*(.06+et(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=Fr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function s_(e,t,n,o,r,s){const i=r_(t,r,s);if(!i||i.eclat<=.01)return;const a=bt.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Fr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Fr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Tg=375,i_=(e,t,n)=>e+(t-e)*n,a_=(e,t)=>(e%t+t)%t,n1=4;function rk(){return{debut:Ge,fin:mr()}}const c_=Array.from({length:n1},rk);function Lx(e){return c_[e]??rk()}function l_(e,t){const{debut:n,fin:o}=Lx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function u_(e,t){return t>=Lx(e).fin}function sk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function f_(e,t,n,o,r){return r.vit[e]*(n.d0+sk(o,t))/n.s0}function d_(e,t,n){const o=e.cretes[t],r=a_(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return i_(o[s],o[s+1],r-s)}function h_(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Kl(e){const t=e.y+e.h*j.horizon,n=e.y+e.h*j.bas,o=j.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-j.boule),zb:o}}function n2(e,t){const n=(t-e.za)/j.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function p_(e,t){const n=j.longueur,o=Math.floor((e+j.proche)/n-1)+1,r=Math.ceil((e+j.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+j.profondeur,d=U6({avance:e}),h=H2(u,d),p=$h(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=x=>x*n+n/2-j.entree,y=x=>pr.courbe*(H2(u,g(x))-h),b=x=>pr.courbe*($h(u,g(x))-p),M=x=>x-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-b(m)*(f-m*n);for(let x=m+1;x<=r+1;x++)s[M(x)]=s[M(x-1)]+y(x-1)*n,i[M(x)]=i[M(x-1)]+b(x-1)*n;for(let x=m-1;x>=o;x--)s[M(x)]=s[M(x+1)]-y(x)*n,i[M(x)]=i[M(x+1)]-b(x)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(j.proche,f),h=Math.min(j.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/j.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function m_(e,t){const n=U6(e),o=-(H2(e.table,n)/(Math.PI/2)*t.w*pr.glisse),r=$h(e.table,n)/(Math.PI/4)*t.h*pr.leve*pr.glisse,s=Zc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Op(e){return e.sortie<0?0:Math.min(1,e.sortie*N/be.blanc)}function ik(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*N:0,r=GD(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*j.boule/t.zb}}function g_(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*N):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const pt=(e,t)=>`rgba(${e.join(",")},${t})`,M5=4,w5=.03,gu=3,y_=.012,Bu=(e,t)=>(e%t+t)%t,cs=10.5,Ex=1.6,ak=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Sx=ak(V),Ji=ak(Ne),b_=Sx.map((e,t)=>Math.round(e+(Ji[t]-e)*.42)),x_=Sx.map((e,t)=>Math.round(e+(Ji[t]-e)*.21));function ck(e,t,n,o,r){const s=ee(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-tn.ecrase,1+tn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(V);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,pt(b_,.85*tn.volume)),u.addColorStop(.45,pt(x_,.5*tn.volume)),u.addColorStop(1,pt(Sx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?gD(r.balle,r.w,N*tn.flou*y):r.balle,M=tn.couture.force*(y?.4:1)/(f>1?1.25:1);bD(b,o).forEach((x,w)=>{if(x.length){e.lineWidth=tn.couture.large*o*[.55,.8,1][w],e.strokeStyle=pt(Ji,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<x.length;A+=4)e.moveTo(x[A],x[A+1]),e.lineTo(x[A+2],x[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,pt(j.sombre,0)),u.addColorStop(1,pt(j.sombre,.85*tn.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,pt(j.lumiere,.55*tn.verre)),u.addColorStop(1,pt(j.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,pt(Ji,.35*tn.reflet)),u.addColorStop(1,pt(Ji,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,pt(Ji,.9*tn.reflet)),u.addColorStop(1,pt(Ji,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Ex,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function v_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=E6(e.roulis),s=O6(e)%1*j.longueur/e.vitesse,i=Math.max(0,1-9*s),a=tn.cahots*t*Math.sin(Math.PI*i),c=tn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function M_(e,t,n){return new DOMMatrix().translateSelf(t.x+Bu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function w_(e,t,n,o=Ne){const r=Op(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function Dg(e,t,n,o){const r=Kl(n),{cx:s,cy:i,f:a}=r,c=j.cases,u=j.longueur,f=Math.PI*2/c,d=o?.rogne??n,h=j.paroi,p=h.lignes;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const m=(w,A,L,E=1)=>s+a*(E*Math.cos(w)+L)/A,g=(w,A,L,E=1)=>i-a*(E*Math.sin(w)+L)/A,y=[];for(const w of p_(t.avance,t)){const{k:A,z0:L,z1:E,fondu:C}=w;if(o&&a/E>o.rayonMax)continue;const[P,S]=n2(w,L),[T,R]=n2(w,E),B=ca(t,A),F=ca(t,A-1),_=I=>!!B&&B.trous[Bu(I,c)]===1,$=I=>!!F&&F.trous[Bu(I,c)]===1,z=I=>{const q=I*f+t.tour,J=q+f;e.moveTo(m(q,L,P),g(q,L,S)),e.lineTo(m(J,L,P),g(J,L,S)),e.lineTo(m(J,E,T),g(J,E,R)),e.lineTo(m(q,E,T),g(q,E,R)),e.closePath()};e.beginPath();for(let I=0;I<c;I++)_(I)||z(I);e.fillStyle=pt(j.verre,j.voile*h.voile*C),e.fill();const O=Math.pow(Math.max(0,1-L/j.loin),p.fuite)*C;if(O>.01){const I=J=>{e.beginPath();for(let K=0;K<p.n;K++){const re=t.tour+(K+.5)*Math.PI*2/p.n+J;_(Math.floor(Bu(re-t.tour,Math.PI*2)/f))||(e.moveTo(m(re,L,P),g(re,L,S)),e.lineTo(m(re,E,T),g(re,E,R)))}},q=Math.max(p.fine,Math.min(p.epaisse,p.largeur/L));I(0),e.lineWidth=q,e.strokeStyle=pt(j.clair,p.force*O),e.stroke(),I(p.filet.ecart),e.lineWidth=Math.max(p.fine*.7,q*p.filet.largeur),e.strokeStyle=pt(j.clair,p.filet.force*O),e.stroke()}const W=A*u-t.avance,H=(L+E)/2;if(B?.givre&&W>j.proche&&H<j.givre){const I=Math.min(1,(j.givre-H)/2)*C,q=1/W,J=1/(W+u),K=(w.xb-w.xa)/u,re=(w.yb-w.ya)/u,ye=w.xa-K*w.za,ke=w.ya-re*w.za,Ie=(we,ks)=>s+a*K+a*(Math.cos(we*f+t.tour)+ye)*(q+(J-q)*ks),Ct=(we,ks)=>i-a*re-a*(Math.sin(we*f+t.tour)+ke)*(q+(J-q)*ks),{pointes:de,cristaux:Ot}=B.givre;e.beginPath();for(let we=0;we+5<de.length;we+=6)e.moveTo(Ie(de[we],de[we+1]),Ct(de[we],de[we+1])),e.lineTo(Ie(de[we+2],de[we+3]),Ct(de[we+2],de[we+3])),e.lineTo(Ie(de[we+4],de[we+5]),Ct(de[we+4],de[we+5])),e.closePath();e.fillStyle=pt(j.pointe,.18*I),e.fill(),e.lineWidth=.8,e.strokeStyle=pt(j.pointeTrait,.6*I),e.stroke(),e.beginPath();for(let we=0;we+3<Ot.length;we+=4)e.moveTo(Ie(Ot[we],Ot[we+1]),Ct(Ot[we],Ot[we+1])),e.lineTo(Ie(Ot[we+2],Ot[we+3]),Ct(Ot[we+2],Ot[we+3]));if(e.strokeStyle=pt(j.cristal,.85*I),e.stroke(),H>.5){const[we,ks]=n2(w,H);for(let Tr=0;Tr<c;Tr++)_(Tr)&&y.push([A,Tr,H,we,ks])}}const oe=Bu(A,h.joint)===0,ue=I=>{e.beginPath();for(let q=0;q<c;q++){const J=q*f+t.tour;!I&&_(q)!==_(q-1)&&(e.moveTo(m(J,L,P),g(J,L,S)),e.lineTo(m(J,E,T),g(J,E,R))),(I?!(_(q)&&$(q)):_(q)!==$(q))&&(e.moveTo(m(J,L,P),g(J,L,S)),e.lineTo(m(J+f,L,P),g(J+f,L,S)))}},Le=Math.max(.3,Math.min(2.4,1.4/L));for(const I of oe?[!1,!0]:[!1]){const q=I?h.jointForce:1;ue(I),e.lineWidth=(I?Le*.6:Le)+1.4,e.strokeStyle=pt(j.clair,j.lisere*q*C),e.stroke(),e.lineWidth=I?Le*.6:Le,e.strokeStyle=pt(j.sombre,.95*q*C),e.stroke()}}if(y.length&&!ee()){const w=t.age*N,A=Array.from({length:M5*gu},()=>[]);let L=0,E=0;const C=(S,T,R,B)=>{const F=Math.max(j.proche,T);B.push(m(S,F,L,R),g(S,F,E,R))};for(const[S,T,R,B,F]of y){L=B,E=F;const _=(T+.5)*f+t.tour,$=Math.pow(Math.max(0,1-R/j.loin),1.2)*.45*j.brume;for(let z=0;z<j.filets;z++){const O=qr(S,T,20,z),W=qr(S,T,21,z),H=qr(S,T,22,z),oe=(w*.42+z/j.filets+H)%1,ue=.42*Math.sin(Math.PI*oe)*$*Math.min(1,R/3);if(ue<y_)continue;const Le=Math.max(.8,Math.min(3.5,5/R))*(.6+W),I=[];for(const K of[Math.max(0,oe-.05),oe])if(K<.72){const re=Mt(K/.72);C(_+(O-.5)*f*5*(1-re),R+(W*1.6-.3)*u*5*(1-re),.97,I)}else{const re=(K-.72)/.28;C(_+(H-.5)*f*.8*re,R+(H-.5)*u*re,1+re*.9,I)}if(Math.hypot(I[2]-I[0],I[3]-I[1])<1)continue;const q=Math.min(M5-1,Math.floor(ue/w5)),J=Math.min(gu-1,Math.floor(Le/1.4));A[q*gu+J].push(...I)}}e.lineCap="round",e.strokeStyle=pt(j.brumeTeinte,1);const P=e.globalAlpha;A.forEach((S,T)=>{if(S.length){e.globalAlpha=P*(Math.floor(T/gu)+.5)*w5,e.lineWidth=(T%gu+.5)*1.4,e.beginPath();for(let R=0;R+3<S.length;R+=4)e.moveTo(S[R],S[R+1]),e.lineTo(S[R+2],S[R+3]);e.stroke()}}),e.globalAlpha=P,e.lineCap="butt"}const b=ik(t,r),M=g_(t,ee()),x=e.globalAlpha;if(e.globalAlpha=x*M,M>0&&(o?.zephyr??!0)){const w=ee(),A=v_(t,b.r,w||t.chute>=0||t.sortie>=0),L=b.x+A.x,E=b.y+A.y,C=()=>ck(e,L,E,b.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:zD(t),contact:E6(t.roulis),lisere:t.eclair>0?pp:Ne});o?.balle?o.balle(e,L,E,b.r,C):C()}e.globalAlpha=x,e.restore()}const _0=Math.PI*2,lk=(e,t,n)=>Math.max(t,Math.min(n,e)),Bg=e=>{const t=lk(e,0,1);return t*t*(3-2*t)};function A_(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function uk(e,t,n,o=!1){const r=Kl(n);return _F(o?Math.min(e,Z8):e,t,{x:r.cx,y:r.cy})}function C_(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Kl(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?m_(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-wr)*N*j.derive,d=o?-1:Math.max(0,e.gcT-wr)*N;return{...a,couvre:!0,papier:c?Op(c):0,decal:{x:f+u.x,y:u.y},ciel:d}}case"retour":return a;default:{const c=Wo(e.gcT),u=uk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-Bg((u.r-.85*d)/(.25*d)))*oC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Df(t,i),couvre:f>=1||u.r>0&&A_(u,t),fondu:f,anneau:Math.min(1,ul.anneau*h*(1+r)),largeur:Lt.point.contour*t.h/Z.ecranRef,fil:ul.fil*(1-Bg(c.entree/.6))}}}}function fk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=ul.pluie;return Bg((e.gcT*N-t)/(n-t))}case"retour":return d$(Math.max(0,e.gcRetour)*N);default:return 1}}function Px(e=l){return e.gcPhase!=="none"}const yu=3;function k_(e=l,t=null){const n=o=>Math.round(lk(o,0,1)*8)*yu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*yu]:u_(n1-1,e.gcT)?[3*yu]:[];case"tube":case"choix":return[yu,n(e.gcTube?Op(e.gcTube):0)];case"retour":return[2*yu,n(uC(Math.max(0,e.gcRetour)*N))];default:return[]}}const dk=[1024,512,256,128,64];let yr=null,Ru=null,o1="",xl=[],eh="",wc=null;function Tx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(M_(e,{x:0,y:0},r)))}function*L_(e,t,n){const o=[];let r=null;for(const s of dk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Tx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,_0),a.fill(),r=i,o.unshift(i),yield}hk(xl),xl=o}function hk(e){for(const t of e)t.width=0}function E_(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==o1&&(o1=r,eh="",wc=null,Ru=t_(e,t.w,t.h,o)),Ru){const a=Ru.next();a.done&&(yr=a.value,Ru=null);return}if(!yr||!n.sphere)return;const s=Df(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==eh&&(eh=i,wc=L_(yr,n.fond,s)),wc&&wc.next().done&&(wc=null)}function S_(){yr=null,Ru=null,o1="",hk(xl),xl=[],eh="",wc=null}function P_(e,t,n,o,r=0){if(l.gcPhase==="none")return o1&&S_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=C_(l,s,i,ee(),r);return a&&E_(e,s,a),a}function pk(e,t,n,o,r,s,i,a){yr?(Tx(yr,n,o,t.fond,t.decal),e.fillStyle=yr.motif):e.fillStyle=bt.fond,e.fillRect(r,s,i,a)}function T_(e,t,n){e.fillStyle=bt.fond,e.fillRect(0,0,t,n)}function D_(e,t,n,o){if(t.papier<1){const r=t.sphere;pk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&s_(e,t.ciel,0,0,n,o)}mk(e,t,n,o)}function B_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=xl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=dk[0]&&!xl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,_0),yr&&!c?(Tx(yr,s,t.echelle,t.fond,t.decal),e.fillStyle=yr.motif):e.fillStyle=bt.fond,e.fill()}if(t.anneau>.004&&R_(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+ul.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,_0),e.lineWidth=ul.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,pk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function R_(e,t,n,o){const[r,s,i]=ul.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,_0),e.arc(t.x,t.y,t.r,0,_0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function mk(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ne,e.fillRect(0,0,n,o),e.globalAlpha=r}const A5=Math.PI*2,th=(e,t,n)=>Math.max(t,Math.min(n,e)),C5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Ac=(e,t=1)=>`rgba(${Math.round(th(e[0],0,255))},${Math.round(th(e[1],0,255))},${Math.round(th(e[2],0,255))},${t})`,on=4,o2=3;function F_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=A5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+A5*dx(e,c,31,7))}),r*ge.monts.ondulation*o}function $_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-on;f<=t+on;f+=on){const d=f+o.dec;c.push(o.crete(d)+F_(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-on,n+20),c.forEach((h,p)=>e.lineTo(-on+p*on,h+f)),d&&(e.lineTo(t+on,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ge.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<o2;h++){const p=1-(h+1)/o2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(o2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ge.monts.perleLarg*s,d=ge.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Ac(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ge.monts.granulation>0&&(e.globalAlpha=ge.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function I_(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=uC(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=Ac(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=Vh(o,n),d=ge.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const L=[];for(let E=-on;E<=t+on;E+=on)L.push(f.y+t$(E,u)+A);return L},g=(A,L)=>{if(e.beginPath(),A.forEach((E,C)=>e.lineTo(-on+C*on,E)),L)for(let E=L.length-1;E>=0;E--)e.lineTo(-on+E*on,L[E]);else e.lineTo(t+on,n+2),e.lineTo(-on,n+2);e.closePath()},y=C5(r,s,th(f.y/n,0,1)),b=C5(y,i,-.6),M=m(-h),x=e.createLinearGradient(0,f.y-h-p,0,f.y-h);x.addColorStop(0,Ac(b,0)),x.addColorStop(1,Ac(b,1)),e.fillStyle=x,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=Ac(b),g(M,w),e.fill(),e.fillStyle=Ac(i),g(w,null),e.fill()}const k5=Math.PI*2,q_=(e,t,n)=>Math.max(t,Math.min(n,e)),lc=e=>{const t=q_(e,0,1);return t*t*(3-2*t)},Sd=Z.montee+Z.effondrement+Z.entree;function __(e,t=!1){const n=ht(e)*N,o=Z.montee,r=Wo(e).montee,s=IF(e),i=n>=0&&n<Sd,a=1-lc((n-cc.b)/Math.max(.05,Sd-cc.b)),c=lc((n-o)/Math.max(.1,cc.milieu-o)),u=(.25*lc((r-.3)/.7)+.75*c)*a,f=i?mt.noircit*(1-oC(e)):0,d=i?mt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,mt.ondule/3),p=Sd-mt.tourDuree,m=(n-p)/mt.tourDuree,g=m>0&&m<1&&mt.tours>0,y=Z.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:mt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:mt.allonge*lc((n-(cc.milieu-y))/y)*(1-lc((n-cc.milieu)/Math.max(.1,Sd-cc.milieu))),angle:g?mt.tours*k5*lc(m):0,vit:g?mt.tours*k5*6*m*(1-m)/mt.tourDuree:0}}function O_(e,t,n,o,r=mt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function U_(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function N_(){return{x:0,y:0,w:U.largeur,h:U.hauteur}}function Q_(){return{x:U.origine.x,y:U.origine.y,w:l.width,h:l.height}}function Zl(e=l.gcT,t=ee()){const n=U.origine,o=`${e}|${+t}|${U.largeur}|${U.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=bu.get(o);if(r)return r;const s=uk(e,N_(),Q_(),t);return bu.size>=j_&&bu.delete(bu.keys().next().value),bu.set(o,s),s}const j_=8,bu=new Map;function vl(e=l.gcT,t=ee()){const n=Zl(e,t);return{x:n.x-U.origine.x,y:n.y-U.origine.y,r:n.r}}const G_=2;function Up(){return{x:-U.origine.x,y:-U.origine.y,w:U.largeur,h:U.hauteur}}function gk(){const e=Kl({x:0,y:0,w:l.width,h:l.height});return Df(Up(),{x:e.cx,y:e.cy})}function Dx(e=ee()){return{sphere:t=>vl(t,e),rFin:gk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function z_(){const e=U.origine;return`${U.largeur}|${U.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const V_=Math.PI*2,uc=bt.fondRgb.join(","),J_=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Bx(e=l,t=ee()){if(!J_(e))return null;const n=__(e.gcT,t),o=O8(),r=Math.max(0,Math.min(1,(n.t-Z.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const r1={copie:0,pose:0,appels:0};function Np(e,t,n){r1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),r1.appels++}const L5=new WeakMap;function yk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=L5.get(t);n||(n=document.createElement("canvas"),L5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),r1.copie+=n.width*n.height,n):null}function bk(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const xk=()=>(U.hauteur||375)/Z.ecranRef;function vk(e,t,n,o,r,s,i){const a=xk();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=yk(e);if(!c)return;const u=c.height/n,f=U.hauteur||n,d=s.ondule*a,h=O_(f,o.y+r,d,s.t,d<mt.onduleFine?mt.bandes/2:mt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),bk(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),Np(e.canvas,c.width,M))}e.restore()}const E5=new WeakMap;function Mk(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=E5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},E5.set(s,i));const a=Math.max(1,Math.round(s.width*mt.traineReduite)),c=Math.max(1,Math.round(s.height*mt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),bk(u,o.x,o.y,-r.vit*.025,1+r.allonge/mt.echos),u.globalAlpha=.24*(1-1/(mt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=mt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),r1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Np(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function S5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function W_(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=xk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${uc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${uc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${uc},0)`),e.fillStyle=a,S5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${uc},${i})`),c.addColorStop(.6,`rgba(${uc},${.6*i})`),c.addColorStop(1,`rgba(${uc},0)`),e.fillStyle=c,S5(e,t,n,o,a)}}function H_(e,t,n,o,r){!o||!r||o.r<=0||(vk(e,t,n,o,0,r,!1),Mk(e,t,n,o,r))}function Y_(e,t,n){const o=Bx();if(!o||!O8().surLeVol)return;const r=Zl();if(r.r<=0)return;const s=U.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,vk(e,t,n,i,s.y,o,!0),Mk(e,t,n,i,o),e.restore()}let Fu=!1;function X_(){return Fu}function K_(e=document.body){const t=Bx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-V_*mt.tours)<1e-4){Fu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Fu=!1);return}const o=Zl(),r=U.largeur,s=U.hauteur,i=U_(n,o.x,o.y,r,s);Fu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Fu=!0}let Rg=null,nh=null;function P5(){Rg=null,nh=null}const Z_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eO(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return nh&&P5(),null;const s=l.gcDefile;nh!==s&&(P5(),nh=s);const i=l.gcT,a=n();Rg??={d0:t-sk(s,i),s0:e/Tg};const c=Rg,u=e/Tg,f=Array.from({length:n1},(h,p)=>f_(p,i,c,s,a)*u),d=i>=Lx(n1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-Z_(l_(p,i)):1)}}const tO="nom-juste",ls=1200,$a=1e3,wk=Math.round(_e.de*Kn),Ak=Math.round(Lt.duree*Kn)-wk,Ns=[0,1,2].map(e=>Lt.calme+e*(Lt.onde.fin+Lt.entre)-(e===2?Lt.point.monte:0));function Ck(e){for(let t=0;t<Ns.length-1;t++)if(e<Ns[t]+Lt.onde.fin)return Ns[t];return Ns[Ns.length-1]}function nO(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*N;return t-Ck(t)}const T5=Math.atan(Math.PI)/Math.PI,oO=1/(Math.sin(Math.PI*T5)*Math.exp(-T5));function rO(e,t,n){const o=Lt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function oh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Lt.onde.queue||t<=0)return 0;const o=e.creux*oO*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function sO(e,t,n=Lt.onde.couture){const o=[],r=Math.max(0,e.R-Lt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=oh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=oh(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=oh(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const n0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Ns[1]+Lt.onde.fin;function iO(e,t=Lt.point.coeurAcoup){const n=Lt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*n0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*n0(e/n.monte):t+(1-t)*n0((e-n.monte)/n.retombe)}function aO(e,t,n=!1){const o=Lt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<wk?Ak+(e.gcT??0):-1;if(r<0)return null;const s=r*N,i=n0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*n0(s/o.grandit),c=Ck(s),u=c===Ns[Ns.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*iO(s-c,u)}}const Qp=(e,t,n)=>Math.max(t,Math.min(n,e)),Wi=(e,t,n)=>e+(t-e)*n,O0=e=>{const t=Qp(e,0,1);return t*t*(3-2*t)},r2=Math.PI*2,cO=(e,t)=>(e%t+t)%t,Ia=bs+Math.round(Fe.zephyr.spirale*Z.effondrement/N);function kk(e){return 1-(1-Qp((ht(e)-Ia)/(ht(wr)-Ia),0,1))**2}function lO(e){const t=Wo(e).effondrement,n=Fe.zephyr;return O0((t-n.rouleDe)/n.rouleEn)}function s2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function Lk(e){const t=Kl(e);return{...ik({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function uO(e,t){const n=t.sphere(e),o=Lk(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/cs,s:n}}function fO(e,t,n){const o=Fe.zephyr,r=Lk(n.cadre).r/cs,s=O0((ht(e)-Ia)*N/o.retrecit),i=n.sphere(bs).r,a=i>0&&n.rFin>i&&t.r>0?Qp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Wi(Wi(1,o.fond,s),r,O0((a-.25)/.75))}function Ek(e,t){const n=Fe.zephyr,o=t.sphere(Ia),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=cO(Math.PI/2-i,r2)+r2*n.tours,u=dO,f=Math.min(n.prise,u),[d,h]=Sk(f,u,u);let p=2*r2*Mr.elan/Mr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const dO=Math.max(.1,(ht(wr)-ht(Ia))*N);function Sk(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function hO(e,t){const n=Qp((ht(t)-ht(Ia))*N,0,e.duree),[o,r]=Sk(Math.min(Fe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function D5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function Rx(e,t,n,o=!1){const r=Wo(e);if(e<bs||r.entree>=1)return null;const s=Fe.zephyr,i=lO(e);if(o){const F=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:K8(e),regard:1,alpha:1-r.entree,croise:!0,sx:F.x,sy:F.y}}const a=kk(e),c=n.sphere(e),u=O0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=Ek(t,n),d=uO(e,n),h=Wi(s.plat,1,a),p=Wi(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+hO(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=fO(e,c,n),M=O0(a/s.borneEn),x=s.marge*b+1,w=n.cadre,A=F=>Wi(Math.min(Math.max(0,F),x),x,M),L=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),C=w.y+A(t.y-w.y),P=w.y+w.h-A(w.y+w.h-t.y);let S=p;if(c.x>L&&c.x<E&&c.y>C&&c.y<P){const F=D5(c,g,y,L,E,C,P),_=n.sphere(Ia),$=Math.min(Math.max(0,t.x-w.x),x),z=Math.min(Math.max(0,w.x+w.w-t.x),x),O=Math.min(Math.max(0,t.y-w.y),x),W=Math.min(Math.max(0,w.y+w.h-t.y),x),H=D5(_,Math.cos(f.a0),Math.sin(f.a0),w.x+$,w.x+w.w-z,w.y+O,w.y+w.h-W),oe=Wi(Math.max(1,f.d0/H),1,M);S=Math.max(0,s2(p,-1e9,F*oe,s.borneDouce*M))}const T=s2(c.x+g*S,L,E,s.borneDouce*M),R=s2(c.y+y*S,C,P,s.borneDouce*M),B=Wi(1,s.regardTube,r.entree);return{x:T,y:R,echelle:b,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const B5=new WeakMap,Pk=()=>({beta:be.vue,el:be.regard}),us=(e,t,n)=>Math.max(t,Math.min(n,e));function pO(e){const t=e.traces.map(n=>zb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(Pk),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function mO(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*N-be.parait)/be.paraitEn;return t?n>=1?1:0:us(n,0,1)}function gO(e){return e.sortie>=0&&e.sortie*N>=be.parait+be.paraitEn}function R5(e,t,n,o){return Tk(o)(e,t,n)}function Tk(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function F5(e,t,n,o){let r=0,s=0,i=0;const a=Pk();for(const u of t){const f=e.pts[u],d=e.sols[u],h=R5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=R5(p,m,d,a),y=g[0]-h[0],b=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-b),s=Math.max(s,b)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function yO(e,t){const n=(t.h-be.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+be.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function Fx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-be.haut-6,a=F5(e,[t],n.w-40,i-be.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+be.haut+2,boite:{x:n.x,y:n.y+be.haut+be.caseH,w:n.w,h:i-be.caseH},ax:n.x+n.w/2,ay:n.y+be.haut+be.caseH+a.ay,e:a.e*o}}const r=yO(t,n);let s=B5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=F5(e,i,r.w-16,r.h-be.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+be.caseH},B5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+be.caseH,w:r.w-4,h:r.h-be.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function Dk(e,t,n){const o=e.pts[t],r=e.sols[t],s=Tk(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function $5(e,t,n,o){if(o<t.y+be.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-be.haut-6)/2;return us(Math.floor((o-t.y-be.haut)/r),0,1)*3+us(Math.floor((n-t.x)/t.w*3),0,2)}function bO(e,t,n,o){if(e.grand>=0)return o<=t.y+be.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-be.haut-6)/2,s=us(Math.floor((o-t.y-be.haut)/r),0,1),i=t.y+be.haut+s*r+2;return o>=i-8&&o<=i+24}const eu=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function I5(e,t){eu(e,t)&&(e.sel=t)}function $x(e,t){eu(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function Bk(e){return e.verdict<0&&e.coche>=0}function Rk(e){return Bk(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function jp(e){return e.choisi>=0&&e.choisi===e.iVrai}function xO(e,t,n,o){if(!eu(e,t))return;const r=e.vues[t];r.beta=us(r.beta+n*be.tourParLargeur,-180,180),r.el=us(r.el+o*be.regardParHauteur,0,89)}function vO(e,t,n){eu(e,t)&&(e.zooms[t]=us(e.zooms[t]*n,be.zoomMin,be.zoomMax))}function MO(e,t,n){eu(e,t)&&(e.zooms[t]=us(n,be.zoomMin,be.zoomMax))}function Fk(e,t){eu(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function wO(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:us(e.sel+t,0,n-1)}function AO(e){e.verdict>=0||(e.coche>=0?Rk(e):e.sel>=0&&$x(e,e.sel))}function CO(e){e.verdict>=0&&e.verdict++}function kO(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*N/be.encre)}function LO(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!jp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Bo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function EO(e,t,n){const o=e-t<Bo.memoire,r=e-n<Bo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const SO=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Qr=[];let er=null,q5=!1;function PO(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function TO(){er||(er=document.createElement("canvas"),er.className="etincelles",er.setAttribute("aria-hidden","true"),document.body.appendChild(er));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(er.width!==Math.round(t*e)||er.height!==Math.round(n*e))&&(er.width=Math.round(t*e),er.height=Math.round(n*e));const o=er.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function DO(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function nn(e,t){return e+Math.random()*(t-e)}function yn(e,t){const[n,o,r]=$k(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function $k(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function BO(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Bo.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,yn(o,.85*r)),u.addColorStop(.35,yn(o,.35*r)),u.addColorStop(1,yn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Bo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,yn(o,.45*r)),h.addColorStop(1,yn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,yn(o,.9*r)),p.addColorStop(1,yn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function RO(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+nn(-.4,.4),n+nn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function _5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function FO(e,t,n,o){const r=n?1:-1,s=Math.floor(Bo.debit*o+Math.random());for(let i=0;i<s&&Qr.length<Bo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?nn(30,48):c==="gerbe"?nn(16,26):nn(Bo.vieMin,Bo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Qr.push({x:e,y:t,vx:d?nn(-.4,.9)*r:nn(1.2,3.4)*r*f,vy:d?h*nn(1.1,2.3)*f:nn(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Qr.length<Bo.max+8){const i=Math.round(nn(34,56));Qr.push({x:e,y:t-1,vx:nn(.15,.35)*r,vy:nn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function $O(e){e.lineCap="round";const t=[];for(let n=Qr.length-1;n>=0;n--){const o=Qr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=nn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Qr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=_5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(nn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+nn(-.5,.5),vy:o.vy*.5+nn(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=_5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Qr.length<Bo.max+12&&Qr.push(n);e.globalAlpha=1}function Ik(e){requestAnimationFrame(Ik);const t=TO();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of SO){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&DO(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Bo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=EO(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;BO(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(RO(t,u,f,o.meche),FO(u,f,o.bout==="droite",o.meche))}$O(t)}function IO(){q5||PO()||typeof requestAnimationFrame!="function"||(q5=!0,requestAnimationFrame(Ik))}function qO(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function qk(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Ix(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function _O(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function _k(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function OO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:qk(r,i).trim(),boite:c,st:i})}return t}function Gp(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:qk(n,i),boite:s,st:i}}function Ok(e,t){if(typeof requestAnimationFrame!="function")return null;const n=OO(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:R,st:B}of n){M.font=Ix(B),"letterSpacing"in M&&(M.letterSpacing=_O(B)),M.fillStyle=B.color;const F=M.measureText(T),_=parseFloat(B.fontSize)||16;M.fillText(T,R.left,_k(F,_,R.top,R.height))}const x=M.getImageData(0,0,f,d).data,w=[],A=[];let L=1/0,E=-1/0,C=1/0,P=-1/0;for(let T=0;T<d;T++)for(let R=0;R<f;R++)(x[(T*f+R)*4+3]??0)<=8||(w.push(R),A.push(T),T<L&&(L=T),T>E&&(E=T),R<C&&(C=R),R>P&&(P=R));if(!w.length)return null;const S=qO(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:w,ys:A,haut:L,bas:E,gauche:C,droite:P,lignes:S}}function Uk(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Ml=$e.fil;function UO(e,t,n,o,r,s,i,a,c,u){const f=Ml.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function NO(e){const t=Ml.effrite;return t.de+e/Math.max(1,Ml.points-1)*t.duree}function QO(e,t){const n=(t-1-e.tb)*N;if(n<0)return[];const o=[];for(let r=0;r<Ml.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<NO(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function O5(e){return e.manges.every(Boolean)}function Nk(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*N/Ml.minceEn));return e.larg*(1+(Ml.mince-1)*n)}const Qk=Math.PI*2;function qx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Ri(e){return Math.abs(qx(e))}function Za(e){if(qx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function _x(e){return Math.max(Fe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Ox(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function jO(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function jk(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Ux(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*Qk;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function s1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function GO(e){return oF(Fe.pas)*e}function Gk(e,t){return{parts:Math.max(Fe.partsMin.rond,Math.round(Qk*e/t)),anneaux:Math.max(Fe.anneauxMin,Math.round(e/t))}}function zO(e,t,n,o){const{parts:r}=Gk(n,o);return Ux(e,t,n,Math.max(_x(n),3*r))}function zk(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Fe.bougeX*a:0,m=h%s?(i()-.5)*Fe.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function Vk(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function VO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const JO=1e-6;function WO(e,t){const n=t.length/2,o=qx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<JO)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),w=f(b,M);if(x>=0&&h.push(m,g),x>=0!=w>=0){const A=x/(x-w);h.push(m+(b-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const HO=1e-6,YO=64;function Fg(e,t,n,o){const[r,s,i,a]=jk(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of zk(r,s,i,a,c,u,o)){const h=WO(d,e);h.length&&Ri(h)>HO&&f.push(h)}if(f.length>=n||c*u>=YO)return f;c++,u++}}function XO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function U5(e,t,n,o){if(VO(e))return Fg(e,t,n,o);const[r,s]=Ox(e),i=Math.max(n,Math.round(XO(e)/t)),a=Math.max(Fe.anneauxMin,Math.round(Math.sqrt(Ri(e)/Math.PI)/t));return Vk(r,s,e,i,a,o)}function N5(e,t,n,o,r){const{parts:s,anneaux:i}=Gk(n,o);return Vk(e,t,zO(e,t,n,o),s,i,r)}function zp(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function KO(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||zp(e)&&!e.ar}function ZO(e){return zp(e)&&!!e.ar||e.t==="heart"}const Nx=2;function i1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function zf(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Vf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function eU(e,t,n,o){return tU(e,t,GO(n),o).map(Za)}function tU(e,t,n,o){const r=e.y??0,s=Fe.partsMin;if(e.t==="dot"&&!e.ar)return N5(e.x,r,(e.s??0)*.5,n,o);if(zp(e)&&!e.ar)return U5(Jk(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of ys(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...zk(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??pe,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...Fg(f,n,s.forme,o),...Fg(d,n,s.forme,o)]}case"bomb":return N5(e.x,r,zf(e),n,o);case"bombsq":{const i=Vf(e),a=s1(e.x-i,r-i,2*i,2*i,3,Fe.pointsCoin);return U5(a,n,s.carre,o)}default:return[]}}function Jk(e){return Za(Wk(e))}function Wk(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Ux(e.x,t,n*.5,_x(n*.5));case"square":return s1(e.x-n/2,t-n/2,n,n,4,Fe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return s1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Fe.pointsCoin)}default:return[]}}function nU(e,t){const n=e.y??0;if(zp(e))return[Wk(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of ys(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=Hk(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??pe;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=zf(e);return[Ux(e.x,n,o,_x(o))]}case"bombsq":{const o=Vf(e);return[s1(e.x-o,n-o,2*o,2*o,3,Fe.pointsCoin)]}default:return[]}}function Hk(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const Q5=24,oU=22,$g=[12,21],Yk=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${$g.join(" ")}${Yk.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function Xk(e,t,n,o){const r=o/Q5,s=a=>t+(a[0]-Q5/2)*r,i=a=>n+(a[1]-oU/2)*r;e.moveTo(s($g),i($g));for(const[a,c,u]of Yk)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Qx=1.2;function U0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Jf(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(V.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function Kk(e,t,n,o,r,s,i=gp.lavis,a=si.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,U0(r,i.centre)),f.addColorStop(.75,U0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),Xk(e,t,n,o),e.fill(),e.globalAlpha=u*s*si.opacite,e.strokeStyle=Jf(r,si.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const rU=(e,t,n)=>e+(t-e)*n,sU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function vo(e,t,n,o,r,s,i){const a=Co.duree/N*(.7+.6*r())*(o.sorte==="obstacle"?Co.obstacle:1),c=(r()-.5)*2*Co.ecart,u=Co.loin*s*(.4+.6*r()),f=(r()-.5)*2*Co.tourne,d=n*N/Co.grandit,h=i===void 0?1:Co.grain*rU(Co.petit,1,sU(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function Zk(e){return!1}function eL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Co.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function iU(e,t){return 0}function j5(e,t){return 0}function Zn(e){return e/Z.ecranRef}const Hs=Fe.obstacles;function ci(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function tu(e,t){if(e.t==="couloir")return ys(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??pe;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function tL(e,t,n){return tu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function aU(e,t){let n=1/0;for(const[o,r,s,i]of tu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function G5(e,t,n){let o=n?1/0:-1/0;for(const r of tu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function cU(e,t,n){return tu(e,n).every(o=>o[2]<=t)}function Pr(){const e=vl(Ge,!1),t=U.origine,n=U.largeur||l.width,o=U.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:lx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function qa(e,t,n){return _a(e,t+e.ox,n+e.oy)}function _a(e,t,n){return CF(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Ig=3;let Pd=null;function lU(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Pd&&Pd.cle===o)return Pd.t;const r=Math.max(1,Math.ceil(n/Ig)),s=[];for(let a=0;a<=r;a++)s.push(qa(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Fe.bordNoir*s.length)-1)];return Pd={cle:o,t:i},i}function z5(){return l.gcPhase!=="montee"||l.gcT<Ge?!1:l.gcT>=lU(Pr())}function uU(e,t,n){const o=[];for(const[r,s,i,a]of tu(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/Ig)),p=Math.max(1,Math.ceil((d-u)/Ig));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function fU(e,t){let n=1/0;for(const[r,s,i,a]of tu(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=_e.proche*pF(n-ux(t.H),t.dmax);return bF(o)}function dU(e,t,n=l.gcT,o=!1,r=0){const s=fU(e,t);if(s>n+r)return s;const i=uU(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=qa(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Fc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:ci(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??ci(e):ci(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function nL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ee()?Fc(e,"palit",o,o,n):KO(e)?Fc(e,"fendu",o,-1,n):ZO(e)&&!(e.t==="heart"&&e.rare)?Fc(e,"entier",o,-1,n):Fc(e,"palit",o,o,n)}function oL(e){if((e.t==="bomb"||e.t==="bombsq")&&i1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function hU(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||oL(o),!o.gc)){if(!tL(o,e,t)){o.dead=!0;continue}o.gc=nL(o,n,!1)}}function pU(e,t,n){oL(e),t.x0=e.x,t.y0=ci(e);for(const o of eU(e,l.height,Zn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function rL(){return 1-(1-Ms())*rs()}function qg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function mU(e){return e.t==="gate"?(e.flash??0)>0?La:Ye:V}function _g(e,t){const n=vl(l.gcT,!1);return n.r>Hs.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Hs.margeSphere}function sL(e,t,n,o,r,s,i=0){const a=l.height,c=iL(t,-o,-r),u=i?c:jO(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=Ox(u),h=rL();return l.gcPremier.pieces.push({sorte:"eclat",p:vo(f+U.origine.x,d+U.origine.y,n,{sorte:"obstacle"},s,Zn(a),Ri(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:$e.elan*o,encre:qg(mU(e),h),terne:qg(Ye,h),trait:i}),!0}function gU(e,t,n,o,r){const s=rL(),i=qg(Hl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:vo(n+U.origine.x,o+U.origine.y,t,{sorte:"obstacle"},r,Zn(l.height)),rang:-1,larg:(e.s??0)*Qx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:si.large})}function yU(e){const[t,n,o,r]=jk(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function iL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function bU(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Pr();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Fc(c,"palit",t,t);else if(tL(c,n,o)&&cU(c,n,o))c.gc=nL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-ci(c);if(u.px=c.x,u.py=ci(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Ar(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=dU(c,a,t,!m,m?Fe.fleches/N:0);m?g-t<=Fe.fleches/N&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(Fe.fleches/N)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=G5(c,o,u.sorte==="entier"),p=s&&(aU(c,o)<Hs.pres||f>0&&h<Hs.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*N>=$e.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*N>=Hs.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&pU(c,u,e);const m=c.x-u.x0,g=ci(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=iL(M.poly,m,g),[A,L]=Ox(w);if(M.tb===1/0&&t>=u.tb&&(b||qa(a,A,L)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(_g(A,L))M.avale=t;else{const E=sL(c,w,t,f,d,e);M.cache=E?t+$e.relais:t}}!(M.avale>=0&&(t-M.avale)*N>=Hs.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!xU(c,u,t,f,d,e)&&f>0&&G5(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Ar(c))&&(c.flash=(c.flash??0)-1)}function xU(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Qx/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(_g(e.x,i)?t.avale=n:(gU(e,n,e.x-o,i-r,s),t.cache=n+$e.relais),!0)}const a=Jk(e);return yU(a)?(_g(e.x,i)?t.avale=n:(sL(e,a,n,o,r,s,e.ar?Nx:0),t.cache=n+$e.relais),!0):!1}function vU(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Fc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function MU(){for(const e of l.obs)e.gc&&(Ar(e)?e.dead=!0:delete e.gc)}function wU(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function jx(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*N/Hs.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*N/$e.palit)):1}function AU(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*N/Hs.avale))}function aL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Fe.fleches/N,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const N0=(e,t,n)=>Math.max(t,Math.min(n,e)),$c=(e,t,n)=>e+(t-e)*n,Gx=e=>{const t=N0(e,0,1);return t*t*(3-2*t)},CU=Math.PI*2,rh=6,ha=.001,Q0=.999,kU=Ge,pa=ht(Ya),zx=ht(wr)+it.reforme/N,LU=Math.ceil(wr+it.reforme/N);function j0(e,t=!1){if(t)return 0;const n=ht(e);return n<pa?n>=mr()?1:0:(1-N0((n-pa)/(zx-pa),0,1))**2}function V5(e,t=!1){return t?0:e>=Ya?1:j0(e)}function cL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const Vp=(()=>{const{x0:e,x1:t,y0:n,y1:o}=it.boite,r=it.pas,{queue:s,bec:i}=it.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=N0((d-s)/(i-s),0,1),m=N0(it.hasard*et(rh,u,f,0)+(1-it.hasard)*p,.001,.999),g=cL(kU,Ya,b=>j0(b)>=m),y=pa+(1-Math.sqrt(m))*(zx-pa);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=cs,tr:y,an:CU*et(rh,u,f,1),loin:it.loin+it.plusLoin*et(rh,u,f,2)})}return a})(),EU=(()=>{const e=new Map;for(const t of Vp){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function SU(e){return EU.get(e)??[]}const Vx=[0,1].map(e=>{const t=it.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:it.oeilDe+it.oeilEn*et(rh,100+e,o,r)});return n});function Jp(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Ys=2/it.oeil;function PU(e,t=0){const n=(m,g)=>m+(g-m)*e,o=cs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function TU(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function DU(e,t=!1){if(t)return[];const n=ht(e),o=it.revient/N;if(n<pa-o||n>=zx)return[];const r=[];for(const s of Vp){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function Jx(e){const t=Wo(e).effondrement;return Gx((t-Fe.zephyr.rouleDe-it.detacheApres)/it.detacheEn)}function BU(e){const t=it.rentre/N;return Gx((ht(e)-(pa-t))/t)}const Og=cL(bs,Ya,e=>Jx(e)>0);function RU(e,t){const n=Ya-Og+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Rx(Og+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function FU(e,t){const n=N0(t-Og,0,e.long.length-1);return e.long[Math.floor(n)]}function $U(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:$c(e.xs[r],e.xs[s],i),y:$c(e.ys[r],e.ys[s],i)}}const Wf=e=>3.5*(1+.75*e);function IU(e,t,n,o){const r=Jx(e),s=BU(e);if(r<=.01||s>=Q0)return null;const i=FU(o,e),a=cs*t.echelle,c=Wf(t.peur)*t.echelle,u=it.chevauche,f=1-Gx(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=$U(o,m),[y,b]=n[h];return{x:$c($c(g.x,y,f),t.x,s),y:$c($c(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function J5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const lL=2*Ee.aller+Ee.tenue,qU=Math.max(lL,Ee.retard+1);function _U(e){return e<0||e>=lL?0:e<Ee.aller?J5(e/Ee.aller):e<Ee.aller+Ee.tenue?1:1-J5((e-Ee.aller-Ee.tenue)/Ee.aller)}function OU(e){const t=Math.hypot(1,Ee.haut);return[e*Ee.portee/t,-.35*Ee.portee/t]}function a1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=_U(s),[a,c]=OU(r);return[e+(a-e)*i,t+(c-t)*i]}function uL(e){return e<0?bi:Wl}const UU=9;function NU(e){l.smoke.push({x:l.birdX+e*UU,y:l.birdY-2,vx:e*Ee.elan,vy:-1.6*Ee.monte,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,pouvoir:e})}function W5(e,t){return e<0?-1:(e===Ee.retard&&NU(t),e+1>=qU?-1:e+1)}function QU(){if(l.apercu)return;const e=bx()||Yh(l.pretBleu,l.slowGauge,l.slowActive),t=xx()||Yh(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:W5(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:W5(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Wx(){return l.gcPhase==="montee"&&l.gcT>=Ge}const G0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Ug=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function fL(){return 1-(1-Ms())*rs()}function dL(e,t,n,o,r,s,i,a){const c=o/2,u=Za([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:vo(t+U.origine.x,n+U.origine.y,r,{sorte:"vol"},a,Zn(l.height),Ri(u)),poly:u,v:0,encre:s,terne:i})}function H5(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const Y5=new Map;function hL(e){const t=Y5.get(e);if(t)return t;const n=Jd.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;H5(c,u,e,n*.75)&&r.push({x:c,y:u,encre:H5(c,u,e)})}const s={pas:n,c:r};return Y5.set(e,s),s}function jU(e,t,n=l.gcT,o=Pr(),r=Math.random){const{pas:s,c:i}=hL(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ee(),f=G0(yi),d=Ug(G0(Ye),fL());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;qa(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&dL(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function pL(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=$e.relais}function GU(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!pL(e,n,t))return!1;return!0}function zU(e){return e.porte?G0(La):e.pouvoir!==void 0?G0(uL(e.pouvoir)):Zb(e.glycine??0)}function VU(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Jd.fil!==0)return;const s=t.fil!==void 0?iv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=zU(t),a=t.pouvoir!==void 0||!!t.porte;dL(e,t.x,t.y,Math.max(Jd.grainMin,Math.min(Jd.grainMax,s)),n,a?i:Ug(i,o),Ug(G0(Ye),o),r)}let xu=new Uint8Array(64);function JU(e,t=l.gcT,n=Pr(),o=Math.random){const r=l.smoke;if(!r.length)return;xu.length<r.length&&(xu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=qa(n,d.x,d.y)<=t?1:0;xu[f]=h,s+=h}if(!s)return;const i=ee(),a=fL(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=xu[f]===1;if(h&&!i&&VU(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>xu[d]!==1)}const WU=Xu.bouchee/N;function HU(e=Math.random){l.gcPremier=Jb(),l.gcPremier.heuresEclats=WD(e),l.gcPremier.bandeau=HD(vC(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Yb,e),YU(l.gcPremier)}function YU(e){const t=Pr(),n=ws(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=_a(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>_h?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Rf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Gp(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Bf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,_a(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>_h?1/0:u}}function mL(){l.gcPremier=Jb()}function XU(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?KU(t,n,e):l.gcPhase==="effondrement"&&hN(t,n,e),l.gcPhase==="montee"&&gN(t),iN(t,n),Wx()&&JU(t,n),mN(t,n),cN(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of QO(s,n))rN(t,s,a,i,n,e)}t.fils.some(O5)&&(t.fils=t.fils.filter(s=>!O5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+WU>=n&&(o[r++]=i)}o.length=r}function KU(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=nN(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};wl(e,s)||Ng(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!wl(e,s)&&Rf(s)&&Ng(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&X5(e,t,n,"tawFerveur")}else X5(e,t,n,"tawPauseBtn")}ZU(e,t,n),eN(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&yL(e,t,o);for(const o of e.heuresEclats)o===t&&sN(e,t,n)}function ZU(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Rf(i),f=u?Gp(u.n,u.i)?.boite:null,d=ws();c=f&&f.width>0?_a(Pr(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!wl(e,i)&&Ng(e,t,n,i)}}}function eN(e,t,n){if(e.heuresCoeurs.size)for(const o of G6(Math.max(0,l.lives),Hx(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Bf(o)?.getBoundingClientRect(),i=ws();r=s&&s.width>0?_a(Pr(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&gL(e,t,n,o)}}function X5(e,t,n,o){const r={sorte:"case",id:o};if(!wl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of xL(r,ws())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:vo(i,a,t,{sorte:"bandeau"},n,Zn(l.height))})}}}function ws(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function tN(){return Zl(l.gcT,!1)}function Hx(e){const t=new Set(I$());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function nN(e,t,n){const o=G6(Math.max(0,l.lives),Hx(e));return o.length?(gL(e,t,n,o[0]),!0):!1}function gL(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Bf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=ws();e.pieces.push({sorte:"coeur",p:vo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Zn(l.height)),rang:o,larg:s.width,couleur:vL(getComputedStyle(r).color)??Hl})}function Ng(e,t,n,o){const r=Rf(o);e.aCacher.push({piece:o,des:t});const s=r?Gp(r.n,r.i):null;if(!s)return;const i=ws(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:vo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Zn(l.height)),ch:s.ch,police:Ix(s.st),couleur:z0(Mi(s.st.color)??Hn(V)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function yL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<$e.fil.vide)return;const f=ws(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(UO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,tN(),Zn(U.hauteur),n==="bleue"?bi:Wl,U.largeur>0?oN(Pr()):void 0))}const oN=e=>(t,n)=>Math.min(_h,_a(e,t,n));function rN(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=Nk(t,r)*$e.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:vo(a,c,r,{sorte:"cadre"},s,t.s,Ri(b)),poly:Za(b),v:0,encre:Mi(t.couleur)??Hn(t.couleur),terne:Hn(Ye)})}function K5(e,t){return Ar(e)||!!e.gc&&t>=e.gc.tb}function sN(e,t,n){const o=$e.eclats,r=pe/o.mur,s=o.bout*r,i=Zn(l.height),a=[],c=x=>x>o.marge&&x<l.width-o.marge;for(const x of l.obs)if(!(x.t!=="couloir"||x.dead||ss(x)||K5(x,t)))for(const w of ys(x,l.height)){const[A,L,E,C]=w.rect;(c(A)||c(E))&&C-L>=2*s&&a.push({sorte:"pan",o:x,r:w.rect})}for(const x of l.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||ss(x)||x.bouncy||x.libre||K5(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[x,w,A,L]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(A))?x:A)-m,h=w+s+n()*Math.max(1,L-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*ml(f.x)-(f.vx0??0))*l.slowMul;const x=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=zf(f);d=f.x+Math.cos(w)*A-m,h=x+Math.sin(w)*A}else{const w=Vf(f),A=Math.floor(n()*4),L=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:L),h=x+(A===2?-w:A===3?w:L)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Za([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Ms();e.pieces.push({sorte:"eclat",p:vo(y+U.origine.x,b+U.origine.y,t,{sorte:"bordDeMur"},n,i,Ri(g)),poly:g.map((x,w)=>x-(w%2?b:y)),v:$e.elan*m,encre:el(Hn(V),M),terne:el(Hn(Ye),M)})}function iN(e,t){const n=SU(t),o=Wx();if(!n.length&&!o||ee())return;const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return;let s=l.birdX,i=l.birdY,a=1,c=0;if(r!=="montee"){const P=Rx(t,{x:l.birdX,y:l.birdY},Dx(!1));if(!P)return;s=P.x,i=P.y,a=P.echelle,c=P.roule}const u=ec(),f=1-c,d=Math.cos(u.rot*f),h=Math.sin(u.rot*f),p=(1+(u.sx-1)*f)*a,m=(1+(u.sy-1)*f)*a,g=PU(c,u.queue),y=rs(),b=1-(1-Ms())*y,M=el(Hn(V),b),x=el(Hn(Ye),b),w=Mi(pl(Cr(),y))??Hn(V),A=z0(el(w,b)),L=Zn(l.height),E=(P,S)=>{const T=P*p,R=S*m;return[s+T*d-R*h,i+T*h+R*d]},C=P=>{if(!TU(P.x,P.y,g))return;const[S,T]=E(P.x,P.y),R=S+U.origine.x,B=T+U.origine.y,F=P.s*a/2,_=Za([-F,-F,F,-F,F,F,-F,F]);let $=0;const z=()=>et(6,P.i,50,$++);e.pieces.push({sorte:"miette",p:vo(R,B,t,{sorte:"zephyr"},z,L,Ri(_)),poly:_,encre:M,terne:x,lisere:A})};for(const P of n)e.noirZephyr.has(P.i)||C(P);o&&aN(e,t,E,C)}function aN(e,t,n,o){const r=Pr();for(const c of Vp){if(c.tb<=t||e.noirZephyr.has(c.i))continue;const[u,f]=n(c.x,c.y);qa(r,u,f)>t||(e.noirZephyr.set(c.i,t),o(c))}const s=dl(t),i=Jp(s),a=Wf(s);for(let c=0;c<2;c++){const[u,f]=i[c],d=Vx[c];for(let h=0;h<d.length;h++){const p=100*c+h;if(e.noirYeux.has(p))continue;const[m,g]=n(u+d[h].u*a,f+d[h].v*a);qa(r,m,g)<=t&&e.noirYeux.set(p,t)}}}function cN(e,t,n){const o=bL(t);if(!(!o||ee()))for(const r of o.segs)r.vole&&r.tb===t&&uN(e,t,n,r,o)}function bL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Hc-1)return null;const n=l.gcCadre,o=U.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=lN(n,e)}function lN(e,t){const n=U.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:UF),c=e?.encre??(s&&Mi(s.borderTopColor))??Hn(V),u=el(Hn(Ye),Ms()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=ws(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=NF(m,Math.max(0,p-a/2),$e.cadre.pas),y=Pr();d=jF(g,(b,M)=>_a(y,b,M),Hc,sC),e&&(d=GF(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function uN(e,t,n,o,r){const s=Za(zF(o,r.largeur));e.pieces.push({sorte:"eclat",p:vo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Zn(l.height),Ri(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function fN(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function wl(e,t){return $$(t)||e.aCacher.some(n=>fN(n.piece,t))}function Z5(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function e4(e,t,n){const o=Gp(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Ix(o.st),couleur:z0(Mi(o.st.color)??Hn(V)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function xL(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Rf(e),o=n?e4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Bf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...Z5(o,t),rang:e.rang,larg:o.width,couleur:vL(getComputedStyle(n).color)??Hl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=e4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...Z5(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:z0(Mi(r.borderTopColor)??Hn(V)),barres:z0(Mi(r.color)??Hn(V))}]}default:return[]}}function dN(e=Math.random){Tp();const t=l.gcPremier,n=ws(),o=[],r=d=>{if(wl(t,d))return;const h=xL(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=vC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=Fe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:bs+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*Z.effondrement/N),fait:!1}))}function hN(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||yL(e,t,r.cote);continue}if(!wl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:vo(i,a,t,{sorte:"bandeau"},n,Zn(l.height))})}}}}function pN(){for(const e of l.gcPremier.restes)e.fait=!0}function mN(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+$e.relais?!0:(wg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function gN(e){const t=Math.max(0,l.lives);for(const n of Hx(e))n>=t&&yN(e,n,!1)}function yN(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):q$(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Mi(e){return $k(e)}function vL(e){const t=Mi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Hn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function el(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function z0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const ML=["montee","effondrement","entree","tube","choix","retour"],ma=e=>ML.indexOf(e),bN=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function xN(){if(!Di()){if(l.gcOuverture>=0){++l.gcOuverture>=Ak&&MN();return}!l.gcGarde&&Oh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Xa()),l.flightFrames>=l.gcA&&!Wb(l)&&vN()}}function vN(){Di()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Xa())}function MN(){Di()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=q6(Ph("tube"),!1,Mr.duree),l.gcTube.avance=CL(bs),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,HU(),Xa())}const wN={effondrement:bs,entree:Z8,tube:wr};function AN(e){l.gcPhase=e;const t=wN[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{hU(),dN(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&Pp(),l.relic&&l.relic.trem===void 0&&Xa(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,ox(.4));break}case"entree":vU(),pN();for(const n of bN)wg({sorte:"case",id:n});wg({sorte:"nom"});break;case"tube":{mL(),wU();const n=l.gcTube??(l.gcTube=q6(Ph("tube"),!1,Mr.duree));if(Q6(n,0),n.peur=Fe.zephyr.peurTube,!ee()){const o={x:l.birdX,y:l.birdY};UD(n,Ek(o,Dx(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=pO(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,vp(),mx(),D("tawStick")?.classList.add("on");break}}function wL(e){D("taw")?.classList.toggle("cadre-casse",e)}function AL(){return D("taw")?.querySelector(".g-cadre")??null}let Ic=-1;function CN(e){const t=AL();if(e>=1){Ic>=0&&t?.style.removeProperty("border-color"),Ic=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Ic&&(Ic=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Qg(){const e=ee();l.gcPhase==="retour"&&CN(fC(xs(),e)),wL(m$(l,e))}function kN(){wL(!1),Ic>=0&&AL()?.style.removeProperty("border-color"),Ic=-1}function o0(e){for(;ma(l.gcPhase)<ma(e);)AN(ML[ma(l.gcPhase)+1])}function LN(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(jp(e)?$a:ls)/1e3;return e.verdict*N>=be.encre+t}function EN(){Wp();const e=m6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const SN=bs;function CL(e){return(ht(e)+1-ht(wr))*j.vitesse*N}function PN(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>SN||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function TN(){if(!ix()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=j.chute-1}}function DN(){l.gcMort=-1,l.lives=0,as(),Bi.onDeath()}function BN(){const e=l.gcChoix;if(!e||!jp(e))return;const t=be.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function RN(e){if(!Di())return!1;l.gcT++,PN(),ma(l.gcPhase)<ma("tube")&&(o0(qF(l.gcT).phase),XU(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(Q6(l.gcTube,CL(l.gcT)),l.gcTube.peur=dl(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(JD(t,e),t.chutes>n&&TN(),l.gcMort>=0)return l.gcMort--===0?(DN(),!0):!1;t.sortie>=0&&o0("choix"),l.gcChoix&&CO(l.gcChoix),LN()&&o0("retour")}if(l.gcPhase==="retour"){const n=bg();if(++l.gcRetour,!n&&bg()&&BN(),l.gcRetour>=XF)return EN(),!1}return Qg(),!1}function Zre(e){if(!(!Di()||ma(l.gcPhase)>=ma(e)||l.gcMort>=0)){if(e==="choix"){o0("tube"),Qg();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-j.profondeur-bp(t.allure,t.fin)*N/2);return}o0(e),bL(),Qg()}}function Wp(){MU(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcCadre=null,mL(),mx(),wC(null),D("tawStick")?.style.removeProperty("opacity"),kN();for(const e of jg)e()}const jg=[];function Hf(e){jg.includes(e)||jg.push(e)}const Gg=Math.PI*2,sh=()=>(U.hauteur||Z.ecranRef)/Z.ecranRef;function kL(e){const t=Zl(0,e);return{x:t.x,y:t.y}}function FN(e,t){const n=U.largeur,o=U.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Yx(e){if(e)return null;const t=nO(l);if(t<0||!U.largeur||!U.hauteur)return null;const n=kL(e),o=FN(n.x,n.y),r=rO(t,o,sh());return r?{o:r,x:n.x,y:n.y,anneaux:sO(r,o)}:null}function i2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const t4=new WeakMap;function $N(e){let t=t4.get(e);return t||(t=document.createElement("canvas"),t4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function LL(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Gg),o>0&&e.arc(t,n,o,0,Gg,!0)}function n4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),LL(e,r,s,a,u),e.clip();for(const[x,w,A,L]of c){const E=Math.max(x,g),C=Math.max(w,y),P=Math.min(A,b),S=Math.min(L,M);if(P-E<.5||S-C<.5)continue;const T=r+(E-r)/h,R=s+(C-s)/h;e.drawImage(t,T*p,R*m,(P-E)/h*p,(S-C)/h*m,E,C,P-E,S-C),Np(e.canvas,(P-E)*p,(S-C)*m)}e.restore()}function EL(e,t,n,o,r,s,i){if(!s.length)return;const a=yk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];n4(e,a,t,n,o,r,g,0,i2(o,r,g.a,g.b,t,n))}e.restore();return}const c=$N(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=i2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)n4(c,a,t,n,o,r,m,m.a,i2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",LL(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),Np(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function IN(e,t,n,o){const r=Lt.point,s=aO(l,sh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Gg);const i=Math.min(1,s.coeur/(r.coeur*sh()));e.lineWidth=2*r.contour*sh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function qN(e,t,n,o=ee()){if(l.gcOuverture<0)return;const r=Yx(o);r&&EL(e,t,n,r.x,r.y,r.anneaux,!1)}function _N(e,t,n){if(l.gcOuverture<0)return;const o=Yx(ee());if(!o)return;const r=U.origine;EL(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const ON="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",r0=new Map;function o4(){for(const e of r0.keys())e.style.removeProperty("translate");r0.clear()}function UN(){const e=l.gcOuverture>=0?Yx(ee()):null,t=e?D("lavisFond"):null;if(!e||!t){r0.size&&o4();return}const n=t.getBoundingClientRect();for(const o of Xn(ON)){let r=r0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},r0.set(o,r),Hf(o4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?oh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function NN(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ee(),n=kL(t);IN(e,n.x-U.origine.x,n.y-U.origine.y,t)}const QN=60,jN=5e3;let Xx="",zg=null,Cc=null,cr=null,tt=null,Kx=null,V0=null,Zx="",Al=-1/0,Vg=-1/0,ga=null,J0=!1,r4=0,s4=0,i4=!1;const fo=[],qc=[];function Jg(){tt&&(tt.width=0),tt=null,Kx=null,V0=null,Zx="",cr=null,Cc=null,Xx="",zg=null,Al=-1/0,Vg=-1/0,ga=null,fo.length=0,qc.length=0}const GN=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function zN(){return GN()&&l.gcT>=Ge-QN?!0:(Xx&&Jg(),!1)}const VN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function SL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function a4(e,t,n){tt||(tt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);tt.width=Math.max(1,Math.ceil(e*o)),tt.height=Math.max(1,Math.ceil(t*o));const r=tt.getContext("2d");if(!r){tt=null;return}r.setTransform(o,0,0,o,0,0),Kx=n.peindre(r),V0=n.teinte,Zx=SL(V0(e/2,t/2)),cr&&DF(cr,n.astres),Al=Ge-1,fo.length=0,qc.length=0}const Zt=new Float32Array(8),JN={};function WN(e,t){const n=cr,{i0:o,i1:r}=EF(n,Al,e);if(Al=e,r<=o||!tt)return;const s=tt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Zn(t);for(let a=o;a<r;a++){const c=n.ordre[a];X8(n,c,Zt),s.moveTo(Zt[0],Zt[1]);for(let y=2;y<8;y+=2)s.lineTo(Zt[y],Zt[y+1]);if(s.closePath(),!n.envol[c])continue;LF(n,c,Zt);const u=(Zt[0]+Zt[2]+Zt[4]+Zt[6])/4,f=(Zt[1]+Zt[3]+Zt[5]+Zt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Zt[y]-u,h[y+1]=Zt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=vo(u,f,d,{sorte:"ciel"},Yr(SF(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||fo.push({p:m,poly:h,couleur:SL(V0?V0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function HN(e){let t=0;for(const r of fo)r.fin>e?fo[t++]=r:qc.push(r.p);fo.length=t;const n=Xu.bouchee/N;let o=0;for(const r of qc)r.tb+r.T>e-n&&(qc[o++]=r);qc.length=o}function YN(e,t,n,o){i4||(Hf(Jg),i4=!0);const r=l.gcT;if((zg!==l.gcDefile||e!==r4||t!==s4)&&(Jg(),zg=l.gcDefile,r4=e,s4=t,Xx=`${e}x${t}`),!cr){if(Cc||(Cc=kF(e,t,Zl(Ge),JN,q8(_e.envol*_e.densite),jN)),r>=Ge){for(let i=Cc.next();;i=Cc.next())if(i.done){cr=i.value;break}}else if(r!==Vg){Vg=r;const i=Cc.next();i.done&&(cr=i.value)}}return ga=r,J0=o,r<Ge||!cr?{pouls:0,peint:!1}:r>mr()&&!fo.length?(tt&&(tt.width=0),tt=null,{pouls:j5(),peint:!0}):((!tt&&r<=mr()||tt&&r<Al)&&a4(e,t,n()),!o&&tt&&r>Al&&WN(Math.min(r,mr()),t),HN(r),{pouls:j5(),peint:!0})}const XN=[...ns.echos,[0,Co.opacite]],KN={x:0,y:0,e:0,rot:0,u:0,vers:0},fc=new Map;function ZN(e,t,n,o,r){const s=o.e*(1+ns.etire*o.u*o.u)*n,i=o.e*(1-ns.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function c4(e,t,n,o){const r=ga;let s=0;for(const i of t){if(o&&(r-i.p.tb<ns.echoDes*i.p.T||!Zk(i.p)))continue;const a=eL(i.p,r-o*i.p.T,n.x,n.y,KN);a&&(s||e.beginPath(),ZN(e,i.poly,1,a,0),s++)}return s>0}function l4(){return!J0&&tt?tt:null}function eQ(e,t,n,o){const r=ga??l.gcT;if(T_(e,t,n),tt){const s=e.globalAlpha;J0&&(e.globalAlpha=s*(1-VN((r-Ge)/(mr()-Ge)))),e.drawImage(tt,0,0,tt.width,tt.height,0,0,t,n),e.globalAlpha=s}return o&&!J0&&fo.length&&tQ(e,o),Kx}function tQ(e,t){for(const s of fc.values())s.length=0;for(const s of fo){let i=fc.get(s.couleur);i||(i=[],fc.set(s.couleur,i)),i.push(s)}for(const[s,i]of fc)i.length||fc.delete(s);const n=Zx||fo[fo.length>>1].couleur,o=e.globalAlpha,r=rF();for(const[s,i]of XN)if(!(s&&!r)){if(e.globalAlpha=o*i,s){c4(e,fo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of fc)c4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function nQ(){return!cr||ga===null?null:J0?ga>=mr():TF(cr,ga)}const oQ={x:0,y:0,e:0,rot:0,u:0,vers:0},W0=[...ns.echos,[0,Co.opacite]],u4=new WeakMap;function rQ(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(Xu.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=iU(s.p))}return Math.min(Xu.poulsMax,e+o*Xu.pouls)}function sQ(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)hQ(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*N/$e.palit;i<=0||(e.globalAlpha=i,a2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){aQ();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Xt((r-s.p.tb)*N/$e.efface);if(i<=0)continue;e.globalAlpha=i,a2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}Zk(s.p);for(let i=0;i<W0.length;i++){const[a,c]=W0[i];if(a)continue;const u=eL(s.p,r-a*s.p.T,t.x,t.y,oQ);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){cQ(i,a>0,s,u,f);continue}e.globalAlpha=c,a2(e,s,u,f)}}lQ(e)}e.restore()}function iQ(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<Hc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Xt((o-Hc)/(sC-Hc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const ev=W0.map(()=>[new Map,new Map,new Map]),PL=new WeakMap;function aQ(){for(const e of ev)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function cQ(e,t,n,o,r){const s=fQ(n),i=dQ(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=ev[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&PL.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+ns.etire*o.u*o.u),d=o.e*(1-ns.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function lQ(e){for(let t=0;t<W0.length;t++){const n=W0[t][1],o=ev[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Nx,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?PL.get(s):void 0;u&&(e.globalAlpha=n*it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=u,e.stroke())}}}}function a2(e,t,n,o){const r=n.e*(1+ns.etire*n.u*n.u),s=n.e*(1-ns.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=u4.get(t);i===void 0&&(i=_k(e.measureText(t.ch),t.corps,-t.h/2,t.h),u4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":Kk(e,0,0,t.larg,t.couleur,1,gp.cueilli,t.bord??$e.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const c2=8,f4=new WeakMap,Td=new Map,uQ=512;function fQ(e){let t=f4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},f4.set(e,t)),t}function dQ(e,t,n){const o=Math.max(0,Math.min(c2-1,Math.floor(n*c2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Td.get(s),r===void 0){const i=o/(c2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Td.size>=uQ&&Td.clear(),Td.set(s,r)}t.crans[o]=r}return r}function hQ(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*N/$e.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=Nk(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Ue=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],ie=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Tt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function No(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function fs(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const tl=1-Gt.part,d4=Math.min(Gt.passage,Gt.part/2),c1={midi:tl/2,crepuscule:tl,minuit:tl+Gt.part/2},Dd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:c1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:c1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Ue(e.haut),bas:Ue(e.bas),encre:Ue(e.encre),soleil:Ue(e.soleil)}));function TL(e){let t=0;for(;t<Dd.length-2&&e>Dd[t+1].h;)t++;const n=Dd[t],o=Dd[t+1],r=No((e-n.h)/(o.h-n.h));return{haut:ie(n.haut,o.haut,r),bas:ie(n.bas,o.bas,r),encre:ie(n.encre,o.encre,r),soleil:ie(n.soleil,o.soleil,r)}}function Yf(e){return e<=tl?0:Math.min(No((e-tl)/d4),No((1-e)/d4))}const DL=Ue("#EEF1F5"),BL=Ue("#1E2947"),pQ=ie(DL,BL,Gt.haut),mQ=ie(DL,BL,Gt.horizon),RL=Ue("#141A33");function Cl(e,t,n,o=0){const r=bQ(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Wg(r.haut,gQ,Rt.fonceHaut*o,Rt.encreCiel),bas:Wg(r.bas,yQ,Rt.fonceBas*o,Rt.encreCiel),contraste:r.contraste*(1+.15*o)}}const gQ=Ue("#0F1426"),yQ=Ue("#232B45"),h4=Ue(V);function Wg(e,t,n,o){if(p4(h4,ie(e,t,n))>=o)return ie(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;p4(h4,ie(e,t,a))>=o?r=a:s=a}return ie(e,t,r)}function FL(e){return Wg(e,RL,Rt.nuee,Rt.encreMin)}function $L(e,t){return t<=0||e.nuit<=0?e:{...e,haut:ie(e.haut,FL(e.haut),tR(t))}}function bQ(e,t,n){const o=TL(e),{trou:r}=t;let s=ie(o.haut,Ue("#F2D6CC"),n*Xr.force),i=ie(o.bas,Ue("#F7E4DC"),n*Xr.force*.8),a=ie(o.encre,Ue("#5C1A10"),n*Xr.encre);s=ie(s,Ue("#D9D7CF"),r*.9),i=ie(i,Ue("#E6E4DD"),r*.7),a=ie(a,Ue("#0B0B07"),r);const c=Ap();let u=o.soleil;if(c>0){const p=Io.ciel;s=ie(s,Ue(p.haut),p.forceHaut*c),i=ie(i,Ue(p.bas),p.forceBas*c),a=ie(a,Ue(p.encre),p.forceEncre*c),u=ie(u,Ue(p.soleil),p.forceSoleil*c)}const f=Yf(e),d=kt.contraste*(1+.6*r)*(1-tv(t))*(1+(Gt.monts-1)*f);if(f<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:u,contraste:d,hautJour:s};const h=(p,m,g)=>{const y=ie(p,g,f),b=M=>Math.min(255,y[M]*m[M]/Math.max(1,p[M]));return[b(0),b(1),b(2)]};return{nuit:f,haut:h(o.haut,s,pQ),bas:h(o.bas,i,mQ),encre:h(o.encre,a,RL),soleil:u,contraste:d,hautJour:s}}function l1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function p4(e,t){const n=l1(e),o=l1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const xQ=TL(c1.midi).haut;function Hg(e,t){const n=(l1(e.haut)+.05)/(l1(xQ)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Gt.suit*(1-m4(o)/m4(t))}function m4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const IL=.28,vQ=.163;function qL(e){return 1-Gt.teinte*Math.min(1,Math.max(0,e))}function Cr(){const e=Tf(),t=$L(Cl(U.heure,{trou:0,defi:U.etats.defi},0,e),e),n=Hg(t,IL)/qL(t.nuit);return Ue(Ne).map(o=>Math.min(255,Math.round(o*n)))}function MQ(e,t){const n=((e+t)/Gt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Mn=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function wQ(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function tv(e){const{paliDefi:t,paliDedale:n}=kt;return e.defi*(t+(n-t)*(e.dedale??0))}const nv=667,nu=375,_L=16,na=Math.ceil(Math.max(_L,fe.trait.long)*fe.rouge.couchee*1.3)+4,OL=4,AQ=Math.max(_L,fe.trait.long*1.5)+4;function CQ(e){return 1+fe.profondeur*(e-.5)}const kQ=Math.ceil(fe.gouttes*2*(1+fe.rideaux.part)),Yg=10,u1=31,so=(()=>{const e=fs(u1),t=fs(u1+2);return Array.from({length:kQ},()=>{const n=fe.trait.court+e()*(fe.trait.long-fe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(fe.plans-1,Math.floor(s*fe.plans)),kz:CQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function LQ(){const e=so.length,t=fs(u1+1),n=fs(u1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:UL(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function UL(e){return fe.coups.tous*60*(.5+e())}let NL=IB();const U={defile:0,image:0,heure:kt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:fs(kt.graine+1),allure:kt.allureCalme,largeur:nv,hauteur:nu,pouvoirs:{bleu:0,rouge:0},pluie:LQ(),couloirs:qq(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Xg(e=Date.now()){const t=e/1e3/kt.duree;Kg=Zg!==void 0?Zg:EQ()?c1.minuit:null,U.heure=Kg??t%1,U.jours=Math.floor(t)%Gt.lunaison}let Kg=null,Zg;function ese(e,t=Date.now()){Zg=e,Xg(t)}function EQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function QL(e){const{monte:t,tient:n,retombe:o}=Xr;return e<0?0:e<t?No(e/t):e<t+n?1:1-No((e-t-n)/o)}function SQ(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:Y.active||Y.injecting||l.injecting||m5()?1:0,dedale:m5()?1:0}}function PQ(){const e=U.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});U.vols.push({x:U.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function TQ(e,t){const n=U.hauteur,o=Mn[e],r=Yp(n)[e].pts,s=rv(t+U.defile*o.vit,Xp(e,n))/(n/nu);return r[Math.min(r.length-1,Math.round(s/2))].y}function DQ(){const e=U,t=fs(kt.graine+2+l.defisGagnes),n=pn.plan,o=[.7,1,1.4][n],r=e.largeur*pn.depuis,s=Math.ceil((pn.oiseaux-1)/2)*12*o,i=Array.from({length:pn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:TQ(n+1,r-m*pn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(nv*(1-pn.depuis)+40+s),u=Math.round(pn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*pn.cime,duree:u,oiseaux:i}}function BQ(e,t,n){const o=n-t.rang*pn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=No(r*3),c=pn.serre+(1-pn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(pn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:No(o/14)*No((e.duree-o)/10)}}function RQ(){const e=U;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ee()&&(e.feteAttente=pn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Px()?DQ():e.fete&&++e.fete.age>pn.etale+e.fete.duree&&(e.fete=null)}function FQ(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:kt.allureCalme}function $Q(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function jL(e,t){return{lx:e+2*na,ly:t+OL+AQ}}function GL(){const e=Math.min(2,U.largeur*U.hauteur/(nv*nu));return Math.min(so.length,Math.round(fe.gouttes*e*(1+XB())))}function zL(e){const t=e/fe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return fe.penche+fe.sautes*n}function f1(e,t){return No((e-t*fe.tour)/(1-fe.tour))}function IQ(){const e=U.pluie,t=fe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:U.largeur+na+t*.5,w:t,a:fe.coups.force*(.6+.4*e.alea()),v:fe.coups.vitesse*(.8+.4*e.alea())})}function ov(e){let t=0;for(const n of U.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function VL(e){const t=fe.rideaux.largeur,n=(e+U.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+U.image*7e-4)}function qQ(e,t){let o=0;for(let r=0;r<48;r++)o+=VL(e+(r+.5)/48*t);return o/48}function l2(e){const t=(e+.5)/fe.plans,n=fe.profondeur;return{encre:Math.min(.95,fe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function JL(){return Math.min(so.length,Math.ceil(GL()*(1+fe.rideaux.part))+Yg)}function _Q(e){const t=U,n=t.pluie,o=1/(fe.fondu*60),r=$Q();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=zL(t.image),i=.55+.45*r8(),a=(tx()-X.penteMin)/(X.penteMax-X.penteMin),c=fe.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=jL(t.largeur,t.hauteur),d=ee();!d&&--n.prochainCoup<=0&&(IQ(),n.prochainCoup=UL(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-na)),d&&(n.coups=[]),n.rideau+=s*1.7+fe.emport*e;const h=GL(),p=qQ(-na,u),m=d?0:fe.flotte.ampleur*.55,g=Math.PI*2/(fe.flotte.rythme*60),y=JL();for(let b=0;b<y;b++){const M=so[b],x=f1(t.pouvoirs.bleu,M.tour),w=f1(t.pouvoirs.rouge,M.tour)*(1-x),A=1-x-w,L=n.x[b]*u-na,E=n.coups.length?ov(L):0,C=1.7*(1+2*fe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+fe.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,R=A*C+w*i*T,B=A*(S-P*C)-w*i*c*T,F=A*(1+fe.profondeur*(1.2*M.z-.6))+w,_=B+(x*fe.bleu.remonte-F*fe.emport)*e,$=n.x[b]+_/u,z=n.y[b]+R/f;n.x[b]=$-Math.floor($),n.y[b]=z-Math.floor(z),n.bleu[b]=x,n.rouge[b]=w,n.couche[b]=R>.01?B/R:0;const O=fe.rideaux.part*(VL(n.x[b]*u-na)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+Yg/2-b)/Yg))}}function OQ(){const e=U;e.image++;const t=1/(kt.passage*60),n=SQ();for(const i of["trou","defi","dedale"])e.etats[i]+=Math.max(-t,Math.min(t,(n[i]??0)-e.etats[i]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Xr.monte+Xr.tient+Xr.retombe&&(e.coupAge=-1)),e.allure+=(FQ()-e.allure)*kt.lissage;const o=e.allure*(1-kt.freinDefi*e.etats.defi);e.defile+=o,e.heure=Kg??e.heure+1/(kt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Gt.lunaison);const r=Px();YB(Yf(e.heure),e.largeur,e.defile,r),!ee()&&e.alea()<kt.vols/3600&&!r&&PQ();for(const i of e.vols)i.x-=.35+o*Mn[i.plan].vit*2;e.vols=e.vols.filter(i=>i.x>-400),RQ(),_Q(o),Uq(e.couloirs),DB();const s=Ap();s>0&&qB(NL,{largeur:e.largeur,hauteur:e.hauteur,image:e.image,allure:o,pente:zL(e.image),souffle:ov,bleu:e.pouvoirs.bleu,rouge:e.pouvoirs.rouge,reduit:ee()},s)}let eo=null;function Hp(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function g4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Bd=null;function Yp(e){if(Bd&&Bd.H===e)return Bd.plans;const t=fs(kt.graine),n=Mn.map((o,r)=>{const s=wQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Bd={H:e,plans:n},n}const UQ=14,NQ=e=>(30+150*(1-kt.brume))*(e/375),QQ=()=>.06+.3*(1-kt.brume);function WL(e){return 1+kt.flou*e.flouMul*.5}function jQ(e,t,n){const o=WL(e),r=Hp(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])g4(i,a,h,0,n),i.fill();const c=UQ,u=NQ(n),f=QQ(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])g4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function GQ(e,t,n,o){const r=WL(e),s=Hp(e.periode/r,o/r);if(!s)return null;const[i,a]=s;a.scale(1/r,1/r);const c=Io.cretes,u=o/nu,f=fs(kt.graine+50+t),d=[f()*Math.PI*2,f()*Math.PI*2,f()*Math.PI*2],h=o*e.amp,p=o*e.pied-h*c.ligne,{pts:m}=n,g=m.map(y=>{const b=Math.min(1,Math.max(0,(p-y.y)/(h*(1-c.ligne)))),M=2*Math.PI*y.x/e.periode,x=.5*Math.sin(7*M+d[0])+.3*Math.sin(19*M+d[1])+.2*Math.sin(43*M+d[2]);return c.fil*u*(1+.5*x)+Math.pow(b,.8)*c.epaisseur*h*(1+c.dechire*x)});a.fillStyle=c.teinte;for(const y of[-e.periode,0,e.periode]){a.beginPath(),m.forEach((b,M)=>M?a.lineTo(b.x+y,b.y-.5):a.moveTo(b.x+y,b.y-.5));for(let b=m.length-1;b>=0;b--)a.lineTo(m[b].x+y,m[b].y+g[b]);a.closePath(),a.fill()}return i}function zQ(e){if(e.neiges)return e.neiges;const t=Yp(e.H),n=[];for(let o=0;o<Mn.length;o++){const r=GQ(Mn[o],o,t[o],e.H);if(!r)return null;n.push(r)}return e.neiges=n,n}function VQ(e){return ie(Ue(Io.cretes.teinte),e.bas,Io.cretes.nuit*e.nuit)}function y4(e,t,n,o,r,s,i=null){const a=Io.cretes,c=r*a.plans[n]*(.55+.45*Mn[n].prof)*(1-a.nuit*s);if(c<=.002)return;const u=zQ(t);if(!u)return;const f=u[n];if(i){ya(e,t,n,o,Ue(a.teinte),0,c,null,i,f);return}const{W:d,H:h}=t,p=Xp(n,h),m=e.globalAlpha;e.globalAlpha=m*c;for(let g=-rv(o,p);g<d;g+=p)e.drawImage(f,g,0,p,h);e.globalAlpha=m}function JQ(e,t){if(eo&&eo.W===e&&eo.H===t)return eo;const n=Hp(e,t);if(!n)return null;let o=eo&&eo.H===t?eo.masques:null;if(!o){const s=Yp(t);o=[];for(let i=0;i<Mn.length;i++){const a=jQ(Mn[i],s[i],t);if(!a)return null;o.push(a)}}const r=eo&&eo.H===t?eo.neiges:null;return eo={W:e,H:t,masques:o,neiges:r,brouillon:n[0],bx:n[1]},eo}let Rd=null;function HL(e){if(Rd&&Rd.H===e)return Rd.m;const t=e/nu,n=Yp(e),o={vit:Mn.map(r=>r.vit),periode:Mn.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Rd={H:e,m:o},o}function Xp(e,t){return Mn[e].periode*(t/nu)}const rv=(e,t)=>(e%t+t)%t;function ya(e,t,n,o,r,s=0,i=1,a=null,c=null,u=null){const{W:f,H:d,bx:h}=t,p=Xp(n,d),m=u??t.masques[n];h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over",h.clearRect(0,0,f,d),s&&h.setTransform(1,0,0,-1,0,s);for(let g=-rv(o,p);g<f;g+=p)h.drawImage(m,g,0,p,d);if(h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=Tt(r),h.fillRect(0,0,f,d),c&&(h.globalCompositeOperation="destination-in",h.drawImage(c,0,0,c.width,c.height,0,0,f,d)),a&&a(h),h.globalCompositeOperation="source-over",i<1){const g=e.globalAlpha;e.globalAlpha=g*i,e.drawImage(t.brouillon,0,0,f,d),e.globalAlpha=g}else e.drawImage(t.brouillon,0,0,f,d)}let u2=null;const f2=new WeakMap;function YL(e){if(!f2.has(e)){if(!u2){const t=Hp(160,160);if(!t)return null;const n=fs(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);u2=t[0]}f2.set(e,e.createPattern(u2,"repeat"))}return f2.get(e)??null}const b4=Ue(bi),x4=Ue(Wl);function XL(e,t,n,o,r=kl){const s=U.pluie,i=JL(),{lx:a,ly:c}=jL(t,n),u=C=>s.x[C]*a-na,f=C=>s.y[C]*c-OL,d=(C,P,S=1)=>{const T=u(C),R=f(C);e.moveTo(T,R),e.lineTo(T-s.couche[C]*P*S,R-P)},h=Fq(),{x:p,y:m}=U.origine,g=C=>!!h?.dedans(u(C)-p,f(C)-m,so[C].l*so[C].kz),y=C=>s.bleu[C]===0&&s.rouge[C]===0,b=fk(),M=Ap();if(M>0&&b<1){const{bleu:C,rouge:P}=U.pouvoirs,S=Io.neige;OB(e,NL,t,n,{blanc:r,encre:o,pigment:C>0||P>0?ie(ie(r,b4,S.pigment*C),x4,S.pigment*P):null,vis:(T,R)=>_B(M,R)*(1-f1(b,R)),cache:(T,R)=>!!h?.dedans(T-p,R-m,2)})}const x=Math.max(b,M);if(x>=1)return;const w=x>0?C=>s.vis[C]*(1-f1(x,so[C].tour)):C=>s.vis[C];e.lineCap="round";for(let C=0;C<fe.plans;C++){const{encre:P,epaisseur:S}=l2(C);e.lineWidth=S,e.strokeStyle=Tt(o,P),e.beginPath();for(let T=0;T<i;T++){const R=so[T];R.plan===C&&w(T)===1&&y(T)&&!g(T)&&d(T,R.l*R.kz)}if(e.stroke(),h&&h.k<1){e.strokeStyle=Tt(o,P*(1-h.k)),e.beginPath();for(let T=0;T<i;T++){const R=so[T];R.plan===C&&w(T)===1&&y(T)&&g(T)&&d(T,R.l*R.kz,1-h.k)}e.stroke()}}for(let C=0;C<i;C++){const P=w(C);if(P<=0||P>=1||!y(C))continue;const S=so[C],{encre:T,epaisseur:R}=l2(S.plan),B=g(C)?1-(h?.k??0):1;B<=0||(e.lineWidth=R,e.strokeStyle=Tt(o,T*P*B),e.beginPath(),d(C,S.l*S.kz,B),e.stroke())}if(U.pouvoirs.bleu<=0&&U.pouvoirs.rouge<=0)return;const A=ie(o,b4,fe.pigment),L=ie(o,x4,fe.pigment),E=fe.bleu.point;e.strokeStyle=Tt(L,fe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let C=0;C<i;C++)s.rouge[C]===1&&w(C)===1&&d(C,so[C].l);e.stroke(),e.fillStyle=Tt(A,fe.bleu.encre),e.beginPath();for(let C=0;C<i;C++){if(s.bleu[C]!==1||w(C)!==1)continue;const P=u(C),S=f(C);e.moveTo(P+E,S),e.arc(P,S,E,0,7)}e.fill();for(let C=0;C<i;C++){const P=s.bleu[C],S=s.rouge[C],T=w(C);if(T<=0||P===0&&S===0||(P===1||S===1)&&T===1)continue;const R=so[C],B=l2(R.plan),F=1-P-S,_=ie(ie(o,A,P),L,P<1?S/(1-P):0),$=T*(F*B.encre+P*fe.bleu.encre+S*fe.rouge.encre),z=R.l*(F*R.kz+S);z>.3&&(e.strokeStyle=Tt(_,$),e.lineWidth=F*B.epaisseur+P*.7+S*.9,e.beginPath(),d(C,z),e.stroke()),P>0&&(e.fillStyle=Tt(_,$),e.beginPath(),e.arc(u(C),f(C),Math.max(.35,E*P),0,7),e.fill())}}function WQ(e,t,n,o){const r=t.k;e.strokeStyle=Tt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=U.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function HQ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=BQ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Tt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function KL(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/tl));return{sx:e*.72,sy:t*(.42-.22*o+.3*Yf(n)),mx:e*.2,my:t*.2}}function YQ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function XQ(){return!!l.dlLab||Px()||l.gcOuverture>=0}function KQ(){const e=ee()?0:QL(U.coupAge),t=Cl(U.heure,U.etats,e,Tf());return[...t.bas,...t.encre,255*tv(U.etats),...k_(l,nQ())]}function ZQ(e){return e<.7?No(e/.7):No((1-e)/.3)}function ZL(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function nl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=ZL(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Tt(r,.55*kt.brume*ZQ(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function ej(e,t,n,o,r){const{W:s,H:i,bx:a}=t;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.globalAlpha=1,a.clearRect(0,0,s,i),XL(a,s,i,n,r),a.globalCompositeOperation="destination-in",a.drawImage(o,0,0,o.width,o.height,0,0,s,i),a.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,s,i)}function tj(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=ZL(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),nl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function nj(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=Mn[n],d=U.defile*f.vit,h=ie(r,s,Math.min(1,i*f.prof));if(a){const w=o$(n,o);if(w<=0)return;ya(e,t,n,d,h,0,w),nl(e,f,c,u,r,w);return}const p=HL(u),m=u/Tg,g=n$(n,o,c,u,h_(p,n)*m);if(!g)return;if(g.sec){ya(e,t,n,d,h),nl(e,f,c,u,r);return}const y=ge.monts,b=ie(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=ie(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Xp(n,u),crete:w=>d_(p,n,w/m)*m,perle:M,grain:null};ya(e,t,n,d,b,0,1,w=>$_(w,c,u,{...x,grain:YL(w)},g)),nl(e,f,c,u,r,g.brume)}function eE(e,t,n,o,r,s,i,a){const c=U,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,Tt(g)),w.addColorStop(1,Tt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=Yf(c.heure),{sx:L,sy:E,mx:C,my:P}=KL(n,o,c.heure);if(A<.99&&(e.fillStyle=Tt(ie(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(L,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Gt.lueur>0){const T=Gt.lueurPortee*p,R=e.createRadialGradient(C,P,6*p,C,P,T);for(let B=0;B<=8;B++)R.addColorStop(B/8,Tt(kl,.55*Gt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=R,e.fillRect(C-T,P-T,T*2,T*2)}const S=ie(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Tt(ie(S,kl,m)),YQ(e,C,P,16*p,MQ(c.jours,c.heure)),e.fill(),ng(e,n,o,u,p,1),ya(e,t,1,c.defile*.04,ie(y,b,Math.min(1,x*.35)),o*.7),lR(e,n,o,u,FL(g),a,c.defile,c.image),g8(e,u,p,0,y,c.defile,f),w}const d2=8;function oj(e,t,n,o,r,s,i){const a=U,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Yf(a.heure),{sx:y,sy:b,mx:M,my:x}=KL(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,L=ie(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),C=ie(ie(f,d,Math.min(1,p*1.7)*(1-r*.7)),kl,c),P=Gt.lueurPortee*m;return{peindre:S=>eE(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const R=(Math.min(d2-1,Math.floor(Math.max(0,T/n)*d2))+.5)/d2;let B=ie(u,f,R);w>0&&Math.hypot(S-y,T-b)<w&&(B=ie(B,L,E));const F=Math.hypot(S-M,T-x);return c>.01&&Gt.lueur>0&&F<P&&(B=ie(B,kl,.55*Gt.lueur*c*Math.pow(1-F/P,2))),F<16*m&&(B=C),B},astres:{sx:y,sy:b,rs:w,mx:M,my:x,rl:A}}}function rj(e,t,n){if(t<1||n<1)return;const o=JQ(t,n);if(!o)return;const r=U,s=ee(),{trou:i}=r.etats,a=tv(r.etats),c=a/kt.paliDedale,u=s?0:QL(r.coupAge),f=Tf(),d=Cl(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=eO(n,r.defile,()=>HL(n),s),M=zN()?YN(t,n,()=>oj(o,t,n,u?Cl(r.heure,r.etats,0,f):d,c,i,f),s):null,x=P_(e,t,n,r.origine,rQ(M?.pouls??0,s));if(x?.couvre){e.save(),D_(e,x,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Rt.defi*r.etats.defi),L=ZB(A,w),E=M?.peint?eQ(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):eE(e,o,t,n,d,{lueurs:L,attenue:A},{ef:c,et:i},f),C=l.gcPhase==="retour"?xs():null,P=VQ(d),S=BB()*(1-a);for(let B=0;B<Mn.length;B++){const F=Mn[B];if(C!==null)nj(e,o,B,C,m,g,y,s);else if(!b)ya(e,o,B,r.defile*F.vit,ie(m,g,Math.min(1,y*F.prof))),y4(e,o,B,r.defile*F.vit,S,h),nl(e,F,t,n,m);else if(!b.parti[B]){const $=ie(m,g,Math.min(1,y*F.prof)),{dec:z,opacite:O}=b,W=l4();ya(e,o,B,z[B],$,0,O[B],null,W),y4(e,o,B,z[B],S*O[B],h,W),W?tj(e,o,F,m,O[B],W):nl(e,F,t,n,m,O[B])}const _=ie(m,g,Math.min(1,y*(F.prof+.25)));for(const $ of r.vols)$.plan===B&&WQ(e,$,n,_);r.fete&&r.fete.plan===B&&HQ(e,r.fete,ie(m,g,Math.min(1,y*(F.prof+.25)*pn.encre))),B===0?(ng(e,t,n,L,w,.35),g8(e,L,w,1,m,r.defile,A)):B===1&&ng(e,t,n,L,w,.12)}const T=y/(1-a)*bn.encre;if(Jq(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Mn.map(B=>Tt(ie(m,g,Math.min(1,T*B.prof)))),image:r.image}),!s){const B=ie(ie(m,g,Math.min(1,y*1.8)),Gh,.5*eR(L)),F=b?l4():null;F?fk()<1&&ej(e,o,B,F,P):XL(e,t,n,B,P);const _=ie(m,g,Math.min(1,y/(1-a)*1.8));Wq(e,r.couloirs,r.origine.x,r.origine.y,$=>Tt(_,$))}const R=YL(e);if(R&&(e.fillStyle=R,e.fillRect(0,0,t,n)),x){iQ(e,s),sQ(e,x.sphere,s);const B=Bx(l,s);W_(e,t,n,x.sphere,B),B_(e,x,t,n,Tt(g)),H_(e,t,n,x.sphere,B)}if(qN(e,t,n,s),i>.01){const B=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=B,e.fillRect(0,0,t,n)}if(u*Xr.bords>.005){const B=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);B.addColorStop(0,"rgba(150,30,20,0)"),B.addColorStop(1,`rgba(150,30,20,${(.18*u*Xr.bords).toFixed(3)})`),e.fillStyle=B,e.fillRect(0,0,t,n)}C!==null?I_(e,t,n,C,p,m,kl,s):x&&mk(e,x,t,n),e.restore()}const kl=Ue(Ne),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function ec(){return cB(l.smokeTimer,l.agite,l.penche)}function sj(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function ij(e){const[t,n]=mB(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function aj(e){const t=ec(),[n,o]=e==="queue"?ij(t.queue):gB[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function v4(e,t,n,o,r){const[s,i]=aj(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function cj(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),v4("queue",o.queue,Pe.vie,Pe.eventail,n);const r=sj(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);v4(r.de,o.filPointe,i,a,n)}function Ll(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function sv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function tE(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function nE(e){return 1-sv((Ll(e)-tE(e))/Pe.bascule.fondu)}function oE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function lj(e){return sv(oE(e))}function uj(){const e=Pe.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=tE(n);if(Ll(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=iv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,rE(n))-i),a:Mp*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(Ll(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function fj(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function dj(e){return U.pluie.coups.length?ov(e+(U.largeur-l.width)/2):0}function hj(){if(ee())return;const e=Pe.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?fj(n):Ll(n),e.depart),r=dj(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=sv(oE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function iv(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(Ll(e),Pe.courbe))*rE(e)*(1-Pe.bascule.amincit*(1-nE(e)))}function pj(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function rE(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Ll(e),t.depart)*(2*r-1)}function mj(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const w=r[m],A=iv(w)/2;s.push([w.x-M*A,w.y+b*A]),i.push([w.x+M*A,w.y-b*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}const ot={vue:0,pans:null,image:0};function sE(e,t){const n=ec(),o=e*n.sx,r=t*n.sy,s=Math.cos(n.rot),i=Math.sin(n.rot);return[l.birdX+o*s-r*i,l.birdY+o*i+r*s]}function gj(){const[e,t]=sE(rt.noeud[0],rt.noeud[1]);return rt.pans.map((n,o)=>{const r=n.maillons+1,s=new Float64Array(r),i=new Float64Array(r);for(let a=0;a<r;a++)s[a]=e-a*n.maillon,i[a]=t+a*(.6+.4*o);return{x:s,y:i,px:s.slice(),py:i.slice()}})}function yj(){ot.vue=0,ot.pans=null,ot.image=0}function bj(){return l.gcPhase!=="none"}function xj(){const e=Ap();if(e<=0&&ot.vue<=0){ot.pans&&yj();return}const t=bj()?0:e,n=1/rt.fondu;ot.vue=t>ot.vue?Math.min(t,ot.vue+n):Math.max(t,ot.vue-n),ot.image++;const[o,r]=sE(rt.noeud[0],rt.noeud[1]),s=ot.pans?.[0];(!ot.pans||!s||Math.hypot(s.x[0]-o,s.y[0]-r)>40)&&(ot.pans=gj());const i=l.currentSpeed*l.slowMul,a=rt.vent+rt.ventAllure*i,c=ee();ot.pans.forEach((u,f)=>{const d=rt.pans[f],h=u.x.length;u.px[0]=u.x[0],u.py[0]=u.y[0],u.x[0]=o,u.y[0]=r+f*.8;for(let p=1;p<h;p++){const m=u.x[p],g=u.y[p],y=p/(h-1),b=c?0:rt.flotte.ampleur*y*Math.sin(ot.image*rt.flotte.rythme-p*.9+f*1.7);u.x[p]=m+(m-u.px[p])*rt.amorti-a,u.y[p]=g+(g-u.py[p])*rt.amorti+rt.poids+b,u.px[p]=m,u.py[p]=g}for(let p=1;p<h;p++){const m=u.x[p]-u.x[p-1],g=u.y[p]-u.y[p-1],y=Math.hypot(m,g)||1,b=d.maillon/y;u.x[p]=u.x[p-1]+m*b,u.y[p]=u.y[p-1]+g*b}})}function vj(e,t){const n=ot.pans;!n||ot.vue<=.01||(e.save(),e.globalAlpha=t*ot.vue,e.lineCap="round",e.lineJoin="round",n.forEach((o,r)=>{const s=rt.pans[r],i=o.x.length;e.strokeStyle=rt.teinte;for(let h=1;h<i;h++){const p=(h-.5)/(i-1);e.lineWidth=s.large+(s.bout-s.large)*p,e.beginPath(),e.moveTo(o.x[h-1],o.y[h-1]),e.lineTo(o.x[h],o.y[h]),e.stroke()}const a=o.x[i-1]-o.x[i-2],c=o.y[i-1]-o.y[i-2],u=Math.hypot(a,c)||1,f=a/u,d=c/u;e.lineWidth=.6,e.beginPath();for(const h of[-.8,0,.8]){const p=o.x[i-1]-d*h,m=o.y[i-1]+f*h;e.moveTo(p,m),e.lineTo(p+f*2.2,m+d*2.2)}e.stroke()}),e.restore())}function Mj(e){if(!ot.pans||ot.vue<=.01)return;const{x0:t,x1:n}=rt.bande;e.save(),e.globalAlpha*=ot.vue,e.clip(),e.fillStyle=rt.teinte,e.fillRect(t,-12,n-t,24),e.strokeStyle=rt.maille,e.lineWidth=.5,e.beginPath();for(const o of[t+.8,n-.8])e.moveTo(o,-12),e.lineTo(o,12);e.stroke(),e.restore(),e.save(),e.globalAlpha*=ot.vue,e.fillStyle=rt.teinte,e.beginPath(),e.ellipse(rt.noeud[0],rt.noeud[1],1.9,1.5,.4,0,Math.PI*2),e.fill(),e.restore()}let Ft=Dt;function iE(e,t){const n=Ft;Ft=e;const o=t();return Ft=n,o}function nr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Xb(e),s=Kb(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Ft;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Ft=h/n;const p=t();return l.birdX=f,l.birdY=d,Ft=h,p}function aE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return Uh(l.birdX,l.birdY,Ft,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return Uh(l.birdX,l.birdY,Ft,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Ft+n)*(Ft+n)}function cE(){const{birdX:e,birdY:t}=l,n=Ft*.7;return[[e,t],[e-Ft,t],[e+Ft,t],[e,t-Ft],[e,t+Ft],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function av(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??pe,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of cE())if(K2(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||K2(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function wj(e){const t=W6(e);for(const[n,o]of cE())if(K2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function cv(e){return Sf(e,l.height).some(([t,n,o,r])=>Uh(l.birdX,l.birdY,Ft,t,n,o-t,r-n))}function M4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Ft+t)*(Ft+t)}function Aj(e,t){return Uh(l.birdX,l.birdY,Ft,e.x-t,(e.y??0)-t,t*2,t*2)}function lE(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??pe;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Be()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Be()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function Cj(){Ei("ramassable");const e=l.width+22;l.relic={x:e,y:lE(e,13),s:13,bob:0,rot:0}}function kj(){Ei("ramassable");const e=l.width+22;l.braise={x:e,y:lE(e,11),s:11,bob:0,rot:0}}const ey={taille:15,pousse:2.4};function Lj(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<ey.taille}function Ej(e){if(!nr(e,()=>aE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Dt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||is(e),e.vx0=r*ey.pousse,e.vy0=s*ey.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function Sj(){if(l.svPhase==="none"){Hb(l)||(l.svTimer--,l.svTimer<=0&&Pj());return}l.svT++,l.svPhase==="salve"&&l.svT>=mn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=mn.repit&&(l.svPhase="none",l.svT=0,Lf(l,"sv"))}function Pj(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Xa(),Pp()}function Tj(){return l.svPhase==="repit"}function Dj(e){return Math.max(mn.intervalleMin,Math.round(e/mn.cadence))}function Bj(){return Math.max(mn.mecheMin,T8(Wn(mn.pres,mn.loin)))}function Rj(e){const t=e<mn.carrees,n=t?e/mn.carrees:(e-mn.carrees)/(1-mn.carrees),o=n<mn.gigognes?"gigogne":n<mn.gigognes+mn.muettes?"muette":"simple";return{carree:t,variante:o}}function Fj(e,t,n,o,r=mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function $j(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const w4={meche:Bj,hauteur:(e,t)=>Fj(e,$j(),t,l.height-t)};function Ij(){Ei("decor");const{carree:e,variante:t}=Rj(Be());e?Xd(t,w4):Yd(t,w4)}function qj(){l.bouOn=!1,l.bouT=0,l.bouPh=0,TB()}function _j(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=X.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function uE(){xx()&&_j()}function ty(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function Oj(e){return iE(X.r,()=>nr(e,()=>e.t==="gate"?av(e):cv(e)))}function fE(e){const t=e.w??pe,n=G(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Sf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=G(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function lv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:rD})}function Uj(e){const[t,n]=fE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},ex(Math.atan2(n-l.birdY,t-l.birdX),.75),D0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function Nj(e,t){const n=e.w??pe,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(dC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function dE(e,t){const[n,o]=fE(e),r=t.length;e.t==="couloir"?xg(e,t):Nj(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(X.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),a3(a.x,a.y??0),a3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;D0(n,o,s,0,1),ex(Math.atan2(o-l.birdY,n-l.birdX),1),nx(n,o,X.trophMur),lv(X.ptsMur,n,o)}function Qj(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||is(e),e.tnTouche=1,e.vx0=t*X.push,e.vy0=n*X.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*X.r,s=l.birdY+n*X.r,i=!e.bouCompte&&e.bouLife===void 0;ex(Math.atan2(n,t),i?.6:.25),D0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,nx(r,s,X.trophObjet),lv(X.ptsObjet,r,s))}function jj(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ss(t)||Ar(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&Oj(t)&&Uj(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=X.r+ty(t);r>=s||Qj(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function Gj(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function zj(){const e=EB().length,t=Math.min(X.popRMax,X.popR0+X.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ss(o)||Ar(o)||!Gj(o))continue;if(o.t==="couloir"||o.t==="gate"){iE(t,()=>nr(o,()=>o.t==="gate"?av(o):cv(o)))&&dE(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+ty(o))continue;if(i<t*X.popDetruit){o.dead=!0,D0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(nx(o.x,o.y??0,X.trophObjet),lv(X.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||is(o),o.tnTouche=1;const a=1-i/(t+ty(o));o.vx0=r/i*X.push*(.8+.9*a),o.vy0=s/i*X.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,X.popRepit),ox(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;D0(l.birdX+Math.cos(r)*X.r,l.birdY+Math.sin(r)*X.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/X.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function Vj(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,ox(.4)):(l.bouPh+=X.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/X.dur),jj(),l.bouT<=0&&(l.bouOn=!1,zj())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=X.fisDur&&dE(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));PB()}function Jj(){l.slowWave=jt.dur,l.slowGraine=Math.random()}function El(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function d1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=jt,a=l.height,c=El(e/i)*El((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function hE(e){const{veines:t,veineL:n}=jt,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function pE(){return jt.dur-l.slowWave}const Wj=new Set(["mote","dislo","bcercle","betoile","batt"]);function mE(e,t,n,o){return El((l.width-e)/n)*El(t/o)}function Hj(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||Wj.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of ys(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??pe),a=mE(o.x,i,jt.ecluseAmont,jt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??pe,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=A4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=la(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:A4(r,i,c)})}return{ecluses:t,cailloux:n}}function A4(e,t,n){const o=n+jt.caillouPad;return mE(e,t,o*jt.caillouAmont,o*jt.caillouAval)}function ny(e,t,n,o,r){return e<t?El(1-(t-e)/o):e>n?El(1-(e-n)/r):1}function oy(e,t,n){const o=jt;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*ny(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*ny(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:uv(t,r,n)}}function Yj(e,t,n){const o=(e+t)/n-t,r=Math.min(o,jt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function uv(e,t,n){const o=jt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-ny(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function gE(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=jt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function Xj(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=jt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function Kj(e){const{seedRate:t,moteMax:n,seedSpeed:o}=jt,r=Xj(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=pE();let p=f;for(let b=0;b<3;b++)p=f-d1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+d1(p,u,h),y=oy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:gE(hE(p),m,h)*uv(u,f+y.y-g,e)})}}function Zj(e,t){const{caillouPousse:n,caillouPousseR:o}=jt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function eG(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=jt,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=pE();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=hE(g.ligne),b=oy(g.ligne+d1(g.ligne,g.hx,m),g.hx,t),M=Yj(h*(u+(f-u)*y)*b.vite,p,b.serre),x=M.u;let w=g.hx+x,A=g.x+x;const L=w>l.width;L&&(w-=l.width,A-=l.width);const C=oy(g.ligne+d1(g.ligne,w,m),w,t).y-g.hy,P=L?C:Math.max(-2,Math.min(jt.glisse,C));g.y+=P,g.x=A,g.hx=w,g.hy+=P,g.lum=gE(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,T=g.y-l.birdY,R=S*S+T*T;if(e&&R<d&&R>.01){const B=Math.sqrt(R),F=(1-B/r)*s;g.vx+=S/B*F,g.vy+=T/B*F}e&&Zj(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=uv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function tG(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=Hj();e&&(Kj(t),l.slowWave--),eG(e,t)}const yE=Math.PI/180;function qo(e,t=0,n=1){return e<t?t:e>n?n:e}function C4(e){const t=qo(e);return t*t*(3-2*t)}function Kp(e=We.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Yt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return qo(1-(o-n)/Math.max(1,r-n))*t.fade}function nG(e){return We.loin*Math.pow(We.pres/We.loin,qo(e))}function bE(){if(l.apercu)return 0;if(l.tnPhase==="warn")return We.pressent*Math.min(1,l.tnWarn/Vd);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(We.pressent+(1-We.pressent)*Kp())}function xE(e=!1){return e?bE():l.peur.effroi}function oG(e,t,n=!1){const o=xE(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Yt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return vE(e,t,a/u,c/u,o)}function vE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const s0=["Non","!"],h1=.3,ME=5,wE=3.5,AE=Ub,lr=3,k4=56,L4=20;function ry(e,t,n,o){return e*(t+n+o*h1)+Math.max(0,e-1)*2*o*h1}function rG(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*h1,i:1}),s+=t+n+3*o*h1;return r}function CE(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function E4(e){if(Math.cos(e)<-.9)return!1;const t=AE+CE(e,k4,L4)+We.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=lr+k4/2,s=lr+L4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function sG(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*We.eventail*yE;let c=a;if(!E4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&E4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function iG(e=Math.random){const{peur:t}=l;t.effroi+=(bE()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Kp();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/nG(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<We.maxi&&sG(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<We.duree)}}function aG(e,t,n,o){const r=qo(e.age/We.duree),s=1+We.grossit*e.p,i=We.corps*s,a=t*s+2*ME,c=i+2*wE,u=1-Math.pow(1-r,3),f=C4(e.age/5),d=AE+CE(e.a,a,c)*f+We.elan*e.loin*u;return{x:qo(e.x+Math.cos(e.a)*d,lr+a/2,n-lr-a/2),y:qo(e.y+Math.sin(e.a)*d,lr+c/2,o-lr-c/2),l:a,h:c,corps:i,echelle:f*(1+We.rebond*Math.sin(Math.PI*qo(e.age/11))),rot:e.penche*We.penche*yE*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-C4((r-.6)/.4))}}function cG(e){return e<=0?0:e<.34?1:e<.67?2:3}function kE(e,t,n,o){const r=We.corps+2*wE,s=t-18-r<lr,i=e+12+n>o-lr;return{x:qo(i?e-12-n/2:e+12+n/2,lr+n/2,o-lr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const lG=ME;function uG(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=qo(r-c-5,0,7);if(u<1.5)return null;const f=a?qo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:qo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function H0(e,t=0,n=1){return e<t?t:e>n?n:e}function h2(e){const t=H0(e);return t*t*(3-2*t)}function fG(){return l.injecting||l.dlLock?0:Kp(Ut.portee)}function dG(e){return Ut.videLoin*Math.pow(Ut.videPres/Ut.videLoin,H0(e))}function hG(e){return Ut.cadLoin*Math.pow(Ut.cadPres/Ut.cadLoin,H0(e))}function pG(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Yt()*1.5,r-Ub),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function mG(){return Math.floor(Ut.plafond*l.avale.entree)}function gG(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=fG();o>0&&n.entree===0&&(n.entree=l.souffle);const r=mG(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/dG(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Ut.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/hG(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Ut.maxi&&(n.charge=Math.max(0,n.charge-1),pG(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ut.chute)}function yG(e){const t=H0(e.age/Ut.chute),n=Yt()*cn.dessin*.7,o=Ut.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ut.tours*2*Math.PI*Math.pow(r,1.2),a=h2(e.age/5)*(1+.3*Math.sin(Math.PI*H0(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=Ub+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Ut.corps*(1+Ut.grossit*e.q),echelle:a*(1-.85*h2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-h2((t-.82)/.18)}}function LE(e){return`−${e}`}function bG(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Ut.corps,o),texte:LE(t.perdu)}}function fv(e,t=0,n=1){return e<t?t:e>n?n:e}function EE(){return Yt()*cn.dessin*1.3}function xG(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=EE()+Qn.plein,o=Math.max(n+1,Qn.portee*Yt());return Math.pow(fv(1-(t-n)/(o-n)),Qn.monte)*e.fade}function vG(e){const t=l.happe;t.age++;const n=xG(),o=n>t.e,r=o?Qn.tension:Qn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Qn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=fv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const MG=-3;function wG(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-MG,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Qn.partie)*Math.min(1,y/8);let M=o*Qn.longueur*b;if(M>0){const A=Math.max(0,r-s-Qn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*Qn.pince*f*b*(.4+.6*fv(M/10));return w-=Qn.courbe*M*M/28,a||(w+=Qn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function AG(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return wG({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:EE(),age:o.age,reduit:t})}const CG=9;function kG(){l.serieAge=0,U$()}function LG(){l.smoke.push({x:l.birdX-CG,y:l.birdY,vx:-1.6,vy:0,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,porte:!0})}function EG(){const e=l.serieAge;e<0||(e%qm.ecart===0&&LG(),l.serieAge=e+1>(qm.bouffees-1)*qm.ecart?-1:e+1)}function SG(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function PG(e){const t=(e%sn.cadence+sn.cadence)%sn.cadence/sn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function TG(e){return 1+sn.ampleur*PG(e)}const S4=8;function DG(e){const t=[];for(const n of[0,sn.anneau*sn.second]){const o=(e-n)/sn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:S4+(sn.rayon-S4)*r,encre:sn.encre*(1-SG(o)),trait:sn.trait*(1-.6*o)})}return t}const BG=Math.ceil(sn.anneau*(1+sn.second));function SE(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const P4=8;function RG(e){const t=e/zn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:P4+(zn.rayon-P4)*n,encre:zn.encre*(1-SE(t)),trait:zn.trait*(1-.6*t)}}function FG(e){return e<0||e>=zn.rentre?null:SE(e/zn.rentre)}function $G(e){return e>=zn.yeuxApres&&e<zn.yeuxApres+zn.yeux}const IG=Math.max(zn.anneau,BG,zn.rentre,zn.yeuxApres+zn.yeux);function p2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function PE(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=Rh;if(e<t){const g=p2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*p2(h),a:f*(h<d?1:1-p2((h-d)/(1-d)))}}function qG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _G(){if(qG())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const kc=[];function OG(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function TE(){const e=l.coeursPerdus;for(;kc.length>e.length;)kc.shift()?.remove();for(;kc.length<e.length;)kc.push(OG());e.forEach((t,n)=>{const o=PE(t.age),r=kc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function UG(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>Rh.elan&&(t.glisse+=Rh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>PE(t.age)!==null)}(kc.length||l.coeursPerdus.length)&&TE()}function dv(){l.coeursPerdus=[],TE(),PR()}const NG=8;function DE(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>NG,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,w=x*x;for(let A=Math.max(0,Math.floor(g-x));A<=Math.min(n-1,Math.ceil(g+x));A++)for(let L=Math.max(0,Math.floor(m-x));L<=Math.min(t-1,Math.ceil(m+x));L++){const E=A*t+L;(L-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(x/2),L=g-Math.floor(w/2);for(let E=Math.max(0,L);E<Math.min(n,L+w);E++)for(let C=Math.max(0,A);C<Math.min(t,A+x);C++){const P=E*t+C;c(P)&&(a[P]=y,b.push(P))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const C of h){const P=C%t,S=Math.floor(C/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>x&&(x=S)}const w=h.length||1,A=m/w+.5,L=g/w+.5;let E=0;for(const C of h){const P=Math.hypot(C%t+.5-A,Math.floor(C/t)+.5-L);P>E&&(E=P)}return{pixels:h,cx:A,cy:L,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function QG(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const jG=2;function BE(e,t=1024){const n=jG,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function GG(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function sy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(GG(e,t,n,o,r)),i.putImageData(a,0,0),s}function RE(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const ih=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function zG(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-ze.lancer*(1-Math.exp(-r/ze.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=ih(1-o/ze.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(ih(o/.14),ih((1-o)/.45))}}function FE(e){return e*ze.ecart}function VG(e){return FE(Math.max(0,e-1))+ze.effrite+ze.vie[1]}const JG={cote:40,haut:220,bas:20};function m2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const p1=new Set;function WG(){for(const e of p1)e.boucle.stop(),e.cv.remove();p1.clear()}function HG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function $E(e,t,n){if(HG())return!1;const o=Ok(e,JG);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=DE(a,i,o.ch,f,{forme:"rond",petite:ze.petite*s,grande:ze.grande*s},Math.random),h=RE(a,i,f,o);if(!h||!d.length)return!1;const p=BE(d),m=sy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const R=S.cx/s,B=S.cy/s,F=QG(S.cy,o.lignes),_=o.lignes[F],$=_?(_.haut+_.bas)/2/s:B,z=(o.gauche+o.droite)/2/s,O=Math.atan2(B-$,R-z)+(Math.random()-.5)*.8,W=ze.eclat[0]+Math.random()*(ze.eclat[1]-ze.eclat[0]),H=Math.max(1.2,2*S.rayon/s),oe=ih((H-ze.petite)/Math.max(.5,ze.grande-ze.petite));g.push({b:{x:R,y:B,d:H,depart:FE(F)+Math.random()*ze.effrite,vie:ze.vie[0]+Math.random()*(ze.vie[1]-ze.vie[0]),ex:Math.cos(O)*W,ey:Math.sin(O)*W,vitesse:ze.montee*(.7+.6*oe)*(.85+.3*Math.random()),balance:ze.balance*(.5+.5*oe)*(.7+.6*Math.random()),rythme:ze.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=yn(m2("--muted"),ze.cerne.gris),M=yn(m2("--bad"),ze.cerne.faux),x=m2("--surface"),w=yn(x,ze.reflet),A=yn(x,0),L=VG(o.lignes.length);let E=0;const C=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:R,faux:B}of g){const F=zG(S,E);if(!F)continue;const _=S.d*F.s/2;if(F.encre>0){r.globalAlpha=F.encre;const W=T.x1-T.x0+1,H=T.y1-T.y0+1,oe=W/s*F.s,ue=H/s*F.s;r.drawImage(m,R.x,R.y,W,H,F.x+(T.x0/s-S.x)*F.s,F.y+(T.y0/s-S.y)*F.s,oe,ue)}if(y(T)||F.cerne<=0)continue;r.globalAlpha=.9*F.cerne;const $=F.x-.36*_,z=F.y-.4*_,O=r.createRadialGradient($,z,0,$,z,_*.6);O.addColorStop(0,w),O.addColorStop(.6,w),O.addColorStop(1,A),r.fillStyle=O,r.beginPath(),r.arc(F.x,F.y,_,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc(F.x,F.y,Math.max(.1,_-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Pi({step(){E+=1e3/Kn;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<L?!0:(P.boucle.stop(),P.cv.remove(),p1.delete(P),!1)},draw:C}),Uk(o,n),C(),p1.add(P),P.boucle.start(),!0}let ve=null,IE=null,Zp=0,Qs=0,em=!1,m1=1,iy=[],ah=0;const qE=560,_E=320,YG=qE+_E,OE=1e3;function Y0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function XG(e,t){GE(),Zp=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();IE=o,ve=document.createElement("div"),ve.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=gl(t),s.style.setProperty("--mult-l",`${ez(t)}ch`),ve.append(r,s),ve.classList.add("descente"),t>1&&ve.classList.add("withmult","porte");const i=ve;setTimeout(()=>i.classList.remove("descente"),Dh.descente+100),document.body.appendChild(ve);const a=ve.getBoundingClientRect().width;Y0(ve,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function KG(){return ve}function UE(e,t){ve&&(ve.classList.add("en-paire"),Y0(ve,e,t))}function ZG(e){if(!ve)return;const t=e.getBoundingClientRect();t.width>0&&UE(t.left+t.width/2,t.top)}function ez(e){return Math.max(gl(Math.max(1,e)).length,...yC.map(t=>gl(t).length))}function tz(e){if(!ve)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();ve.offsetWidth,Y0(ve,n.left+n.width/2,n.top)}function nz(){return IE}function oz(){ve?.classList.add("withmult")}function NE(e){if(em){m1=e;return}const t=ve,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=gl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!tm()&&(n.offsetWidth,n.classList.add("saut"))}const QE=840;function tm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function rz(e){hv(),ve&&(em=!0,iy=[setTimeout(()=>pv(e,!0),Dh.descente+Dh.lecture)])}function hv(){for(const e of iy)clearTimeout(e);iy=[],em=!1,m1=1}function sz(e){jE(e),hv();const t=ve,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(pv(e),!0)}function pv(e,t=!1){const n=ve,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++ah,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(ve!==n||r!==ah)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),em=!1;const f=m1;m1=1,f>1&&NE(f)};if(tm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(ve!==n||r!==ah)return;const f=Math.min(1,(performance.now()-c)/QE),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function iz(){ve?.classList.add("acquis")}function jE(e){Zp=Math.max(0,Math.floor(e))}const az=620;function cz(e){const t=ve,n=t?.querySelector("b");if(!t||!n)return;const o=l6(Zp,e),r=parseInt(n.textContent??"",10)||0;if(Qs&&cancelAnimationFrame(Qs),Qs=0,tm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),T4(n,{nombre:5,retard:80,teinte:"faux"}),T4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(ve!==t)return;const a=Math.min(1,(performance.now()-s)/az),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Qs=a<1?requestAnimationFrame(i):0};Qs=requestAnimationFrame(i)}function lz(e){const t=ve?.querySelector("b");t&&(t.textContent=String(e))}const In={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function T4(e,t={}){if(tm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??In.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=In.min+Math.pow(Math.random(),1.6)*(In.max-In.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=In.eclatMin+Math.random()*(In.eclatMax-In.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(In.monteeMin+Math.random()*(In.monteeMax-In.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*In.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*In.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+In.etalement+50)}}function uz(){if(!ve)return;const e=ve;ve=null,$E(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},OE)}function GE(){Qs&&cancelAnimationFrame(Qs),Qs=0,hv(),ah++,Zp=0,ve&&(ve.remove(),ve=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function fz(e){if(!ve){e();return}const t=ve;ve=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Y0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Y0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},_E)},qE)}const ut={setMult:NE,start:XG,toEl:tz,origine:nz,showMult:oz,porterFerveur:rz,valider:sz,fondre:pv,miser:jE,entamer:cz,acquire:iz,setValue:lz,bloc:KG,placer:UE,suivre:ZG,evaporate:uz,kill:GE,home:fz};function zE(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function D4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const VE=e=>Math.min(5,Math.max(1,e));function JE(e){return kf(Math.round(VE(e.p)))}function WE(e){return e.mode==="ressort"?e.cible:JE(e)}function dz(e,t,n){e.v=t,e.cible=kf(Math.round(VE(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function hz(e,t){e.v=0,e.cible=t,e.mode="ressort"}function nm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const B4=4;function pz(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/B4;for(let i=0;i<B4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(nm(e,e.cible),!1):!0}function mz(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const gz=1/60;let Qe=zE(),ay=null,i0=!1,X0=!1,cy=1,om=0,ly=[],HE=()=>{},_c=null,g2=0,R4=0,dc=1,Es=[],ur=0;function mv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const gv=()=>om*st.repere,a0=()=>st.ecart;function yz(e){ne(e),ly=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),ly.push({el:n,u:t})}}function bz(){const e=D("tiLuCorps");e&&!mv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(st.vibre)}catch{}}function YE(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=e0(e)),n&&(n.textContent=gl(F0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${e0(e)}, mise ${gl(F0(e))}`)}function K0(){const e=gv();for(const n of ly){const o=mz(n.u,Qe.p,st.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/st.fondu),i=e-o.y*a0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=JE(Qe);t!==cy&&(cy=t,YE(t),bz(),HE(t))}function ch(){ay??=Pi({step:()=>pz(Qe,gz,st.raideur,st.amorti),draw:K0}),ay.start()}function uy(e){if(dz(Qe,e,st.elan),mv()){nm(Qe,Qe.cible),K0();return}ch()}function xz(e,t){const n=e-t.getBoundingClientRect().top,o=st.rayon,r=Math.max(-1,Math.min(1,(gv()-n)/(o*a0())));return kf(Math.round(Math.min(5,Math.max(1,Qe.p+o*Math.asin(r)))))}function vz(e){e.addEventListener("pointerdown",n=>{if(!(!i0||X0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}_c=n.pointerId,Qe.mode="tire",Qe.v=0,dc=Qe.p,g2=R4=n.clientY,Es=[{t:n.timeStamp,y:n.clientY}],ch()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==_c||Qe.mode!=="tire")return;const o=n.clientY-g2;for(g2=n.clientY,dc+=o*st.sensibilite/a0(),Qe.p=D4(dc,st.elastique),Es.push({t:n.timeStamp,y:n.clientY});Es.length>2&&n.timeStamp-(Es[0]?.t??0)>100;)Es.shift()});const t=n=>{if(n.pointerId!==_c||(_c=null,Qe.mode!=="tire"))return;if(Math.abs(n.clientY-R4)<4){hz(Qe,xz(n.clientY,e)),mv()?(nm(Qe,Qe.cible),K0()):ch();return}const o=Es[0],r=Es[Es.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),uy(s*st.sensibilite/a0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{i0&&(om=e.clientHeight,XE(),K0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!i0||X0)return;Qe.mode!=="tire"&&(dc=Qe.p),Qe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;dc-=o*st.molette/a0(),Qe.p=D4(dc,st.elastique),ch(),ur&&clearTimeout(ur),ur=setTimeout(()=>{ur=0,uy(0)},130)},{passive:!1})}let F4=!1;function XE(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${st.largeur}px`),t("--repere",`${gv()}px`),t("--lu-echelle",String(st.badge)),t("--cran-echelle",String(st.cranEchelle)),t("--cran-ms",`${st.cranMs}ms`),t("--jouer-d",`${st.bouton}px`),t("--jouer-y",`${om*st.boutonHaut}px`),t("--jouer-bord",`${st.boutonBord}px`)}function Mz(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(F4||(F4=!0,vz(t)),HE=e,om=t.clientHeight,XE(),yz(n),Qe=zE(1),cy=1,X0=!1,i0=!0,YE(1),K0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function wz(){ur&&(clearTimeout(ur),ur=0),Qe.mode==="tire"&&uy(0),X0=!0,_c=null;const e=WE(Qe);return D("tiRoulette")?.classList.add("valide"),e}function Az(){return WE(Qe)}function Cz(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function KE(){i0=!1,X0=!1,_c=null,ur&&clearTimeout(ur),ur=0,ay?.stop(),nm(Qe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ce=Jn.vitrail,Re=fD,wi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Eo=(e,[t,n])=>wi((e-t)/(n-t)),Qo=e=>{const t=wi(e);return t*t*(3-2*t)},g1=e=>{const t=wi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},fy=e=>1-(1-wi(e))**3;function y2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function kz(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=wi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const oa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function Lz(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const $4=(1+Math.sqrt(5))/2,Ez=(()=>{const e=[];for(const t of[-1,1])for(const n of[-$4,$4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),li=e=>Ez[e],yv=(()=>{const e=(r,s)=>{const i=li(r),a=li(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function ZE(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Lc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Do=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],jr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],y1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],eS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],c0=e=>jr(e,1/(Math.hypot(...e)||1));function I4(e,t,n,o){const r=Lc(e,t),s=Math.cos(o),i=Math.sin(o);return Do(t,Do(Do(jr(r,s),jr(eS(n,r),i)),jr(n,y1(n,r)*(1-s))))}function dy(e,t){const[n,o,r]=yv[e],s=[li(n),li(o),li(r)].map(c=>ZE(c,t.a)),i=c0(Do(Do(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function Sz(e,t,n,o,r,s){const i=Re.petale,[a,c,u]=yv[e],[f,d,h]=[li(a),li(c),li(u)].map(O=>ZE(O,t.a)),p=(O,W)=>{const H=jr(Do(O,W),.5);return jr(H,1+(1/Math.hypot(...H)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,W,H)=>{const oe=c0(eS(Lc(W,O),Lc(H,O)));return y1(oe,Do(Do(O,W),H))<0?jr(oe,-1):oe},x=Math.floor(oa(e+.5)*3)%3,[w,A,L]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=c0(Lc(A,w)),C=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*oa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*oa(e+.8)));let P=i.angle*o+C;Math.hypot(...I4(L,w,E,.1))<Math.hypot(...L)&&(P=-P);const S=O=>{const W=Lc(O,w),H=Lc(W,jr(E,y1(W,E)));return I4(Do(O,jr(H,i.pointe*s+i.effile*o)),w,E,P)},[T,R,B,F,_,$]=[f,d,h,m,g,y].map(S),z=(O,W,H)=>({pts:[b(O),b(W),b(H)],n:M(O,W,H)});return{faces:[z(T,F,$),z(F,R,_),z($,_,B),z(F,_,$)],bord:[T,F,R,_,B,$].map(b),bord0:[f,m,d,g,h,y].map(b),n:c0(Do(Do(f,d),h))}}function tS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function q4(e){return 1-(1-Qo(Eo(Math.min(e,ce.monte[1]),ce.monte)))**1.65}function ou(e,t){const n=q4(t),o=1-n,r=Math.min(t,ce.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ce.rayonLache+(e.rayon-ce.rayonLache)*g1(Eo(t,ce.serre)),sx:1,sy:1,a:.03*r+2.4*q4(r)}}function _4(e,t){if(t<0||t>=ce.casse)return null;const n=ou(e,t);return{x:n.cx,y:n.cy,r:n.r}}function O4(e,t){const n=ou(e,t);return[n.cx,n.cy]}const rm=e=>e-ce.pose[0];function hy(e){const t=rm(e);if(t<=0)return 0;const n=e-(ce.casse-2*Re.souffle.periode);return Qo(t/Re.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Re.souffle.periode))}function Pz(e,t){const n=rm(t),o=n<=0?0:Qo(n/Re.murmure.entree);let r=0,s=0,i=0;for(const a of Re.murmure.vagues){const c=a.tour*n+a.ph,u=c0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=y1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Re.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function Tz(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function Dz(e,t){const n=Bh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function Bz(e,t){const n=ce.escortes,[o,r]=e.p0,s=Dz(n,t),i={...ou(e,ce.pose[1]),cx:o,cy:r,r:ce.rayonLache},a=c=>{const u=dy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return yv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:ce.pose[0]+(ce.pose[1]-ce.pose[0])*u/(n-1),col:s[u]}))}function nS(e,t,n,o){const r=rm(o),s=Qo((o-t.arrivee)/12),i=.42+.58*g1(Eo(o,ce.ferme)),a=fy((o-t.arrivee)/Re.nait),c=(Re.petale.min+(1-Re.petale.min)*hy(o))*s,u=Sz(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=Pz(u.n,o),m=1+(Re.souffle.ampl*hy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Re.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Re.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Qo(r/Re.chaos.entree)*s;u.faces.forEach((b,M)=>{const x=b.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*oa(w))+6.28*oa(w+.3))+.4*Math.sin(r*(.11+.05*oa(w+.7))+6.28*oa(w+.9)),L=Math.max(0,A-Re.chaos.seuil)/(1-Re.chaos.seuil)*y*Re.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let C=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(C,P)<.5)&&(C=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(C,P)||1,T=C/S*L,R=P/S*L;(x?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const F=g(B);return[F[0]+T,F[1]+R]}),col:t.col,a:wi(2*a),dos:x})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function Rz(e,t,n){const o={dos:[],devant:[]};if(n>=ce.casse||!e.escortes.length)return o;const r=ou(t,n);for(const s of e.escortes)n>=s.arrivee&&nS(o,s,r,n);return o}function Fz(e,t,n){const o=ce.casse-1,r=ou(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=nS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function $z(e){const t=Re.feuille;e.t++;const n=Qo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Re.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function oS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function Iz(e,t){const n=Re.rond;e.touche&&(e.x-=e.vent*Qo(e.t/45));const o=oS(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],L=o[(w+1)%r];o.push([(A[0]+L[0])/2,(A[1]+L[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*u+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function qz(e,t,n,o){const r=rm(n);if(n>=ce.casse||r<=10)return;const s=Re.miette,i=n-(ce.casse-2*Re.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Re.souffle.periode===Re.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=ou(t,n),u=1+Re.souffle.ampl*hy(n),f=e.escortes.filter(d=>n>=d.arrivee&&dy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=dy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function _z(e,t,n,o,r){Number.isFinite(o)&&qz(e,n,o,r),o===ce.casse&&e.escortes.length&&Fz(e,n,r);for(const i of e.feuilles)$z(i),e.rond&&Iz(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Re.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function Oz(e,t){const n=[];for(const o of e.feuilles){const r=oS(o).flat(),s=kz(o.teinte,o.col,Qo(o.t/20));n.push({pts:r,col:s,a:wi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:Lz(o.x,o.y,o.s,o.rot),col:o.col,a:wi((t.hauteur-6-o.y)/40)});return n}function Uz(e,t,n,o){const r=tS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ce.casse){if([s.cx,s.cy]=O4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ce.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ce.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ce.monte[0]?.35*Eo(t,[0,ce.ferme[1]]):0,t>=ce.monte[0]&&t<ce.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Eo(t,[ce.monte[0],ce.arret[0]]))),t>=ce.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ce.elan[0]){const b=g1(Eo(t,ce.elan));s.th=n.th+y2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*x],A=[w[0]-M*4*b-x*6*b,w[1]-x*4*b+M*6*b];let L=A;if(t>=ce.touche[0]){const E=fy(Eo(t+1,ce.touche));L=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ce.touche[1]&&(s.peur=.6*Qo(Eo(t,[ce.touche[1],ce.casse]))),s.q={libre:!0,K:L,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=O4(r,ce.casse),f=ce.lance[1]-ce.casse,d=ce.casse+f,h=[u[0],u[1]+Re.pese/2*f*f],p=b=>r.thTouche+y2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-ce.casse;m.cx=u[0],m.cy=u[1]+Re.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),w=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),L=Math.exp(-b/14);let E=c+L*((A-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const C=g1(Eo(t,ce.raccord));E+=(c-E)*C;const P=a+w*(1-C);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const S=Math.PI/2-E;m.th=S+y2(S,p(f))*.65**b;const T=w*(1-C)/x;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<ce.lance[1]){const b=fy(Eo(t+1,ce.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Qo(Eo(t,ce.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Qo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Z0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),lt=(e,t,n)=>e+(t-e)*n,xt=e=>{const t=Z0(e);return t*t*(3-2*t)},St=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Oc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(xt(e/n),xt((t-e)/n)),U4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,Nz=e=>Math.min(U4((e%197+197)%197),U4((e%431+431)%431-14)),sm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function rS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function sS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function N4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const vu=3,Mu=20,b1=3.5,Qz=Jn.debut,jz=Jn.arrivee,ds=Jn.vitrail.debut,ef=ds+Jn.vitrail.duree,Gz=128,iS=e=>e>=ef?e-(ef-Gz):e,bv=e=>e>=ds&&e<ef;function im(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function To(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:b1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Rs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function tf(e,t){if(bv(t))return Uz(e,t-ds,tf(e,ds-1),tf(e,ef));const n=iS(t),o=im(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=St(f,0,10);return Rs(o,s,d,lt(24,i,xt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=To(s,{tours:2.5,R:2.6-.5*St(f,0,12)}),o.peur=.3*(1-xt(f/30)),o.reg=sm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Oc(f,20,6);return Rs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-xt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=To(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=xt(f/14);return Rs(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=To(s,{tours:lt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*xt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=xt((f-9)/5);return o.q={...To([lt(h[0],s[0],p),lt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Rs(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=To(s,{tours:1.5,extTours:xt(f/6),R:2.4}),o.peur=lt(.9,.2,xt(f/22)),o.reg=[0,-1],o.oG=1-.95*St(f,26,33),o.oD=1-.95*St(f,29,36),o}if(n<266+vu*Mu){const f=n-266,d=Math.floor(f/Mu),h=f%Mu/Mu,p=d%2?1:-1,m=c-4,g=(m-i)/vu,y=(b1-1.5)/vu,b=xt(h/.6),M=m-g*(d+b);Rs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=St(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=To(s,{tours:1.5+y*(d+b),R:lt(2.4,2.1,(d+b)/vu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+vu*Mu);return Rs(o,s,0,i),o.sx=1+.04*St(u,0,6)-.05*St(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*St(u,1,14),o.q=To(s),o.reg=[0,0],o}function zz(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=N4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:Qz,v:0,pose:im(),fumee:[],rnd:o,vitrail:Tz(),chemin:null,rndVerre:N4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Uc(r),r}function Vz(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Jn.suitGeste?e.geste:e.geo.centre}function Jz(e){let t=0;for(const n of e.inclins)t+=n.a*Oc(e.v-n.v0,n.d,10);return t}function aS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function Wz(e){const t=im(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=Nz(n),t.reg=e.regard,e.reduit)return Rs(t,r,0,o.tige),t.q=To(r,{tours:b1}),t.rieur=e.content||e.reactions.some(g=>Hz(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=Jz(e),c=o.tige,u=2.1,f=b1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=St(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=xt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-xt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=St(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Z0(y/2)),c+=2*St(y,0,8),t.peur=Math.max(t.peur,.75*Z0(y/2)*(1-xt((y-4)/18))),u-=.3*St(y,2,22);const b=Oc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,lt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Oc(M,50,8),t.douteY=2*xt(M/12))}else if(g.type==="penche"&&y<80){const b=Oc(y,76,16);a+=.22*b;const M=St(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=St(y,34,42)+St(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Oc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=St(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(St(y,34,52)+St(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=xt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=lt(u,1.8,m),f+=.8*m,t.sx=lt(t.sx,.965,m),t.sy=lt(t.sy,1.02,m),t.oG=lt(t.oG,.72,m),t.oD=lt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<aS(g.type))&&(t.rieur=1),Rs(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=To(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function Hz(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function Yz(e){const t=im(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=xt(n/8);return t.cx=lt(r.cx,i[0],a),t.cy=lt(r.cy,i[1],a),t.th=lt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=To(s)),t.reg=sm(o[0]-t.cx,o[1]-t.cy),t}if(n<Jn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=xt((n-8)/48),f=rS(i,a,c,o,u),d=sS(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=lt(lt(Math.PI/2,h,xt((n-8)/10)),0,xt((u-.75)/.25));const p=St(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-xt((n-10)/16);return s&&m>0&&(t.q=To(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Uc(e){if(e.mode==="arrivee"){const t=tf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?Yz(e):Wz(e)}function ui(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const py=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function ba(e,t=.3){return(e.rnd()-.5)*2*t}function lh(e,t,n,o){ui(e,[t.cx+ba(e,3),t.cy+12],n+ba(e),o+ba(e),{vie:20,r0:2.2,a:.32})}function Q4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();ui(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function Xz(e,t){if(e.t<ds&&e.t%3===0){const o=py(t);ui(e,[o[0],o[1]+ba(e,1.5)],-.5,0)}if(bv(e.t))return;const n=iS(e.t);n===150&&ui(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&lh(e,t,0,1.3),(n===328||n===332||n===336)&&ui(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function Kz(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?lh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Q4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?lh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&lh(e,t,.2,1),o===76&&Q4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&ui(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function Zz(e,t){const n=e.retourU;if(n>=9&&n<13&&ui(e,py(t),-1.3*Math.cos(t.th)+ba(e),-1.3*Math.sin(t.th)+ba(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=py(t);ui(e,[o[0],o[1]+ba(e,1.5)],-.6,0)}}function j4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-ds:1/0;if(t===0&&!e.vitrail.choisi){const n=tf(e.geo,ds-1),o=tf(e.geo,ef);e.chemin=tS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=Bz(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||_z(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function eV(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<aS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=Vz(e),o=e.pose,r=n==="joueur"?[0,0]:sm(n[0]-o.cx,n[1]-o.cy);e.regard=[lt(e.regard[0],r[0],.3),lt(e.regard[1],r[1],.3)]}function tV(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-ds;if(t<Jn.vitrail.ferme[1])return null;const n=_4(e.chemin,t);if(!n)return null;const o=_4(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function nV(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&j4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=jz?(e.mode="vie",e.regard=[0,0],e.pose=Uc(e)):(e.pose=Uc(e),Xz(e,e.pose)),j4(e)):e.mode==="vie"?(eV(e),e.pose=Uc(e),Kz(e,e.pose)):(e.retourU++,e.retourU>=Jn.retour&&(e.mode="fini"),e.pose=Uc(e),e.mode==="retour"&&Zz(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,cS(e)):e.attente--))}function cS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Uc(e)}function oV(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function lS(e,t){e.geste=t,e.gesteDepuis=e.v}function rV(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Jn.retour-1;o<0?cS(e):e.attente=o}function sV(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function iV(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=V,wp(e,t.queue),e.fill(),sV(e,t),e.restore()}function aV(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,w=rS(i,u,f,a,x),A=sS(i,u,f,a,Math.min(.999,Math.max(.001,x))),L=sm(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:w[0]+L[0]*E,y:w[1]+L[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const w=x/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Z0(1-(c-13)/60,.55,1),y=M=>d[M].helice?lt(1.3,2.4,Z0((m-1-M)/10)):lt(3,2.4,M/h)*lt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,w)=>{const A=d[M-1],L=d[M];e.strokeStyle=w,e.lineWidth=x,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(L.x,L.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),V)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Cr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=V,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w)+1,x);for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w),V)}}function cV(e,t){e.fillStyle=Ye;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function lV(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=V,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function b2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=yx(t.col),e.fill(),e.globalAlpha=1}}function uV(e,t){const n=t.pose;cV(e,t);const o=t.mode==="arrivee"&&bv(t.t)&&t.chemin?Rz(t.vitrail,t.chemin,t.t-ds):null;if(o)for(const r of o.dos)b2(e,r);if(aV(e,n,t.geo.K0[1]),iV(e,n),lV(e,n),o)for(const r of o.devant)b2(e,r,b6.devant);for(const r of Oz(t.vitrail,t.geo))b2(e,r)}const Xs=16,fV=30,uS=e=>Math.max(Xs,Math.min(fV,Math.floor(e)));let Kt=null,Et=null,Ks=null,my=null,gy=[0,0];function dV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Xf(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function fS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function hV(){const e=Xf();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function dS(e,t){const n=Xf();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function hS(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?dS(t.left+t.width/2,t.top+t.height/2):null}function x1(e){if(!Kt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=dS(e.clientX,e.clientY);t&&lS(Kt,t)}function pS(){if(!Kt)return;const e=hS(document.activeElement);e&&lS(Kt,e)}function pV(e){Kt&&oV(Kt,e.signal,hS(e.cible))}function mV(e){if(!Et||!Ks)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=uS(e.top),o=Math.round(e.width+2*Xs),r=Math.round(e.height+Xs+n),s=`${e.left-Xs}px`,i=`${e.top-n}px`;Et.style.left!==s&&(Et.style.left=s),Et.style.top!==i&&(Et.style.top=i),(Et.width!==Math.round(o*t)||Et.height!==Math.round(r*t))&&(Et.width=Math.round(o*t),Et.height=Math.round(r*t),Et.style.width=`${o}px`,Et.style.height=`${r}px`),Ks.setTransform(t,0,0,t,t*Xs,t*n)}function gV(){const e=Kt;if(!e)return;const t=Xf();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){ru();return}if(Ks&&Et){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};mV(n);const o=uS(n.top);Ks.clearRect(-Xs,-o,n.width+2*Xs,n.height+Xs+o),uV(Ks,e),gx(Ks)}}function yV(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Xf(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const mS=Pi({step(){Kt&&(Kt.vitrail.rond=Kt.vitrail.feuilles.length?yV():null,nV(Kt))},draw:gV});function bV(){const e=Kt?tV(Kt):null;return e?{...e,x:e.x-gy[0],y:e.y-gy[1]}:null}function xV(e,t){ru();const[n,o]=fS();gy=[n,o];const{w:r,h:s}=hV(),i=Yl()?Jn.coinTel:Jn.coin,a=Xf()?.r.top??125;Kt=zz({F:[e+n,t+o],K0:[i,.75],tige:Jn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:dV()}),l.spectateur=!0,Et=document.createElement("canvas"),Et.className="zspectateur",Et.setAttribute("aria-hidden","true"),document.body.appendChild(Et),Ks=Et.getContext("2d"),my=Y.ecouter(pV),document.addEventListener("pointerdown",x1,{capture:!0,passive:!0}),document.addEventListener("pointermove",x1,{capture:!0,passive:!0}),document.addEventListener("keydown",pS,{capture:!0}),mS.start()}function vV(e,t,n){if(!Kt)return;if(!(n>0)){ru();return}const[o,r]=fS();rV(Kt,[e+o,t+r],n/1e3*60)}function ru(){mS.stop(),my?.(),my=null,document.removeEventListener("pointerdown",x1,{capture:!0}),document.removeEventListener("pointermove",x1,{capture:!0}),document.removeEventListener("keydown",pS,{capture:!0}),Et?.remove(),Et=null,Ks=null,Kt=null,l.spectateur=!1}const rn=uD;function G4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const x2=e=>Math.abs(e)<.001?0:e;function v2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=x2(t.bx*rn.amorti),t.by=x2(t.by*rn.amorti),t.bs=x2(t.bs*rn.amorti))}function MV(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=rn.amorti,n.by*=rn.amorti,n.bs*=rn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function wV(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*rn.biais*Math.abs(m)*i,f+=h*g*rn.biais*Math.abs(m)*i,[u,f]}function AV(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<rn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+rn.epaisseur+o.s*.5;if(a>=c+rn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=wV(d,h,u,f,a,c),g=G4(o);g.bx+=p*rn.prise,g.by+=m*rn.prise,g.bs+=G((p*-f+m*u)*rn.prise*rn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(rn.sortieMax,c-a);if(r!==null){const m=G4(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const nf=e=>{const t=G(e,0,1);return t*t*(3-2*t)},yy=e=>1-(1-G(e,0,1))**3;function CV(e,t){const n=G(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const gS=2.5*fn.depassement;function kV(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(fn.etalement*G(o,0,1))}function LV(e){const t=fn.elan*fn.trajet/(3+gS),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function EV(e,t,n){const o=e.arc;if(!o)return;const r=G(t/fn.trajet,0,1),s=CV(r,gS),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*yy(r);const u=o.r0+(e.spin??.08)*fn.trajet*.6*yy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*nf((r-.6)/.4)}function yS(e){return 1-nf(e/fn.trajet)}function by(e){const t=(e+3)/fn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:fn.tache*yy(t),pigment:fn.pigment*.32*(1-nf(t*.9-.1)),eclat:1-nf(t*1.5)}}const bS=e=>e+fn.diffusion;function SV(e,t){const n=fn.diffusion*.35;return nf((e-(t-n))/n)}function PV(e){const t=e/fn.bondPas;return t<=0||t>=1?1:1+fn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let kn=[],Hi=null,l0=null;function TV(){const e=new URLSearchParams(location.search).get("defi");return ll.find(t=>t===e)??null}function tse(e){l0=e}function xS(){kn=[],Hi=null,l0=TV()}function DV(){Ei("sac"),kn=Wt(ll);const e=kn[kn.length-1];if(kn.length>1&&e===Hi){const t=Be()*(kn.length-1)|0;kn[kn.length-1]=kn[t],kn[t]=e}}function BV(){return kn.length||DV(),l0?(Hi=l0,l0=null,kn=kn.filter(e=>e!==Hi),Hi):(Hi=kn.pop(),Hi)}const xy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let oo=null,Tn=null,Un=null,qn=null,Ro=null,en=null;const vS=1.2,MS=1.4;let v1=2.4,vy=0,wS=0,My=!1,AS={x:0,y:0};function RV(){Tn=null}function FV(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function uh(e,t){return`${x6} ${e}px ${t}`}function wy(e){try{e.letterSpacing=v6}catch{}}function $V(e,t,n,o){try{const r=FV(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,nD));wy(i),i.font=uh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*oD);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=uh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;wy(i),i.font=uh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let w=1;w<f;w+=y)h[(x*f+w)*4+3]>120&&b.push([w-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function CS(){return Bh[Math.random()*Bh.length|0]}function IV(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,AS={x:e.x,y:e.y},l.shards=[])}function qV(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Sf(o,e))t.push([r,a,c,o.w??pe]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??pe]),t.push([r,s+i/2,s+a,o.w??pe])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:CS()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function _V(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:G(m,c,n-c),y:G(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??CS()})}}function OV(){if(!oo)return;const e=G(l.shards.length,170,460),t=$V(l.injName,oo.w,oo.h,e);if(!t||!t.points.length){l.shards=[];return}v1=Math.max(1.6,t.step*.68),Tn={cx:oo.cx,cy:oo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Un=document.createElement("canvas"),Un.width=Math.round(t.pw*vS*n),Un.height=Math.round(t.ph*MS*n),qn=Un.getContext("2d"),Ro=document.createElement("canvas"),Ro.width=Un.width,Ro.height=Un.height,en=Ro.getContext("2d")}catch{Un=null,qn=null,Ro=null,en=null}_V(l.shards,t.points.length,l.width,l.height,AS);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=oo.cx+m[0],p.ty=oo.cy+m[1],p.keep=!0,p.cf=p.col??V,p.depart=kV(m[0],c,Math.random()),p.pose=p.depart+fn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-oo.cy,d.x-oo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}vy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),My=PS(),wS=bS(vy)+(My?0:fn.bondPas)}const M2=new Map;function z4(e,t){const n=`${e}${t?"+":""}`;if(M2.has(n))return M2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return M2.set(n,o),o}function kS(e,t,n,o){wy(e),e.font=uh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=V,e.fillText(t.txt,n,o)}function UV(e){if(Tn){if(l.injPhase==="mot"){NV(e,Tn);return}l.injPhase==="tirage"&&(e.save(),kS(e,Tn,Tn.cx,Tn.cy),e.restore())}}function NV(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=by(n-h.pose);if(p.pigment<=.005)continue;const m=z4(h.cf??V,!1);if(!m)continue;const g=v1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=z4("#000000",!0);if(!en||!Ro||!qn||!Un||!o)return;const r=window.devicePixelRatio||1,s=t.pw*vS,i=t.ph*MS,a=t.cx-s/2,c=t.cy-i/2,u=bS(vy);qn.setTransform(1,0,0,1,0,0),qn.clearRect(0,0,Un.width,Un.height),qn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=v1*by(n-h.pose).rayon;p<=0||qn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=SV(n,u);f>0&&(qn.globalAlpha=f,qn.fillStyle="#000",qn.fillRect(0,0,s,i),qn.globalAlpha=1),en.setTransform(1,0,0,1,0,0),en.globalCompositeOperation="source-over",en.clearRect(0,0,Ro.width,Ro.height),en.setTransform(r,0,0,r,0,0);const d=My?1:PV(n-u);en.translate(s/2,i/2),en.scale(d,d),kS(en,t,0,0),en.globalCompositeOperation="destination-in",en.setTransform(1,0,0,1,0,0),en.drawImage(Un,0,0),en.globalCompositeOperation="source-over",e.drawImage(Ro,a,c,s,i)}function LS(){D("tiScoreSlot")?.classList.remove("on"),KE(),l.tapArm=!1}function QV(){D("tawInject")?.classList.add("on")}function jV(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function GV(){LS();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}oo={cx:r,cy:s,w:n,h:o}}let xa=0,ol=0,of=!1;const zV=Dh.attente;function ES(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function VV(e,t,n){return Math.floor(ES(e,t)*F0(n))}function SS(){xa&&clearTimeout(xa),ol&&clearTimeout(ol),xa=0,ol=0}function PS(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function TS(){xa&&clearTimeout(xa),xa=0,!(of||!l.injecting)&&(of=!0,D("tiScoreSlot")?.classList.add("on"),Bi.onStake(Math.floor(l.souffle),Math.max(1,l.mult),F0(Az())))}function JV(e){of&&ut.setMult(F0(e))}function WV(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(Mz(JV),SS(),of=!1,l.tapArm=!0,xa=setTimeout(TS,zV))}function V4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function HV(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=G((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function J4(e){const t=bV();t&&AV(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?yS(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function YV(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/eD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=ZT&&(l.relic=null,qV(),xV(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)V4(n,.994,e,t),v2(n);if(J4(null),l.injT>=tD){GV();const n=BV();l.chosenKey=n,l.injName=xy[n].toUpperCase(),OV(),LS(),QV(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){HV(o,n),v2(o);continue}const r=o.depart??0;if(n<r){V4(o,.95,e,t),v2(o);continue}o.arc||LV(o),EV(o,n-r,v1),MV(o,yS(n-r)),o.a=by(n-(o.pose??0)).eclat}J4(n),n>=wS&&(l.shards=[],Un=null,qn=null,Ro=null,en=null,oo=null,WV())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<y6),l.injPhase!=="tirage"}function XV(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=wz();TS(),l.mise=VV(l.souffle,l.mult,e);const t=ut.valider(l.mise),n=l.chosenKey,o=()=>{if(ol=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){ol=setTimeout(o,400);return}Bi.onLaunch(n,e)}},r=PS()?0:st.lancer+(t?QE:0);return r>0?ol=setTimeout(o,r):o(),!0}function DS(){SS(),KE(),of=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,oo=null,Tn=null,Un=null,qn=null,Ro=null,en=null}function KV(){const e=D("tawCanvas");if(!Tn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Tn.txt,fs:Tn.fs,fam:Tn.fam,weight:x6,track:v6,x:t.left+Tn.cx,y:t.top+Tn.cy}}catch{return null}}const Ve={active:!1,dx:0,dy:0,cote:0},rf=Math.PI/180;function BS(e,t){const n=e*rf,o=t*rf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function RS(e,t){const n=t*rf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function FS(e){return{pitch:Math.atan2(e.y,e.z)/rf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/rf}}function Ay(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Cy(e){const t=(Math.abs(e)-Zi.mort)/Zi.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Zi.courbe)}function ZV(e,t){let n=Cy(Ay(e.roll,t.roll)),o=Cy(Ay(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function $S(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function IS(){return(Math.round($S())%360+360)%360}const Sl=new Map;let W4=null,Yi=[],H4=0;function qS(){Sl.clear(),Yi=[],Ve.dx=0,Ve.dy=0,Ve.cote=0}function eJ(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function fh(e){D("taw")?.classList.toggle("prise",e)}function tJ(e,t,n=performance.now()){if(e===null||t===null)return;const o=IS(),r=FS(RS(BS(e,t),o));o!==W4&&(W4=o,Yi=[],Ve.dx=0,Ve.dy=0,Ve.cote=0,fh(!1));let s=Sl.get(o);if(!s){if(Yi.length||(H4=n,fh(!0)),Yi.push(r),n-H4<Zi.prise){Y4();return}s=eJ(Yi),Sl.set(o,s),Yi=[],fh(!1)}const i=ZV(r,s);Ve.dx+=(i.dx-Ve.dx)*Zi.lissage,Ve.dy+=(i.dy-Ve.dy)*Zi.lissage,Ve.cote+=(Cy(Ay(r.roll,s.roll))-Ve.cote)*Zi.lissage,Math.abs(Ve.dx)<.02&&(Ve.dx=0),Math.abs(Ve.dy)<.02&&(Ve.dy=0),Math.abs(Ve.cote)<.02&&(Ve.cote=0),Y4()}function Y4(){Ve.active||(Ve.active=!0,D("taw")?.classList.add("tilt"))}let X4=!1,K4=!1,qi=null;const M1=new Set;function Z4(){K4||(K4=!0,window.addEventListener("deviceorientation",nJ))}function nJ(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(M1.size){const n=FS(RS(BS(e.beta,e.gamma),$S()));for(const o of M1)o(n,t)}tJ(e.beta,e.gamma,t)}function w1(){if(qi)return qi;if(typeof matchMedia!="function"||!matchMedia(Ef).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Z4(),qi=Promise.resolve(!0),qi):(qi=t.call(e).then(n=>(n==="granted"&&Z4(),n==="granted")).catch(()=>(qi=null,!1)),qi)}function _S(e){return M1.add(e),()=>M1.delete(e)}function oJ(e){Sl.clear(),Sl.set(IS(),{...e}),Yi=[],fh(!1)}function OS(){return Sl.size>0}function rJ(){if(X4||(X4=!0,!matchMedia(Ef).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){w1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||w1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const En={u:!1,d:!1,l:!1,r:!1},Sn={active:!1,dx:0,dy:0};function sJ(){let e=0,t=0,n=0;const o=En.l||En.r||En.u||En.d;return Sn.active?(e=Sn.dx,t=Sn.dy,n=e):o||!Ve.active?(En.l&&(e-=1),En.r&&(e+=1),En.u&&(t-=1),En.d&&(t+=1),n=e):(e=Ve.dx,t=Ve.dy,n=Ve.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function am(){En.u=!1,En.d=!1,En.l=!1,En.r=!1,Sn.active=!1,Sn.dx=0,Sn.dy=0}function ew(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let tw=!1;function iJ(e){tw||(tw=!0,Zo(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return uE(),t.preventDefault(),!0;const n=ew(t);return n?(En[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=ew(t);n&&(En[n]=!1)}),qb(am),rJ(),cJ(),aJ(e),lJ(e))}function aJ(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function cJ(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Sn.dx=0,Sn.dy=0):(Sn.dx=u/d,Sn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Sn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Sn.active=!1,Sn.dx=0,Sn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function lJ(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():uE()})}function hc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:ix()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(_G(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,Ff(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:pp})),l.lives<=0?(Bi.onDeath(),!0):!1)}function uJ(){const e=Math.floor(l.souffle);l.souffle=0,Tu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:pp}),l.mult>1&&(l.mult=1,Ff(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Bi.onDeath()}function fJ(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*oB(T0())*z6(l.width)*p$(),l.targetGap=G(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function dJ(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*ml(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function hJ(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*ml(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<an+s?(a=2*(an+s)-a,r<0&&(r=-r)):a>t-an-s&&(a=2*(t-an-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ss(u)||Ar(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??pe;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=G(i,d[0],d[2]),p=G(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const w=Math.sqrt(y);b=m/w,M=g/w;const A=s-w;i+=b*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,L=a-d[1],E=d[3]-a,C=Math.min(w,A,L,E);C===w?(b=-1,M=0,i=d[0]-s):C===A?(b=1,M=0,i=d[2]+s):C===L?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&B8(e)}const Fs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function pJ(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Fs.ecart+0,y:l.birdY+t*Fs.ecart+o,vx:e*Fs.elan,vy:t*Fs.elan,life:Fs.vie,maxLife:Fs.vie,r0:2,a:.26,glycine:n})}function nw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=sJ();Aq(e,t,n);const r=!l.apercu&&!l.dlLock&&(!ea()||bg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,w=t/n,A=ri*(l.injecting?.45:1)*Math.min(1,n),L=x<0?tB(l.currentSpeed*l.slowMul):1,E=l.birdX,C=l.birdY;l.birdX=G(l.birdX+x*A*L,Se,l.width-Se),l.birdY=G(l.birdY+w*A,an+Se,l.height-an-Se),s=(l.birdX-E)/(ri*L),i=(l.birdY-C)/ri}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=lB(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=fB();r&&l.smokeTimer%Fs.tous===0&&s<-.35&&pJ(1,0,c),hj(),uj(),xj();for(const x of l.smoke)x.vx===void 0?x.x-=Pe.derive:(x.x+=x.vx-(x.derive??Fs.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;l.smoke=l.smoke.filter(x=>x.life>0),cj(r,i,c),tG(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/Nb),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!hl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/cD)),!l.injecting&&!l.dlLock&&!hl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/lD)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?Yu.relique:l.slowActive?Yu.ralenti:1;if(l.frein=iB(l.frein,u),l.slowMul=l.frein*l.bouVit,fJ(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(w$(),A$(uJ)||(Sj(),xN(),RN(o))))return!1;Tp(),AC();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const x=G((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(NT-1)*x*l.tn.fade}const d=f*l.bouVit*ZD(l.width,l.height)*(l.apercu?YT:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),L$();const h=l.progress+eB(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*HT),g=!l.injecting&&!Wb(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!z5());g&&!Oh(l)&&gC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=KT&&(Cj(),l.relicTimer=g6)),y&&l.mult<V2&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(kj(),l.braiseTimer=VT)),l.spawnTimer<=0&&(!l.injecting&&HR()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!Tj()&&!ea()&&!z5()&&(l.svPhase==="salve"?Ij():KR()),l.spawnTimer=l.svPhase==="salve"?Dj(m):m));for(const x of l.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)dJ(x);else if(x.bouncy)hJ(x);else if(x.libre){const w=(x.plaqT??0)>0?l.tnScroll:ml(x.x);x.x+=((x.vx0??0)-l.currentSpeed*w)*l.slowMul,x.y=(x.y??0)+(x.vy0??0)*l.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*l.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*l.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(x.t==="couloir"?l.tnScroll:ml(x.x)),A=0;x.vx0&&(w+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(A=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=w*l.slowMul,x.y=(x.y??0)+A*l.slowMul}if(NR(),k$(),C$(),Vj(),h$()&&bU(),l.obs=l.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<l.width+80),!l.injecting&&!ea()){for(const x of l.obs)if(!(x.dead||x.inerte||ss(x)||Ar(x))){if(x.t==="gate"){if(nr(x,()=>av(x))&&hc())return!1;const w=x.cy??0,A=x.gap??0,L=x.w??pe;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+L/2<=l.birdX)if(x.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;l.progress+=E,l.souffle+=E,x.flash=16,l.floats.push({x:x.x+L/2,y:w,t:`+${E}`,life:42,col:La}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:x.x+L/2,y:w-22,t:"+50",life:60,col:La}),kG()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(nr(x,()=>wj(x))&&hc())return!1}else if(x.t==="couloir"){if(nr(x,()=>cv(x))&&hc())return!1;!x.passe&&x.x+(x.w??pe)<=l.birdX&&(x.passe=!0,l.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,nr(x,()=>M4(x,7))&&hc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[4,3,4];eg(x).map((L,E)=>[(w[E]??4)*Math.cos(L),(w[E]??4)*Math.sin(L)]).forEach((L,E)=>{x.nested&&E===1?l.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:C3(x.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,...Qh("bomb")}):l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,nr(x,()=>Aj(x,8))&&hc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[8.5,6,8.5];eg(x).map((L,E)=>[(w[E]??8.5)*Math.cos(L),(w[E]??8.5)*Math.sin(L)]).forEach((L,E)=>{if(x.nested&&E===1){l.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:C3(x.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97,...Qh("bombsq")});return}l.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),nr(x,()=>M4(x,(x.s??0)*.5))){x.dead=!0;const w=l.lives<(x.rare?Yb:lo);w&&l.lives++,l.apercu||(l.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},w&&O$())}}else if(Lj(x))Ej(x);else if(nr(x,()=>aE(x))&&hc())return!1}}for(const x of l.floats)x.y-=.6,x.life--;l.floats=l.floats.filter(x=>x.life>0),UG(),SR(),l.cueillette&&++l.cueillette.age>=IG&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!ea()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const x=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(Wx()&&jU(b,x)||b.noir)GU(b)&&(l.braise=null);else if(lg(b))b.trem=(b.trem??0)+1,b.rot+=hr.vrille*b.trem/Math.max(1,hr.tremble),b.trem>=hr.tremble&&hC();else{const w=l.birdX-b.x,A=l.birdY-b.y,L=Dt+b.s*.7;w*w+A*A<L*L&&(l.braise=null,l.mult=Math.min(V2,l.mult+1),Ff(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:yi}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(lg(M))M.trem=(M.trem??0)+1,M.trem>=Sr.tremble&&pC();else{const x=l.birdX-M.x,w=l.birdY-M.y,A=Dt+M.s*.7;x*x+w*w<A*A&&l.dlPhase==="none"&&!Di()&&!Oh(l)&&Bi.onRelicCaptured()}return tF(),V$(),QU(),EG(),iG(),gG(ee()),vG(ee()),cI(),jI(),YV()}let ow=null,Xi=null,rw=!1;function sw(e,t){t!==rw&&(rw=t,e?.classList.toggle("plie",t))}function mJ(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==ow&&(ow=e,Xi=e.getContext("2d")),!Xi)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return Xi.setTransform(s,0,0,s,0,0),Xi.clearRect(0,0,o.width,o.height),Xi.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function $s(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function xv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function iw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function ky(e,t,n,o){if(o<=n||e.length<2)return[];const r=[iw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(iw(e,t,o)),r}function or(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function gJ(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=xv(e);return ky(e,r,0,r[r.length-1]*t)}function aw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function cw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:or([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function yJ(e,t,n,o,r,s,i){const a=Math.min(o+je,t.boite.x1+r),c=Of(e),u=[];for(let L=s;L<a;L+=3)u.push(L);for(const L of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])L+r>s&&L+r<a&&u.push(L+r);u.push(a),u.sort((L,E)=>L-E);const f=e.xBouche+r,d=G(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const L of u){const E=L-r;if(L>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...cw(h,r,d),...aw(h,r,a).slice(1)),g.push(...cw(p,r,d),...aw(p,r,a).slice(1));break}L>f-d||(m.push([L,qf(e,n,E)]),g.push([L,_f(e,n,E)]))}const M=e.xPente-c+r,x=L=>L>=$p?L:0,w=x(G(M-s,0,i)),A=x(G(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:b<0?g.length:b}}function bJ(e,t,n,o,r,s,i){const a=u=>qC(t,u[0]-r,u[1]),c=t.grille?void 0:u=>oq(t,u[0]-r,u[1]);return zI(xJ(yJ(e,t,n,o,r,s,i)),$p,!0,void 0,a,c)}function xJ(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...or(i,[0,-1],[1,0],o),...s(t,e.nH),...or(a,[1,0],[0,1],r),...or(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...or(c,[-1,0],[0,-1],o),or(i,[0,-1],[1,0],o)[0]]}function vJ(e,t,n){const o=-je,r=e+je,s=-je,i=t+je,a=Math.max(0,n-je),c=[[o,t/2],...or([o,s],[0,-1],[1,0],a),...or([r,s],[1,0],[0,1],a),[r,t/2]],u=xv(c),f=u[u.length-1];return c.push(...or([r,i],[0,1],[-1,0],a),...or([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+je-a+Math.PI*a/2}}function MJ(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=vJ(t,n,o),c=xv(s),u=c[c.length-1],f=(1-r)*a,d=[ky(s,c,f,i-f),ky(s,c,i+f,u-f)];for(const h of d)$s(e,h)}function wJ(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),sw(t,!1);return}e.style.display="block";const r=mJ(e,t);if(!r||!Xi)return;sw(t,!0);const s=Xi,{width:i,height:a}=l;s.strokeStyle=V,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=Uf(),h=o.ploie,p=Math.max(0,r.rayon-je);if(c==="arrivee"){const m=ee(),g=Math.min(l.dlXG,n.xBouche+l.dlS);$s(s,bJ(n,o,a,i,l.dlS,g,p));const y=m?1:Nf(n);for(const b of o.murs){const M=jC(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,$s(s,gJ(b.base,m?1:M).map(([x,w])=>[x+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of t1(o,d,f))$s(s,m);for(const m of o.murs)$s(s,Fa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)$s(s,FC(g));const m=te.sortie;lw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...t1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Fa(g.base,g.graine,d,f,h,10),g.graine])];if(u-te.effondre<AJ)for(const[g,y]of m)$s(s,US(g,y));l.lives>0&&u>=sr.recadre&&lw(s,i,a,r.rayon,(u-sr.recadre)/(sr.recadreFin-sr.recadre));return}}const AJ=120;function lw(e,t,n,o,r){const s=Ho(r/.45),i=Ho((r-.4)/.45),a=Math.max(0,o-je);if(i<=0&&s>0){const c=(t/2+je-a)*s;for(const u of[-je,n+je])$s(e,[[t/2-c,u],[t/2+c,u]])}i>0&&MJ(e,t,n,o,i)}function US(e,t){const n=Math.max(0,l.dlT-te.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function CJ(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){EJ(e,t);return}let[o,r]=Ra(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ee()||!m?1:G(Nf(m)*1.5,0,1)}else n==="porte"?i=Ho((l.dlT/te.porte-.35)/.65):n==="effondre"&&([o,r]=US([[o,r]],.5)[0]);if(s<=.01)return;const a=da(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?V:Ne,p=h===V?Ne:V;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ne,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=V,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const kJ=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function LJ(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ye,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function EJ(e,t){const n=l.dlT,o=te.sortie,r=ee(),s=NC(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Ho(n/30):.7;LJ(e,s.x,s.y,s.r,s.tourne,f,V,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...SJ(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:da(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=G(i.k,0,1),e.fillStyle=V,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=da(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=da(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ye;for(const d of kJ){const h=f+2+d.v*(1-(1-G(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ye,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function SJ(e){const[t,n]=Ra(e,e.sortie);return{x:t,y:n}}const PJ=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function TJ(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=V,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=V,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ye;const i=a=>r[a];for(const[a,c,u]of PJ){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Ly=sr,Ey=Js,An=(e,t)=>e[t];function DJ(e,t){return si.large*(1-t*(1-G((1-e)/.2,.35,1)))}const Fd=new Float32Array(Lo),$d=new Float32Array(Lo);function BJ(e,t,n){const o=t.t;if(o>=Ey.retraitFin)return;const r=An(t.qx,0),s=An(t.qy,0),i=An(t.qx,Lo-1),a=An(t.qy,Lo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Ly.accroche?1:Mt((o-Ey.lache)/8);for(let p=0;p<Lo;p++){const m=p/(Lo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Fd[p]=An(t.qx,p)+u*g,$d[p]=An(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Lo-1,p+1),b=An(Fd,y)-An(Fd,g),M=An($d,y)-An($d,g),x=Math.hypot(b,M)||1,w=m*DJ(p/(Lo-1),d)/2;return[An(Fd,p)-M/x*w,An($d,p)+b/x*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Lo;p++)e.lineTo(...h(p,1));for(let p=Lo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function RJ(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function NS(e,t,n,o){if(t.t<Ly.accroche||t.t>=Ey.mue+Ly.efface)return;e.save(),e.globalAlpha*=1-mR(t.t);const r=An(t.qx,0)-t.vuX,s=An(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])RJ(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,si.large,o);e.restore()}function FJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,BJ(e,t,n),NS(e,t,!1,n),e.restore())}function $J(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,NS(e,t,!0,n),e.restore())}const uw=Math.PI*2;function fw(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=Dk(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=V,e.beginPath(),f.forEach((w,A)=>{const[L,E]=h(w,d);A?e.lineTo(L,E):e.moveTo(L,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[L,E]=h(A,d),[C,P]=h(A,A.z);e.moveTo(L,E),e.lineTo(C,P)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,L]=h(f[w],f[w].z);w?e.lineTo(A,L):e.moveTo(A,L)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,uw),e.fillStyle=Ne,e.fill(),e.lineWidth=1.3,e.stroke();const b=f[p-1],[M,x]=h(b,b.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,x,r*1.2,0,uw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function IJ(e,t,n){const o=e.pts[t],r=o[o.length-1];return Dk(e,t,n)(r,r.z)}function Sy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=Fx(t,c,n),f=LO(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ge.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,fw(e,t,c,f.faux?pp:V,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,fw(e,t,c,M6,3,kO(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const qJ=8,_J=350,OJ=.0015,UJ=16,dw="Quel tunnel as-tu parcouru ?",hw="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",NJ="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",QJ="Juste, c’était celui-là.",jJ="Non : c’était celui en vert.";function Ss(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function GJ(e){const t=Ss("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ss("div","tc-tete"),o=Ss("button","btn btn-retour tc-retour","Retour");o.type="button";const r=Ss("div","tc-textes"),s=Ss("p","tc-question",dw),i=Ss("p","tc-aide",hw);r.append(s,i);const a=Ss("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=Ss("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&$x(u,m)})),a.addEventListener("click",()=>{u&&Rk(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&Fk(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,b=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,x=jp(p);d(s,M?String(x):"question",()=>{s.textContent=M?x?QJ:jJ:dw,s.classList.toggle("juste",M&&x),s.classList.toggle("faux",M&&!x)});const w=M?b:p.grand>=0?NJ:hw;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const L=Bk(p);d(a,`${M},${L}`,()=>{h(a,!M),a.disabled=!L}),c.forEach((E,C)=>{const S=C<p.pts.length&&(p.grand<0||p.grand===C)?Fx(p,C,m):null,T=S?S.cx-m.x-UJ/2:0,R=S?S.caseY-m.y:0,B=p.coche===C,F=M&&C===p.choisi&&!x,_=M&&C!==p.choisi;d(E,`${!!S},${T},${R},${B},${M},${F},${_}`,()=>{h(E,!!S),S&&(E.style.transform=`translate(${T}px, ${R}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",F),E.classList.toggle("pale",_)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,ne(t),t.remove()}}}function zJ(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[b,M]=a(p),x=$5(m,g,b,M),w=x>=0&&bO(m,g,b,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:x,surCase:w},x>=0&&I5(m,x)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){MO(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>qJ&&(s.glisse=!0),s.glisse&&(xO(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){$x(g,m.i);return}const b=performance.now();i&&b-i.t<_J&&i.i===m.i?(Fk(g,m.i),i=null):i={t:b,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[b,M]=a(p),x=$5(m,g,b,M);x<0||(I5(m,x),vO(m,x,Math.exp(-p.deltaY*OJ)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const QS=.05;function A1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of Vp){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+QS;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function jS(e,t,n,o,r=QS,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=Vx[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Ys/2)*o-r,c+(d.v-Ys/2)*o-r,Ys*o+2*r,Ys*o+2*r)}}e.clip()}function VJ(e,t,n,o,r){if(t.echelle<=.01)return;const s=Wf(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ha){e.beginPath();for(const c of Vx[n])c.h<=r||e.rect(t.x+(c.u-Ys/2)*s-.1,t.y+(c.v-Ys/2)*s-.1,Ys*s+.2,Ys*s+.2);e.clip()}e.fillStyle=Ne,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=V,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=V,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function GS(e,t,n,o,r,s,i,a=!1){const c=DU(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=V,e.fill(),e.globalAlpha*=it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let dh=null;function JJ(e,t,n){const o=`${e.x}|${e.y}|${n}`;return dh?.cle!==o&&(dh={cle:o,ch:RU(e,t)}),dh.ch}Hf(()=>{dh=null});let Fo=null,Py=null,u0=null;const Oa=(e,t)=>({x:0,y:0,w:e,h:t});function zS(){const e={rogne:Up(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<LU&&!ee()?{...e,balle:WJ}:e}function WJ(e,t,n,o,r){const s=l.gcT,i=o/cs;GS(e,s,t,n,i,l.height,Ne);const a=j0(s);if(!(a>=Q0)){if(a<=ha){r();return}e.save(),A1(e,a,t,n,i),r(),e.restore()}}let Cn=null;function HJ(){const e=D("cassureFond"),t=U.largeur,n=U.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Cn||Cn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Cn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Cn.l!==t||Cn.h!==n||Cn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Cn.l=t,Cn.h=n,Cn.dpr=o);const{ctx:r}=Cn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function VS(){Cn&&(Cn.canvas.width=0,Cn.canvas.height=0,Cn=null)}function YJ(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&Op(n)<1;if(!n||!r){VS();return}const s=HJ();if(s){if(s.translate(U.origine.x,U.origine.y),o==="effondrement"||o==="entree"){KJ(s,e,t);return}Dg(s,n,Oa(e,t),zS()),XJ(s,()=>w_(s,n,Up()))}}Hf(VS);function XJ(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function KJ(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Oa(t,n),i=e.globalAlpha;if(ee()){const T=Wo(r).entree;if(T<=0)return;e.globalAlpha=i*T,Dg(e,o,s,zS()),e.globalAlpha=i;return}const a=rC(r);if(a<ZJ)return;const c=vl(r,!1),u=vl(Math.max(bs,r-G_),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=Kl(s),d=c.r/gk(),h=Up(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(T,R)=>[f.cx+(T-c.x)/d,f.cy+(R-c.y)/d],[M,x]=b(p,m),[w,A]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Dg(e,o,s,{rogne:{x:M,y:x,w:w-M,h:A-x},rayonMax:u.r/d*(1+eW),zephyr:!1,lueur:kk(r)}),e.restore();const L=h.x-u.x,E=h.x+h.w-u.x,C=h.y-u.y,P=h.y+h.h-u.y;Math.max(Math.hypot(L,C),Math.hypot(E,C),Math.hypot(L,P),Math.hypot(E,P))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const ZJ=.01,eW=.05;function tW(e){const t=D("lavisFond")?.clientHeight||l.height;return Vh(e,t).y-U.origine.y}function nW(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=xs();if(ee()){Sy(e,o,Oa(t,n),yg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=U.origine.y;Sy(e,o,Oa(t,n),1,!1,(c,u)=>r$(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function oW(e,t){const n=l.gcChoix;if(!n)return null;const o=Fx(n,n.iVrai,Oa(e,t)),[r,s]=IJ(n,n.iVrai,o);return{x:r,y:s}}let Ui={masque:"",stick:"",bandeau:""};function rW(e,t,n){if(l.gcPhase!=="retour")return;const o=xs(),r=ee(),s=l.gcChoix,i=D("tawCanvas");if(Fo&&s&&i){const u=tW(o),f=ge.page.masque,d=r?yg(o)<=0:u-f>=n;Fo.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(yg(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ui.masque&&(Ui.masque=h,Fo.racine.style.maskImage=h,Fo.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ui.bandeau&&(Ui.bandeau=a,wC((u,f)=>l$(u,f,o,r)));const c=(r?o>=cC.main?1:0:u$(o)).toFixed(2);if(c!==Ui.stick){Ui.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function sW(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Oa(t,n),s=l.gcChoix;if(!s)return!0;const i=ee(),a=mO(o,i);Sy(e,s,r,a,i);const c=D("tawCanvas");return c&&iW(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,hh()),!0}function iW(e){return Fo||(Fo=GJ(e.parentElement??document.body),Py=zJ(e,()=>({ch:l.gcChoix,b:Oa(l.width,l.height),ouvert:hh()})),u0=t=>{const n=l.gcChoix;if(!(!n||!hh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")wO(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||AO(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",u0,!0),Fo.racine.addEventListener("click",t=>{hh()||(t.preventDefault(),t.stopPropagation())},!0),Fo)}function hh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&gO(l.gcTube)}function aW(){Fo?.retirer(),Fo=null,Py?.(),Py=null,u0&&window.removeEventListener("keydown",u0,!0),u0=null}function cW(){aW(),Ui={masque:"",stick:"",bandeau:""}}Hf(cW);let v,ph=null;function Ao(e){return ph??e}function lW(e){v=e}let pw=!1,mw=!1;function uW(e,t){if(e===pw&&t===mw)return;pw=e,mw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function C1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function fW(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;C1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;C1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function JS(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function WS(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);JS(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function HS(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);JS(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Ty(e,t){v.fillStyle=e;for(let n=0;n<4;n++)WS(t,n);v.fillStyle=Jf(e,.35);for(let n=0;n<4;n++)HS(t,n)}function dW(e,t,n){v.fillStyle=e,WS(t,n),v.fillStyle=Jf(e,.35),HS(t,n)}function YS(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function hW(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function Dy(e,t){if(e.muet)return;const n=eg(e),o=(.3+.7*G((e.life??0)/Math.max(1,e.fuse??1),0,1))*rl;v.save(),v.globalAlpha=o,v.strokeStyle=V,v.fillStyle=V,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*hW(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Id(e){return e==="mote"?Ea:yi}function pW(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-mp/2)}function XS(e,t,n,o,r,s=gp.lavis){Kk(v,e,t,n,o,r,s)}function KS(e){const{couleur:t,alpha:n}=Kd(e*Sr.terniT,Hl);return{couleur:t,alpha:n,queue:Jf(t,si.encre),alphaQueue:n*si.opacite}}function mW(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=KS(e.terni);FJ(v,e,t,n)}function gW(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=KS(e.terni);$J(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,XS(0,0,e.largeur,t,e.a*n),v.restore())}function By(e){const t=e.y??0;if(e.t==="bomb"){const o=zf(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Vf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function yW(e){const t=e.gc,n=jx(e),o=l.gcT,r=e.x-t.x0,s=ci(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?La:Ao(Ye):Ao(V),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&gw(a.poly,r,s);v.fill();for(let a=i?va:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||ZS(AU(u))!==a||(c||v.beginPath(),gw(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/va,v.fill())}v.globalAlpha=n,rl=n*aL(e),(e.t==="bomb"||e.t==="bombsq")&&rl>0&&Dy(e,By(e)),rl=1,v.globalAlpha=1}const va=8;function ZS(e){return Math.max(0,Math.min(va,Math.round(e*va)))}function gw(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let rl=1,$u=1;function Ry(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?La:Ao(Ye);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??pe;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Ty(gn(Id("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Kd(e.terni,gn(yi),hr),o=n?n.couleur:gn(Id("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Kd(e.terni,gn(yi),hr),o=n?n.couleur:gn(Id("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?dW(o,s,e.branche):Ty(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:gn(Id("mote")),alpha:1}:Kd(e.terni,gn(Ea)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=mp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Ao(Ye);const n=W6(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Ao(V);for(const{cote:n,rect:o}of ys(e,l.height)){const[r,s,i,a]=o,c=Hk(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Ao(V),v.strokeStyle=Ao(V),v.lineWidth=2;const n=zf(e);v.beginPath(),v.arc(e.x,t,n,0,7),i1(e)?v.stroke():v.fill(),Dy(e,By(e));return}if(e.t==="bombsq"){v.fillStyle=Ao(V),v.strokeStyle=Ao(V),v.lineWidth=2;const n=Vf(e);C1(e.x-n,t-n,n*2,n*2,3),i1(e)?v.stroke():v.fill(),Dy(e,By(e));return}if(e.t==="heart"){const n=e.rare?Ea:Hl,o=e.rare&&!ee()?TG(e.battu??0):1,r=(e.s??0)*Qx*o;XS(e.x,t,r,n,1,gp.cueilli),e.rare&&(v.globalAlpha=.75*$u,v.strokeStyle=Jf(n,.35),v.lineWidth=.8,v.beginPath(),Xk(v,e.x,t,r+sn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Ao(V),v.strokeStyle=Ao(V),v.lineWidth=2,fW(e)}function bW(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function yw(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*bW(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const bw=new WeakMap;function xW(e){const t=Yt()*cn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*cn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=V;const i=t*GT+hx()*cn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(bw.get(e)??0)+1;bw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,yw(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,yw(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function xw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ne,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=V,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=V,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function e9(e,t,n=1){xw(2,-5,e,t,n),xw(2,5,e,t,n)}function vW(){v.strokeStyle=Ne,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function vw(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=V,v.lineWidth=1,v.lineJoin="round",v.fillStyle=U0(Ne,We.papier),C1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=uG(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ne,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=vv(r),v.fillStyle=V,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(s0[0]).width,M=v.measureText(s0[1]).width,x=-ry(s,b,M,r)/2;for(const w of rG(s,b,M,r))v.fillText(s0[w.i],x+w.x,.5);v.restore()}function vv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function MW(){if(l.apercu)return;const{bulles:e}=l.peur,t=ee(),n=t?cG(Kp()):0;if(t?n===0:e.length===0)return;v.save(),v.font=vv(We.corps);const o=v.measureText(s0[0]).width,r=v.measureText(s0[1]).width;if(t){const s=ry(n,o,r,We.corps)+2*lG,i=kE(l.birdX,l.birdY,s,l.width);vw(i.x,i.y,s,i.h,We.corps,n,0,1,1,i.tx,i.ty)}else{const s=ry(1,o,r,We.corps);for(const i of e){const a=aG(i,s,l.width,l.height);vw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function Mw(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=vv(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ne,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=V,v.fillText(e,0,.5),v.restore()}function wW(){if(!l.apercu){if(ee()){const e=bG(kE(l.birdX,l.birdY,0,l.width).h);e&&Mw(e.texte,e.x,e.y,Ut.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=yG(e);Mw(LE(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function AW(){const e=l.cueillette;if(!e||ee())return;const t=FG(e.age);t!==null&&Ry({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ea:Hl,o=RG(e.age);for(const r of e.rare?DG(e.age):o?[o]:[])v.strokeStyle=U0(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const pc=[2,80,87],mh=[40,171,186],CW=[74,145,159],sf=()=>Dp(CW),Fy=[1,99,111],ww=[24,102,113],t9=[15,109,122],kW=[171,211,235],LW=[3,79,88],xn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,EW=18;function ln(e,t){const n=1/(Ms()||1),o=Math.min(255,(pc[0]+(mh[0]-pc[0])*e)*n),r=Math.min(255,(pc[1]+(mh[1]-pc[1])*e)*n),s=Math.min(255,(pc[2]+(mh[2]-pc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Mv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Zs(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?AB(u,r,s):[0,0],h=e*(1+t*(.5+.5*Mv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function k1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ei(e,t=!0){const n=e.length,o=k1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=k1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function Aw(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=G((.5+.5*Mv(u-n*1.7,t*1.4))*o,0,1),d=k1(e,a===0?i-1:a-1,a),h=k1(e,a,c),p=e[a];v.strokeStyle=ln(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let w2=null;function SW(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function PW(){if(l.bouOn){const e=l.bouPh,t=X.r,n=X.dur-l.bouT-(ee()?0:X.ondeImplo),o=G(n/EW,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=X.endWin){const x=l.bouT/X.endWin,w=3+Math.round(x*15),A=.92-.62*(1-x)*(1-x);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*x*x,a=(1-x)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,xn(sf(),0)),h.addColorStop(.66,xn(sf(),(.06*r).toFixed(3))),h.addColorStop(.88,xn(Fy,(.18*r).toFixed(3))),h.addColorStop(1,xn(Fy,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=Zs(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=ln(.06,.2*r),ei(y),ei(Zs(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=Zs(t*p,.3+a,e*.85+.6,m,g,f),M=Zs(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=ln(.22,.42*r),ei(b),ei(M,!1),v.fill("evenodd"),Aw(b,e*.85,m,i,r,1.1),Aw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const w=x/22*6.2832+m*.8,A=.5+.5*Mv(w,e*.7+x*.13),L=(.86+.04*Math.sin(e*.9+x))*t,E=L+(.1+.12*A)*t,C=.16*Math.sin(e*.6+x*1.7),P=G(A*i,0,1);v.strokeStyle=ln(P,(.1+.3*P)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*L,Math.sin(w)*L);const S=w+C,T=(L+E)/2;v.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(w+C*.4)*E,Math.sin(w+C*.4)*E),v.stroke()}w2??=SW();for(const x of w2){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const w=x.r+.07*Math.sin(e*1.3+x.ph*2),A=G((w-.76)/.4,0,1)*i;v.fillStyle=ln(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(x.a)*w*t,Math.sin(x.a)*w*t,x.s,0,7),v.fill()}v.restore()}else w2=null;_W(),UW(),NW(),jW()}function TW(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ee()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=xn(sf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,xn(ww,0)),r.addColorStop(1,xn(ww,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const DW={bleue:bi,rouge:Wl};function BW(){if(!ee())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=U0(gn(DW[e.cote]),Number((ct.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function RW(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,X.r*.8,l.birdX,l.birdY,X.chaleurR);return e.addColorStop(0,xn(mh,.95)),e.addColorStop(.25,xn(sf(),.8)),e.addColorStop(.6,xn(Fy,.35)),e.addColorStop(1,xn(t9,0)),e}function FW(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function $W(e){const t=X.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??pe;return Math.abs(G(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function IW(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function qW(e){const t=e.bouFis;if(!t)return;const n=G((t.t+1)/X.fisDur,0,1),o=e.w??pe,r=IW(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of ys(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=G(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=ln(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function _W(){if(l.bouOnde<0||!l.bouOn||ee())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=X.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<X.ondeImplo){const a=l.bouOnde/X.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ei(Zs(f,.08,s*.9,s*.3)),v.strokeStyle=ln(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,xn(kW,(.85*d).toFixed(3))),h.addColorStop(.5,xn(sf(),(.45*d).toFixed(3))),h.addColorStop(1,xn(t9,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-X.ondeImplo)/X.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;ei(Zs(u,.1,s*.9,s*.3)),v.fillStyle=ln(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=ln(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);ei(Zs(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=ln(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function OW(e,t){if(e===0){YS(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function UW(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?G(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),OW(e.forme,e.s),v.globalAlpha=t,v.fillStyle=V,v.fill(),v.fillStyle=ln(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function NW(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=G(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=ln(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Ye):(v.globalAlpha=1,v.fillStyle=ln(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function QW(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?xn(LW,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function jW(){if(l.bouPop<0)return;const e=l.bouPop/n8,t=1-(1-e)*(1-e)*(1-e),n=X.r+(l.bouPopR*1.05-X.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=ln(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),ei(Zs(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=ln(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function GW(){const{braise:e}=l;if(!e)return;v.save();const t=gn(yi);v.fillStyle=t;const n=e.noir?[]:cx(e,hr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!ee()?$8(e.trem,hr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=hL(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{pL(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Ty(t,e.s),v.restore()}function zW(){const{relic:e}=l;if(!e)return;v.save();const t=gn(Ea);if(!l.injecting){v.fillStyle=t;for(const r of cx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!ee()?$8(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=pW(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=mp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function VW(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=gn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=gn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function JW(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function WW(){if(l.shards.length){v.save();for(const e of l.shards){let t=G(e.s/6,.25,1);if(e.a!==void 0&&(t*=G(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of JW(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?yx(e.col):V,v.fill(),v.restore()}}v.restore()}}function HW(){if(l.pulses.length){v.save(),v.strokeStyle=V,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/y6;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function YW(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=G(G(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let A2=!1;function XW(){v.globalAlpha=1;for(const e of mj(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>K6(i.glycine??0,i.life/i.maxLife*nE(i)*Z6(Mp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function KW(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=PF(l.gcT);if(t<=.01)return;const n=pl(Cr(),rs()),o=_e.lisere.largeur;for(let r=va;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ss(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?ZS(jx(a)):va)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&i1(a))!==s)){for(const u of nU(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=_e.lisere.force*t*r/va,v.lineWidth=s?Nx+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function n9(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=V,v.strokeStyle=V,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(ZW()||tH()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!A2){A2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),n9(e),v.restore(),A2=!1;return}const n=dq();if(l.dlBoule>0||n>0){lH(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const x=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/x)%2===1}const r=l.rebuildT>0?1-l.rebuildT/p6:1;if(l.rebuildT>0){v.save(),v.fillStyle=V;for(let x=0;x<11;x++){const w=x*.5712+r*.9,A=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const L=2.2+x*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(w)*A,l.birdY+Math.sin(w)*A),v.rotate(w+r*3),YS(0,0,L),v.fill(),v.restore()}v.restore()}vj(v,v.globalAlpha),v.save(),v.translate(l.birdX,l.birdY);const s=ec();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const x=r-1,A=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(A,A),v.globalAlpha*=Math.min(1,r*1.9)}const i=ee(),a=l.gcPhase==="montee"?o9(l.gcT,i):0,c=l.gcPhase==="montee"?wv(l.gcT,i):0,u=l.gcPremier,f=l.gcT-$e.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?x=>(u.noirZephyr.get(x)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(x,w)=>(u.noirYeux.get(100*x+w)??1/0)<=f:void 0,g=a>ha||d;g&&(v.save(),A1(v,a,0,0,1,h));const y=AG(s.rot,i);y?(v.beginPath(),yB(s.queue).forEach((x,w)=>{const[A,L]=y(x);w?v.lineTo(A,L):v.moveTo(A,L)}),v.closePath()):wp(v,s.queue),o?v.stroke():v.fill();const b=l.gcPhase==="montee"&&i?K8(l.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Ex,v.strokeStyle=pl(Cr(),rs()),v.stroke(),v.globalAlpha=x,v.strokeStyle=V,v.lineWidth=1.5}g&&v.restore(),o||Mj(v);const M=c>ha||p;if(M){v.save();const x=l.gcPhase==="montee"?dl(l.gcT):0;jS(v,c,Jp(x),Wf(x),void 0,m)}if(l.stunTimer>0)v.strokeStyle=V,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=l.cueillette!==null&&$G(l.cueillette.age),w=l.gcPhase==="montee",A=w?dl(l.gcT):xE(i);if(x)vW();else if(A>.01){const L=w?r9(vl(l.gcT,i),l.birdX,l.birdY,1,A):oG(...a1(l.lookX,l.lookY),i),E=y?(C,P)=>{const[S,T]=y([C,P],Qn.yeux);return[S-C,T-P]}:void 0;Pf(v,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:We.yeux),L,E)}else{const[L,E]=a1(l.lookX,l.lookY);e9(L,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function o9(e,t){return e<Ya?j0(Math.max(0,e-$e.relais),t):j0(e,t)}function wv(e,t){return e<Ya?V5(Math.max(0,e-$e.relais),t):V5(e,t)}function ZW(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ee(),t={x:l.birdX,y:l.birdY},n=Dx(e),o=Rx(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&C2(o,0,o.alpha*(1-o.roule)),o.roule>0&&C2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=pl(Cr(),rs());GS(v,r,o.x,o.y,o.echelle,l.height,s);const i=Jx(r)>.01;return C2(o,o.roule,o.alpha,o9(r,!1),i),i&&eH(o,t,n),!0}function eH(e,t,n){const o=l.gcT,r=dl(o),s=ec(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Jp(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=JJ(t,n,z_()),p=IU(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=wv(o,!1);m>=Q0||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>VJ(v,g,y,r,m)),v.restore())}function tH(){if(l.gcPhase!=="retour")return!1;const e=xs(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ee()?c$(e,t,n):a$(e,oW(l.width,l.height)??t,t,n);return o&&nH(o),!0}function nH(e){const t=ec();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),wp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,ax(v,e.roule,cs,t.queue)}v.fillStyle=V,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ge.reserve.filLarg)/n,v.strokeStyle=V,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Cr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=a1(l.lookX,l.lookY);e9(r,s,t.ouv)}else Pf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function C2(e,t,n,o=0,r=!1){if(o>=Q0)return;const s=ec(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>ha;a&&(v.save(),A1(v,o)),v.fillStyle=V,ax(v,t,cs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Ex/e.echelle,v.strokeStyle=pl(Cr(),rs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:Wo(l.gcT).entree,u=dl(l.gcT),f=e.croise?0:wv(l.gcT,!1);c<1&&!r&&f<Q0&&(v.globalAlpha=n*(1-c),f>ha&&(v.save(),jS(v,f,Jp(u),Wf(u))),Pf(v,Math.max(s.ouv,Math.min(1,u*3)),u,r9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ha&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&A1(v,o,e.x,e.y,e.echelle),ck(v,e.x,e.y,cs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:pl(Cr(),rs()),liseA:e.lisere}),v.restore())}function r9(e,t,n,o,r){const[s,i]=a1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return vE(s,i,a/u*o,c/u*o,r)}function qd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const oH=[-2.05,-1.35,-.7,-.05,.6,1.25],rH=[-1.75,-.85,.25],sH=10,iH=8,aH=60;function cH(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=V,v.lineCap="round",v.lineWidth=1,oH.forEach((s,i)=>{if((Math.floor(o/iH)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,rH.forEach((s,i)=>{const a=aH,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ne,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function lH(e,t){const n=te.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=fR(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(qd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(qd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/sH),b=qd(y)*Math.PI*2,M=.55+.45*qd(y+71),x=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),L=d*(1-.18*w);if(dR(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,L),v.rotate(u),v.fillStyle=V,ax(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Pf(v,1-o,h,x),v.restore()}v.restore(),cH(m,g,h),a>0&&TJ(v,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function cm(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),YJ(e,t),sW(v,e,t)){Y3();return}nW(v,e,t),TW(e,t),QW(),BW(),MW();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),KW();const o=RW();for(const r of l.obs){if(r.dead||ss(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){yW(r);continue}r.gc&&($u=jx(r),rl=$u*aL(r),v.globalAlpha=$u);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Xb(r),c=Kb(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}Ry(r);const i=r.bouChaud??0;if(i>0||o&&FW(r)&&$W(r)){const a=v.globalAlpha;i>0?(ph=ln(i,1),v.globalAlpha=a*i):(ph=o,v.globalAlpha=a*l.bouFond),Ry(r),ph=null,v.globalAlpha=a}r.bouFis&&qW(r),s&&v.restore(),r.gc&&($u=1,rl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=G(r.life/Ke.eclatVie,0,1),v.fillStyle=V,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&xW(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=gn(bi),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),uW(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),VW(),GW(),zW(),UV(v),WW(),HW(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=G(r.life/42,0,1),v.fillStyle=r.col||M6,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",XW();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?La:r.pouvoir===void 0?pB(i):gn(uL(r.pouvoir));const a=r.bulle?lj(r):1,c=r.life/r.maxLife*a*Z6(r.a??Mp,i);if(r.bulle){const u=pj(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,K6(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}YW(l.slowMotes,gn(bi)),CJ(v),mW(),AW(),wW(),Y_(v,e,t),n9(n),gW(),PW(),Y3(),_N(v,e,t),UN(),wJ(),gx(v,rs()),NN(v),rW(v,e,t)}const Cw=24,kw=8;function uH(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Se+Cw,c=n-Se-Cw;for(let u=t*.2;u<=t*.4;u+=kw)for(let f=a;f<=c;f+=kw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,fH(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function fH(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of ys({...e,x:t},r))a=Math.min(a,dH(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Se,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/ri*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Se}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Se}function dH(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Se}let _i=null,Lw=null;function s9(){if(_i)return _i;const e=k("tawCanvas");return _i=Ib(e,(t,n)=>{l.width=t,l.height=n,l.birdX=G(l.birdX,Se,t-Se),l.birdY=G(l.birdY,an+Se,n-an-Se)}),lW(_i.ctx),l.width=_i.width,l.height=_i.height,_i}const i9=OT(()=>a9());function hH(){const e=d6(),t=e?performance.now():0;cm(),e?.("vol",performance.now()-t)}function xo(){return Lw??=Pi({step:i9.pas,draw:hH}),Lw}const Ew=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function a9(){if(!l.apercu)return nw();const e=Ew.map(n=>l[n]),t=nw();return Ew.forEach((n,o)=>{l[n]=e[o]}),t}const pH=40;function mH(e){Lv({garderTenue:!0},!0),lm(),l.apercu=!0,e&&gH(e(l.width,l.height)),xo().start()}function gH({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+pH)/t),cm()}function yH(e){if(!l.apercu)return;const t=uH(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function bH({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,p9(),(oi.actif||Cv!==null)&&(Lf(l,null),xS()),(!e||!OS())&&qS(),kv(),Tp())}function Av(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function c9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",xo().stop(),am(),D("tawPauseOverlay")?.classList.add("on"),Av(!0))}function l9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Av(!1),xo().start())}function $y(){l.injecting||l.apercu||(l.phase==="play"?c9():l.phase==="paused"&&l9())}function nse(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",xo().stop(),am(),!0)}function ose(){l.phase==="paused"&&(l.phase="play",xo().start())}function rse(){return l.phase!=="paused"||(l.phase="play",a9(),cm(),l.phase!=="play")?!1:l.injecting?(xo().start(),!1):(l.phase="paused",!0)}function sse(e){i9.regler(e)}let Cv=null;function ise(e){Cv=e}function xH(){l.apercu||bx()&&(l.slowActive=!0,l.slowTimer=Nb,Jj())}let gh=0;const vH=["left","top","width","height"];function u9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function f9(e){for(const t of vH)e.style.removeProperty(t)}function L1(){gh&&window.clearTimeout(gh),gh=0;const e=k("tawStage");e.classList.remove("part","revient"),f9(e)}function MH(){L1();const e=k("tawStage"),t=()=>{L1(),e.classList.remove("show"),lm()};if(!u9(e))return t();e.classList.add("part");const n=$b(e);if(!(n>1))return t();gh=window.setTimeout(t,n)}let yh=0;function f0(){yh&&window.clearTimeout(yh),yh=0;const e=k("tawResult");e.classList.remove("part"),f9(e)}function wH(){f0();const e=k("tawResult"),t=e.classList.contains("show")&&u9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=$b(e);return n>1?(yh=window.setTimeout(f0,n),!0):(f0(),!1)}const d9="distance",h9="duree",Sw={libre:"Vol terminé",jour:"Vol du jour"};function AH(){l.phase="over",l.live=!1,xo().stop(),dv(),Wp(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,oi.actif){const n=oi.finir(e);Vo("#tawResult .g-over-title").textContent=Sw.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${oi.resultat().meilleur}`)}else{const n=Rm("zephyr",e);Rm(d9,l.progress);const o=Math.floor(l.dureePas/Kn);Rm(h9,o),At.noterVol({duree:o,score:e,distance:l.progress}),Vo("#tawResult .g-over-title").textContent=Sw.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Hu("zephyr")}`)}MH(),f0(),k("tawResult").classList.add("show")}function lm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function kv(){D("tawStick")?.classList.add("on")}function CH(){xo().stop(),ru(),dv(),Wp(),Fb(null),Y.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,am(),L1(),f0(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),lm()}function p9(){const e=oi.commencer();Fb(e??Cv),Y.jour(e!==null),BT()}function kH(){Fb(null)}function Lv({garderTenue:e=!1}={},t=!1){const n=wH();L1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=s9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),ru(),dv(),Wp(),t?kH():p9(),nB(),qj(),F$(),DS(),xS(),l.phase="play",l.live=!0,(!e||!OS())&&qS(),gr("tawScore",0),gr("tawSouffle",0),Ff(!1),as(),AC(),kv(),D("tawPauseOverlay")?.classList.remove("on"),Av(!1)}function m9(){xo().start()}function g9(e={}){Lv(e),m9()}function LH(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function EH(){RV(),cm()}function SH(){xo().stop(),l.phase="suspended"}function PH(e,t=0,n=0,o=e){jV(),D("tiScoreSlot")?.classList.remove("on"),DS();const r=o?l6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,as(),l.relicTimer=g6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,vp(),vV(l.birdX,l.birdY,t);const i=Math.round(m6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),kv(),xo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,xo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,Ff(!1)),!o){Tu(0),gr("tawScore",Math.floor(l.score)),as(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Tu(r),m&&ut.suivre(m);const g=t>0?Math.max(200,t-YG):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-x,3);gr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(ut.setValue(A),Tu(A),m&&ut.suivre(m),x<1){requestAnimationFrame(b);return}gr("tawScore",p),ut.setValue(0),Tu(0),ut.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let Pw=!1;function TH(){if(Pw)return;Pw=!0,s9(),mC({onDeath:AH,onRelicCaptured:IV,onStake:(t,n,o)=>{lm(),ut.start(t,n),requestAnimationFrame(()=>ut.toEl("tiScoreSlot")),n>1?ut.porterFerveur(ES(t,n)):ut.setMult(o)}}),iJ({togglePause:$y,activateSlow:xH,fireTirage:XV}),k("tawAgainBtn").addEventListener("click",()=>g9());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),$y()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),l9())}),qb(()=>{l.phase==="play"&&c9()}),Tp()}function DH(e){l.gaugesHeld=e}const zt={install:TH,start:g9,preparer:Lv,envol:m9,placeDeDepart:LH,apercu:mH,choisirDepart:yH,finApercu:bH,stop:CH,suspend:SH,togglePause:$y,resumeFromInjection:PH,arreterSpectateur:ru,holdGauges:DH,nameInfo:KV,hideName:EH,features:gC};function Bn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Iy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function BH(e,t,n){return n?!!(Bn(e)===n||t.some(o=>Bn(o)===n)||n.length>=4&&(Iy(n,Bn(e))<=2||t.some(o=>{const r=Bn(o);return r.length>=4&&Iy(n,r)<=2}))):!1}function RH(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function y9(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const FH=5,$H=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Fi(e){return Math.max(1,Math.min(FH,e|0))}function IH(e,t){e&&(t!=null&&(e.textContent=String(t)),ka(e,"juice-pop"))}function qH(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function Ev(e){return e?.querySelector(":scope > .juice-combo")??null}function Kf(e,t,n=!1){if(!e)return;let o=Ev(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Fi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),ka(o,"bump"),n&&ka(o,"shake")}function b9(e,t){Ev(e)?.classList.toggle("warn",t)}function tc(e){const t=Ev(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function _H(e){if(Y.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function nc(e){const t=e.combo??0,n=Fi(t);if(e.scoreEl&&e.scoreValue!=null&&IH(e.scoreEl,e.scoreValue),e.host&&Kf(e.host,t,e.perfect??!1),Y.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&qH(o,r,s);const i=$H.find(a=>a.at===t);i&&_H(i.label)}let k2=null;function x9(){return k2??=Rb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw k2=null,e}),k2}const OH=`[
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
]`,UH=`{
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
}`,NH=`{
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
`,rr=JSON.parse(OH),QH=JSON.parse(UH),jH=JSON.parse(NH);function v9(e){return QH[e]??null}function GH(e){return jH[e]??null}function Iu(e){return e!==""&&e!=="—"}function zH(e){return Iu(e)?e.split(" et "):[]}const Tw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function VH(e,t){return Tw[e.kind]===Tw[t.kind]}function Dw(e,t){return Bn(e.title)===t||e.accepted.some(n=>Bn(n)===t)}function JH(e,t,n){return BH(e.title,e.accepted,t)?Dw(e,t)?!0:!n.some(o=>o!==e&&Dw(o,t)):!1}function oc(e,t){k(e).addEventListener("click",()=>{Y.active||t()})}const E1=new Set;function M9(e){return E1.add(e),()=>E1.delete(e)}function ase(e){for(const t of E1)e?t.figer():t.rendre()}function cse(){for(const e of[...E1])e.ecouler()}function Zf({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}Y.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return M9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const L2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],WH=["1","2","3","4","5","6","7","8","9","0"],HH=["W","X","C","V","B","N","'","-"],Sv="⌫",Bw="123",YH="ABC";function XH(e,t){return t===Sv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function mc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===Sv&&n.setAttribute("aria-label","Effacer"),n}function _d(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function w9(e,t){const n=_d(L2[0].map(c=>mc(c))),o=mc(Bw,"large");e.append(n,_d(L2[1].map(c=>mc(c))),_d([...HH.map(c=>mc(c)),mc(Sv,"large")]),_d([o,mc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?WH:L2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?YH:Bw};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=XH(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Ef),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const KH="(orientation: landscape) and (max-height: 500px)",br={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},A9=42,ZH=24,sl=e=>Math.min(1,Math.max(0,e)),qy=e=>e*e*(3-2*e),C9=e=>1-(1-e)**3;function ra(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function k9(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function L9(){return matchMedia(KH).matches}function eY(e,t,n,o=br.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return sl((e-t*s)/r)}function tY(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,A9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function E9(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function S9(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function Pv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function nY(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function P9(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/br.duree):Math.max(n,t-c/br.retour)},i=Pi({step(){return s(1e3/Kn),t!==n},draw:r}),a=c=>{n=c,k9()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){L9()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*br.retour):0,pas(c){s(c),r()}}}function oY(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ra(e,s,1)*t,y:ra(e,s,2)*n,rayon:n*.5+ra(e,s,4)*n*.45,retard:ra(e,s,3)*.32}))}function rY(e,t){const{style:n}=e.el;if(t<=0){T9(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-qy(sl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(br.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),Pv(n);return}n.filter=`blur(${(qy(sl(t*1.7))*br.flou).toFixed(2)}px)`,S9(n,E9(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*C9(sl((t-o.retard)/.62))}))))}function T9(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),Pv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function D9(e,t){let n=[];return P9({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=tY(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:oY(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>rY(r,eY(o,s,n.length)))},rendre(){for(const o of n)T9(o),o.eau.remove();n=[]}})}function sY(e,t,n=ZH){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ra(f,d,7)*.4)*a,p=r+(f+.3+ra(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function iY(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function aY(e,t){let n=null,o=[];return P9({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=sY(r,iY(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,A9-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+ra(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-br.ecart);n.style.opacity=(1-qy(sl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(br.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),S9(n.style,E9(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*C9(sl((r-i.d*br.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),Pv(n.style),delete n.dataset.eau),n=null,o=[]}})}const S1=new WeakMap;function B9(e){const t=S1.get(e);t!==void 0&&clearTimeout(t),S1.delete(e)}function R9(e){B9(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function um(e,t=!1){B9(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!L9()||k9()){e.classList.remove("part"),ne(e);return}e.classList.add("part"),S1.set(e,setTimeout(()=>{S1.delete(e),e.classList.remove("part"),ne(e)},br.listePart))}const cY={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function lY(e,t,n,o=Math.random){const r=cY,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,u.w,u.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const Od=2e4,F9=45e3,Rw=4e3,Fw=.45,uY=2400,fY=2600,dY=3800,hY=2e3,pY=2400,mY=[0,.2,.4,.55,.7];let fm=!1,Ni=[],Yo=null,d0=0,Hr=0,Yn=!1,h0=0,$r=0,p0=3,P1=0,_o=!1,fr=0,T1=!0,Tv=0,Je=!1,ti=[],D1=0,Is=0,_y=[],dm=[],af=0,qs=[];const B1=new Set,Ua=D9(()=>k("stage"),()=>qs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function gY(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function yY(){const e=Je?mY[Math.min(4,Math.max(0,Y.level-1))]:Math.min(1,Tv/8);return{cap:Fw-(Fw-.2)*e,start:Rw+(8e3-Rw)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function bY(){if(Je){const t=rr.filter(n=>n.tier===Y.level);return Th("pixele",t.length?t:rr,n=>n.title)}Ni.length||(Ni=Wt(rr.map((t,n)=>n)));let e=Ni.pop();return Yo&&rr[e].title===Yo.title&&Ni.length&&(Ni.unshift(e),e=Ni.pop()),rr[e]}function xY(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=lY(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const vY=/[a-z0-9\u00c0-\u024f]/i;function $9(e){return vY.test(e)}function MY(e){const t=[...e].map($9),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Wt(n.filter(i=>!o(i)));return r.concat(s)}function wY(e,t){return t>0&&e>=t?1:0}function AY(e){_y=[...e].map(n=>({ch:n,letter:$9(n)})),dm=MY(e),af=0;const t=k("amask");t.style.setProperty("--mask-n",String(_y.length)),t.classList.remove("rate")}function Oy(){const e=new Set(dm.slice(0,af)),t=k("amask");ne(t),_y.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function CY(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),B1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);B1.add(a)})}function I9(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function Dv(){for(const e of B1)clearInterval(e);B1.clear()}function kY(e){const t=document.createElement("span");t.className="flag";const n=GH(e);return n?(t.innerHTML=n,t):(x9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function LY(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=v9(e.val)??"";else if(e.kind==="pays")t.append(...zH(e.val).map(kY),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?y9(n):n}return t}function m0(){Yo=bY();const e=Yo;cancelAnimationFrame(Hr),Yn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",Na(),Ua.oublier(),t.focus(),AY(e.title),Oy();const n=RH(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Iu),r=[];n.forEach((y,b)=>{const M=n.length>1?uY*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:fY}),Iu(e.year)&&r.push({kind:"year",val:e.year,at:dY}),Iu(e.studio)&&r.push({kind:"studio",val:e.studio,at:hY}),v9(e.title)&&r.push({kind:"motif",val:e.title,at:pY}),Iu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Od-6e3,a=Wt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),Dv();const c=k("stage");ne(c),qs=[{kind:"categorie",val:y9(e.kind),at:0},...a].map(y=>{const b=LY(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),xY(qs);const f=yY(),d=Je?0:Math.floor(dm.length*f.cap);let h=!1;d0=performance.now();let p=0,m=d0;const g=y=>{if(Is){m=y,Hr=requestAnimationFrame(g);return}const b=y-d0,M=Math.min(1,b/Od),x=Ua.enCours();x||(p+=y-m),m=y;let w=0;Je?w=q9(y):k("timebar").style.width=`${100-M*100}%`;const A=k("score").parentElement;if(b9(A,Yn&&(Je?w:M)>.82&&$r>=2),!x)if(b>=Od-f.finalWin){if(!h){h=!0;for(const C of qs)C.shown=!0,C.gone=!1,C.el.classList.add("in"),C.kind==="year"&&I9(C.el,C.val)}}else for(const C of qs)!C.shown&&p>=C.at&&(C.shown=!0,C.el.classList.add("in"),C.hideAt=p+gY(C.kind)*f.flashMul,C.kind==="year"&&CY(C.el,C.val)),C.shown&&!C.gone&&p>=C.hideAt&&(C.gone=!0,C.el.classList.remove("in"));const L=p-f.start,E=Je?wY(qs.filter(C=>C.shown).length,qs.length):L<=0?0:Math.min(d,Math.floor(d*Math.min(1,L/(Od-f.start))));if(E>af&&(af=E,Oy()),Je?w>=1:M>=1){Pl(!1);return}Yn&&(Hr=requestAnimationFrame(g))};Hr=requestAnimationFrame(g)}function q9(e){const t=Math.min(1,(e-D1)/F9);return k("timebar").style.width=`${100-t*100}%`,Y.showTime(1-t),t}function _9(e){!Is&&q9(e)>=1||(Hr=requestAnimationFrame(_9))}function $w(){if(fr=0,Je&&Y.ecoule){_o=!0,k("go").disabled=!0,Qy();return}m0()}function Pl(e){if(!Yo)return;const t=Yo;Yn=!1,cancelAnimationFrame(Hr);const n=e&&Ua.enCours();Na(e);const o=e?0:Ua.retourRestant();Y.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(At.reconnaitre("pixele",t.title),At.mesurer("pixele",Math.round(performance.now()-d0)));const r=k("score").parentElement;b9(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||Je,e||(k("go").textContent="Suivant"),Dv();for(const a of n?[]:qs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&I9(a.el,a.val);if(af=dm.length,Oy(),k("amask").classList.toggle("rate",!e),Je||(k("timebar").style.width="0%"),e){$r++;const c=100*(Je?1:Fi($r));h0+=c,Tv++,$r>P1&&(P1=$r),nc({scoreEl:k("score"),scoreValue:h0,gain:c,host:r,combo:$r,perfect:!0}),k("result").className="result bad",ne(k("result")),Je&&(ti.push(!0),Ny(),ts(ti)&&(_o=!0,k("go").disabled=!0,Qy())),_o||(fr=setTimeout($w,o+$a))}else $r=0,tc(r),p0--,vs("aLives",p0,Je?_t:3),k("result").className="result bad",ne(k("result")),Je?(ti.push(!1),Ny(),s=ts(ti)||Y.ecoule,s||(fr=setTimeout($w,o+ls))):s=p0<=0;k("score").textContent=String(h0),k("streak").textContent=String($r),Je&&!_o&&!s&&(Hr=requestAnimationFrame(_9)),s&&(_o=!0,k("go").disabled=!0,fr=setTimeout(()=>{fr=0,Qy()},o+ls))}function Uy(e){if(!Yn||!Yo)return;const t=Bn(e);if(t){if(JH(Yo,t,rr)){Pl(!0);return}Pl(!1)}}let fi=[],So=-1;function Na(e=!1){um(k("sug")),fi=[],So=-1,e||Ua.fermer()}function O9(){const e=k("sug");ne(e),fi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===So&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function EY(){const e=Bn(k("answer").value),t=Yo;if(!Yn||!t||e.length<1){Na();return}if(fi=rr.filter(n=>VH(n,t)&&Bn(n.title).includes(e)).slice(0,6),!fi.length){Na();return}So=-1,O9(),R9(k("sug")),Ua.ouvrir()}function Iw(e){const t=fi[e];t&&(k("answer").value=t.title,Na(!0),Uy(t.title))}function Ny(){const e=D("aRemain");if(!e)return;if(!Je){e.style.display="none";return}const t=Wa(ti);e.textContent=Ha(t),e.style.display="",Y.showDiamonds(t)}function Qy(){_o=!0,Yn=!1,cancelAnimationFrame(Hr),k("go").disabled=!0,k("answer").disabled=!0;const e=Je&&!Y.ecoule&&Jl(ti);Ka("aOver",e);const t=k("aOverSub");ne(t),Je?(Y.report(e),k("aOverScore").textContent=`${ti.filter(Boolean).length} / ${Si}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${h0}`,t.style.display="",t.append(`Série max ${P1}`)),Je||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function U9(){fr&&clearTimeout(fr),fr=0}function N9(){U9(),Je=Y.active,ti=[],h0=0,$r=0,Tv=0,p0=Je?_t:3,P1=0,_o=!1,k("score").textContent="0",k("streak").textContent="0",Kf(k("score").parentElement,0),vs("aLives",p0,Je?_t:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,Ni=[],Yn=!1,k("result").textContent="",k("result").className="result",Ny()}function jy(){fm=!0,N9(),T1=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",D1=performance.now(),m0()}function SY(){fm=!0,T1=!0,N9(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function PY(){U9(),fm=!1,Yn=!1,cancelAnimationFrame(Hr),Dv(),Na(),um(k("sug"),!0),Ua.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let qw=!1;function TY(){if(qw)return;qw=!0;const e=k("answer");e.addEventListener("input",EY),w9(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&Iw(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{_o||T1||fr||(Yn?e.value.trim()?Uy(e.value):Pl(!1):m0())}),k("aGoBtn").addEventListener("click",jy),oc("aOverAgain",jy),Zo(t=>{if(!fm)return!1;if(fr)return t.key==="Enter";if(_o)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(T1)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),So+=t.key==="ArrowDown"?1:-1,So<0&&(So=fi.length-1),So>=fi.length&&(So=0),e.value=fi[So].title,O9(),!0):t.key==="Escape"?(Na(),!0):t.key!=="Enter"?!1:n&&So>=0?(t.preventDefault(),Iw(So),!0):Yn?(e.value.trim()?Uy(e.value):m0(),!0):(m0(),!0)},{section:"game",allowWhileTyping:!0})}function DY(){_o||!Yn||!Yo||Pl(!1)}function BY(){_o||!Yn||!Yo||Pl(!0)}M9({figer(){Je&&!Is&&(Is=performance.now())},rendre(){if(!Is)return;const e=performance.now()-Is;Is=0,d0+=e,D1+=e},ecouler(){if(!Je)return;Is=0,D1=performance.now()-F9-1}});const RY={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:SY,stop:PY,begin:jy,passer:DY,reussir:BY},ed=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],FY=ed.length,Bv=3,Q9=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Gy=Q9.length,$Y=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],_w={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},IY=4e4;let qu=0,sa=1,R1=Bv,Ki=0,ft=!1,ni=[],jo=2,js=2,Ma=[],hs=[],Oo=0,dt="idle",j9=0;const F1=new Set;function Rv(e,t){const n=setTimeout(()=>{F1.delete(n),e()},t);F1.add(n)}function su(){for(const e of F1)clearTimeout(e);F1.clear()}const hm=Zf({fillId:"mtimeFill",duration:IY,onExpire:()=>{!ft||dt==="over"||Jy(!1)}}),G9=e=>Q9[Math.min(e,Gy)-1];function qY(e){const t=G9(e)[2];return e<=Gy?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Gy)))}const Ow=e=>25*e;function _Y(e){const t=Y.level,n=$Y[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function OY(e){return yp([...Array(ed.length).keys()]).slice(0,e)}const E2=e=>`var(${ed[e].jeton})`;function zy(){const e=k("mhud");ne(e);const t=Wa(ni);if(ft){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ha(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),vs("mLives",R1,ft?_t:Bv),ft&&Y.showDiamonds(t)}function UY(){const e=k("mgrid");ne(e),e.style.gridTemplateColumns=`repeat(${js},1fr)`,e.style.width=_w[js]??_w[4];for(let t=0;t<jo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{dt==="recall"&&(Oo=t,Ai())}),e.appendChild(n)}}function Ai(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),dt==="observe"){t.style.backgroundColor=E2(Ma[n]);return}if(dt==="reveal"){t.style.backgroundColor=E2(Ma[n]),hs[n]===Ma[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=hs[n];t.style.backgroundColor=r>=0?E2(r):"transparent",dt==="recall"&&n===Oo&&t.classList.add("m-cur")})}function NY(){const e=k("mswatches");ne(e),ed.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>J9(n)),e.appendChild(o)})}function z9(e){for(const t of Xn("#mswatches button"))t.disabled=e}function Vy(){su();const e=ft?_Y(Math.min(ni.length,2)):G9(sa);jo=Math.min(e[0],FY),js=e[1],Ma=OY(jo),hs=new Array(jo).fill(-1),Oo=0,dt="idle",UY(),zy(),Ai(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),ne(k("mbanner")),Rv(V9,950)}function V9(){if(k("mstartBtn").classList.add("hidden"),dt="observe",j9=performance.now(),Ai(),ne(k("mbanner")),ft){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}Rv(pm,qY(sa))}function Uw(){dt==="observe"&&(k("mstartBtn").classList.add("hidden"),pm())}function pm(){dt="recall",hs=new Array(jo).fill(-1),Oo=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,z9(!1),ne(k("mbanner")),Ai()}function J9(e){dt==="recall"&&(hs[Oo]=e,Oo=Math.min(jo-1,Oo+1),Ai())}function $1(){if(dt!=="recall")return;dt="reveal",k("mvalidBtn").disabled=!0,z9(!0);let e=0;for(let r=0;r<jo;r++)hs[r]===Ma[r]&&e++;Ai();const t=e===jo;t&&At.mesurer("memoire",Math.round(performance.now()-j9));const n=Ma.findIndex((r,s)=>hs[s]!==r);Y.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){qu++;const r=Ow(sa)*e*(ft?1:Fi(qu));Ki+=r,k("mtotal").textContent=String(Ki),nc({scoreEl:k("mtotal"),scoreValue:Ki,gain:r,host:o,combo:qu,perfect:!0})}else qu=0,Ki+=Ow(sa)*e,k("mtotal").textContent=String(Ki),tc(o),R1--,zy();if(ft&&(ni.push(t),zy()),!t){const r=k("mbanner");ne(r);const s=document.createElement("b");s.textContent=`${e}/${jo}`,r.append(s," cases")}ft&&ts(ni)&&hm.pause(),Rv(()=>{if(ft){if(ts(ni)){Jy(Jl(ni));return}sa++,Vy();return}if(R1<=0){Jy(!1);return}t&&sa++,Vy()},t?$a:ls)}function Jy(e){su(),hm.stop(),dt="over",ft||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),ne(k("mbanner"))),Ka("mresult",e),ft?(Y.report(e),k("mgain").textContent=`${ni.filter(Boolean).length} / ${Si}`):k("mgain").textContent=`Total ${Ki} points`,k("mroundName").textContent="",ft||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function W9(){su(),ft=Y.active,ni=[],sa=ft?5:1,R1=ft?_t:Bv,Ki=0,qu=0,Kf(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",ft),k("mresult").classList.remove("show"),NY(),k("mswatches").classList.remove("hidden"),Vy(),hm.start(ft)}function QY(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function jY(){su(),hm.stop(),dt="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),ne(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function H9(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",W9()}let Nw=!1;function GY(){Nw||(Nw=!0,k("mstartBtn").addEventListener("click",()=>{ft?Uw():V9()}),k("mvalidBtn").addEventListener("click",$1),oc("mnextBtn",W9),k("mGoBtn").addEventListener("click",H9),Zo(e=>{if(ft&&dt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),Uw(),!0;if(dt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(jo/js);let o=Math.floor(Oo/js),r=Oo%js;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(js-1,r+1));const s=o*js+r;return s<jo&&(Oo=s),Ai(),!0}if(t==="Enter")return e.preventDefault(),$1(),!0;if(t==="Backspace")return e.preventDefault(),hs[Oo]=-1,Ai(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=ed.length&&(e.preventDefault(),J9(n-1)),!0}return!1},{section:"memoire"}))}function zY(){!ft||dt==="over"||dt==="reveal"||(su(),k("mstartBtn").classList.add("hidden"),dt!=="recall"&&pm(),$1())}function VY(){!ft||dt==="over"||dt==="reveal"||(su(),k("mstartBtn").classList.add("hidden"),dt!=="recall"&&pm(),hs=[...Ma],$1())}const JY={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:QY,stop:jY,begin:H9,passer:zY,reussir:VY};let S2=null;function Y9(){return S2??=Rb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw S2=null,e}),S2}function WY(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const HY=1.5,YY=1.04;function XY(e){const[t,n,o,r]=e,s=Fv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function Fv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*HY,Math.max(t,n)*YY)}const KY=.1,ZY=.1,Qw=new WeakMap;function X9(e){let t=Qw.get(e);return t||(t=eX(e.d),Qw.set(e,t)),t}function eX(e){const t=tX(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*KY),r=jw(o.map(c=>c.boite)),s=rX(r),i=Fv(r)*ZY,a=t.filter(c=>o.includes(c)||sX(c.boite,s)||iX(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:jw(a.map(c=>c.boite))}}function tX(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:oX(f),aire:nX(f)})}return t}function nX(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function oX(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function jw(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function rX(e){const[t,n,o,r]=e,s=Fv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function sX(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function iX(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const K9=["contour","drapeau","capitale"],Z9=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),aX=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function cX(e){return K9.filter(t=>!(t==="capitale"&&Z9.has(e.fr))&&!(t==="drapeau"&&aX.has(e.fr)))}function lX(){const e=new URLSearchParams(location.search).get("forme");return K9.find(t=>t===e)??null}function uX(e,t=Be){const n=cX(e),o=lX();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function fX(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return Z9.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const Gw=2,dX=4;function hX(e,t,n){const o=Bn(e);if(!o)return null;const r=t.find(c=>Bn(c.fr)===o);if(r)return r;if(o.length<dX)return null;const s=c=>Iy(o,Bn(c.fr));if(n&&s(n)<=Gw)return n;let i=null,a=Gw+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const $v=[1e3,750,500,300,150],pX=45e3,zw="http://www.w3.org/2000/svg";let _u=0,un=null,Kr=0,dn=!1,Tl=0,g0=0,Iv=[],Vw=null,Dl=3,ia=0,yo=!1,De=!1,Qa=[],kr=!1,eP=0,ho=[],I1=new Map,tP={},Wy=0;const q1=new Set;function _1(e,t){const n=setTimeout(()=>{q1.delete(n),e()},t);q1.add(n)}function nP(){for(const e of q1)clearTimeout(e);q1.clear()}const qv=Zf({fillId:"ctimeFill",duration:pX,onExpire:()=>mX()});function mX(){!De||yo||!un||(dn=!0,yo=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,Ci(),_v(un.fr,!0,!0),tc(Vo("#carte .g-hud")),_1(()=>{kr||gm()},ls))}function Hy(){return Vo("#carte .g-hud")}function mm(){k("cHudTotal").textContent=String(Tl),k("ctotal").textContent=String(Tl),vs("cLives",Dl,De?_t:3)}function oP(){const e=D("cRemain");if(!e)return;if(!De){e.style.display="none",e.textContent="";return}const t=Wa(Qa);e.textContent=Ha(t),e.style.display="block",Y.showDiamonds(t)}function gX(e){return hX(e,ho,un)}function _v(e,t,n=!1){const o=k("cmask");ne(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Gr=[],Po=-1,rP=null;const td=aY(()=>k("cshape").querySelector("svg"),()=>rP),nd=D9(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Ci(e=!1){um(k("csug")),Gr=[],Po=-1,!e&&(td.fermer(),nd.fermer())}function sP(){const e=k("csug");ne(e),Gr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Po&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function yX(){const e=Bn(k("canswer").value);if(!De||dn||e.length<1){Ci();return}if(Gr=ho.filter(t=>Bn(t.fr).includes(e)).slice(0,6),!Gr.length){Ci();return}Po=-1,sP(),R9(k("csug")),td.ouvrir(),nd.ouvrir()}function wu(e){if(!De||dn)return;const t=gX(e);t&&Ov(t===un)}function Ov(e){Ci(e),dn=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?U1(!0,$v[Kr]):(Dl--,mm(),U1(!1,0))}function bX(){const e=I1.get(Y.level)??[];return Th("carte",e.length?e:ho,t=>t.fr)}function iP(){const e=k("cstages");ne(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Kr&&(r.className="on"),e.appendChild(r)}const t=k("chint");ne(t);const n=document.createElement("b");n.textContent=String($v[Kr]),t.append(n," pts en jeu")}function xX(e){const t=Iv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function Jw(e){const t=k("cchoices");ne(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>kX(n,o)),t.appendChild(o)}}function vX(){if(!un)return;const e=un;if(De){const o=I1.get(e.tier)??[];let r=Wt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Wt(ho.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}Jw(Wt([e,...r]));return}const t=ia<=6?4:ia<=9?5:6;let n;if(ia<=3)n=Wt((I1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Wt(ho.filter(r=>r!==e&&r.cont===e.cont));if(ia>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Wt(ho.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Wt(ho.filter(o=>o!==e&&!n.includes(o))))),Jw(Wt([e,...n.slice(0,t-1)]))}function MX(e){const t=X9(e),[n,o,r,s]=t.vb;rP=t.vb;let i;if(De)i=XY(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");ne(a);const c=document.createElementNS(zw,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(zw,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function wX(e){const t=k("cshape");ne(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(tP[e.fr]??"")}`,t.appendChild(n)}function AX(e){const t=k("cshape");ne(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function CX(e,t){td.oublier(),nd.oublier(),t==="drapeau"?wX(e):t==="capitale"?AX(e):MX(e)}function aP(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=g0<Iv.length?"":"hidden")}function O1(){if(dn=!1,Kr=0,g0=0,ia++,De)un=bX();else do un=hD(ho);while(ho.length>1&&un.fr===Vw);const e=un;Vw=e.fr;const t=uX(e);if(Iv=fX(e,t),CX(e,t),eP=performance.now(),ne(k("cclues")),iP(),De){_v(e.fr,!1),Ci(),ne(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,_1(()=>{!kr&&De&&!dn&&o.focus()},60)}else vX();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),aP(),k("cnextBtn").textContent="Suivant",mm()}function cP(){if(!(Kr>=4)){for(Kr++,iP();g0<Kr;)xX(g0),g0++;aP()}}function kX(e,t){if(!dn){if(e===un){dn=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;U1(!0,$v[Kr]);return}t.classList.add("wrong"),t.disabled=!0,Dl--,mm(),Dl<=0||Kr>=4?(dn=!0,U1(!1,0)):cP()}}function U1(e,t){if(!un)return;const n=un,o=e?0:Math.max(td.retourRestant(),nd.retourRestant());if(Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&(At.reconnaitre("carte",n.fr),At.mesurer("carte",Math.round(performance.now()-eP))),!De&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(De&&_v(n.fr,!0,!e),!e&&!De)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?De||(_u++,r=t*Fi(_u)):_u=0,Tl+=r,mm(),e?nc({scoreEl:k("cHudTotal"),scoreValue:Tl,gain:r,host:Hy(),combo:De?0:_u,perfect:!0}):tc(Hy()),De){Qa.push(e),oP(),yo=ts(Qa),_1(()=>{kr||(yo?gm():O1())},o+(e?$a:ls));return}if(e){_1(()=>{kr||O1()},o+$a);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(tO);const s=k("cgain");ne(s),s.className="pts",Dl<=0&&(yo=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function gm(){qv.stop(),nP(),De||k("cresult").classList.remove("show");const e=De&&!Y.ecoule&&Jl(Qa);Ka("cOver",e),De?(Y.report(e),k("cOverScore").textContent=`${Qa.filter(Boolean).length} / ${Si}`,ne(k("cOverSub"))):(k("cOverScore").textContent=`Total ${Tl} points`,k("cOverSub").textContent=`${ia} pays affrontés`),k("cOver").classList.add("show")}function Yy(){De=Y.active,Qa=[],kr=!1,Dl=De?_t:3,Tl=0,ia=0,yo=!1,_u=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",De),k("cTotalWrap").style.display=De?"none":"",Ci();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,ne(k("cmask")),oP(),Kf(Hy(),0),O1(),qv.start(De)}function lP(){return Promise.all([Y9(),x9()]).then(([e,t])=>{ho.length||(ho=e,I1=WY(e),tP=t)})}function uP(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",ho.length){Yy();return}const e=++Wy;De=Y.active,Qa=[],un=null,yo=!1,kr=!1,dn=!0,lP().then(()=>{e===Wy&&!kr&&!yo&&Yy()},()=>{})}function LX(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function EX(){dn=!0,kr=!0,Wy++,Ci(),um(k("csug"),!0),td.oublier(),nd.oublier(),qv.stop(),nP(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let Ww=!1;function SX(){if(Ww)return;Ww=!0;const e=k("canswer");e.addEventListener("input",yX),w9(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Po+=t.key==="ArrowDown"?1:-1,Po<0&&(Po=Gr.length-1),Po>=Gr.length&&(Po=0),e.value=Gr[Po].fr,sP();return}if(t.key==="Escape"){Ci(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!De||kr||dn))){if(o&&Po>=0){const r=Gr[Po];e.value=r.fr,wu(r.fr);return}wu(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Gr[Number(n.dataset.i)];o&&(e.value=o.fr,wu(o.fr))}),k("cgo").addEventListener("click",()=>{De&&wu(e.value)}),k("cmoreBtn").addEventListener("click",()=>{dn||cP()}),k("cnextBtn").addEventListener("click",()=>{yo?gm():O1()}),oc("cOverAgain",Yy),k("cGoBtn").addEventListener("click",uP),Zo(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!De||kr||dn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),wu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function PX(){if(!(!De||yo)){if(!un){yo=!0,gm();return}dn||Ov(!1)}}function TX(){!De||yo||!un||dn||Ov(!0)}const DX={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:LX,stop:EX,begin:uP,passer:PX,reussir:TX},y0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],fP=e=>`var(${e.jeton})`,dP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];dP.map(e=>e.tries);const hP=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],BX=75e3;let Ou=0,N1=0,Q1=0,It=3,ki=5,wa=6,Xy=!1,j1=[],Uo=[],Vn=[],$n=!1,Bl=0,ym=!1,Dn=0,G1=3,ps=!1,$t=!1,Aa=!1;const Hw=e=>Be()*e|0,bm=Zf({fillId:"ktimeFill",duration:BX,onExpire:()=>{!$t||ps||($n=!0,Aa=!1,ps=!0,tc(Vo("#code .g-hud")),Uv(),Qv())}});function Uv(){const e=D("kRemain");if(!e)return;if(!$t){e.style.display="none",e.textContent="";return}const t=Wa(ps?[Aa]:[],1);e.textContent=Ha(t),e.style.display="",Y.showDiamonds(t)}function Ky(){k("kHudTotal").textContent=String(Bl),k("ktotal").textContent=String(Bl);const e=D("kHudTotalWrap"),t=D("kLives");if($t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),vs("kLives",G1,3)}function RX(){if(Xy)return Array.from({length:It},()=>Hw(ki));const e=Array.from({length:ki},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=Hw(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,It)}function FX(e){let t=0;const n=new Array(y0.length).fill(0),o=new Array(y0.length).fill(0);for(let s=0;s<It;s++)e[s]===j1[s]?t++:(n[j1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<y0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function cf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=y0[e];n.style.backgroundColor=fP(o),n.setAttribute("aria-label",o.name)}return n}function $X(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<It;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function IX(){return It<=3?38:It===4?36:It===5?34:30}function qX(){return It<=4?10:9}function Yw(e){for(let t=0;t<It;t++){const n=Vn[t],o=n!=null?cf(n):cf(-1,"slot");t===Dn&&o.classList.add("sel"),o.addEventListener("click",()=>{$n||(Dn=t,od())}),e.appendChild(o)}}function od(){const e=k("kboard");ne(e),$t?(e.style.setProperty("--kpeg",`${IX()}px`),e.style.setProperty("--kgap",`${qX()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(wa)),t.style.setProperty("--k-long",String(It)),t.style.setProperty("--k-couleurs",String(ki));for(let o=0;o<wa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Uo.length){const a=Uo[o];r.classList.add("done");for(const c of a.g)i.appendChild(cf(c));r.appendChild(i),r.appendChild($X(a.fb.ex,a.fb.co))}else if(o===Uo.length&&!$n)r.classList.add("active"),Yw(i),r.appendChild(i);else{for(let a=0;a<It;a++)i.appendChild(cf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(ne(n),!$n&&Uo.length<wa){const o=document.createElement("div");o.className="k-pegs",Yw(o),n.appendChild(o)}k("kokBtn").disabled=$n||Vn.includes(null)||Vn.length!==It}function _X(){const e=k("kpalette");ne(e);for(let t=0;t<ki;t++){const n=y0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=fP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>pP(t)),e.appendChild(o)}}function Xw(){for(let e=0;e<It;e++)if(Vn[e]==null)return e;return-1}function pP(e){if($n||e>=ki||((Dn<0||Dn>=It)&&(Dn=Xw()),Dn<0))return;Vn[Dn]=e;const t=Xw();t>=0&&(Dn=t),od()}function Kw(){if(!$n){if(Vn[Dn]!=null)Vn[Dn]=null;else for(let e=Dn-1;e>=0;e--)if(Vn[e]!=null){Vn[e]=null,Dn=e;break}od()}}function Zw(){if($n||Vn.includes(null))return;const e=Vn.map(o=>o),t=FX(e);Uo.push({g:e,fb:t});const n=t.ex===It;Vn=new Array(It).fill(null),Dn=0,(n||Uo.length>=wa)&&Nv(n),od()}function mP(){const e=$t?dP[Math.min(4,Math.max(0,Y.level-1))]:hP[N1];It=e.len,ki=e.colors,wa=e.tries,Xy=e.repeats,!$t&&Q1>0&&(wa=Math.max(7,wa-Q1)),j1=RX(),Uo=[],Vn=new Array(It).fill(null),Dn=0,$n=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(ne(t),!$t){const n=document.createElement("b");n.textContent=String(It);const o=document.createElement("b");o.textContent=String(ki),t.append(n," cases · ",o,Xy?" couleurs · répétitions":" couleurs · sans répétition")}_X(),od(),bm.start($t)}function Nv(e){bm.stop(),$n=!0,Y.signaler(e?"manche-gagnee":"manche-ratee",null,_t),e&&At.mesurer("code",Uo.length),$t||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(Uo.length-1)*120):0;e?(Ou++,t*=$t?1:Fi(Ou)):Ou=0,Bl+=t,Ky();const n=Vo("#code .g-hud");if(e?nc({scoreEl:k("kHudTotal"),scoreValue:Bl,gain:t,host:n,combo:$t?0:Ou,perfect:!0}):tc(n),$t){Aa=e,ps=!0,Uv(),Qv();return}k("kverdict").textContent=e?`résolu en ${Uo.length} essai${Uo.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");ne(o);for(const s of j1)o.appendChild(cf(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(G1--,Ky()),e&&(N1<hP.length-1?N1++:Q1++),G1<=0&&(ps=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function Qv(){bm.stop(),$t||k("kresult").classList.remove("show"),Ka("kOver",Aa),$t?(Y.report(Aa),k("kOverScore").textContent=`${Aa?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${Bl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function gP(){$t=Y.active,Aa=!1,N1=0,Q1=0,Bl=0,G1=3,ps=!1,ym=!0,Ou=0,k("kPlayArea").classList.toggle("kdefi",$t),k("kOver").classList.remove("show"),Kf(Vo("#code .g-hud"),0),Uv(),Ky(),mP()}function yP(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",gP(),k("kTotalWrap").style.display=$t?"none":""}function OX(){ym=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function UX(){ym=!1,$n=!0,bm.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let eA=!1;function NX(){eA||(eA=!0,k("keraseBtn").addEventListener("click",Kw),k("kokBtn").addEventListener("click",Zw),k("knextBtn").addEventListener("click",()=>{ps?Qv():mP()}),oc("kOverAgain",gP),k("kGoBtn").addEventListener("click",yP),Zo(e=>!ym||$n?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=ki?(pP(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),Kw(),!0):e.key==="Enter"?(Zw(),!0):!1,{section:"code"}))}function QX(){!$t||$n||ps||Nv(!1)}function jX(){!$t||$n||ps||Nv(!0)}const GX={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:OX,stop:UX,begin:yP,passer:QX,reussir:jX},zX=["+","−","×","÷"],VX=3,P2=["calcul","voles","symboles"],jv=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],JX=jv.length;function xm(e){return jv[bP(e)-1]}function bP(e){return Math.min(JX,Math.max(1,Math.floor(e)||1))}function WX(e,t="calcul"){const n=xm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function HX(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const xP=Math.max(...jv.map(e=>String(HX(e)).length));function Ps(e,t){return ko(Math.min(e,t),Math.max(e,t))}function Zy(e,t){const n=xm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Ps(o,n.addMax-o),s=Ps(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Ps(Math.min(2*o,n.addMax),n.addMax),s=Ps(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Ps(n.tableMin,n.tableMax),s=Ps(n.multMin,n.multMax);return ko(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Ps(n.tableMin,n.tableMax),s=Ps(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function vP(){let e=[];return()=>(e.length===0&&(e=Wt(zX)),e.pop())}function YX(e){return`${e.a} ${e.op} ${e.b}`}const XX=400,KX=200;function MP(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const T2=e=>String(e).split("").map(Number);function ZX(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(MP(u,t,f)===d&&++o>1)return o}return o}function tA(e,t){const n=t.map((o,r)=>[e,r]);return Wt(n).slice(0,Math.max(1,t.length-1))}function nA(e,t){const n=[T2(e.a),T2(e.b),T2(e.answer)],o=[tA(0,n[0]),tA(1,n[1])],r=Wt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),ZX(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function eK(e,t){const n=xm(e).trous;for(let o=0;o<XX;o++){const r=o<KX?n:ko(1,n),s=nA(Zy(e,t),r);if(s)return s}for(;;){const o=nA(Zy(e,t),1);if(o)return o}}function tK(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const wP=["rond","triangle","carre","etoile"],oA=["+","−","×"],rA=999,nK=400;function sA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=MP(n,o,t[e.symboles[r+1]])}),n}function oK(e,t,n){const o=Array.from({length:e},()=>ko(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][ko(0,2)]];for(let b=1;b<e;b++){const M=ko(0,b-1),x=oA[ko(0,2)],w=ko(0,1)?[b,M]:[M,b],A=sA({symboles:w,ops:[x]},o);if(!(A>=1)||A>rA)return null;i.push({symboles:w,ops:[x],resultat:A})}const a=(b,M,x)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(b)&&w.symboles.includes(M)&&(!x||w.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[ko(0,f.length-1)],p=oA.filter(b=>!a(d,h,b)),m=p[ko(0,p.length-1)],g={symboles:ko(0,1)?[d,h]:[h,d],ops:[m]},y=sA(g,o);return!(y>=0)||y>rA?null:{valeurs:o,formes:Wt(wP).slice(0,e),indices:i,question:g,reponse:y}}function rK(e){const t=xm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,wP.length);r>=2;r--)for(let s=0;s<nK;s++){const i=oK(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const sK={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function iK(e){const t=o=>o.symboles.map((r,s)=>sK[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function aK(e,t,n){switch(e){case"calcul":{const o=Zy(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=eK(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=rK(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function cK(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function Gv(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function lK(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function uK(e){switch(e.epreuve){case"calcul":return YX(e.calcul);case"voles":return tK(e.voles);case"symboles":return iK(e.symboles)}}const fK=" ";function xr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function lf(e,t,n=!1){const o=xr(e||fK,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function AP(e,t,n){const o=n?lf(e.reponse,n,!0):lf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(CP)),o}const CP=xP,Au="http://www.w3.org/2000/svg";function kP(e){const t=document.createElementNS(Au,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Au,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Au,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Au,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Au,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function LP(e){const t=xr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function dK(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=LP(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(lf(String(a),n));else{const f=t[u];r.append(lf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(xr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(xr(" = ","co-op"))}),r}function iA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(kP(e.formes[o]));const s=t.ops[r];s&&n.append(xr(s,"co-op"))}),n}function hK(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(iA(o,a),xr("=","co-op"),xr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(AP(e,t,n)),r.append(iA(o,o.question),xr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(kP(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function pK(e,t,n,o){switch(ne(e),t.epreuve){case"calcul":{const r=t.calcul,s=LP(`${r.a}${r.b}`.length+6+CP);s.append(String(r.a),xr(` ${r.op} `,"co-op"),String(r.b),xr(" = ","co-op"),AP(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(dK(t.voles,n,o));return;case"symboles":e.appendChild(hK(t,n,o))}}function mK(e,t,n){if(ne(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(lf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const gK=120,aA=700,yK=75e3;let Uu=0,Vt=!1,ja=1,vm=0,uf=3,Nt=!1,Ga=[],eb=0,nt=null,Xo=!1,Mm=null,tb=0,EP=vP(),dr="",nb=0,zv=0;const z1=new Set;function wm(e,t){const n=setTimeout(()=>{z1.delete(n),e()},t);return z1.add(n),n}function rd(){for(const e of z1)clearTimeout(e);z1.clear(),di=null,Nu=null}const Am=Zf({duration:yK,onExpire:()=>{Vt&&sd(!1)}});function ff(){return k("co_frame")}function SP(){ff().classList.remove("on")}function Vv(){if(!nt)return;const e=ff();pK(e,nt,dr,Mm),e.setAttribute("aria-label",uK(nt)),e.classList.add("on")}function PP(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function TP(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let di=null,Nu=null,DP=0,BP=0,Jv=0;function RP(e,t=e){Nt||(TP(e,!1,t>0?e/t:1),di&&clearTimeout(di),DP=t,BP=Date.now()+e,di=wm(()=>{Vt&&sd(!1)},e))}function bK(){di&&(clearTimeout(di),Jv=Math.max(0,BP-Date.now())),di=null}const xK=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function vK(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");ne(e);for(const t of xK){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>ob(t)),e.appendChild(n)}V1("")}function V1(e){dr=e,mK(k("co_entry"),Vt?nt:null,e),nt&&ff().classList.contains("on")&&Vv()}function ob(e){if(!(!Vt||Xo||!nt)){if(zv=performance.now(),e==="⏎"){Gv(nt,dr)&&Wv();return}if(e==="⌫")V1(dr.slice(0,-1));else if(dr.length<cK(nt,xP))V1(dr+e);else return;MK()}}function MK(){if(Nu&&clearTimeout(Nu),Nu=null,!nt||!Gv(nt,dr)){!di&&!Nt&&Vt&&!Xo&&RP(Math.max(Jv,1),DP);return}bK(),TP(aA,!0),Nu=wm(Wv,aA)}function Wv(){!Vt||Xo||!nt||sd(lK(nt,dr))}function Hv(e){k("co_ask").textContent=e}function wK(){const e=D("co_remain");if(!e)return;if(!Nt){e.style.display="none";return}const t=Wa(Ga);e.textContent=Ha(t),e.style.display="",Y.showDiamonds(t)}function Yv(){vs("co_lives",uf,Nt?_t:3),wK()}function FP(){if(!Vt)return;rd();const e=P2[Nt?Math.min(Ga.length,P2.length-1):tb%P2.length];tb++;const t=aK(e??"calcul",ja,EP);nt=null,Xo=!1,Mm=null,SP(),Hv(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),Nt||PP(),wm(()=>AK(t),gK)}function AK(e){Vt&&(nt=e,nb=performance.now(),zv=nb,Jv=0,vK(),Vv(),RP(WX(ja,e.epreuve)))}function CK(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&nt&&(t.textContent=`${dr||"—"} → ${nt.reponse}`)}function sd(e){if(!(!Vt||Xo)){Xo=!0,rd(),PP(),Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&At.mesurer("compte",Math.round(zv-nb)),nt&&(Mm=e?"juste":"faux",CK(e),Vv());for(const t of Xn("#co_keys .co-key"))t.style.pointerEvents="none";if(Hv(""),e){Uu++;const t=ja*(Nt?1:Fi(Uu));vm+=t,Nt||eb++,nc({gain:t,anchor:k("co_stage"),combo:Uu,perfect:!0})}else Uu=0,uf--;Nt&&Ga.push(e),Yv(),Nt||(ja=bP(1+Math.floor(eb/VX))),wm(()=>{if(!Vt)return;(Nt?ts(Ga)||Y.ecoule:uf<=0)?kK():FP()},e?$a:ls)}}function kK(){Vt=!1,Am.stop(),rd(),Nt||k("co_zone").classList.remove("show");const e=Nt&&!Y.ecoule&&Jl(Ga);Ka("co_result",e),Nt?(Y.report(e),k("co_finalScore").textContent=`${Ga.filter(Boolean).length} / ${Si}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${vm}`,k("co_finalLevel").textContent=`Niveau ${ja}`),k("co_result").classList.add("show")}function $P(){SP(),ne(ff()),ff().removeAttribute("aria-label"),Hv(""),V1(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),ne(k("co_keys"))}function rb(){Nt=Y.active,Ga=[],eb=0,ja=Nt?Y.level:1,vm=0,uf=Nt?_t:3,Vt=!0,Uu=0,nt=null,Xo=!1,Mm=null,tb=0,EP=vP(),$P(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),Yv(),Am.start(Nt),FP()}function LK(){Vt=!1,Am.stop(),rd(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),$P(),ja=1,vm=0,uf=3,Yv()}function EK(){Vt=!1,Am.stop(),rd(),k("co_result").classList.remove("show")}let cA=!1;function SK(){cA||(cA=!0,k("co_goBtn").addEventListener("click",rb),oc("co_againBtn",rb),Zo(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):Vt&&!Xo&&nt&&Gv(nt,dr)?(e.preventDefault(),Wv(),!0):!1:!Vt||Xo||!nt?!1:e.key==="Backspace"?(e.preventDefault(),ob("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),ob(e.key),!0):!1,{section:"compte"}))}function PK(){!Vt||Xo||!nt||sd(!1)}function TK(){!Vt||Xo||!nt||sd(!0)}const DK={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:LK,stop:EK,begin:rb,passer:PK,reussir:TK},BK=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,RK=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,FK=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,$K=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,IK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",qK=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,_K=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,OK=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,UK=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,NK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",QK=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,jK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",GK=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,zK=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,VK=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,JK=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,WK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",HK=""+new URL("ori-rvMasorS.svg",import.meta.url).href,YK=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,XK=""+new URL("per-C3XGuirF.svg",import.meta.url).href,KK=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,ZK=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,eZ=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,tZ=""+new URL("uma-CazFfclM.svg",import.meta.url).href,nZ="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",oZ=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,rZ=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,sZ=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,iZ=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,aZ=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,cZ=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,lZ=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,uZ=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,fZ=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,dZ=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,hZ=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,pZ=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,mZ=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,gZ=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,yZ=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,bZ=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,xZ=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,vZ=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,MZ=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,wZ=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,AZ=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,CZ=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,kZ=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,LZ=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,EZ=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,SZ=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,PZ=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,TZ=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,DZ=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,BZ=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,RZ=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,FZ=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,$Z=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,IZ=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,qZ=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,_Z=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,OZ=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,UZ=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,NZ=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,QZ=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,jZ=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,GZ=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,zZ=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,VZ=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,JZ=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,WZ=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,HZ=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,YZ=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,XZ=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,KZ=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,ZZ=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,eee=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,tee=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,nee=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,oee=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,ree=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,see=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,iee=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,aee=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,cee=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,lee=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,uee=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,fee=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,dee=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,hee=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,pee=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,mee=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,gee=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,yee=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,bee=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,xee=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,vee=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Mee=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,wee=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Aee=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Cee=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,kee=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Lee=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Eee=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,See=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Pee=Object.assign({"../assets/constellations/and.svg":BK,"../assets/constellations/aql.svg":RK,"../assets/constellations/aur.svg":FK,"../assets/constellations/boo.svg":$K,"../assets/constellations/cas.svg":IK,"../assets/constellations/cep.svg":qK,"../assets/constellations/cma.svg":_K,"../assets/constellations/crb.svg":OK,"../assets/constellations/cru.svg":UK,"../assets/constellations/crv.svg":NK,"../assets/constellations/cyg.svg":QK,"../assets/constellations/del.svg":jK,"../assets/constellations/dra.svg":GK,"../assets/constellations/gem.svg":zK,"../assets/constellations/her.svg":VK,"../assets/constellations/leo.svg":JK,"../assets/constellations/lyr.svg":WK,"../assets/constellations/ori.svg":HK,"../assets/constellations/peg.svg":YK,"../assets/constellations/per.svg":XK,"../assets/constellations/sco.svg":KK,"../assets/constellations/sgr.svg":ZK,"../assets/constellations/tau.svg":eZ,"../assets/constellations/uma.svg":tZ,"../assets/constellations/umi.svg":nZ,"../assets/monuments/aboussimbel.webp":oZ,"../assets/monuments/alhambra.webp":rZ,"../assets/monuments/angkor.webp":sZ,"../assets/monuments/arc.webp":iZ,"../assets/monuments/basile.webp":aZ,"../assets/monuments/bigben.webp":cZ,"../assets/monuments/borobudur.webp":lZ,"../assets/monuments/brandebourg.webp":uZ,"../assets/monuments/carcassonne.webp":fZ,"../assets/monuments/chambord.webp":dZ,"../assets/monuments/chichen.webp":hZ,"../assets/monuments/citeinterdite.webp":pZ,"../assets/monuments/colisee.webp":mZ,"../assets/monuments/djenne.webp":gZ,"../assets/monuments/eiffel.webp":yZ,"../assets/monuments/gizeh.webp":bZ,"../assets/monuments/goldengate.webp":xZ,"../assets/monuments/himeji.webp":vZ,"../assets/monuments/liberte.webp":MZ,"../assets/monuments/machupicchu.webp":wZ,"../assets/monuments/moais.webp":AZ,"../assets/monuments/msm.webp":CZ,"../assets/monuments/muraille.webp":kZ,"../assets/monuments/neuschwanstein.webp":LZ,"../assets/monuments/notredame.webp":EZ,"../assets/monuments/pantheon.webp":SZ,"../assets/monuments/parthenon.webp":PZ,"../assets/monuments/persepolis.webp":TZ,"../assets/monuments/petra.webp":DZ,"../assets/monuments/pise.webp":BZ,"../assets/monuments/pontcharles.webp":RZ,"../assets/monuments/pontdugard.webp":FZ,"../assets/monuments/potala.webp":$Z,"../assets/monuments/sagrada.webp":IZ,"../assets/monuments/saintesophie.webp":qZ,"../assets/monuments/shwedagon.webp":_Z,"../assets/monuments/stonehenge.webp":OZ,"../assets/monuments/tajmahal.webp":UZ,"../assets/monuments/templeduciel.webp":NZ,"../assets/monuments/towerbridge.webp":QZ,"../assets/portraits/bach.webp":jZ,"../assets/portraits/balzac.webp":GZ,"../assets/portraits/baudelaire.webp":zZ,"../assets/portraits/beethoven.webp":VZ,"../assets/portraits/berlioz.webp":JZ,"../assets/portraits/bernhardt.webp":WZ,"../assets/portraits/catherine2.webp":HZ,"../assets/portraits/chopin.webp":YZ,"../assets/portraits/curie.webp":XZ,"../assets/portraits/darwin.webp":KZ,"../assets/portraits/dumas.webp":ZZ,"../assets/portraits/eiffel.webp":eee,"../assets/portraits/einstein.webp":tee,"../assets/portraits/elisabeth1.webp":nee,"../assets/portraits/freud.webp":oee,"../assets/portraits/galilee.webp":ree,"../assets/portraits/hugo.webp":see,"../assets/portraits/lavoisier.webp":iee,"../assets/portraits/lincoln.webp":aee,"../assets/portraits/liszt.webp":cee,"../assets/portraits/louis14.webp":lee,"../assets/portraits/lovelace.webp":uee,"../assets/portraits/marie-antoinette.webp":fee,"../assets/portraits/marx.webp":dee,"../assets/portraits/mendeleiev.webp":hee,"../assets/portraits/mozart.webp":pee,"../assets/portraits/napoleon.webp":mee,"../assets/portraits/newton.webp":gee,"../assets/portraits/nightingale.webp":yee,"../assets/portraits/pasteur.webp":bee,"../assets/portraits/rembrandt.webp":xee,"../assets/portraits/rousseau.webp":vee,"../assets/portraits/sand.webp":Mee,"../assets/portraits/shakespeare.webp":wee,"../assets/portraits/sissi.webp":Aee,"../assets/portraits/tesla.webp":Cee,"../assets/portraits/tolstoi.webp":kee,"../assets/portraits/van-gogh.webp":Lee,"../assets/portraits/verne.webp":Eee,"../assets/portraits/voltaire.webp":See}),Tee={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Dee=(()=>{const e={};for(const[t,n]of Object.entries(Pee)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Bee(e){const t=Tee[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Ree(e){const t=Bee(e);return t?Dee[t]??null:null}function Fee(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const IP=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function $ee(e,t,n=IP){const o=Iee(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return Th("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return Th("pansophie",a.length?a:i,c=>c.id)}function Iee(){const e=new URLSearchParams(location.search).get("famille");return IP.find(t=>t.famille===e)?.famille??null}function qee(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Be()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const _ee=3,Oee=5,Uee=45e3;let As=!1,Rn=!1,Rl=1,id=3,Xv=0,Qu=0,Fl=[],sb=0,$l=null,za=!1,ib=null,qP=0;const J1=new Set;function Nee(e,t){const n=setTimeout(()=>{J1.delete(n),e()},t);J1.add(n)}function ad(){for(const e of J1)clearTimeout(e);J1.clear()}const iu=Zf({duration:Uee,onExpire:()=>{As&&!za&&cd(null)}});function Qee(){const e=k("pa_remain");if(!Rn){e.style.display="none";return}const t=Wa(Fl);e.textContent=Ha(t),e.style.display="",Y.showDiamonds(t)}function Kv(){vs("pa_lives",id,Rn?_t:3),Qee()}function Zv(){return Xn("#pa_props .pa-prop")}function _P(e){const t=e?Ree(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Fee(e.famille)}function OP(){if(!As)return;ad();const e=$ee(Rl,ib);$l=e,ib=e.famille,za=!1,k("pa_question").textContent=e.question,_P(e);const t=k("pa_props");ne(t),qee(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>cd(r)),t.append(r)}),qP=performance.now(),iu.resume()}function cd(e){if(!As||za||!$l)return;za=!0,iu.pause();const t=$l,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of Zv())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(Y.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&At.mesurer("pansophie",Math.round(performance.now()-qP)),n){Qu++;const r=Rl*(Rn?1:Fi(Qu));Xv+=r,Rn||sb++,nc({gain:r,anchor:k("pa_lecture"),combo:Qu,perfect:!0})}else Qu=0,id--;Rn&&Fl.push(n),Kv(),Rn||(Rl=Math.min(Oee,1+Math.floor(sb/_ee))),Nee(jee,n?$a:ls)}function jee(){if(!As||!za)return;(Rn?ts(Fl)||Y.ecoule:id<=0)?Gee():OP()}function Gee(){As=!1,iu.stop(),ad();const e=Rn&&!Y.ecoule&&Jl(Fl);Ka("pa_result",e),Rn?(Y.report(e),k("pa_finalScore").textContent=`${Fl.filter(Boolean).length} / ${Si}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${Xv}`,k("pa_finalLevel").textContent=`Niveau ${Rl}`),k("pa_result").classList.add("show")}function UP(){k("pa_question").textContent="",ne(k("pa_props")),_P(null)}function ab(){ad(),Rn=Y.active,Rl=Rn?Y.level:1,id=Rn?_t:3,Xv=0,Qu=0,Fl=[],sb=0,$l=null,za=!1,ib=null,As=!0,UP(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),Kv(),iu.start(Rn),OP()}function zee(){As=!1,iu.stop(),ad(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),UP(),Rl=1,id=3,Rn=!1,Kv()}function Vee(){As=!1,iu.stop(),ad(),k("pa_result").classList.remove("show")}function Jee(){cd(null)}function Wee(){if(!$l)return;const e=Zv().find(t=>t.textContent===$l?.bonne)??null;e&&cd(e)}let lA=!1;function Hee(){lA||(lA=!0,k("pa_goBtn").addEventListener("click",ab),oc("pa_againBtn",ab),Zo(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!As||za||!/^[1-4]$/.test(e.key))return!1;const t=Zv().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),cd(t),!0):!1},{section:"pansophie"}))}const Yee={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:zee,stop:Vee,begin:ab,passer:Jee,reussir:Wee},Me={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Xee=-Math.SQRT1_2,Kee=-Math.SQRT1_2,ju=Me.vitesse*Me.duree+1;function Zee(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<ju;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,w=b*b+M*M-e.R*e.R;if(x<0&&w>-.001){const A=x*x-w;if(A>0){const L=-x-Math.sqrt(A);L>1e-6&&L<g&&(g=L,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=ju){g=ju-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(ju);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,L=(i-e.cy)/e.R,E=a*A+c*L;a-=2*E*A,c-=2*E*L,u.coups.push({s:f,ang:Math.atan2(L,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function NP(e,t=Me.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Zee(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function ete(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function QP(e){return e<0||e>=Me.duree?0:Math.pow(1-e/Me.duree,1.6)}function jP(e){const t=Me.clapotis;return[{delai:0,nb:Me.anneaux,ecart:Me.ecart,amp0:1,k0:0},{delai:e.retour/Me.vitesse,nb:t.anneaux,ecart:Me.ecart*t.ecart,amp0:t.part*(1-Me.amorti),k0:2}]}function GP(e,t){const n=QP(t);if(n<=0)return[];const o=[],r=Me.vitesse;for(const s of jP(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>ju)continue;const u=Me.encre*s.amp0*Math.pow(Me.decroit,i)*n;if(u<.004)continue;const f=Math.max(Me.traitMin,Me.trait*(1-Me.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function tte(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Me.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of GP(e,t)){for(let m=0;m<r;m++)c[m]=ete(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*Xee+y.uy*Kee;if(x*=1-Me.reflets*.5*w,w>.15){const A=Me.filet;n(!0,d*.9,Math.min(1,Me.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,b.x-b.ux*A,b.y-b.uy*A)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function nte(e,t){const n=Me.cases,o=Me.tau,r=Me.vitesse,s=1-Me.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of GP(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Me.encre*.3)))*Me.flex;return i}function ote(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function rte(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Me.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,L,E,C,P)=>{h[A]=L-t/2,p[A]=E-t/2,m[A]=C,g[A]=P},b=(A,L,E,C)=>y(A,L+s*Math.cos(C),E+s*Math.sin(C),-Math.cos(C),-Math.sin(C)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let L=A*d,E=0;for(;E<7&&L>=M[E];)L-=M[E++];E===0?y(A,s+L,0,0,1):E===1?b(A,o-s,s,-Math.PI/2+L/s):E===2?y(A,o,s+L,-1,0):E===3?b(A,o-s,r-s,L/s):E===4?y(A,o-s-L,r,0,-1):E===5?b(A,s,r-s,Math.PI/2+L/s):E===6?y(A,0,r-s-L,1,0):b(A,s,s,Math.PI+L/s)}const x=(A,L,E)=>A<s?-c*(s-A)/s:A>L-s?E+c*(A-(L-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const L=A.x+t/2,E=A.y+t/2,C=A.cote===0?x(L,o,i):A.cote===1?i+c+x(E,r,a):A.cote===2?i+a+2*c+x(o-L,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(C/u*f)%f+f)%f}}}const Cu=1e3/240;function ste(e,t){const n=Me.cadre,{n:o,pas:r}=t,s=Math.ceil(Me.duree/Cu),i=new Float32Array((s+1)*o),a=1-Me.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of jP(e))if(Number.isFinite(A.delai))for(let L=0;L<A.nb;L++){const E=A.amp0*Math.pow(Me.decroit,L),C=A.delai+L*A.ecart;for(const P of e.rais)for(const S of P.bords){const T=C+S.s/Me.vitesse;if(T>=Me.duree)break;const R=Math.round(T/Cu)*o,B=t.indice(S),F=E*QP(T)*Math.pow(a,S.b);for(let _=-u;_<=u;_++){const $=R+(B+_+o)%o;i[$]=i[$]+F*f[_+u]}}}const d=Cu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let S=0;S<o;S++){const T=y[S],R=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*R-p*p*T))/(1+m)+i[(A-1)*o+S]*d}const L=Math.min(1,Math.max(0,(Me.duree-A*Cu)/n.fin)),E=L*L*(3-2*L),C=A%2===0;for(let S=0;S<o;S++){const T=b[S]*E;Math.abs(T)>w&&(w=Math.abs(T)),C&&(x[A/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let A=0;A<x.length;A++)x[A]=x[A]/w*n.creux;return{n:o,pas:Cu*2,lignes:M,table:x}}function ite(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let b0=0,bh=!1;function zP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function eM(){bh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function VP(){b0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(b0),b0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),eM()}function JP(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Ud=null;function WP(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Ud?.cle===i)return Ud;const a=rte(e,r,s);return Ud={cle:i,contour:a,ondulation:ste(n??NP(e),a)},Ud}function ate(){if(zP())return;const e=JP();e&&WP(e.scene,e.cadre)}function cte(){if(VP(),zP())return!1;const e=JP();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=NP(e.scene),{contour:p,ondulation:m}=WP(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),w=x.borderTopColor,A=parseFloat(x.borderTopWidth)||1.5,L=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),bh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const C=()=>{d.beginPath();for(let B=0;B<p.n;B++){const F=g[B],_=p.x[B]+p.nx[B]*F,$=p.y[B]+p.ny[B]*F;B===0?d.moveTo(_,$):d.lineTo(_,$)}d.closePath()},P=new Map,S=(B,F,_,$,z,O,W)=>{if(_<.004)return;const H=Math.min(1,Math.round(_*48)/48);if(H<=0)return;const oe=`${B?1:0}|${F.toFixed(2)}|${H}`;let ue=P.get(oe);ue||(ue={papier:B,w:F,a:H,pts:[]},P.set(oe,ue)),ue.pts.push($,z,O,W)},T=performance.now(),R=()=>{const B=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Me.duree){b0=0,n.classList.remove("sur-echo"),eM();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),bh&&(ite(m,B,g),C(),d.clip()),P.clear(),tte(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const oe of P.values()){d.strokeStyle=oe.papier?yn(L,oe.a):yn(b,oe.a),d.lineWidth=oe.w,d.beginPath();const ue=oe.pts;let Le=NaN,I=NaN;for(let q=0;q<ue.length;q+=4)(ue[q]!==Le||ue[q+1]!==I)&&d.moveTo(ue[q],ue[q+1]),Le=ue[q+2],I=ue[q+3],d.lineTo(Le,I);d.stroke()}d.restore(),bh&&(C(),d.strokeStyle=yn(w,1),d.lineWidth=A,d.stroke());const F=n.getBoundingClientRect(),_=F.width/s.width||1,$=(F.left+F.width/2-r.left)*c-u,z=(F.top+F.height/2-r.top)*c-f,O=(F.width-M*_)/2*c,W=nte(h,B),H=Me.contour;d.beginPath();for(let oe=0;oe<=H;oe++){const ue=-Math.PI+2*Math.PI*oe/H,Le=O-ote(W,ue)*_;oe===0?d.moveTo($+Le*Math.cos(ue),z+Le*Math.sin(ue)):d.lineTo($+Le*Math.cos(ue),z+Le*Math.sin(ue))}d.closePath(),d.strokeStyle=yn(b,1),d.lineWidth=M*_*c,d.stroke(),b0=requestAnimationFrame(R)};return R(),!0}const lte=[[2e3,3200],[3400,5e3],[5200,6800]],uA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let W1="A",ms=0,vr="idle";function Lr(e){vr=e,k("pstage").dataset.phase=e}let fA=0,Il=3,Zr=0,Qt=!1,Gu=1,Qi=0,xh=0,Va=[],cb=[];const H1=new Set;function tM(e,t){const n=setTimeout(()=>{H1.delete(n),e()},t);H1.add(n)}let vh=null;function HP(e,t){nM(),vh=setInterval(e,t)}function nM(){vh!==null&&(clearInterval(vh),vh=null)}function Cs(){for(const e of H1)clearTimeout(e);H1.clear(),nM()}function ute(){if(Qt){const e=uA[Y.level-1]??uA[0],t=cb[Math.min(cb.length-1,Zr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Zr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Zr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function fte(){const e=D("pRemain");if(!e)return;if(!Qt){e.style.display="none",e.textContent="";return}const t=Wa(Va);e.textContent=Ha(t),e.style.display="",Y.showDiamonds(t)}function oM(){k("pHudRounds").textContent=String(Zr);const e=D("pHudRoundsWrap");e&&(e.style.display=Qt?"none":""),vs("pLives",Il,Qt?_t:3),fte()}function YP(){cte()||ka(k("pwave"),"go")}function dte(){ka(k("psquare"),"pulse")}function il(e){return(e/1e3).toFixed(2).replace(".",",")}function rM(){Cs(),Lr("countdown");const e=ute();W1=e.blind?"B":"A",Gu=e.mul,Qi=e.tol,ms=e.lo+Math.floor(Be()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=Qt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),HP(()=>{t--,t>=1?(k("pnum").textContent=String(t),ate()):(nM(),hte())},Qt?1e3:760)}function hte(){Lr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=W1==="A"?il(0):"",YP();const e=Date.now();W1==="A"&&HP(()=>{const t=Date.now()-e;t<ms&&(k("pnum").textContent=il(t))},40),tM(pte,ms)}function pte(){Cs(),Lr("wait"),W1==="A"&&(k("pnum").textContent=il(ms)),dte(),tM(()=>{k("pnum").textContent="",Lr("ready")},600)}function dA(){if(vr==="ready")Lr("running"),k("pnum").textContent="",YP(),fA=Date.now();else if(vr==="running")Lr("result"),sM(Date.now()-fA);else return!1;return!0}function mte(e,t){const n=k("prows");ne(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function gte(e,t,n,o){const r=k("prows");ne(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${il(ms)} s · toi ${il(n)} s · écart ${i}${il(Math.abs(o))} s${a}`,r.append(s,c)}function sM(e){Cs();const t=e-ms,n=Math.abs(t)/ms;let o,r="";if(Qi>0){const i=Math.abs(t);i<=Qi*.2?(o="Parfait",r="good"):i<=Qi*.4?(o="Excellent",r="good"):i<=Qi*.7?o="Bien":i<=Qi?o="Presque":o="Loin"}else n<=.04*Gu?(o="Parfait",r="good"):n<=.08*Gu?(o="Excellent",r="good"):n<=.15*Gu?o="Bien":n<=.25*Gu?o="Presque":o="Loin";Zr++;const s=o!=="Loin";if(Y.signaler(s?"manche-gagnee":"manche-ratee"),s&&At.mesurer("parfait",Math.abs(t)),s?(xh++,nc({scoreEl:k("pHudRounds"),scoreValue:Zr,host:k("pHud"),combo:Qt?0:xh,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(xh=0,Il--,tc(k("pHud"))),Qt&&Va.push(s),oM(),Qt){const i=Qi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));mte(s,a)}else gte(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",Qt){tM(()=>{ts(Va)?XP():rM()},ls);return}k("pnextBtn").textContent=Il<=0?"Voir le score":"Suivant"}function XP(){Cs(),eM(),Qt||k("presult").classList.remove("show");const e=Qt&&Jl(Va);Ka("pOver",e),Qt?(Y.report(e),k("pOverScore").textContent=`${Va.filter(Boolean).length} / ${Si}`):k("pOverScore").textContent=`${Zr} instants saisis`,k("pOver").classList.add("show")}function yte(){Cs(),Lr("idle"),Il=3,Zr=0,Va=[],oM(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function bte(){Cs(),VP(),Lr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function lb(){Qt=Y.active,Va=[],Il=Qt?_t:3,Zr=0,xh=0,cb=Wt(lte),k("parfait").classList.toggle("pdefi",Qt),oM(),rM()}let hA=!1;function xte(){hA||(hA=!0,k("pgoBtn").addEventListener("click",lb),k("pnextBtn").addEventListener("click",()=>{Il<=0?XP():rM()}),oc("pOverAgain",()=>{k("pOver").classList.remove("show"),lb()}),Vo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||dA()&&e.preventDefault()}),Zo(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||vr!=="ready"&&vr!=="running"?!1:(e.preventDefault(),dA(),!0),{section:"parfait",allowWhileTyping:!0}),qb(()=>{vr!=="idle"&&Cs()}))}function vte(){!Qt||vr==="idle"||vr==="result"||(Cs(),Lr("result"),sM(ms*3))}function Mte(){!Qt||vr==="idle"||vr==="result"||(Cs(),Lr("result"),sM(ms))}const wte={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:yte,stop:bte,begin:lb,passer:vte,reussir:Mte},Ate=.995,ub=e=>parseFloat(e)||0;function Y1(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Y1(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Y1(n,t))}return t}function Cte(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+ub(t.borderTopWidth),{bas:o}=Y1(e,{haut:1/0,bas:n});return o>n?o-n+ub(t.paddingBottom):0}function kte(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?ub(getComputedStyle(n).paddingBottom):0)}function Lte(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Y1(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Ete(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=kte(e),o=Cte(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Ate)return;const s=Math.round(Lte(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let pA=!1;function Ste(){if(pA)return;pA=!0;const e=Xn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Ete(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||nY(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Pn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Oi=1/240,mA=.25,Pte=12;class KP{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Pn.longueur*o/Pn.segments;this.reprendre(Array.from({length:Pn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>mA&&(this.t=t-mA);this.t+Oi<=t;)this.t+=Oi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Pn.segments,i=Pn.longueur*n/s,a=Math.max(0,1-Pn.air*Oi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Pn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Oi*Oi,f.y+=h+Pn.poids*n*Oi*Oi}for(let u=0;u<Pte;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Ts=e=>Math.round(e*100)/100;function ZP(e){if(e.length<2)return"";const t=e;let n=`M${Ts(t[0].x)} ${Ts(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Ts(t[r].x)} ${Ts(t[r].y)} ${Ts(s.x)} ${Ts(s.y)}`}const o=t[t.length-1];return`${n}L${Ts(o.x)} ${Ts(o.y)}`}function Tte(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Pn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(ZP(t))),e.beginPath(),e.arc(r.x,r.y,Pn.epais*Pn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Nc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Mh={tenu:0,souplesse:.5,suit:1.4},zu=[12,18.5],Dte=12-2.6,io={trait:1,tranche:.7,ecrit:.6},X1=new WeakSet,fb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return X1.add(n),n},Nd=([e,t])=>[24-e,t],iM=e=>{const t=[Nd(e[0]),Nd(e[1]),Nd(e[2]),Nd(e[3])];return X1.has(e)&&X1.add(t),t},Bte=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],gA=[Bte,fb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],fb([12,20.8],[12,16.2])],yA=[fb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],K1=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],bA=[iM(K1[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Rte=[[12,20.8],[12,22.4]],Fte=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],e7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},$te=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},t7=e=>e*e*(3-2*e),xA=e=>Math.max(0,Math.min(1,e));function D2(e,t){const n=[];for(const o of e){const r=X1.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(e7(o,s/r))}return t&&n.pop(),n}function n7(e){const t=xA(Math.abs(e-zu[0])/Dte);return t7(xA((t-Mh.tenu)/(1-Mh.tenu)))**Mh.souplesse}function o7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-zu[0],s=t-zu[1],i=Math.cos(o),a=Math.sin(o);return[zu[0]+r*i-s*a,zu[1]+r*a+s*i]}const B2=(e,t)=>o7(e,t*n7(e[0]));function Ite(){const e=K1[0],t=e[3],n=$te(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Nc.descente];return[r,[r[0],r[1]+Nc.galbeCol],[t[0]+n[0]/o*Nc.galbeEcrit,t[1]+n[1]/o*Nc.galbeEcrit],t]}const r7=Ite(),qte=iM(r7);function vA(e,t){const n=t*n7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(o7(e7(e,s),n*s**Mh.suit))}return o}function s7(e,t){const n=(c,u,f=!1)=>({pts:D2(c,f).map(d=>B2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:D2(c.map(iM),f).map(d=>B2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:D2([c],!1).map(f=>B2(f,-t)),k:u,ferme:!1}),s=[n(gA,io.trait,!0),o(gA,io.trait,!0),...yA.map(c=>n([c],io.tranche)),...yA.map(c=>o([c],io.tranche)),...K1.slice(1).map(c=>n([c],io.ecrit)),...bA.slice(1).map(c=>r(c,io.ecrit))],i=vA(r7,e),a=vA(qte,-t);return{pages:s,ecrits:[n([K1[0]],io.ecrit),r(bA[0],io.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function i7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*t7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const MA=e=>Math.round(e*1e3)/1e3;function zr(e,t=!1){return"M"+e.map(n=>`${MA(n[0])} ${MA(n[1])}`).join("L")+(t?"Z":"")}const Ir={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},wA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],AA=1.5*24/Ir.taille,CA=[12,22.4],_te=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Ote=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function kA(e,t=!1){const n={dy:0,aile:0,reflets:wA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Ir.soufflePeriode)*Ote(0,.8,e);n.dy=-3*o,n.aile=Ir.pages*o;const r=e-Ir.premierReflet;if(r>=0){const s=r%Ir.periode;wA.forEach((i,a)=>{const c=(s-a*Ir.refletEcart)/Ir.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+_te(c)*(i.a-i.de),long:Ir.refletLong*i.l})})}return n}let db=!1,LA=0,Qd=!1;const jd=new KP;let wh=null;function Ute(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Ir.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Nte(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let EA=0;function Nte(e,t){if(t===EA)return;EA=t;const n=s7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",zr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",zr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",zr(i7(i,AA,AA*io.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",zr(n.gomme,!0))}function Qte(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:CA[0]+a.x*o,y:CA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",ZP(r)),s?.setAttribute("stroke-width",String(Pn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Pn.epais*Pn.noeud*o))}function jte(e){wh=e}function Gte(e,t){if(e&&!db&&(LA=t,Qd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,wh&&!Qd?jd.reprendre(wh,{x:0,y:0},0):jd.pendre({x:0,y:0},0),wh=null),db=e,!e)return;const n=(t-LA)/1e3;Ute(kA(n,Qd)),Qd||jd.avancer(n,o=>({x:0,y:kA(o).dy})),Qte(jd.points())}function zte(){db=!1}const Go={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},a7="http://www.w3.org/2000/svg",Vte="retour",ku="RETOUR",Ja=11,SA=1.3,Jte=.2*11,Wte=[3.7,13,22.1,32.1,42.5,52.5],Hte=56.2,c7=e=>e*e*(3-2*e),PA=e=>1-(1-e)**3,Qc=e=>Math.max(0,Math.min(1,e)),hb=e=>e*Math.PI/180;function Yte(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Xte(){return Math.min(Go.largeur,Go.largeur*(1-Math.cos(hb(Go.ouverture))))}function TA(e,t){const n=Go,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ja+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Xte(),vy:a+n.fuiteY*n.hauteur}}function Kte(e,t){const n=Go,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ja};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ja};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Zte(e,t,n,o){const r=Go;if(o<0)return{x:e.lettres[t],y:Ja,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Qc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-c7(Qc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Vu(e){return{angle:Go.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ja,sx:1,sy:1,opacite:1,dedans:!1}))}}function l7(e){return Math.max(...e.map((t,n)=>n*Go.decalage+t.duree))}function ene(e){const t=Go;return l7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function tne(e,t,n){const o=Go,r=l7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Vu(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Zte(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ja,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Qc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Qc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Qc((n-a)/o.reouverture);return{angle:o.ouverture*PA(u),lettres:e.lettres.map(f=>({x:f,y:Ja-o.revient*(1-PA(u)),sx:1,sy:1,opacite:c7(Qc(u*1.4-.25)),dedans:!1}))}}function wo(e,t){const n=document.createElementNS(a7,e);return n.setAttribute("class",t),n}function Ds(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const nne=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function one(e){const t=Go;ne(e),e.setAttribute("aria-label",Vte);const n=document.createElementNS(a7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=wo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=wo("rect","");o.append(s);const i=wo("rect","porte-embrasure"),a=wo("g","porte-lettres"),c=wo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...ku].map(P=>{const S=wo("text","porte-lettre");return S.textContent=P,S}),f=wo("path","porte-trait"),d=wo("path","porte-trait"),h=wo("circle","porte-poignee"),p=wo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Wte,g=Hte;function y(){const P=wo("text","porte-lettre porte-mesure");n.append(P);const S=R=>(P.textContent=R,P.getComputedTextLength?.()??0),T=S(ku);if(T>0){const R=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite(R)?R:Jte;g=T-B,m=[...ku].map((F,_)=>S(ku.slice(0,_))+(S(ku[_])-B)/2)}P.remove()}let b=TA(g,m),M=[],x=0;function w(){b=TA(g,m),M=b.lettres.map((T,R)=>Kte(b,R)),x=ene(M);const P=t.perspective*t.largeur*Math.sin(hb(t.ouverture)),S=b.yB+P+t.trait;Ds(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*SA,height:S*SA})}function A(P){const{x0:S,xR:T,yT:R,yB:B}=b,F=hb(P.angle),_=T-t.largeur*Math.cos(F),$=t.perspective*t.largeur*Math.sin(F),z=Math.max(0,Math.min(_,T)-S);Ds(i,{x:S,y:R,width:z,height:t.hauteur}),Ds(s,{x:S-30,y:R-3,width:z+30,height:t.hauteur+6}),Ds(d,{d:`M${T} ${R}L${T} ${B}L${_} ${B+$}L${_} ${R-$}Z`}),Ds(f,{d:Yte(S,T,_,R,B)});const O=Math.abs(T-_)/t.largeur,W=.2,H=_+(T-_)*W,oe=R-$*(1-W),ue=oe+(B+$*(1-W)-oe)*t.poigneeY,Le=O>=.2;Ds(h,{cx:H,cy:ue,r:t.poigneeEpais*.75,opacity:Le?1:0}),Ds(p,{x1:H,y1:ue,x2:H+(Math.sign(T-_)||1)*t.poignee*O,y2:ue,"stroke-width":t.poigneeEpais,opacity:Le?1:0}),u.forEach((I,q)=>{const J=P.lettres[q],K=J.dedans?c:a;I.parentNode!==K&&K.append(I),Ds(I,{transform:`translate(${J.x} ${J.y}) scale(${J.sx} ${J.sy})`,opacity:J.opacite})})}let L=0,E=!1;const C=Pi({step(){L+=1},draw(){const P=L*1e3/Kn-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=x;T&&E||(E=T,A(T?Vu(b):tne(b,M,S)))}});return w(),A(Vu(b)),{demarrer(){y(),w(),A(Vu(b)),L=0,E=!0,!nne()&&!C.running&&C.start()},arreter(){C.stop(),A(Vu(b))}}}const Z1="http://www.w3.org/2000/svg",df=" ",es={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},rne={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Ju={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let hi=!1,hf=null,ql="pixele",_s=null,aa="",aM=null,u7=()=>{};function ae(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Lu(e,t,n){const o=document.createElementNS(Z1,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Fn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Li=(e,t,n)=>`${Fn(e)} ${e>1?n:t}`;function ep(e,t,n){const o=ae("p","carnet-legende");return o.append(ae("b","",t),n),e.append(o),o}const sne=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function ine(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ae("small","","min")),e.append(o,ae("small","","s"))}const ane=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function cne(){const e=ae("div","carnet-vol"),t={duree:Hu(h9),score:Hu("zephyr"),distance:Hu(d9)},n=At.dernierVol;for(const[o,r]of sne){const s=t[o],i=ae("div","carnet-vol-case");i.append(ae("div","carnet-etq",r));const a=ae("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?ine(a,s):o==="distance"?a.append(Fn(s),ae("small","","m")):a.textContent=Fn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ae("div",u?"carnet-suite battu":"carnet-suite"),d=ae("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ae("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?ane(c):o==="distance"?`${Fn(c)} m`:Fn(c);f.append(d,ae("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${df}: ${p}`)),i.append(f)}e.append(i)}return e}function lne(){const{n:e,nuls:t}=At.vols;if(e===0)return null;const n=`sur${df}${Fn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Fn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ae("div","carnet-nuls",o)}function f7(e,t,n=!1){const o=ae("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ae("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ae("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&aa&&(aa="",tp()),cM(e),k("carnetFermer").focus({preventScroll:!0})}),o}function d7(){const e=new Map(rr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:At.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function une(e){if(e==="pixele"){const t=d7().titres.length;return["films",t>0?Li(t,"titre","titres"):"titres"]}if(e==="carte"){const t=At.reconnus("carte").length;return["pays",t>0?Li(t,"pays","pays"):"pays"]}return null}const fne=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function dne(){const e=ae("div","carnet-liste");for(const t of ll){const n=At.niveaux(t),o=ae("div",t===ql?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ae("button","carnet-jeu-nom",xy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===ql));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${xy[t]}, ${Li(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ae("span","carnet-jeu-tete");i.append(r);const a=une(t);a&&i.append(f7(a[0],a[1]));const c=ae("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ae("i",fne(u)));o.append(i,c),o.addEventListener("click",()=>mne(t)),e.append(o)}return e}function hne(e,t){const{haut:n,rayon:o,bord:r}=Ju,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Ju.pas],c=document.createElementNS(Z1,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Lu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Lu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Ju.grains-.1}`}));else{const m=u.gagnes>0;c.append(Lu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Lu("circle","carnet-coeur",{cx:d,cy:h,r:Ju.coeur}))}const p=Lu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function h7(){const e=D("carnetMontee");e&&(ne(e),e.append(hne(At.niveaux(ql),e.clientWidth||Ju.largeur)))}const Eu=e=>`moy. ${Fn(e/1e3,1)}${df}s`,pne={pixele:Eu,memoire:Eu,carte:Eu,compte:Eu,pansophie:Eu,code:e=>`${Fn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${df}${Fn(e/1e3,2)}${df}s`};function p7(){const e=k("carnetDetail");ne(e);const t=ae("div","carnet-anneaux");t.id="carnetMontee";const n=ae("div","carnet-chiffres");for(const o of At.niveaux(ql)){const r=ae("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ae("span","",Li(o.joues,"joué","joués")),ae("span","",Li(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ae("b","",pne[ql](o.moyenne)))),n.append(r)}e.append(t,n),h7()}function mne(e){ql=e;for(const t of Xn(".carnet-jeu",k(es.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}p7()}function gne(){const e=k(es.stats);ne(e);const t=ae("div","carnet-sous-vol"),n=lne();n&&t.append(n),t.append(f7("jour","vol du jour",!0));const o=ae("div","carnet-tete-vol");o.append(cne(),t);const r=ae("div","carnet-jeux"),s=ae("div","carnet-detail");s.id="carnetDetail",r.append(dne(),s),e.append(o,r),p7()}function yne(){const e=k(es.films);ne(e);const{titres:t,annees:n}=d7();if(t.length===0){ep(e,"Aucun titre",` reconnu sur ${Fn(rr.length)}`),e.append(ae("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}ep(e,Li(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Fn(rr.length)}`);const o=ae("div","carnet-films");for(const r of t.slice().reverse()){const s=ae("div","carnet-film");s.append(ae("span","carnet-titre",r),ae("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function bne(e){const t=X9(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Z1,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Z1,"path");return c.setAttribute("d",t.d),a.append(c),a}function tp(){const e=k(es.pays);ne(e);const t=new Set(At.reconnus("carte")),n=_s?_s.filter(i=>t.has(i.fr)).length:t.size,o=_s?` sur ${Fn(_s.length)}`:"",r=n>0?ep(e,Li(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):ep(e,"Aucun pays",` reconnu${o}`);if(aa&&t.has(aa)&&r.append(` · ${aa}`),!_s)return;const s=ae("div","carnet-pays carnet-corps");for(const i of _s){if(!t.has(i.fr)){const c=ae("div","carnet-case");c.append(ae("span","carnet-point")),s.append(c);continue}const a=ae("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(bne(i)),a.addEventListener("click",()=>{aa=i.fr;const c=e.scrollTop;tp(),e.scrollTop=c}),s.append(a)}e.append(s)}function xne(){const e=k(es.jour);ne(e);const t=ae("div","carnet-jour"),n=oi.resultat(),o=ae("div","carnet-ligne");n.essais===0?o.append(ae("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Fn(n.meilleur)}`:"Aucun vol fini",ae("span","",` · ${Li(n.essais,"essai","essais")}`));const r=ae("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{np(),oi.armer(),u7()}),t.append(ae("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function cM(e,t=!0){const n=es[e??"stats"],o=es[hf??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(es)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,hf=e,k("carnetTitre").textContent=rne[e??"stats"]}}function DA(){const e=hf;e&&(cM(null),k(es.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function vne(){return hi}function lM(e){Gte(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Mne(){const e=D("carnet");hi||!e||(hi=!0,aa="",gne(),yne(),tp(),xne(),_s||Y9().then(t=>{_s=t,hi&&tp()},()=>{}),cM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),aM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function np(e=!1){if(!hi)return;hi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),aM?.arreter(),zte(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function wne(e){u7=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Mne()}),aM=one(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{hf?DA():np(!0)}),window.addEventListener("resize",()=>{hi&&h7()}),Zo(n=>!hi||n.key!=="Escape"?!1:(hf?DA():np(!0),!0),{section:"home",priority:1})}const Gd={fenetre:450,appui:120,lent:400};function BA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Ane{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Gd.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Gd.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Gd.fenetre&&r.t<=t-Gd.appui);return o.length?BA(o):n.length?BA(n):null}}const Ah=3e3,m7=1.2,pb=60,Bs=20,Or=.75,pf=42*Or,g7=23*Or;function Cne(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const kne=(()=>{const e=Cne(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Ah-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=pf/Or;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Or});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Or});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Or});else{const c=(25+e()*33)*Or,u=(9+e()*9)*Or;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function Lne(e,t){return((e.x-t)%Ah+Ah)%Ah-pb}function y7(e,t){const n=[];for(const o of kne){const r=Lne(o,e);r<-pb||r>t+pb||n.push({...o,x:r})}return n}function RA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function FA(e,t,n,o){for(const r of y7(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+g7;e.fillStyle=Ye;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+pf,i+c*a),e.lineTo(s+pf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=V,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")RA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Or);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&RA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const gc=.5;class Ene{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Bs)*gc),u=Math.ceil((n+2*Bs)*gc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(gc,0,0,gc,Bs*gc,Bs*gc),a.globalAlpha=1,a.clearRect(-Bs,-Bs,t+2*Bs,n+2*Bs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),FA(a,n,t,o)):FA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const qe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},_l=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Ol=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Sne=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function b7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const po={descente:56,remontee:38,pose:40},ld=(()=>{let e=0;const t={};for(const n of Object.keys(po))t[n]=e,e+=po[n];return t.fin=e,t})(),Pne=ld.fin,$A=440,IA=22,Tne=.82;function x7(e,t){const n=ld,o=-t*Tne;if(e<n.remontee){const r=e/po.descente;return $A+(o-$A)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/po.remontee;return o+(IA-o)*Ol(r)}if(e<n.fin){const r=(e-n.pose)/po.pose;return IA*(1-Ol(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Dne(e,t){const n=b7(),o=ld;if(n.saut=x7(e,t),e<o.remontee){const r=e/po.descente,s=qe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/po.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*qe(r),n.sy=.96+.04*qe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/po.pose,s=1-qe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Bne(e,t){const n=ld,o=[],r=x7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?qe(e/po.descente*1.6):1-qe((e-n.remontee)/po.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(po.remontee+po.pose);o.push([0,1/(1+Math.max(0,r)/70),qe((s-.4)/.6)])}return o}const yc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Rne(e){const t=(e%400+400)%400;let n=0;for(;n+1<yc.length&&yc[n+1][0]<=t;)n++;const o=yc[(n+yc.length-1)%yc.length][1],[r,s]=yc[n],i=qe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function qA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const mb=170,v7=300,Ch=34;function Fne(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(qA(e%197),qA(e%431-14)),peur:0,regard:Rne(e),rieur:!1};if(t&&e>=mb){const r=(e-mb)%v7;if(r<10){const s=qe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Ch){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Ch+10){const s=Math.sin(Math.PI*(r-Ch)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Ln={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},uM=Math.PI/2;function $ne(e){return-uM*Sne((e-Ln.rotation)/Ln.rotationDuree)}const Ine=!1;function M7(e,t){return 0}function qne(e){const t=(n,o)=>({k:_l(n/Ln.flecheTrace),alpha:1-qe((n-o)/14)});if(e>=Ln.fleche&&e<Ln.flecheFin+14)return t(e-Ln.fleche,Ln.flecheFin-Ln.fleche);if(e>=Ln.rappel){const n=(e-Ln.rappel)%Ln.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function w7(e){return e===270||e===-90?1:-1}const ji={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function A7(e,t=Math.random){const n=()=>({tours:Math.min(ji.toursMax,Math.floor(t()*(ji.toursMax+1)))+.25,duree:Math.round(ji.dureeMin+t()*(ji.dureeMax-ji.dureeMin))});return{oiseau:{...n(),tours:ji.oiseau},lettres:Array.from({length:e},n)}}function _ne(e){return 1-(1-Math.max(0,Math.min(1,e)))**ji.freinage}function C7(e,t,n=.25){return t*n*4*uM*(1-_ne(e))}const k7={ecart:5};function One(e){return Math.max(0,...e.lettres.map((t,n)=>n*k7.ecart+t.duree))}function Une(e,t,n,o){return C7((t-e*k7.ecart)/o.duree,n,o.tours)}const gb=34;function Nne(e,t,n){return(e+t*uM)*(1-Ol(n/gb))}const Qne=34;function jne(e,t,n){if(!(n||!(t>=0&&t<Qne))){if(t<7){const o=_l(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const op=60;function Gne(e){return e===null||e<=0?1:1-2*qe((e-10)/35)}function fM(e,t){return t.h>0?e.h/t.h:1}function zne(e,t,n,o){const r=fM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of y7(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+pf):d.x;f.push({t:"gate",x:i(p),w:pf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+g7)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Vne(e,t){return m7/fM(e,t)}function Jne(e,t,n){const o=fM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Wne(e){return Ol(e/op)}function Hne(e){return qe((e-op*.4)/(op*.6))}const Bt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function L7(){const e=Bt.touche-Bt.entre,t=Bt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Bt.entre,plane:Bt.entre+e*.38,freine:Bt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const E7=(22.4-12)/24,to=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function R2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function zd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function _A(e){const t=Bt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Bt.ecart+n:e.oiseau.gauche-Bt.ecart-n,a={x:e.cible.x+8*Bt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Yne(e){return[[e.entre,Bt.battements],[e.plane-.06,Bt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Xne(e){return[[e.entre,Bt.ailes],[e.plane-.06,Bt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Bt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Kne(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const bc=1/240;class Zne{constructor(t){this.scene=t}horaire=L7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new KP;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+E7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Yne(n),r=Math.ceil((n.fin-n.entre)/bc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*bc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*to(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*bc,a+=2*Math.PI*R2(o,g)*bc}const u=i[Math.round((n.touche-n.entre)/bc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=_A(this.scene),d=[0];let h=zd(f,0);for(let m=1;m<=400;m++){const g=zd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/bc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=_A(o),i=Bt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=zd(r,c);const d=zd(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=R2(Xne(n),t);t>n.freine+.08&&t<n.touche&&(p=Bt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=R2(Kne(n),t)+p*Math.sin(h);const g=i*26*to(n.touche-.02,n.touche+.06,t)*(1-to(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const w=.18-.1*to(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-to(n.freine-.1,n.freine+.1,t)),b+=-13*to(n.freine-.06,n.freine+.2,t)*(1-to(n.touche-.1,n.touche,t));const A=to(n.plane-.05,n.plane+.15,t)*(1-to(n.freine-.15,n.freine,t))*to(o.nom.bas+20,o.nom.bas+110,f),L=2*Math.PI*(t-n.plane)/1.4;u+=Bt.balance*Math.sin(L)*A,b+=7*Math.cos(L)*A,y+=5*Math.cos(L)*A,m-=5*Math.cos(L)*A}else{const w=(C,P)=>t>=C?P*Math.exp(-(t-C)/.08)*Math.cos((t-C)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);x=1-A,M=1+.6*A;const L=(C,P,S)=>t>=C?P*Math.exp(-(t-C)/.28)*Math.sin((t-C)*S):0;if(b=L(n.touche,-11*i,13)+L(n.reTouche,Bt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const C=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*C*C*(3-2*C),f=o.cible.y-9*i*4*C*(1-C)}else u=o.cible.x,f=o.cible.y;const E=to(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=to(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let OA=null;function eoe(){return typeof Path2D>"u"?null:(OA??=Fte.map(e=>new Path2D(e)),OA)}let xc=null;function toe(e){return xc??=document.createElement("canvas"),(xc.width!==e.width||xc.height!==e.height)&&(xc.width=e.width,xc.height=e.height),xc.getContext("2d")}function noe(e,t,n,o,r){const s=eoe();if(!s||t.fini)return;const i=toe(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+E7*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=s7(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(zr(w.pts,w.ferme)));i.lineWidth=c*io.tranche,i.stroke(new Path2D(zr(Rte))),i.globalCompositeOperation="destination-out";const x=new Path2D(zr(M.gomme,!0));i.lineWidth=c+2*Nc.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*io.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(zr(w.pts)));for(const w of M.bords)e.fill(new Path2D(zr(i7(w,c,c*io.ecrit),!0)));e.translate(0,Nc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const co={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},ooe='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',roe=44,S7=30,P7=34,T7=9;(co.texte.length-1)*T7+S7+P7;function soe(e,t){return`${e.poids} ${t}px ${ooe}`}function D7(e,t,n){e.font=soe(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function UA(e,t,n,o,r){const s=D7(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function NA(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=D7(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*T7,p=Math.max(0,Math.min(1,h/roe)),m=Math.max(0,Math.min(1,(h-S7)/P7)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=V,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=V,e.fillText(d,M,n))};if(e.save(),b!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(b),e.translate(-(u+y/2),-(n-w))}x(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Vr=3,mf=20,QA=mf+ld.remontee,Ul=mf+Pne,F2=L7().fin*60,B7=Ul-30,ioe=12,aoe=72,R7=60,coe=40,loe=90,Oe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let pi=null,Er=null,yb=null,F7=0,se=0,xe="repos",Te=!1,rp=0;const qt=1/0;let Nl=qt,Ql=qt,Ko=qt,x0=-1,sp=0,$7=Math.random,Ca=A7([...co.texte].length,$7),gf=0,ip=0,$2=null,zo=qt,Cm=qt,ud=qt,fd=qt,ap=qt,km=!1,cp=null,Nn=null,mi=null,mo=null,$o={x:0,y:0},yf=!1,bf=!1,jn=null,v0=!1,go=!1,dM=qt,Lm=0,kh=1,bb=0,M0=null,xf=!1,gi=null,vf=!1;function gs(){return typeof matchMedia=="function"&&matchMedia(Ef).matches}function uoe(){if(!go)return null;if(gi)return gi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const foe=56;function vn(){const e=Er?.width??0,t=Er?.height??0,n=t>e,o=t/2,r=uoe();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+foe:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function I7(e){return e.h/2-11*Vr-(e.port?56:22)}function q7(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Er||!t)return null;const n=Er.ctx,o=co.taille*e.titreEch,r=UA(n,e.cx,co,o,0),s=UA(n,e.cx,co,o,[...co.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Vr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function jA(e,t){if(!Te&&e<mf)return null;let n=t.cx,o=t.cy,r=Vr,s;Te?s=b7():e<Ul?s=Dne(e-mf,I7(t)):s=Fne(e-Ul,xe==="repos"),n+=s.dx,Te||jne(s,e-Nl,gs());let i=0;if(e>=Ql&&e<Ko){const h=e-Ql;i=M7();const p=(h-Ln.rotation)/Ln.rotationDuree;!Te&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Ko;if(a>=0&&!Te&&Ine){i=Nne(sp,x0,a);const h=Math.abs(sp+x0*(Math.PI/2));if(h>.1&&a<gb){const p=a/gb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-qe(p*1.4)))}}else if(a>=0&&!Te&&a<Ca.oiseau.duree){const h=a/Ca.oiseau.duree;i=C7(h,x0,Ca.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*qe((h-.75)/.25))}xe==="calibre"&&e>=zo&&(n+=$o.x,o+=$o.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot($o.x,$o.y)/12)));const c=e-ud;!Te&&c>=0&&c<R7&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-fd;if(f>=0&&Nn)if(f<Oe.elan){const h=qe(f/Oe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Oe.elan)/(Oe.pose-Oe.elan)),p=Ol(h);n=Nn.de.x+(Nn.vers.x-Nn.de.x)*p,o=Nn.de.y+(Nn.vers.y-Nn.de.y)*p,r=Vr+(1-Vr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-qe(h*2)}let d=o+s.dy*(r/Vr)-s.saut*(r/Vr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function doe(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=V,wp(e,t.o.queue),e.fill(),t.o.rieur?bB(e):Pf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function hoe(e,t,n){if(t.ombre<=0)return;const o=se-mf;if(!Te&&o>=0&&se<Ul){for(const[i,a,c]of Bne(o,I7(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Vr),3.6*s*(t.s/Vr),0,0,7),e.fill(),e.restore()}function poe(){const e=[],t=Math.min(Nl,se);for(let n=Ul+mb+Ch;n<t;n+=v7)e.push([n,.45]);return gs()||e.push([Nl+24,.35]),e}function moe(e,t){const n=t.base+11*t.s+3;for(const[o,r]of poe()){const s=se-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ye;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*_l(i)*(.6+u*.3)),n-2-6*_l(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function goe(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function yoe(e,t){if(se<Ql)return;const n=(1-gf)*(1-Math.min(1,Math.max(0,se-Ko)/10));if(n<=0)return;const o=se-Ql,r=Te?-Math.PI/2:$ne(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=V,e.lineWidth=1,e.lineCap="round";const a=Te?1:Math.min(1,o/Ln.trace);if(e.setLineDash([a*640,9999]),goe(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Te?1:qe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),se>=Ko)return;const c=Te?{k:1,alpha:1}:qne(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=V,e.fillStyle=V,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*qe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function boe(e,t){if(xe==="calibre"&&se>=zo){const r=se-zo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=V,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*_l(a),0,7),e.stroke(),e.restore()}return}const o=se-ud;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-qe(r),e.strokeStyle=V,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*_l(r),0,7),e.stroke(),e.restore()}}function xoe(e,t){const n=Nn?.cadre;if(!n)return;const o=qe(t/.5),r=qe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=V,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let jc=0,GA=-1;function _7(e){Math.abs(e-GA)<.004||(GA=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function zA(e,t,n){jc=1-(1-jc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function hM(){if(!Er)return;const e=Er.ctx,t=vn();e.clearRect(0,0,t.w,t.h),jc=0;const n=se-fd;let o=n>=0?1-qe((n-Oe.voile[0])/(Oe.voile[1]-Oe.voile[0])):1;if(go){o=Math.min(o,1-qe((se-Cm)/loe));const i=1-qe((se-dM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,jc=1-(1-jc)*(1-i*o),e.fillStyle=Ne,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&zA(e,t,o),yb?.cacher()}else{const i=Te?1:qe(se/50);xf=t.port&&gs(),yb?.dessiner(t.w,t.h,Lm,i*.85,o,xf?"couche":"droit"),o>0&&zA(e,t,o)}n>=0&&!go&&xoe(e,(n-Oe.cadre[0])/(Oe.cadre[1]-Oe.cadre[0]));const r=jn&&n<0?jn.etat(se/60):null;if(Te||se>=QA){const i=co.taille*t.titreEch;if(n<Oe.titre[0]||!Nn?.titre)n<Oe.titre[0]&&NA(e,t.cx,t.titreY,co,i,Te?1/0:se-QA,v0?0:1,voe());else{const a=Ol((n-Oe.titre[0])/(Oe.titre[1]-Oe.titre[0])),c=Nn.titre,u={...co,esp:co.esp+(c.esp-co.esp)*a};NA(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,v0?0:1-qe((a-.7)/.3))}}const s=jA(se,t);if(s&&yf===!1){if(hoe(e,s,t),n<0&&moe(e,s),yoe(e,t),boe(e,t),n>=Oe.elan&&n<Oe.pose+12){e.save(),e.fillStyle=Ye;for(let i=1;i<=5;i++){const a=jA(se-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-qe((n-Oe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}doe(e,s)}r&&jn&&!r.fini&&!v0&&(Tte(e,jn.ficelle.points(),jn.scene.taille/48,V),noe(e,r,jn.scene.taille,1.5,V)),_7(jc)}function voe(){const e=se-Ko;if(!(Te||!(e>=0)||e>One(Ca)))return t=>Une(t,e,x0,Ca.lettres[t])}let xb="";function O7(e){const t=D("accueilMot");if(!t)return;let n="",o="";xe==="tourne"?n="Tourne ton téléphone":xe==="calibre"&&se>=zo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):xe==="note"&&(n="C’est noté"),t.classList.toggle("attend",xe==="calibre"&&!Te&&se-zo<coe);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===xb)return;xb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Moe(){if(vn().port&&gs()){U7();return}N7()}function U7(){xe="tourne",Ql=se,Cm=qt,Ko=qt,gf=ip=0,$2=null,M0=null,mo?.(),mo=km?_S(e=>{if(xe!=="tourne")return;$2??=e.roll,M0=e.roll-$2;const t=Math.abs(M0);ip=Math.max(0,Math.min(1,(t-12)/30))}):null}function N7(){if(!km||vf){wb(JA());return}xe="calibre",zo=se+JA(),Cm=zo,mi=new Ane,ap=qt,mo?.(),mo=_S((e,t)=>{xe!=="calibre"||!mi||se<zo||(mi.ajouter(e,t),ap=se)})}function Q7(e){if(!pi||!Er||xe==="depart"||xe==="parti")return;const t=!Te&&gs()&&!e.port;if(t&&!go){const n=xf;xf=!1;const o=w7(W7());pi.ouvrirApercu(n?(r,s)=>woe(e,o,r,s):void 0),go=!0,dM=n?-qt:se,D("taw")?.classList.add("apercu","entree-titre"),G7()}else!t&&go&&(Em(),D("taw")?.classList.remove("apercu","entree-titre"),pi.fermerApercu(),go=!1)}function VA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function woe(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=VA("#tawCanvas",s,i),u=VA("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return gi={t:se,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:zne(Lm,a,f,t),allure:Vne(a,f)}}const pM=()=>document.querySelector("#taw .g-cadre"),j7=()=>document.querySelector("#taw .g-bande");function G7(){if(!gi)return;const e=se-gi.t,t=pM(),n=j7();if(e>=op||!t){Em();return}const{canevas:o,ecran:r,origine:s}=gi,i=Wne(e),a=Jne(i,r,o),c=Hne(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Em(){gi=null,D("taw")?.classList.remove("liaison");const e=pM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=j7();t&&(t.style.opacity="")}function Aoe(e){const t=pM();if(!gi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Coe(){const e=Math.max(0,se-bb);if(bb=se,Te)return;const t=xe==="tourne"&&km?Gne(M0):1;kh+=(t-kh)*.3,Lm+=m7*kh*e}let vb=!1;function z7(e){const t=vb&&!e.port;vb=e.port,!(!t||!gs())&&(xe==="repos"||xe==="demande"||xe==="tourne")&&V7()}function V7(){sp=xe==="tourne"?M7():0,Ko=se,x0=w7(W7()),Ca=A7([...co.texte].length,$7)}function JA(){return Ko===qt?0:Math.max(0,Ko+Ca.oiseau.duree+ioe-se)}function J7(e){v0=gs()&&!e.port&&xe!=="repos"&&xe!=="demande"}function Mb(){Coe(),z7(vn()),Q7(vn()),G7(),bf&&xe==="repos"&&se>=B7&&lp();const e=vn();if(xe==="demande")cp!==null&&(Te||gs()||se-Nl>=24)&&Moe();else if(xe==="tourne")gf+=(ip-gf)*.3,e.port||(Ko===qt&&V7(),mo?.(),mo=null,N7());else if(xe==="calibre"&&mi){if(e.port&&gs()){U7();return}const t=mi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};$o={x:$o.x+(n.x-$o.x)*.3,y:$o.y+(n.y-$o.y)*.3},se-zo>aoe&&ap===qt&&(mo?.(),mo=null,wb())}else if(xe==="note")se-ud>=(Te?20:R7)&&wb();else if(xe==="depart"){const t=se-fd,n=D("taw");go&&t>=Oe.voile[0]&&n?.classList.remove("apercu"),t>=Oe.titreReel&&n?.classList.remove("entree-titre"),t>=Oe.bande&&n?.classList.remove("entree-bande"),t>=Oe.pose&&!yf&&(yf=!0,go?zt.finApercu({garderTenue:vf}):zt.envol()),t>=Oe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Oe.fin&&H7()}}function W7(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function koe(){if(xe!=="calibre"||!mi||se<zo)return;const e=mi.reference(performance.now());e&&oJ(e),vf=!0,mo?.(),mo=null,xe="note",ud=se,$o={x:0,y:0}}function wb(e=0){if(!pi)return;if(xe="depart",fd=se+e,go){zt.choisirDepart(Oe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Nn=Aoe(WA);return}if(Te){pi.ouvrirVol(vf),zt.envol(),yf=!0,H7();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),pi.ouvrirVol(vf),Nn=WA()}function WA(){const e=vn(),t=zt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function H7(){xe="parti",_7(0),Em(),go=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(rp),mo?.(),mo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),pi?.fermerAccueil()}function Y7(e){if(xe==="parti"||(se=Te?se+1:(e-F7)/1e3*60,Mb(),xe==="parti"))return;if(J7(vn()),jn&&se<F2&&(jn.scene=q7(vn())??jn.scene),jn?.avancerFicelle(se/60),jn&&se>=F2){const n=jn.relaisFicelle();n&&jte(n)}hM(),O7(vn());const t=D("accueilJouer");t&&(t.disabled=xe!=="repos"),lM(xe==="repos"&&!bf&&(Te||se>=Math.max(Ul,F2))),rp=requestAnimationFrame(Y7)}function lp(){if(!(xe!=="repos"||vne())){if(lM(!1),!Te&&se<B7){bf=!0,w1();return}bf=!1,Nl=se,xe="demande",cp=null,w1().then(e=>{km=e,cp=e,Te&&Mb()}),Te&&Mb()}}function Loe(){if(!Er)return;Er.measure(),vb=vn().port,cancelAnimationFrame(rp),Te=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,F7=performance.now(),se=0,xe="repos",Nl=Ql=Ko=zo=Cm=ud=fd=qt,gf=ip=0,sp=0,v0=!1,ap=qt,cp=null,Nn=null,mi=null,yf=!1,bf=!1,go=!1,dM=qt,Em(),Lm=0,kh=1,bb=0,M0=null,xf=!1,D("taw")?.classList.remove("apercu"),$o={x:0,y:0},xb="",D("accueilMot")?.classList.remove("on"),oi.quitter(),np();const e=Te?null:q7(vn());jn=e?new Zne(e):null,lM(Te),hM(),rp=requestAnimationFrame(Y7)}function Eoe(e){pi=e,yb=new Ene(k("accueilFond")),Er=Ib(k("accueilCanvas"),()=>{xe!=="parti"&&(Q7(vn()),J7(vn()),z7(vn()),hM(),O7(vn()))}),k("home").addEventListener("click",lp),k("home").addEventListener("pointerdown",koe),Zo(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(lp(),!0),{section:"home"})}const Soe=new Set(["parfait"]),Poe=8e3;let jl=null,w0=0,no=null;function X7(){return jl?D(jl.section):null}function K7(){return!!X7()?.querySelector(".g-over.show")}function Toe(){no?.classList.remove("on")}function Doe(){if(w0=0,!jl||K7())return;const e=X7()?.querySelector(".g-cadre");e&&(no||(no=document.createElement("button"),no.type="button",no.className="link g-passe",no.textContent="Je passe",no.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Boe()})),no.parentElement!==e&&e.appendChild(no),no.offsetWidth,no.classList.add("on"))}function Boe(){const e=jl;!e||K7()||e.passer()}function Roe(e){mM(),!Soe.has(e.key)&&(jl=e,w0=setTimeout(Doe,Poe))}function mM(){w0&&clearTimeout(w0),w0=0,Toe(),no?.remove(),jl=null}const up=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Foe(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=gt.vie[0]+(gt.vie[1]-gt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=gt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(gt.monte[0]+(gt.monte[1]-gt.monte[0])*a),M=gt.frein,x=gt.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*gt.flotte*up(f*2),L=t/u;return{x:e.x+y*w/M+A,y:e.y+x*f+(b-x)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:L<.75?1:1-(L-.75)/.25}}const $oe=gt.effrite+gt.vie[1],Ioe={cote:150,haut:140,bas:260};let Lh=null;function Ab(){Lh?.boucle.stop(),Lh?.cv.remove(),Lh=null}function qoe(){return Bh.map(e=>yx(e,1))}function _oe(e,t){return gt.effrite*up(e+(t-.5)*.25)}function Ooe(e,t){const n=up(e/(t*gt.vert));return{vire:n*n*(3-2*n),installe:up(e/gt.installe)}}const Uoe=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Noe(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Qoe(e){if(Ab(),Noe())return!1;const t=Ok(e,Ioe);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=DE(s,r,t.ch,m,{forme:"papier",petite:gt.petit*o,grande:gt.grand*o,long:gt.long},Math.random),y=RE(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=BE(g),x=qoe(),w=g.map((S,T)=>{const R=S.cx/o,B=S.cy/o,F=[0,0,0,0,0,0,0].map(()=>Math.random()),_=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:R,y:B,ox:h,oy:p,h:F},m:S,place:M.places[T]??{x:0,y:0},depart:_oe(Math.hypot(R-h,(B-p)*2)/b,Math.random()),teinte:_,papier:S.pixels.length>=o*o,parti:!1}}),A=sy(s,r,g,M),L=sy(s,r,g,M,S=>Uoe(w[S]?.teinte??"#16160F"));if(!A||!L)return!1;let E=0;const C=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of w){const T=Foe(S.p,E-S.depart);if(!T)continue;const R=gt.vie[0]+(gt.vie[1]-gt.vie[0])*S.p.h[2],{vire:B,installe:F}=Ooe(E-S.depart,R),_=S.m,$=_.x1-_.x0+1,z=_.y1-_.y0+1,O=$/o,W=z/o,H=_.x0/o-S.p.x,oe=_.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*F),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*F),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(A,S.place.x,S.place.y,$,z,H,oe,O,W)),!(B<=0))if(S.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(L,S.place.x,S.place.y,$,z,H,oe,O,W),n.globalAlpha=T.alpha*B,n.fillStyle=S.teinte;const ue=_.long?2:3,Le=_.long?4.5:3,I=O+(ue-O)*B,q=W+(Le-W)*B;n.fillRect(-I/2,-q/2,I,q)}else n.globalAlpha=T.alpha*B,n.drawImage(L,S.place.x,S.place.y,$,z,H,oe,O,W)}n.globalAlpha=1},P=Pi({step(){E+=1e3/Kn;for(const S of w)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<$oe?!0:(Ab(),!1)},draw:C});return Uk(t,"zconfettis"),C(),Lh={boucle:P,cv:t.cv},P.start(),!0}const joe=420,HA=280,Goe=50,Sm=380,gM=160,vc=560,Z7=180,eT=gM+20+Sm,I2=eT+Z7,Os=gM+20+Sm,Cb=joe,zoe=380,q2=170,Su=1900,tT="rgba(22,22,15,0.08)",nT="var(--slow)",oT="var(--bouclier)",rc=new Map,kb=new Map;let bo=null,rT=null;function Voe(e,t){for(const n of e)rc.set(n.key,n);rT=t}function Lb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yM(){D("defiBanner")?.classList.remove("on")}let Gs=null,Gl=!1,A0=null,Us=null,bM="0%",fp="0%",Eb=0;function Joe(){Gl&&Pm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),A0=e.parentElement,!A0))return;Us=document.createElement("div"),Us.dataset.zspacer="1",Us.style.height=`${o.bottom-n.top}px`,Us.style.width="100%",Us.style.pointerEvents="none",A0.insertBefore(Us,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=tT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Eb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";bM=a(s),fp=a(i),s&&(s.style.height="100%",s.style.background=nT),i&&(i.style.height="100%",i.style.background=oT,i.style.marginLeft="auto"),document.body.append(e,t),Gs=e,Gl=!0,zt.holdGauges(!0)}function Pm(){if(Gl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",bM],["tawWipeFill",fp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??A0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Us?.remove()}D("zTimebar")?.remove(),zt.holdGauges(!1),Gs=null,Gl=!1,A0=null,Us=null}let vt=null,Gn=null,Wu=null,al=null;function Woe(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Tm(),vt=document.createElement("div"),vt.id="zHud",vt.style.left=`${o.left}px`,vt.style.top=`${o.top}px`,vt.style.width=`${o.width}px`,vt.style.height=`${o.height}px`,Gn=t.cloneNode(!0),Gn.removeAttribute("id"),Gn.removeAttribute("aria-live"),Gn.style.left=`${r.left+r.width/2-o.left}px`,Wu=n.cloneNode(!0),Wu.removeAttribute("id"),Wu.style.left=`${s.left+s.width/2-o.left}px`,vt.append(Gn,Wu),document.body.appendChild(vt),document.body.classList.add("zhud"),al=e,e.style.visibility="hidden")}let xM=!1,C0=null;function Hoe(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Mf(){if(!xM||!vt||!Gn)return;const e=parseFloat(vt.style.left)||0,t=parseFloat(vt.style.top)||0,n=e+(parseFloat(vt.style.width)||0)/2,o=Gn.getBoundingClientRect().width,r=ut.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Hoe():0,a=s+i+o;Gn.style.left=`${n+a/2-o/2-e}px`,r&&ut.placer(n-a/2+s/2,t)}function Yoe(){if(vM(),!(!vt||!Gn)){if(xM=!0,typeof ResizeObserver=="function"){C0=new ResizeObserver(()=>Mf()),C0.observe(Gn);const e=ut.bloc();e&&C0.observe(e)}Mf()}}function vM(){C0?.disconnect(),C0=null,xM=!1}function Xoe(){const e=al,t=vt;are(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${q2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${q2}ms ease`,t.style.opacity="0"),al=null,window.setTimeout(()=>{Tm(),e&&(e.style.transition="",e.style.opacity="")},q2)}function Tm(){vM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),al&&(al.style.visibility=""),al=null,vt=null,Gn=null,Wu=null}function MM(){return bo?rc.get(bo)??null:null}function wM(){const e=MM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Sb(e){if(!Gs||!bo||wM())return;const t=MM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Gs.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Gs.offsetWidth):Gs.style.transition="none",Gs.style.top=`${r.top}px`)}function Pb(e){if(!vt||!bo||wM())return;const t=MM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(vt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",vt.offsetWidth):vt.style.transition="none",vt.style.top=`${o.top}px`,Mf())}function YA(){Sb(!1),Pb(!1)}function XA(e){return e.filter(t=>t==="plein").length}function KA(e,t){ne(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Koe(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Zoe(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const ere={diamonds(e){if(!Gn)return;const t=Gn;if(t.classList.contains("dia")){const n=XA(Koe(t));KA(t,e),XA(e)>n&&Zoe(t),Mf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),KA(t,e),t.style.opacity="1",Mf()},170)},entame(e){ut.entamer(e)},time(e){const t=Gs?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||Y.miseGardee)&&ut.acquire(),bre()}};function tre(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function nre(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function ore(){const e=zt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),zt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${vc}ms ${s}`,`top ${vc}ms ${s}`,`font-size ${vc}ms ${s}`,`letter-spacing ${vc}ms ${s}`,`text-indent ${vc}ms ${s}`,`font-weight ${vc}ms ${s}`].join(", "),r.style.left=`${nre(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function rre(){const e=D("tawLives");e&&Xn(".heart",e).forEach((t,n)=>{const o=90+n*Goe;t.style.transition=[`transform ${HA}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${HA}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function sre(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=gM+20+Sm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function ire(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Eb>0?Eb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Os}ms ease`,f.style.backgroundColor=tT;n.style.transition=`background-color ${Os}ms ease, width ${Os}ms ${r}`,n.style.backgroundColor=nT,n.style.width=bM,o.style.transition=[`background-color ${Os*.6}ms ease`,`width ${Os}ms ${r}`,`margin-left ${Os}ms ${r}`].join(", "),o.style.backgroundColor=oT,o.style.width=fp,o.style.marginLeft=`calc(100% - ${fp})`}function are(){const e=D("tawLives");if(e)for(const t of Xn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function cre(){const e=D("tawLives");if(e)for(const t of Xn(".heart",e))t.style.transition=[`transform ${Cb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Cb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function lre(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Sm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function ure(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Os}ms ease`,t.style.opacity="1")}}function zl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Xn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Gl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Xn(".zmorph-title"))o.remove()}let Tb=null;function sT(e="taw"){wf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Tb=o}function wf(){Tb?.remove(),Tb=null}let Db=null;function fre(e,t,n){if(AM(),!e||!t||!(t.width>0))return;const o=dre(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Db=o,n?Qoe(o):$E(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${zoe}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function dre(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Xn("[id]",t))n.removeAttribute("id");for(const n of Xn("button",t))n.remove();return t.className="zover",R$(t),t}function AM(){Db?.remove(),Db=null}function hre(){Pm(),Tm(),wf(),AM(),zl(),document.body.classList.remove("zdefi")}let Gc=null;const pre="(orientation: landscape) and (max-height: 500px)";function mre(e){const t=rc.get(e);if(!t)return;if(CM(),vt){Yoe();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Gc=document.createElement("div"),Gc.className="zscore-slot",n.insertAdjacentElement("afterend",Gc);const o=Gc,r=ut.origine();window.matchMedia(pre).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ut.toEl(o))}function CM(){vM(),Gc?.remove(),Gc=null}function gre(e){if(kb.has(e.key))return;const t=D(e.againButtonId);kb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function iT(e){const t=rc.get(e),n=kb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function yre(e,t=1){const n=rc.get(e),o=rT;if(!n||!o)return;bo=n.key,gre(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),LM()},r.style.display="none"),Ei("defi"),Y.begin(n.key,t),At.ramasser(n.key,t),Y.setPresenter(ere),document.body.classList.add("zdefi"),yM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),Y.setInjecting(!0),o(n.key),Y.setInjecting(!1),n.begin(),Roe(n);const u=D(n.section);u&&!Lb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),mre(n.key),requestAnimationFrame(()=>{Sb(!0),Pb(!0)}),setTimeout(()=>{Sb(!1),Pb(!1)},430)};if(Lb()){i();return}Af(!0),setTimeout(()=>Af(!1),I2+480),Joe(),sT(),Cz(),tre();const a=ore();rre(),n.key==="parfait"?lre():sre();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Woe(),s&&(s.style.transition=`opacity ${Z7}ms ease`,s.style.opacity="0")},eT),setTimeout(wf,I2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(zl,320)):setTimeout(zl,120)},I2)}let k0=0;function kM(){k0&&window.clearTimeout(k0),k0=0}function bre(){kM(),k0=window.setTimeout(()=>{k0=0,LM()},T$)}function Af(e){document.body.classList.toggle("zbascule",e)}let dp=!1,Bb=[];function xre(){for(const e of Bb)clearTimeout(e);Bb=[],dp=!1}function LM(){if(kM(),!bo||dp)return;const e=bo,t=rc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;mM(),t?.stop(),iT(e);const r=Y.erreurs,s=Y.miseGardee,i=Y.end();if(At.clore(i&&r===0),Y.setPresenter(null),yM(),Lb()||!Gl){wf(),ZA(e,i,0,r,s),Pm(),Tm(),zl();return}dp=!0,Af(!0),sT(t?.section),fre(n,o,i),ZA(e,i,Su,r,s),zl(),Xoe(),Bb=[window.setTimeout(()=>{e==="parfait"?ure():ire()},Su-Os),window.setTimeout(cre,Su-Cb),window.setTimeout(()=>vre(),Su),window.setTimeout(wf,Su+380)]}function ZA(e,t,n,o=0,r=t){const s=rc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-OE):0;a>0?window.setTimeout(()=>ut.evaporate(),a):ut.evaporate()}CM(),bo=null,zt.resumeFromInjection(t,n,o,r)}function vre(){dp=!1,Af(!1),Pm(),AM(),zl()}function Mre(){xre(),WG(),Ab(),zt.arreterSpectateur(),kM(),Af(!1),mM(),hre(),ut.kill(),CM(),bo&&(iT(bo),bo=null),Y.end(),At.clore(!1),Y.setPresenter(null),yM()}let e6=!1;function wre(){e6||(e6=!0,IO(),window.addEventListener("resize",YA),window.addEventListener("scroll",YA,{passive:!0}),Zo(e=>e.key!=="Enter"||!bo||!wM()?!1:(e.preventDefault(),e.stopPropagation(),LM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Dm=[RY,JY,DX,GX,DK,wte,Yee],EM=["home","taw",...Dm.map(e=>e.section)],aT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Are(){for(const e of EM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Bm(){Cre();for(const e of Dm)e.stop();Y.injecting?zt.suspend():(zt.stop(),ut.kill())}function cT(e){Are(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=aT[e]??"Déclic"}function Eh(){Mre(),Bm(),cT("home"),Loe()}let L0=0;function Cre(){L0&&window.clearTimeout(L0),L0=0,Vo("main").classList.remove("cede")}function kre(){if(L0)return;const e=Vo("main");if(Y.injecting||document.body.classList.contains("zbascule"))return Eh();e.classList.remove("monte"),e.classList.add("cede");const t=$b(e);if(!(t>1))return Eh();L0=window.setTimeout(()=>{Eh(),e.classList.add("monte")},t)}function Lre(e){Bm();for(const t of EM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),zt.preparer({garderTenue:e})}function Ere(e){Bm();for(const t of EM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),zt.apercu(e)}function Sre(){zt.stop(),k("taw").classList.remove("show")}function Pre(){k("home").style.display="none",document.title=aT.taw??"Déclic"}function Tre(e){const t=Dm.find(n=>n.key===e);t&&(Bm(),cT(t.section),t.begin())}function Dre(){Eoe({ouvrirVol:Lre,ouvrirApercu:Ere,fermerApercu:Sre,fermerAccueil:Pre}),Voe(Dm,Tre);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",kre);const e=Vo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Ur=null,_2=null;function Bre(e){if(!XQ()||X_())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();U.origine.x=n.left+t.clientLeft-o.left,U.origine.y=n.top+t.clientTop-o.top}function Rre(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Fre(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const lT=30,$re=3;let t6=lT,n6="",o6=null;function Ire(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=$re)}function qre(e){if(++t6<lT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...KQ(),n,t.width,t.height];if(!Ire(o6,o)||KB())return;t6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Fre(t.height,n,i);r=Rre(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(o6=o,r!==n6&&(n6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function O2(){if(Ur){Bre(Ur.ctx.canvas);const e=d6(),t=e?performance.now():0;rj(Ur.ctx,Ur.width,Ur.height),e?.("lavis",performance.now()-t),K_(),qre(Ur.ctx)}j$()}function _re(){if(_2)return;const e=k("lavisFond");Ur=Ib(e,(t,n)=>{U.largeur=t,U.hauteur=n,O2()}),U.largeur=Ur.width,U.hauteur=Ur.height,Xg(),document.addEventListener("visibilitychange",()=>{document.hidden||Xg()}),_2=Pi({step:OQ,draw:O2}),_2.start(),O2()}const Ore=8,Ure=90;function Nre(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Ore&&n<=Ure?n:0}function Qre(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function r6(e=Qre()){document.documentElement.classList.toggle("ampute",Nre(e)>0)}let s6=!1;function jre(){s6||(s6=!0,r6(),window.addEventListener("resize",()=>r6()))}function Gre(){pT(),zt.install(),TY(),GY(),SX(),NX(),SK(),Hee(),xte(),mC({onLaunch:yre}),zt.features.relics=!0,wre(),Ste(),_re(),jre(),Dre(),wne(lp),Eh(),document.documentElement.classList.add("pret"),lP().catch(()=>{})}Gre();Rb(()=>import("./essai-D76LNkyd.js"),[],import.meta.url).then(e=>e.installEssai());export{LM as A,k3 as B,_e as C,S3 as D,sF as E,Cj as F,ll as G,c1 as H,kj as I,zre as J,Wb as K,hc as L,as as M,xy as N,Bi as O,Hb as P,g9 as Q,Vre as R,Kn as S,rse as T,tse as U,lo as V,Kre as W,Yre as a,Jre as b,Xre as c,nF as d,y8 as e,Y as f,nse as g,ase as h,ese as i,ose as j,ne as k,Zre as l,Wre as m,rF as n,O8 as o,Hre as p,ua as q,sse as r,ise as s,Dm as t,Ra as u,lp as v,l as w,D as x,MN as y,cse as z};
