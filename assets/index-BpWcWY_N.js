(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const CD="modulepreload",kD=function(e,t){return new URL(e,t).href},v3={},ux=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=kD(f,o),f in v3)return;v3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":CD,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Xu=[];function LD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function ED(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function sr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&ED(i.target)?!1:e(i),priority:n};return Xu.push(s),Xu.sort((i,a)=>a.priority-i.priority),()=>{const i=Xu.indexOf(s);i>=0&&Xu.splice(i,1)}}let M3=!1;function SD(){M3||(M3=!0,document.addEventListener("keydown",e=>{for(const t of Xu)if(!(t.section!==null&&!LD(t.section))&&t.handler(e)===!0)return},!0))}function zo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Wp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Ll=null,a1=null;const K0=new Map;function fx(e){Ll=e,K0.clear(),a1=e===null?null:zo(Wp(`${e}:depart`))}function w3(){return Ll!==null}function Gi(e){if(Ll===null)return;const t=K0.get(e)??0;K0.set(e,t+1),a1=zo(Wp(`${Ll}:${e}:${t}`))}function c1(e){if(Ll===null)return Math.random;const t=K0.get(e)??0;return K0.set(e,t+1),zo(Wp(`${Ll}:${e}:${t}`))}function Ie(){return a1?a1():Math.random()}const r8="zephyr:",s8=new Map;function fu(e){try{return localStorage.getItem(r8+e)}catch{return s8.get(e)??null}}function du(e,t){try{localStorage.setItem(r8+e,t)}catch{s8.set(e,t)}}function v0(e){const t=fu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function a2(e,t){const n=Math.max(0,Math.floor(t));return n<=v0(e)?!1:(du(`best:${e}`,String(n)),!0)}function i8(e){const t=fu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function PD(){return i8("reussis")}function TD(e){du("reussis",JSON.stringify(e))}function DD(){return fu("reussis")!==null}function BD(){return i8("bandes")}function RD(e){const t=fu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function FD(e,t){du(`vus:${e}`,JSON.stringify(t))}function $D(){const e=fu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function ID(e){du("carnet",JSON.stringify(e))}function qD(){const e=fu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function A3(e){du("jour",JSON.stringify(e))}function _D(e){du("modeTube",e)}const El=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Yf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const OD=.2,_t=3;function a8(e,t){const n=Math.max(0,_t-Math.max(0,Math.floor(t)));return Math.round(e*n/_t)}const zi=_t;function rc(e,t=zi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function sc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ms(e){return e.length>=zi}function hu(e){return ms(e)&&e.every(t=>t)}const ue={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Su=null;const pg=new Set;function c2(e,t=null){if(ue.active)for(const n of pg)n({signal:e,cible:t})}const _c=new Map;function C3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!El.includes(n)||o-t<1||_c.set(n,Yf(o-t))}DD()?C3(PD(),0):C3(BD(),1);function k3(){TD(Object.fromEntries(_c))}let l2=!1;const H={get active(){return ue.active},get injecting(){return ue.injecting},get level(){return ue.level},meilleur(e){return _c.get(e)??0},jour(e){l2=e},get duJour(){return l2},get game(){return ue.game},get erreurs(){return ue.erreurs},get ecoule(){return ue.ecoule},get miseGardee(){return ue.outcome!==null&&!ue.ecoule&&ue.erreurs<_t},get outcome(){return ue.outcome},begin(e,t=1){ue.active=!0,ue.game=e,ue.outcome=null,ue.level=t,ue.chronoBas=!1,ue.erreurs=0,ue.ecoule=!1},setInjecting(e){ue.injecting=e},report(e){ue.outcome=e,ue.active&&Su?.verdict(e),c2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ue.active&&!ue.ecoule&&ue.outcome===null&&(ue.erreurs=Math.min(_t,ue.erreurs+Math.max(1,Math.floor(n))),Su?.entame(ue.erreurs)),c2(e,t)},ecouter(e){return pg.add(e),()=>pg.delete(e)},end(){const e=ue.outcome===!0;return e&&ue.erreurs===0&&ue.game&&!l2&&ue.level>(_c.get(ue.game)??0)&&(_c.set(ue.game,ue.level),k3()),ue.active=!1,ue.injecting=!1,ue.outcome=null,ue.game=null,ue.level=1,ue.erreurs=0,ue.ecoule=!1,e},oublierReussis(){_c.clear(),k3()},setPresenter(e){Su=e},showDiamonds(e){ue.active&&Su?.diamonds(e)},showTime(e){if(!ue.active)return;Su?.time(e),e<=0&&(ue.ecoule=!0);const t=e<=OD;t!==ue.chronoBas&&(ue.chronoBas=t,c2(t?"chrono-bas":"chrono-repris"))}},c8=["pixele","carte"],UD=5,mg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),gg=()=>Array.from({length:UD},mg),jr=new Map,Oc=new Map,aa={pixele:[],carte:[]};let ss=null,si={n:0,nuls:0},Yi=null;function Qn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function L3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function ND(e){if(!Array.isArray(e))return mg();const t=Qn(e[0]);if(t===0)return mg();const n=Qn(e[2]),o=n>0?L3(e[3]):0;return{joues:t,gagnes:Math.min(t,Qn(e[1])),n,somme:o,meilleur:n>0?Math.min(L3(e[4]),o/n):0}}function QD(){const e=$D(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!El.includes(i)||!Array.isArray(a))continue;const c=Qn(a[0]);c!==0&&jr.set(i,{ramassees:c,gagnees:Math.min(c,Qn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!El.includes(i)||!Array.isArray(a))continue;const c=gg().map((l,f)=>ND(a[f]));c.some(l=>l.joues>0)&&Oc.set(i,c)}const o=e.vol;Array.isArray(o)&&(ss={duree:Qn(o[0]),score:Qn(o[1]),distance:Qn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Qn(r[0]);si={n:i,nuls:Math.min(i,Qn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of c8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");aa[i]=[...new Set(c)].slice(-600)}}QD();function mc(){ID({reliques:Object.fromEntries([...jr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Oc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ss?{vol:[ss.duree,ss.score,ss.distance]}:{},...si.n>0?{vols:[si.n,si.nuls]}:{},reconnus:aa})}const Mt={ramasser(e,t=1){const n=jr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,jr.set(e,n);let o=null;if(!H.duJour){const r=Oc.get(e)??gg();Oc.set(e,r),o=r[Yf(t)-1]??null,o&&o.joues++}Yi={jeu:e,cumul:o},mc()},clore(e){const t=Yi;if(Yi=null,!t||!e)return;const n=jr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),mc()},mesurer(e,t){const n=Yi?.jeu===e?Yi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,mc())},reconnaitre(e,t){Yi?.jeu!==e||aa[e].includes(t)||(aa[e]=[...aa[e],t].slice(-600),mc())},compte(e){return jr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Oc.get(e)??gg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(jr.get(e)?.ramassees??0)>0},noterVol(e){ss={duree:Qn(e.duree),score:Qn(e.score),distance:Qn(e.distance)},si.n++,ss.score===0&&si.nuls++,mc()},get vols(){return{...si}},get dernierVol(){return ss},get ramassees(){let e=0;for(const t of jr.values())e+=t.ramassees;return e},reconnus(e){return aa[e]},oublier(){jr.clear(),Oc.clear(),ss=null,si={n:0,nuls:0};for(const e of c8)aa[e]=[];Yi=null,mc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Ko(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function eo(e,t=document){return Array.from(t.querySelectorAll(e))}function _a(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function dx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function re(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function E3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function jD(e){return Wp(`zephyr:${e}`)}function S3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function u2(e){const t=qD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:S3(t.meilleur),essais:S3(t.essais)}}let Nr=null;const yi={get actif(){return Nr!==null},armer(e=new Date){Nr=E3(e)},quitter(){Nr=null},commencer(){if(Nr===null)return null;const e=u2(Nr);return A3({...e,essais:e.essais+1}),jD(Nr)},finir(e){if(Nr===null)return!1;const t=u2(Nr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(A3({...t,meilleur:n}),!0)},resultat(e=new Date){return u2(Nr??E3(e))}},GD=.5;function zD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*GD));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function VD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function l1(e,t,n,o=Ie){const r=RD(e),s=zD(t,n,w3()?P3(e):r,o);return w3()&&P3(e).push(n(s)),FD(e,VD(r,n(s))),s}const yg=new Map;function P3(e){let t=yg.get(e);return t||yg.set(e,t=[]),t}function JD(){yg.clear()}const WD=520,HD=460;function hx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||WD,d=e.clientHeight||HD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let l8=null;function eae(e){l8=e}function u8(){return l8}const to=60,Uc=1e3/to,T3=5,YD=600,D3=.01,XD=1e-6;function KD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function ZD(e){const t=KD(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Uc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<D3*i)return Uc/i;const a=r/Uc,c=Math.round(a);return c>=2&&Math.abs(a-c)<D3*c?Uc*c:r}function Vi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=YD;)s-=r.shift();const h=ZD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Uc+XD);g>T3?(g=T3,o=0):o=Math.max(0,o-g*Uc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function eB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const bg=new Set;let B3=!1;function R3(){for(const e of bg)e()}function px(e){return bg.add(e),tB(),()=>bg.delete(e)}function tB(){B3||(B3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&R3()}),window.addEventListener("blur",R3))}const De=7,Tt=4,ye=36,an=0,bi=3,f8=.7,Z0={largeur:655,hauteur:323,min:.85,max:1.5},ga={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},mx={reaction:12,allure:.8},xg={garde:40},tt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},u1={attente:300,descente:800,lecture:700},st={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},d8=58,gx=460,cn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},F3={pas:30,devant:40},$3=.35,nB=1.6,oB=6,wh=70,rB=55,sB=1.4,Qd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},h8=6,mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Wt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Xi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},vg=5,iB=1500,aB=2400,cB=1e3,lB=1300,uB=1.2,fB=.82,dB=1200,p8=1200,hB=60,pB=60,mB=8,gB=80,fn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},m8=26,f1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],g8={devant:.55,teinte:.87},We={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},mt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},y8="500",yB=46,bB=.78,b8="0.022em",W="#16160F",Ze="#FBFBF9",xB="#0F6435",yx="#962F11",vB="#006467",Bi="#9468BF",Ri="#12649A",pu="#008A8E",Oa="#44A766",Ua="#BB8D0C",Hp=1.9,Ir={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Ar={...Ir,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},mu="#AF484D",xi={large:.9,encre:.25,opacite:.6},Yp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},I3=14.4,MB=240,wB=2700,Mg={jusqua:25,ecart:.15,voisins:2},AB=25,sn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},mr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},d1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Wn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ii={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Te={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},f2={bouffees:3,ecart:6},Xe={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Ot={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},bx=22,zn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},et="#9A9A90",xx=360,M0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},CB=1800,kB=2700,Qt={dur:xx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ke={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ct={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Yn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},LB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},EB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Bt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},bn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},jt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Rt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},pn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},cs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},fe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},pt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},x8={a:360,garde:40},Ct={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},q3={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:q3,cadre:{debut:q3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Sl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},gs={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},SB={irregulier:.45,lent:1.6},Qe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},w0={bouchee:.35,pouls:.012,poulsMax:1.2},Po={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Oe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},_e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Tr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Ah={braise:.25,fil:3,grainMin:1.5,grainMax:6},it={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Tr.reforme*Tr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},tn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},PB=42,vo={evenements:3,pentes:.4,douceur:11,droit:PB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},uo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ps={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},ys={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},v8={fondu:.4,etiquette:{vient:.25,part:.6}},Vo={avant:2.2,etoilesAvant:4,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:9,max:320,allume:.2,entre:.75,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,halo:1.6,vif:.55,calme:.4},carte:{pose:1.3,etoiles:{pas:14,de:.2,etale:.6,vol:1},trait:{de:1.45,en:.5},fond:{de:1.3,en:.8}}}},se={prime:240,parait:2.1,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},$e={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function Xf(e,t=Ie){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Jt(e){return Xf(e.slice())}function TB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Ie()*e.length|0]}function To(e,t){return e+(Ie()*(t-e+1)|0)}function Xn(e,t){return e+Ie()*(t-e)}const DB=Math.PI*2,M8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],h1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function w8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function A8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return w8();const o=h1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function C8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function BB(e){const t=h1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=h1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=M8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function vx(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Xp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=M8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function wg(e,t,n,o=0){C8(A8(t,n),e,e),o%60===0&&BB(e)}function RB(e,t,n){const o=new Float64Array(9);return C8(A8(t,-n),e,o),o}function _3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const d2=(()=>{const e=tn.couture.forme,t=1-e,n=[];for(let o=0;o<tn.points;o++){const r=o/tn.points*DB;n.push(h1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function FB(e){return e<.25?0:e<.55?1:2}function $B(e,t){const n=[[],[],[]],o=d2.length;let r=_3(e,d2[o-1]);for(let s=0;s<o;s++){const i=_3(e,d2[s]);i[2]>0&&r[2]>0&&n[FB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function de(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const A0=Vo,Ch=A0.depart.etoiles,Mx=1/60,k8=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function L8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function IB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function E8(e){return IB(e,e.pas*Mx).s-q.profondeur}function wx(e,t=!1){if(e<0)return{verre:1};const n=e*Mx,{verre:o,efface:r}=A0.depart;if(t)return{verre:1-k8((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function S8(e){return Math.round(e.fin*997)+31*e.iVrai}function Ax(e,t){const n=de(12,e,21,t);let o=0;for(let r=0;r<q.paroi.lignes.n;r++){if(r===e)continue;const s=de(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(Ch.allume/2,Ch.allume+Ch.entre*(o+(de(12,e,22,t)-.5)*.6))}function qB(e,t,n,o,r=!1){return r?wx(t,!0).verre:e<0?1:1-k8((e*Mx-Ax(n,o))/Ch.defait)}const P8=Math.max(A0.depart.efface.de+A0.depart.efface.en,A0.depart.verre),O3=1,U3=5;function Wr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const _B=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],OB=(e,t)=>(e%t+t)%t;function UB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[OB(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&_B.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,b=M=>f+(h-f)*M;for(let M=0;M<O3;M++){const x=(M+.25+.5*Wr(e,c,g,M))/O3,w=.06+.05*Wr(e,c,g,M+7),A=.12+.2*Wr(e,c,g,M+3),C=y(x)+(c+.5-y(x))*A*2,E=b(x)+(.5-b(x))*A*2;s.push(y(x-w),b(x-w),C,E,y(x+w),b(x+w))}for(let M=0;M<U3;M++){const x=(M+Wr(e,c,g+30,M))/U3,w=y(x),A=b(x),C=c+.5-w,E=.5-A,k=Math.hypot(C,E)||1,P=(Wr(e,c,g+40,M)-.5)*1.1,T=Math.cos(P),S=Math.sin(P),$=(C*T-E*S)/k,F=(C*S+E*T)/k,R=.06+.12*Wr(e,c,g+50,M);i.push(w,A,w+$*R,A+F*R);for(const I of[.4,.7]){const B=w+$*R*I,O=A+F*R*I;for(const U of[-.7,.7]){const J=Math.cos(U),j=Math.sin(U);i.push(B,O,B+($*J-F*j)*R*.35,O+($*j+F*J)*R*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Cx=Math.PI/2,kx=Math.PI/4,T8=e=>vo.douceur*Math.abs(e)/Cx;function NB(e){return e.k==="g"?T8(e.a):e.a>0?uo.bosseLong:uo.plongeLong}function D8(e){return(e.a>0?uo.bosse+uo.fond:-8)*Math.PI/180}const jd=12;function B8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*se.droit/vo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=T8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=se.relief,a=(t?i.long:NB(s))/jd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:D8(s);for(let l=0;l<jd;l++){const f=c*(Math.sin(Math.PI*(l+1)/jd)-Math.sin(Math.PI*l/jd));n.push({len:a,dth:0,dps:f/a})}}}return n}function QB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of B8(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Lx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return QB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function R8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const jB=()=>[kx,Cx];function F8(e){const t=jB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function $8(e){const t={k:"p",a:e()<uo.bosses?1:-1};return t.a=D8(t),t}const I8=e=>e()<vo.pentes?$8(e):F8(e);function GB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function N3(e,t,n){const o=t?.evenements??vo.evenements,r=i=>t&&i>0?t.droit:vo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(I8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=$8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=F8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!R8(Lx(s,.5,!0)))return s}return GB(s),s}const Ag=e=>e.k==="g"?`g${Math.round(e.a/kx)}`:e.a>0?"m":"d";function Q3(e){return e.v.map(Ag).join(",")}const Pu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),kh=(e,t)=>e[Math.floor(t()*e.length)];function h2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function j3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const G3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function zB(e,t,n){switch(e){case"miroir":{const o=Pu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Ag(t.v[s])!==Ag(t.v[s+1]));if(!o.length)return null;const r=kh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(h2(t,Math.floor(n()*t.v.length)),t);case"plus":return j3(t,Math.floor(n()*(t.v.length+1)),I8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Pu(t,"g");if(!o.length)return null;const r=t.v[kh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?kx:Cx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Pu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Pu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())h2(t,r);return t}case"deplacee":{const o=Pu(t,"p");if(!o.length||t.v.length<2)return null;const r=kh(o,n),s=t.v[r];h2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return j3(t,i,s),t}}}const VB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function JB(e,t){const n=new Set([Q3(e)]),o=[],r=Xf([...G3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:kh(G3,t),a=zB(i,VB(e),t);if(!a)continue;const c=Q3(a);n.has(c)||R8(Lx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Gd=.05;function WB(e){const t=B8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Gd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Gd<=a+f;i++){const p=Math.max(0,i*Gd-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:Gd,longueur:n}}function q8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Cg(e,t){return q8(e.caps,e.ds,t)}function p1(e,t){return q8(e.pentes,e.ds,t)}const _8=Math.PI/180,p2=.05;function HB(e,t){return p1(e,t)-uo.fond*_8}function YB(e,t){const n=q.vitesse,o=uo.allureFond*n,r=uo.gravite*Math.sin(uo.fond*_8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=uo.plancher*n,a=uo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function XB(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/p2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+YB(a,HB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*p2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:p2,pas:l}}function Pl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,m1=Math.PI*2,ls=(e,t)=>(e%t+t)%t,Kp=(e,t,n)=>Math.max(t,Math.min(n,e));function KB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function z3(e,t=!1,n=0,o=null){const r=o?N3(e,vo.retenir,o):N3(e),s=JB(r,e).map(h=>h.chemin),i=Xf([r,...s],e),a=WB(r),c=q.entree+a.longueur,l=XB(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=Pl(l,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:w8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(O8(d)),Kf(d),d}function vi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function gc(e,t,n){const o=vi(e,t);return!!o&&o.trous[ls(Math.floor(n),q.cases)]===1}function O8(e){return ls(-Math.PI/2+e.roulis-e.tour,m1)/(m1/q.cases)}function U8(e){return(e.avance+q.profondeur)/q.longueur}function N8(e){return e.avance+q.profondeur-q.entree}function ZB(e,t){const n=q.densite,o=oR(n),r=nR(n),s=iR(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=V3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:V3(e,l)*f});const d=tR(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const eR=.7;function tR(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function nR(e){return(.08+.22*e)*q.epars}function oR(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function rR(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||sR(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ls(i-t+r,o)-r,c=ls(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function V3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ls(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function sR(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function iR(e){return Kp(Math.round(1.6-1.2*(e-.5)),0,3)}function aR(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-vo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Pl(e.allure,r-q.profondeur),i=KB(s);e.motifs.length||ZB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=q.immobile-q.prevenance&&rR(e,l.c);const f=a.motif.type==="epars"?i*eR:i;if(e.sure+=Kp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ls(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ls(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ls(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function Q8(e,t){const n=vi(e,t);n&&(n.givre=UB(t,n.trous,vi(e,t-1)?.trous??null,vi(e,t+1)?.trous??null))}function Kf(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(aR(e,e.suivante)),e.suivante++,Q8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function cR(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Zp(t,e.avance)}function Ex(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Zp(e,t){t>e.avance&&(e.avance=t,Kf(e))}function lR(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const gr=1-q.boule,uR=Math.round(Tr.duree/_),fR=e=>{const t=Kp(e,0,1);return t*t*(3-2*t)};function dR(e,t){const n=-Math.PI/2+t*_;e.elan={x:gr*Math.cos(n),y:gr*Math.sin(n),vx:t*gr*Math.sin(n),vy:-t*gr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function kg(e){const t=Tr,n=fR((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-gr-e.y)*n}}function hR(e,t){const n=Tr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<gr)return;const r=e.x/o,s=e.y/o;e.x=r*gr,e.y=s*gr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const pR=.03;function mR(e,t){const n=kg(t),o=Math.max(1,Math.round(_/Tr.pas));for(let i=0;i<o;i++)hR(t,_/o);t.pas++;const r=kg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ls(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,m1)-Math.PI,s>gr-pR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=Xp(e.vitesse,-i,e.roulis)}t.pas>=uR&&(e.elan=null,e.roulis=0)}function gR(e){if(!e.elan)return gr;const t=kg(e.elan);return Math.hypot(t.x,t.y)}function j8(e){return e.elan?e.elan.w:Xp(e.vitesse,e.vitesseTour,e.roulis)}function yR(e,t){t.pas++,e.avance=Math.max(e.avance,E8(t)),Kf(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,wg(e.balle,Xp(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie++,e.eclat=e.eclat<0?0:e.eclat+1}function bR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Vo.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=Pl(e.allure,n)*_;Ex(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),Zp(e,n),e.vitesse=Pl(e.allure,e.avance)}function xR(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Vo.avant,e.avance+q.profondeur);e.arret??=L8(t,Pl(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,E8(e.arret)),Kf(e),e.eclat=Math.max(e.eclat,Math.round(Vo.etoilesAvant/_))}const J3=Math.ceil(q.grace*q.vitesse*uo.plafond*_/q.longueur)+2;function vR(e,t){for(let n=t-1;n<=t+J3;n++)vi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+J3+1;n++)Q8(e,n)}function MR(e,t){const n=Kp(t,-1,1);if(e.age++,e.arret){yR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?ys.arret:ys.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Pl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,Kf(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+q.profondeur+e.vitesse*Vo.etoilesAvant>=e.fin-Vo.avant&&(e.eclat=0),!e.elan&&e.avance+q.profondeur>=e.fin-Vo.avant){e.arret=L8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*m1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(wg(e.balle,r.w,_,e.age),mR(e,r)):(e.roulis+=(lR(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),wg(e.balle,Xp(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=U8(e),c=Math.floor(a),l=a-c,f=O8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(gc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(vR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!gc(e,c,d))return;const m=q.tolerance;h<m&&!gc(e,c,d-1)||h>1-m&&!gc(e,c,d+1)||l<m&&!gc(e,c-1,d)||l>1-m&&!gc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Sx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:g1(Oe.fils.bleue),rouge:g1(Oe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function g1(e){return Math.round(e*ne.montee/_)}const y1=g1(1)-1;function G8(e){return Math.min(y1,g1(e))}function wR(e){const t=Oe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(G8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function AR(e,t,n,o,r){const s=Oe.bandeau,i=[],a=c=>{i.push({c,t:G8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function z8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const CR=["tn","dl","sv"];function Px(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function b1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-x8.garde*to}function Tx(e){return Px(e)||b1(e)}function kR(e,t){const n=CR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function LR(e,t=!1){const[n,o]=t?[Qd.premierMin,Qd.premierMax]:[Qd.ecartMin,Qd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Zf(e,t,n=Ie){Gi("evenement");const o=kR(t,n),r=LR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const ed="(hover: none) and (pointer: coarse)";let m2=null;function gu(){return m2===null&&(m2=typeof matchMedia=="function"&&matchMedia(ed).matches),m2}function Lg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(Z0.max,Math.max(Z0.min,n)):1}function V8(e){return gu()?f8*Lg(e,Z0.largeur):1}function ER(e,t){return gu()?f8*Lg(e,Z0.largeur)*Lg(t,Z0.hauteur):1}function SR(){return gu()?lB:cB}function PR(e){return gu()?1+2*e/bi:1}const ho=3,Dx=4,u=J8();function J8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ho,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:dB,motesRejetees:[],ondes:[],braise:null,braiseTimer:iB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:x8.a*to,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Sx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Zf(e,null),e}function em(){u.birdX=u.width/3,u.birdY=u.height*.5}function TR(){const{width:e,height:t}=u;Object.assign(u,J8()),u.width=e,u.height=t,em(),u.currentSpeed=u.targetSpeed=2.4*V8(e)}function V(e,t,n){return e<t?t:e>n?n:e}function x1(e,t,n,o,r,s,i){const a=V(e,o,o+s),c=V(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Eg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function Bx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Rx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function W8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ka(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Ts(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,an,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-an]}),s}function td(e,t){return Ts(e,t).map(n=>n.rect)}function H8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const Y8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function ef(){return u.flightFrames/to}function X8(e){return u.flightFrames>=Y8[e]*to}const v1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},tae=Math.max(...Object.values(Y8),...v1.paliers.map(e=>e.a+v1.montee))*to;function DR(e){let t=1;for(const n of v1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/v1.montee);t+=(n.vitesse-t)*o}return t}const Lo=e=>e*Math.PI/180,Sg=[[Lo(-60),0,Lo(60)],[0,Lo(120),Lo(240)],[Lo(90),Lo(180),Lo(270)],[0,Lo(75),Lo(165)],[0,Lo(100),Lo(195)]],BR=Math.PI*(3-Math.sqrt(5)),RR=7,W3=4;function M1(e){const t=u.fuseTurn++,n=Sg[t%Sg.length],o=t%RR*BR,r=X8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%W3===W3-1}}function Pg(e){return e.dirs??Sg[0]}function FR(e,t){const n=t-e;return Math.abs(n)<M0.seuil?t:e+n*(n<0?M0.entree:M0.sortie)}function H3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const $R=1.4;function IR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-$R*Math.max(-1,Math.min(1,n)),ouv:Math.min(H3(e%197),H3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function qR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const tm=.4;function Y3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function _R(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(vg-2));return ii.premier+(ii.plafond-ii.premier)*t}function X3(e,t,n){const o=_R(n),r=o>=e?ii.montee:ii.retour;return(e+(o-e)*(r<=0?1:Y3(t/r)))*(1-Y3((t-ii.tenue)/ii.effacement))}function OR(){return u.mult!==u.traineeMult?(u.traineeDe=X3(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,X3(u.traineeDe,u.traineeAge,u.traineeMult)}const K8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),UR=K8(et),NR=K8(Bi);function QR(e){return e<=0?et:`rgb(${Fx(e).join(",")})`}function Fx(e){const t=Math.max(0,Math.min(1,e));return UR.map((n,o)=>Math.round(n+((NR[o]??n)-n)*t))}function Z8(e,t){return`rgba(${Fx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function eC(e,t){return e*(1+(ii.encre/tm-1)*Math.max(0,Math.min(1,t)))}function jR(e=0){return[-11,.75*e]}const GR={haut:[-3,-10],bas:[-3,10]};function nm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function zR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function nd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function VR(e){e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const tC=800,JR=1.3,WR=8,HR=46,nC=54,oC=36;function K3(e){const t=V(e,0,1);return t*t*(3-2*t)}function g2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function YR(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ee.dur-u.bouT-ee.ondeImplo,t=K3(e/ee.vitIn),n=K3((u.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function $x(e,t){u.bouChocs.push({an:e,t:0,f:V(t,0,1)}),u.bouChocs.length>WR&&u.bouChocs.shift()}function XR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=g2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=g2(e,i+l),h=g2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function C0(e,t,n,o,r,s,i){u.bouParts.length>=tC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function tf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);C0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;C0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;C0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function Z3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;C0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function KR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);C0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function rC(){return ee.dur-u.bouT}function sC(){const e=rC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return V(.5+.5*t,0,1)}function Ix(){const e=rC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*V(.5+.5*t,0,1)}function ZR(){if(u.bouOnde>=0&&u.bouOnde<ee.ondeImplo)return;const e=sC(),t=V((u.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*JR*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Ix(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=tC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function eF(){const e=u.currentSpeed*u.slowMul,t=Ix();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function qx(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:nC})}}function tF(){return u.bouTroph.filter(e=>!e.lache)}function _x(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=nC}}function nF(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function oF(){const e=YR();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(KR(),ZR()),eF(),nF();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<HR);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ee.ondeImplo+ee.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>oC&&(u.bouPop=-1)}function rF(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const sF=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Tl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Mi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Ox=e=>Math.max(0,Math.min(1,e)),w1=(e,t)=>(e%t+t)%t,A1=[228,233,246],iF=[174,185,224],aF=[185,166,204],bs=375,cF=[.05,.15],Tg={retard:30,duree:300},Na={alea:zo(Rt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function lF(e){return Mi((e-.3)/.6)}function od(){return Na.presence*Rt.charge}function uF(e,t){return e<0?0:e<t.monte?Mi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Lh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*uF(e.age-o.d,o));return n}function om(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function e5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),om(e)}function fF(e,t){const n=bs*.27,o=bs*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,w=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,w,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function dF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:bs*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=fF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Rt.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return om(s)}function hF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:bs*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return om(o)}function pF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Rt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return om({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:bs*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function mF(e,t,n,o=!1){const r=Na;r.presence=lF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Tg.retard+Tg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),l=i(),f=i();if(!o&&c<Rt.lointains/3600*s){const d=hF(i,t,n);r.eclairs.push(a?e5(d):d)}if(!o&&r.calme>Rt.ecart&&l<Rt.eclairs/3600*s*s*1.6){const d=dF(i,t,f<Rt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(e5(d));else{r.eclairs.push(d);const h=Math.round(Rt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(pF(i,d,t))}}}function gF(){let e=0;for(const t of Na.traits){const n=(t-Tg.retard)/60;n>0&&(e+=.6*Mi(n/.8)*(1-Mi((n-1.5)/3.5)))}return Rt.pluie*(.8*Na.presence+Math.min(1,e))}function yF(){return Na.eclairs.length>0}function bF(e,t){const n=[];if(e<=0)return n;for(const o of Na.eclairs){const r=Lh(o)*Rt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Mi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function xF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Ux=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function vF(e){return 1-Ux.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Nc=3;function MF(e,t,n){const o=zo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(bs/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Ox(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=w1(h,r),x=w1(h+1,r),w=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return w+(A-w)*b}}function y2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([MF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Ox((l/i-.5)*2.4+.5)}}function wF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=bs*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Mi(a)*Math.min(1,.45+.75*r),l=1-Mi((i-o)/120),f=Mi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function AF(e){return{corps:y2(e.graine,e.periode,260,5),detail:y2(e.graine+7,e.periode,70,4),bord:y2(e.graine+13,e.periode,340,3)}}let zd=null,t5=!1;function CF(){if(zd||t5)return zd;const e=[];for(const t of Ux){const n=Math.ceil(bs*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Nc),r=Math.ceil(n/Nc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return t5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=AF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=wF(t,f,h*Nc,d*Nc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return zd=e,zd}let yc=null;function iC(e,t){if(yc&&yc.W===e&&yc.H===t)return yc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Nc),a.height=Math.ceil(t/Nc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(yc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},yc)}function aC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function cC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let n5=[];function kF(e,t,n){const o=Tl(n),r=n5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),uC(i,t.width,t.height,n),n5[e]={cle:o,toile:s},s):null}let o5=null,Tu=null,Vd=0;const LF=.5/255;function Dg(e,t,n,o,r,s){if(!o.length)return;const i=iC(t,n);if(i){if(o5!==o){o5=o,Tu=null,Vd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?aF:iF;Vd=Math.min(1,Vd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Tu=aC(Tu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Tl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Tu&&Vd*s>=LF&&cC(e,i.c,t,n,Tu,s)}}function EF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),lC(e,t,n,o,r,s,i,a)}function lC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-w1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function uC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Tl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function SF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=CF(),l=iC(t,n);if(!c||!l)return;const f=n/bs,d=-(1-Na.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const w=b*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=x+d*.6,C=y.r*f;h=aC(h,{x0:M-C,y0:A-C,x1:M+C,y1:A+C});const E=p.createRadialGradient(M,A,0,M,A,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,A-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Ux.forEach((y,b)=>{const M=c[b],x=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=kF(b,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-w1(w,x);E<t;E+=x)e.drawImage(A,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,lC(g,t,n,M.sombre,x,M.haut*f,w,d),g.globalAlpha=1),EF(l.bx,t,n,M.clair,x,M.haut*f,w,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),uC(C,l.b.width,l.b.height,A1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&cC(e,l.d,t,n,h)}function PF(e){const t=Lh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Lh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Lh(e,n=>!!n.premier)+3*t),avance:e.age<0?Ox((e.age+5)/5):1}}const fC=[[9,.05],[4,.13],[1.5,.9]];function dC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of fC)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Tl(r,0)),d.addColorStop(1,Tl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let r5=new WeakMap;function s5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=fC[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),dC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function hC(e,t,n,o,r,s,i){const a=Math.min(1,Rt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=PF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?sF(A1,r,.25):A1;if(e.save(),e.translate(f.x-(s-f.defile0)*cF[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;dC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${Tl(y)}|${b}|${g}`;let x=r5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:s5(m,m.brins.filter(A=>A.niveau===0),y,g,b),branches:s5(m,m.brins.filter(A=>A.niveau!==0),y,g,b)},r5.set(f,x));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,C]of[[x.branches,p],[x.tronc,h]])!A||C<.01||(e.globalAlpha=C,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const C1={actif:!1};function pC(){return C1.actif&&u.lives<=1}const Du=.17,b2=.43,Us=.83,k0=e=>Math.max(0,Math.min(1,e)),xt=e=>{const t=k0(e);return t*t*(3-2*t)},i5=e=>{const t=k0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function TF(e){const t=xt(e/Du),n=k0((e-Du)/(Us-Du)),o=.8*xt((e-Du)/(b2-Du))+.2*xt((e-Us)/((1-Us)*.7)),r=1-xt((e-Us)/((1-Us)*.6)),s=k0((e-b2)/(Us-b2)),i=k0((e-Us)/(1-Us)),c=-.3*t*(1-i5(n*3))+3*Math.PI*i5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Nx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function DF(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*xt(r);e.save(),e.strokeStyle=et,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=mr,Do=26,Vt=Do,is=G.detache+G.elan,Qc=G.hisse+G.coups*G.coup,Fi=Qc+G.pose,mC=Fi+G.formation,Zo=mC+G.tient,gC=Zo+G.retrait,al=gC,ca=al+G.fane,ai={mue:Fi,mueFin:mC,lache:Zo,retraitFin:gC,vol:Zo+G.reprise,feuille:ca,fin:ca+G.feuille},BF=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function RF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function yC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-xt((n-.5)/.5),u:n}}const FF=e=>xt((e-Fi)/G.efface);function $F(e){return e<Zo||e>=ai.vol?0:-3*Math.sin(Math.PI*(e-Zo)/G.reprise)}function a5(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:V(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Vt),qy:new Float32Array(Vt),qxAvant:new Float32Array(Vt),qyAvant:new Float32Array(Vt),nee:!1,chute:null,glisse:0}}function bC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function IF(e,t,n,o){const{poids:r,bas0:s,haut:i}=bC(e.e,o),a=r/G.raideur,c=C=>{const E=BF[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=Qc){const C=t>=al?i+G.descend*xt((t-al)/G.fane):i;return{x:n/3,y:C,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,w=0,A=0;if(f<.2)w=xt(f/.2),b=m+g*w,M=d.x,x=G.raideur*.85;else if(f<.74){const C=(f-.2)/.54;A=Math.sin(Math.PI*C),w=1-xt(C/.3);const E=xt(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=G.raideur*1.5}else b=y+(h.y+p(l+1)-y)*xt((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:w,effort:A}}function qF(e,t,n,o){const{L:r,poids:s}=bC(e.e,n),i=t>=G.accroche&&t<Zo;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Fi){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function _F(e,t){return e<G.arret?t*xt((e-is)/(G.arret-is)):e<Zo?t-7:Math.max(.01,(t-7)*(1-xt((e-Zo)/G.retrait)))}function OF(e,t,n,o,r,s){if(t<G.accroche||t>=Zo)return null;if(t<Fi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*xt((t-Fi)/G.formation)]}function UF(e,t,n,o,r,s){if(t<is)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=_F(t,f)/(Vt-1),h=OF(e,t,n,o,r,s);for(let p=1;p<Vt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Vt-7;g<Vt;g++){const y=(g-(Vt-8))/7;i[g]=be(i,g)+V((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+V((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Vt-1]=h[0],a[Vt-1]=h[1];else for(let p=1;p<Vt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Vt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Vt-1&&h?0:1,w=M+x;if(!w)continue;const A=(b-d)/b/w;i[m]=be(i,m)+g*A*M,a[m]=be(a,m)+y*A*M,i[m+1]=be(i,m+1)-g*A*x,a[m+1]=be(a,m+1)-y*A*x}if(!(t<Zo))for(let p=1;p<Vt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function c5(e,t,n){const o=V((t-is)/(G.arret-is),0,1),r=n-G.tenue*e.e;return RF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function xC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=be(e.qx,Vt-1),e.by=be(e.qy,Vt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<is){const g=xt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=c5(e,o,n),[b,M]=c5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=V(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*xt((o-is)/(G.arret-is))}else if(o<ca){const g=IF(e,o,t,n);r=g.ecrase,s=g.effort,qF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=yC(o-ca,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<Zo,l=c?V((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=xt((o-al)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=al&&o<ca&&(e.largeur=G.largeur*(1-.12*f));const d=V((o-G.hisse)/(Qc-G.hisse),0,1)*G.coute;if(o<al?e.terni=d:o<ca?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ca){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(V(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=Qc?xt((o-Qc)/(Fi-Qc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;UF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=is&&e.y>=G.largeur*.75&&(e.relais=o)}function NF(e,t,n){return e.t<Fi?[e.vuX,e.vuY]:[t/3,n/2+$F(e.t)]}const gt=mr;function Bg(e,t,n){return Math.max(t,Math.min(n,e))}function Rg(e){const t=Bg(e,0,1);return t*t*(3-2*t)}function l5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const QF=gt.dessous-gt.detache-gt.elan;function x2(e,t,n,o){const r=Bg((e-gt.elan)/QF,0,1),s=r*r,i=[0,-6*gt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=l5(i,a,c,l,s),[h,p]=l5(i,a,c,l,Math.max(0,s-.03)),m=Bg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+gt.gonfle+(o-1-gt.gonfle)*Rg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function jF(e,t,n,o){if(e<gt.elan){const m=Rg(e/gt.elan),g=1+gt.gonfle*m;return{dx:0,dy:-6*gt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=gt.flanche-gt.detache;if(e<r)return x2(e,t,n,o);const s=x2(r,t,n,o),i=x2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=gt.tombeDernier-gt.detache,l=Math.min(e,c)-r,f=Rg(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+gt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=yC(e-c,gt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function GF(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/gt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function zF(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=a5(u.width-30,-20,gt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+gt.sous-c,bas:i.bottom,porte:gt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=a5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Rc=null;function VF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function vC(e){return e.dernier?jF(e.age,e.cx,e.cy,e.porte):GF(e)}function MC(){const e=u.sauveur,t=e?vC(e):null;if(!e||!t){Rc?.remove(),Rc=null;return}Rc??=VF(),Rc.style.height=`${e.bas}px`;const n=Rc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function JF(){const e=u.sauveur;e&&(e.age++,vC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||xC(t,u.width,u.height),t.t>ai.feuille&&(t.glisse+=d1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=ai.fin&&(u.porteur=null)),(Rc||u.sauveur)&&MC()}function WF(){u.sauveur=null,u.porteur=null,MC()}const nf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],u5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function HF(e){let t=u5[0]?.parts??{};for(const n of u5)e>=n.a&&(t=n.parts);return t}function YF(e,t){const n=nf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of nf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function f5(e,t){const n=nf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of nf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const v2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",d5=e=>e==="porte"||e==="serie";function rm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function wC(e){return Math.max(0,e-Tt)/2}function XF(e,t){return Math.max(0,e)*bi*mx.allure+wC(t)}function KF(e,t){return Math.max(0,e-wC(t))/(bi*mx.allure)}function ZF(e){return e==="haut"?"bas":"haut"}function Fg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function e$(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<tt.apres||n)return!1;u.dernierFendu=!0;const o=Ie()<.5?"haut":"bas",r=t===1?Xn(tt.distMin,tt.distMax):Xn(tt.foncerMin,tt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function t$(e,t){if(e.x-t.dist<=u.birdX+Tt+tt.gardeFonce)return!1;const n=e.x-t.dist-tt.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function n$(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-tt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=KF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Tt-c*rm())}return r}function h5(e,t){return t.sens===-1&&!t$(e,t)&&(t.sens=1,t.dist=Xn(tt.distMin,tt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,n$(e,t)),t.dist>=tt.reculMin)}function o$(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Fg(t.t/tt.recul))*t.dist}function p5(e){return e.x>u.birdX+Tt+tt.garde}function m5(){return!u.injecting&&u.tnPhase==="none"}function r$(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<tt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:tt.eclatVie})}}function s$(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=ZF(t.cote),t.etat="fini",r$(e,t.cote)}function i$(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?tt.declicFonce:tt.declic;if(t.x+o/2>u.width*r)continue;m5()&&p5(t)&&h5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<tt.presage)continue;m5()&&p5(t)&&h5(t,n)?s$(t,n,e):n.etat="fini"}else{const o=Fg(n.t/tt.recul);n.t=Math.min(tt.recul,n.t+u.slowMul),t.x+=(Fg(n.t/tt.recul)-o)*n.dist*(n.sens??1),n.t>=tt.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const $g=["dot","square","diamond","bar"];function AC(e,t){const n=$g[Ie()*$g.length|0];if(n==="bar"){const o=Xn(22,50),r=Xn(8,16);return Ie()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function a$(e=!1){const t=8+Math.min(8,u.progress*.015)+Ie()*12,n=22,o=AC(n+Ie()*(u.height-2*n),t);u$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function c$(e,t){const{width:n,height:o}=u,r=rm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-Tt)continue;const y=o$(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Tt))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-Tt))/r:0,l=a-Math.max(mx.reaction,c),f=s?s.cy??o/2:u.birdY,d=XF(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=V(f,t,o-t);return[m,m]}function Ig(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function CC(e){return!e.dead&&!e.bouncy&&$g.includes(e.t)}function l$(e,t,n){const o=xg.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function u$(e,t){const[n,o,r,s]=ka(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!l$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Tt,g+y/2+i+Tt])}const c=ef()<Mg.jusqua?f$():[];if(!a.length&&!c.length)return;const l=u.height,f=Mg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=Ig(d,t,l-t,[...a,...h])??Ig(d,t,l-t,a);p!==null&&(e.y=p)}function f$(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<Mg.voisins;t--){const n=u.obs[t];!n||!CC(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function qg(e,t){const[n,o]=c$(e,t),r=Ie(),s=u.width,i=u.obs.filter(l=>{if(!CC(l))return!1;const[f,,d]=ka(l);return d>s-xg.garde&&f<s+ye+xg.garde}),a=i.map(l=>{const[,f,,d]=ka(l);return[f-e-Tt,d+e+Tt]}),c=Ig(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=ka(l);if(d<=c-e-Tt||f>=c+e+Tt)continue;const h=c-e-Tt-d,p=c+e+Tt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function d$(e=null){const t=V(u.currentGap+(Ie()-.5)*20,60,180),o=qg(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=e$(r,e);return u.obs.push(r),s}function h$(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=Xn(50,100),m=h/2+20,g=f===null?qg(h/2,m+o):V(f+(Ie()<.5?-1:1)*Xn(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=MB,u.serieCD=wB;return}let r=130-Math.min(70,u.progress*.05)-Ie()*55;r=V(r,40,130);const i=r/2+20,a=qg(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const kC=2;function LC(){const e=V(EC(40),50,110),t=Math.max(40,e-60);return Xn(t,e)}function EC(e){return(u.width-(u.birdX+e))/rm()-kC}function g5(e,t){return Math.max(1,Math.min(Xn(45,90),SC(e,t)))}function SC(e,t){const n=rm()+Math.max(0,-t);return(e-(u.birdX+40))/n-kC}function PC(e){const t=Math.max(1,SC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function TC(e,t){const n=e+Ie()*(u.height-2*e);return t?t.hauteur(n,e):n}function Eh(e="simple",t){const{dirs:o}=M1("bomb");u.obs.push({t:"bomb",x:u.width,y:TC(22,t),life:0,fuse:t?t.meche():LC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Sh(e="simple",t){const{dirs:o}=M1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:TC(30,t),life:0,fuse:t?t.meche():LC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function y5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+Ie()*(u.height-44),s:e?I3*sn.taille:I3,...e?{rare:!0,battu:0}:{}})}function p$(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const M2=.02,m$=.03*sn.part;function g$(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=ef()+AB),ef()<u.coeurApres}function y$(){Gi("decor");const e=Ie(),t=g$();if(e<M2)return u.lives<ho&&!t?y5():u.lives===ho&&e<m$&&X8("coeurRare")?y5(!0):v5(x5(e/M2));v5(x5(DC(e,M2,1)))}function DC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const b5=3;function x5(e){const t=HF(ef()),n=f5(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return v2(n)&&u.mursDus.length<b5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=d5(n)&&!r(n)?n:null,l}const s=l=>v2(l)&&u.couloirCD>0||d5(l)&&u.porteCD>0||r(l);if(!s(n))return n;v2(n)?u.mursDus.length<b5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of nf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=YF(n,t);return f5(DC(e,a,c),i)}function v5(e){switch(e){case"flottant":case"retour":return a$(e==="retour");case"porte":case"serie":return h$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=d$(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Eh("simple");case"gigogne":return Eh("gigogne");case"muette":return Eh("muette");case"carree":return Sh("simple");case"carreeGigogne":return Sh("gigogne");case"carreeMuette":return Sh("muette")}}function b$(e){const{tn:t}=u;if(!t)return;Gi("afflux");const n=26,o=n+Ie()*(u.height-2*n),r=AC(o,e*Xn(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Ie()<.5?-1:1)*Xn(.42,.84),c=Math.atan2(i,s)+a,l=Xn(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function _g(e){return e.trem!==void 0}function Qx(e,t=Ir){const n=_g(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function BC(e,t=Ir){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Ph(e,t=Ua,n=Ir){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(et.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function RC(e,t=Ir,n=Ua){for(const o of Qx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const x$=Math.max(Ir.terniT,Ar.terniT);function v$(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<x$&&t.terni++}const M$=[1,1.5,2];let sm=1;function nae(){return sm}function oae(e){M$.includes(e)&&(sm=e)}function FC(e){return e*sm}function w$(e){return e/Math.sqrt(sm)}let $C=Qe.echos;function A$(){return $C}function rae(e){$C=e}const C$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Og={...C$};function IC(){return Og}function sae(e){Og={...Og,...e}}const qC=4,cl=512,io=96,_C=1.5,M5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],k$=7,L$=9.4,OC=.9,UC=1.6,w5=Math.PI*2,im=SB;function E$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function S$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const P$=1+im.irregulier*(OC+UC),A5=new Map;function T$(e){let t=A5.get(e);if(t)return t;t=new Float32Array(cl*io);const n=M5.map(([s,i],a)=>({m:s,a:i,p:de(7,e,a,0)*w5,w:(de(7,e,a,1)-.5)*L$})),o=M5.reduce((s,[,i])=>s+i,0),r=Array.from({length:k$},(s,i)=>({th:de(7,e,10+i,0)*w5,l:.12+de(7,e,10+i,1)*.25,u0:de(7,e,10+i,2),ul:.25+de(7,e,10+i,3)*.4}));for(let s=0;s<cl;s++){const i=S$(s/cl*4);for(let a=0;a<io;a++){const c=a/(io-1)*_C;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*io+a]=1+im.irregulier*(OC*l/o+UC*f)}}return A5.set(e,t),t}function D$(e,t,n,o){const r=T$(e),s=E$(t,n)/4*cl,i=Math.min(io-1.001,Math.max(0,o/_C*(io-1))),a=Math.floor(s)%cl,c=(a+1)%cl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*io+l]+(r[c*io+l]-r[a*io+l])*f,p=r[a*io+l+1]+(r[c*io+l+1]-r[a*io+l+1])*f;return h+(p-h)*d}function B$(e,t,n,o){return Math.min(1,NC(e,t,n,o))**(1/im.lent)}function NC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(D$(o,e,t,r/n)*n)}function R$(e,t){return Math.min(1,Math.max(0,e)/(P$*t))**(1/im.lent)}const F$=32,of=4,Je=Math.round(Qe.de/_),$$=Math.round(Qe.fin/_)-Je,ci=(()=>{const e=Qe.accelere,t=Math.max(_,e.fin-Je*_),n=$$*_,o=Math.LN2/e.doublement,r=c=>Qe.elan.part*-Math.expm1(-c/Qe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*_);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function QC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ci.length-1;for(;o-n>1;){const i=n+o>>1;ci[i]<=t?n=i:o=i}const r=ci[n],s=ci[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function I$(e){const t=e-Je;if(t<=0)return 0;const n=ci.length-1;if(t>=n)return 1;const o=Math.floor(t);return ci[o]+(ci[o+1]-ci[o])*(t-o)}function jC(e){return Je+Math.round(QC(e))}function q$(e){return Je+Math.floor(QC(e)-1e-6)}function Cr(){return jC(1)}const GC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function zC(e){return Qe.pas*e/375}function VC(e,t,n,o,r){const s=e>0&&e<n?(de(of,e,t,0)-.5)*Qe.bouge*r:0,i=t>0&&t<o?(de(of,e,t,1)-.5)*Qe.bouge*r:0;return[e*r+s,t*r+i]}function _$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Bu=new Map;function jx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Bu.get(o);if(r!==void 0)return r;let s=_$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,NC(l-n.x,f-n.y,s,qC))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Bu.size>=4&&Bu.delete(Bu.keys().next().value),Bu.set(o,s),s}function C5(e,t,n){const o=Math.min(1,e/Qe.elan.part),r=Qe.proche*e+(1-Qe.proche)*o*de(of,t,n,2);return jC(r)}function Gx(e){return Ct.point.coeur*e/ne.ecranRef}function k5(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return B$(g*M,y*M,i,qC)}function*JC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Qe.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=k5(e,t,l,f,c,n,o,r);if(d>=Qe.morceaux){const h=C5(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,C5(k5(e,t,h,p,1,n,o,r),h,p),1)}}}function O$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Ru=new Map,U$=4;function N$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Ru.get(o);if(r)return r;const s=zC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=jx(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=VC(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);O$(JC({ny:a,sx:l,sy:f},i,n,c,Gx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Ru.size>=U$&&Ru.delete(Ru.keys().next().value),Ru.set(o,h),h}function Q$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function j$(e,t,n,o,r,s=!1){const i=N$(n,o,r),a=Q$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*G$(e,t,n,o,r,s=2e3){const i=zC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[T,S]=VC(k,P,a,c,i);f[k*(c+1)+P]=T,d[k*(c+1)+P]=S}}const p=Je,m=Cr()-p,g=jx(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*JC({ny:c,sx:f,sy:d},a,n,g,Gx(t),(k,P,T,S)=>{y[k*c+P]=T,b[k*c+P]=S},Math.max(1,Math.floor(s/(Qe.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let w=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),T=k-P*c,S=P*(c+1)+T,$=(P+1)*(c+1)+T,F=(f[S]+f[$]+f[$+1]+f[S+1])/4;(d[S]+d[$]+d[$+1]+d[S+1])/4;const R=y[k];if(b[k]){const I=b[k]===1?x*Qe.envolFin:x;M[k]=de(of,P,T,3)<I?1:0}T===c-1&&Math.abs(F-e/2)<F$+i&&(w=Math.max(w,R))}const A=new Int32Array(m+2);for(let k=0;k<l;k++)A[y[k]-p+1]++;for(let k=1;k<A.length;k++)A[k]+=A[k-1];const C=A.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:A,basFini:w}}function WC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function z$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function V$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Je+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function J$(e,t){const n=Math.floor(t/e.ny);return Math.floor(de(of,n,t-n*e.ny,4)*4294967296)}function W$(e){if(e<Je)return 0;const t=Math.max(Qe.lisere.min/_,Qe.lisere.part*(Cr()-Je));return GC((e-Je)/t)}function HC(e){return e<Je?0:GC((e-Je)/(Qe.zephyr/_))}function H$(e,t){return t>=e.basFini}function Y$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;WC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const ll=(e,t,n)=>Math.max(t,Math.min(n,e)),Fu=(e,t,n)=>e+(t-e)*n,k1=e=>{const t=ll(e,0,1);return t*t*(3-2*t)},Ds=Math.round(ne.montee/_),YC=Math.round((ne.montee+ne.effondrement)/_);function X$(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const L5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),K$=Math.round(Qe.de/_)*_/ne.montee,XC=1.3;function KC(e,t){const o=XC*(1-t)/((1-K$)*ne.montee)*Qa/Math.max(1e-6,e);return ll((o-L5)/(1-L5),0,1)}function ZC(e,t){return t*e+(1-t)*X$(e)}function Z$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;ZC(s,t)<e?n=s:o=s}return(n+o)/2}const Qa=ne.effondrement+ne.entree;function eI(){const e=ne.seuil,t=ne.ecranRef,n=rd({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+Qa,i=KC(o,Ct.point.coeur/ne.rMontee),a=Math.min(ne.montee+Z$(r,i)*Qa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const St=eI(),qr=Math.round((ne.montee+Qa)/_)+St.ajout;function wt(e){const t=e*_;if(t<=St.a)return e;const n=t-St.a;if(n>=St.horloge)return e-St.ajout;const o=St.duree/St.horloge,r=Math.PI*n/St.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(St.a+St.duree*i/Math.PI)/_}const bc={milieu:St.milieu,b:St.a+St.duree};function tI(e){const t=wt(e)*_-St.a;return t>0&&t<St.duree?Math.sin(Math.PI*t/St.duree)**2:0}const ic=Math.round((St.a+St.horloge/2)/_);function ek(e){const t=wt(e)*_;return 1-k1((t-(St.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const Ug=Math.round(Qe.de/_);function tk(e){return k1((wt(e)*_-ne.montee)/Qa)}function nI(e){const t=wt(e)*_;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function er(e){const t=wt(e)*_;return{montee:ll(t/ne.montee,0,1),effondrement:ll((t-ne.montee)/ne.effondrement,0,1),entree:ll((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function rd(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function oI(e,t,n){const o=er(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=rd(t,n),a=er(Ug).montee;let c=e>=Ug?Fu(Ct.point.coeur*r,s,((o-a)/(1-a))**XC):0;const l=ll((wt(e)*_-ne.montee)/Qa,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*ZC(l,KC(g,Ct.point.coeur/ne.rMontee)))}const f=k1(I$(e))**2,d=Fu(t.x+t.w*ne.x,t.x+t.w/2,f),h=Fu(t.y+t.h*ne.y,t.y+t.h/2,f),p=Cr()*_,m=k1((wt(e)*_-p)/Math.max(_,ne.montee+Qa-p));return{x:Fu(d,n.x,m),y:Fu(h,n.y,m),r:c}}const Ng=Oe.cadre,rI=(e,t,n)=>Math.max(t,Math.min(n,e)),Jd=(e,t,n)=>e+(t-e)*n,ul=Je,nk=qr-Math.round(Ng.avance/_),ok=qr-1,sI=1.5;function iI(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=rI(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Jd(d,p,y/g),y0:Jd(h,m,y/g),x1:Jd(d,p,(y+1)/g),y1:Jd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function aI(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function cI(e,t,n,o){return e.map((r,s)=>{const i=aI(r);return{...r,tb:Math.min(ok,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:de(5,s,0,1)<Math.min(1,Ng.envol*FC(Ng.densite))}})}function lI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(ok,Math.max(i.tb,n))}})}function uI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ji=(e,t,n)=>Math.max(t,Math.min(n,e)),fI=(e,t,n)=>e+(t-e)*n,Yt=e=>{const t=Ji(e,0,1);return t*t*(3-2*t)};function dI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const hI=dI(.2,.7,.3,1),wi=xe.monts,Nn=xe.zephyr,Qg=wi.traversee+wi.descente,zx=[0,1,2,3].map(e=>wi.debut+e*wi.ecart),jg=Nn.naissanceDebut,Gg=jg+Nn.naissanceDuree,zg=Gg+Nn.voyage,rk=zg+Nn.deroule,yu=rk+Nn.plane,pI=xe.ciel.debut+xe.ciel.duree,yr=Math.max(zx[3]+Qg+wi.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,yu+.3,pI+xe.page.lavage+xe.page.retardVrai),mI=Ji(xe.reserve.extinction,yu,yr-.3),sk={main:yu},gI=Math.round(yr*60);function L1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ji((e-n.debut)/n.duree,0,1),a=.7*i+.3*Yt(i);return{y:r+(s-r)*a,e:a}}function yI(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(L1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;L1(i,t).y<e?o=i:r=i}return r}function Vx(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const E1=Math.PI*2,bI=E1*Vx(5,1,2,3),xI=E1*Vx(5,4,5,6);function vI(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(E1*e/(60*t)+bI)+2/3*Math.sin(E1*e/(220*t)+xI))}function ik(e){return Yt((e-xe.ciel.debut)/xe.ciel.duree)}function ak(e){return 1-ik(e)}function MI(e,t,n,o,r){const s=zx[e];if(t<s)return null;const i=(t-s-Qg)/wi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ji((t-s)/Qg,0,1),l=a*wi.traversee/wi.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Yt(i),seche:!0}}function wI(e,t){return Ji((t-zx[e])/.5,0,1)}function E5(e,t,n,o){const r=yI(t,n)+(o?xe.page.retardVrai:0);return Ji((e-r)/xe.page.lavage,0,1)}function Vg(e){return 1-Yt((e-.15)/.4)}const AI=10.5;function CI(e){if(e>=yr)return null;const t=mI,n=1-Yt((e-t)/(.6*(yr-t))),o=1-Yt((e-(t+.3*(yr-t)))/(.7*(yr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function kI(e,t,n,o,r=1){if(e<jg)return null;const s=Nn.naissanceRayon/AI,i=CI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Nn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Gg){const p=Yt((e-jg)/Nn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Yt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Nn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<zg){const p=Yt((e-Gg)/Nn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:fI(s,1,p),peur:Nn.peur*(1-p),regard:f(g,y)}}if(e<rk){const p=(e-zg)/Nn.deroule,m=Yt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Nn.souffle*r*Math.sin(Math.PI*Ji(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<yu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function LI(e,t,n){const o=Yt((e-.6)/.4);if(o<=0)return null;const r=1-Yt((e-(yr-.3))/.3),s=xe.reserve,i=e<yu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=yr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function EI(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:hI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function ck(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:Yt((e-n.debut)/n.fondu)}function SI(e){return Ji((e-yu)/xe.stick,0,1)}function PI(e){return e<xe.rampe?0:Yt((e-xe.rampe)/(yr-xe.rampe))}function TI(e){return 1-Yt((e-(yr-xe.pluie))/xe.pluie)}function Bs(e=u){return e.gcPhase!=="none"}function ya(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function DI(e=u){return e.gcPhase==="montee"&&e.gcT>=Ug||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Dr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ir(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function Jg(e=u){return e.gcPhase==="retour"&&ir(e)>=sk.main}const w2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function rf(e){const t=er(e),n=_e.zephyr,o=Math.max(w2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,w2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*w2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function BI(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return PI(ir(e));case"effondrement":return 1-er(e.gcT).effondrement;default:return 0}}function xs(e=u){return e.gcPhase==="retour"?ik(ir(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-tk(e.gcT)}function RI(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=ul+Oe.relais;case"retour":return ck(ir(e),t)<1;default:return!0}}function Dl(e,t=u){return ya(t)||Bs(t)&&t.gcPremier.coupe[e]}function FI(e,t=u){const n=t.gcPremier.depart[e];if(!Bs(t)||n<0)return null;const o=(t.gcT-n)*_/Oe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Bl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ze.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function am(){return Math.min(u.width,u.height)}function Ht(){return am()*cn.coeur/gx}function $I(){return am()*.174}function Jx(){return am()*cn.portee/gx}function S5(){return am()*cn.rupture/gx}function II(){return u.currentSpeed*(cn.vit/2.4)}function Rl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=V((e-t.x)/$I(),0,1);return n+(1-n)*o}function vs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function qI(e,t,n){W8(e,t,n)}function lk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Wg(e,t){const n=e.w??ye,o=td(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(lk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Ms(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function P5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Rl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Ms(x)}function _I(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(P5(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(P5(e,n,(c+l)/2,e.w??ye,l-c,-1))}function cm(){const{braise:e}=u;e&&(Ar.tremble>0?e.trem=0:uk())}function uk(){const{braise:e}=u;if(!e)return;const t=Ar,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ms({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ms({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}RC(e,t,Bi),u.braise=null}function OI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Ms({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function ac(){const{relic:e}=u;e&&(Ir.tremble>0?e.trem=0:fk())}function fk(){const{relic:e}=u;if(!e)return;const t=Ir,n=e.s*.6-Hp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ms({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ms({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}RC(e),u.relic=null}function UI(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Tx(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,ac(),cm())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/wh),s=e+Ht()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=cn.fond*r*u.slowMul;u.birdX=Math.min(e-De,u.birdX+a/l*f),u.birdY=V(u.birdY+c/l*f,an+De,t-an-De);const d=Math.min(1,u.tnWarn/wh);u.tnScroll=1-(1-$3)*(1-(1-d)*(1-d)),u.tnWarn>=wh&&(u.tn={x:e+Ht()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=II()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=V(o,-.5,cn.chase)*u.slowMul,n.y=V(n.y,Ht(),t-Ht()),n.ring+=.05*u.slowMul,n.x<-Ht()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/rB)),u.tnScroll=1-(1-$3)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",Zf(u,"tn"))}function NI(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Jx()),c=Math.max(0,cn.force-cn.fond),l=(cn.fond+c*Math.pow(a,cn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=V(u.birdX,De,n-De),u.birdY=V(u.birdY,an+De,o-an-De),i<Ht()?u.invulnTimer>0||C1.actif?(u.birdX=V(u.birdX-r/i*(Ht()+6),De,n-De),u.birdY=V(u.birdY-s/i*(Ht()+6),an+De,o-an-De),!1):(e(),!0):!1}function T5(e,t,n){W8(e,t,n)}function QI(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Dr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ka(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Dr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of td(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,w,A;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(w=y,A=-1):h<-.001?(w=b,A=1):y<b?(w=y,A=-1):(w=b,A=1),M<=w?(T5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&PC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(T5(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=ka(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function jI(){const{tn:e}=u;if(!e)return;const t=Jx()*1.1,n=Ht(),o=[];for(const r of u.obs){if(r.dead||vs(r))continue;const s=e.x-Bx(r),i=e.y-Rx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){D5(r)&&(Wg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*cn.frag*.06*u.slowMul,(a<S5()||r.fat>=1||D5(r))&&(Wg(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){OI(r,o),r.dead=!0;continue}}}else qI(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<S5()){_I(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function D5(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+F3.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=F3.pas)}function GI(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(b$(Ht()),u.tnAffluxT=oB):u.tnAffluxT=0}const Wd=()=>{},cc={onDeath:Wd,onLaunch:Wd,onRelicCaptured:Wd,onStake:Wd};function dk(e){Object.assign(cc,e)}const hk={relics:!1};function L0(e){return`Niveau ${e}`}const pk=[1,1.5,2,2.5,3];function sf(e){return pk[e-1]??1}function Fl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const zI=120,mk=zI+350,VI=600,JI=1e3,WI=mk+VI+JI,Hd=new WeakMap;function HI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function YI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Hd.set(e,(Hd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=L0(t),o.append(r),o.setAttribute("aria-label",n?`${L0(t)} réussi`:L0(t)),!(e instanceof HTMLElement))return;const s=e,i=Hd.get(s)??0,a=()=>Hd.get(s)===i&&s.isConnected;HI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},mk)})}function XI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Rs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function lc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&YI(o,H.active?H.level:null,t)}let Hg=-1,S1=-1,af=-1,Yg=null,jc=ho;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let po=null;const ja=()=>D("taw")?.querySelector(".g-head h2")??null;function kr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){re(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function KI(){Hg=-1,S1=-1,af=-1,Yg=null,jc=ho,Hx()}function lm(){const e=Math.floor(u.score);e!==Hg&&(Hg=e,kr("tawScore",e));const t=Math.floor(u.souffle);t!==S1&&(S1=t,kr("tawSouffle",t));const n=u.avale.rougit>0;n!==Yg&&(Yg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==af&&(af=o,$i())}function $i(){const e=Math.max(0,u.lives);e>ho&&(jc=Dx),Rs("tawLives",e,jc,jc-ho),Wx(),jc>ho&&e<=ho&&nq()}function Wx(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function gk(){const e=ja();if(!e)return[];if(po===null){po=e.textContent??"",e.setAttribute("aria-label",po),re(e);for(const t of po){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Xg(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),Wx();return;case"lettre":{Se.lettres.add(e.rang),gk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&kr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,ja()?.classList.add("parti");return}}function yk(){return[...po??ja()?.textContent??""].length}function ZI(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function eq(){return Se.coeurs}function sd(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function id(e){if(e.sorte==="lettre"){const t=ja();if(!t||e.rang<0)return null;if(po!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function tq(e,t=!0){if(!Se.coeurs.delete(e)||(af=Math.max(0,u.lives),$i(),!t))return;const n=sd(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function B5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function bk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function Hx(){if(!bk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&Wx(),po!==null){const n=ja();n&&(n.textContent=po,n.removeAttribute("aria-label")),po=null}for(const n of t){const o=D(n);o&&kr(n,o.textContent??"")}for(const n of Se.cases)B5(D(n));Se.cases.clear(),Se.nom&&B5(ja()),Se.nom=!1}const A2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let C2=!1;function xk(e){if(e===null){if(!C2)return;C2=!1;for(const s of A2)D(s)?.style.removeProperty("opacity");const r=ja();r&&po!==null&&!bk()&&(r.textContent=po,r.removeAttribute("aria-label"),po=null);return}C2=!0;const t=gk(),n=t.length+A2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),A2.forEach((r,s)=>o(D(r),t.length+s))}function nq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{jc=ho,$i()},{once:!0}))}function oq(){af=Math.max(0,u.lives),$i();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>ho?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Ku(e){S1=e,kr("tawSouffle",e)}function rq(){const e=D("tawSouffle");e&&(_a(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function ad(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&_a(t,"bump"))}function vk(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||ya(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Dl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Dl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const sq=60;function iq(){const e=od(),t=QE(jl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:ky(t,jE),gris:ky(t,iG),nuit:t.nuit,teinte:GE(t.nuit)}}let cf=1;function Fs(){return cf}function Yx(e,t=1){const n=e.canvas;cf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-cf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let R5=-1;function aq(e=document.documentElement){const t=iq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*sq),r=t.nuit>0;if(o===R5&&r===e.classList.contains("nuit"))return;if(R5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);cf=1;return}const s=jl(Q.heure,{trou:0,defi:Q.etats.defi},0,od()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),cf=Number((t.teinte*100).toFixed(1))/100}const P1=new Map;function Xx(e,t=Fs()){const n=Math.min(1,g8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=P1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,P1.set(o,r)),r}function um(e,t=Fs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function gn(e,t=Fs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=P1.get(n);return o||(o=`#${um([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,P1.set(n,o)),o}function Kx(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Dl("bleue")}function Zx(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Dl("rouge")}function T1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function Yd(e,t){return e+Math.random()*(t-e)}function cq(e){if(e<0||e>=ct.duree)return 0;if(e<ct.montee)return e/ct.montee;const t=(e-ct.montee)/(ct.duree-ct.montee);return 1-t*t*(3-2*t)}function lq(e){const t=Math.round(Yd(ct.vieMin,ct.vieMax)),n=Yd(ct.elanMin,ct.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:Yd(-.15,.15),vie:t,vieMax:t,r:Yd(ct.rMin,ct.rMax),cote:e}}function fl(e){if(e<0)return 0;const t=Math.min(1,e/ct.course);return(1-Math.cos(Math.PI*t))/2}function F5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ct.course&&(r=-1,o=0)):o>=0&&(o++,n=cq(o),o>=ct.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ct.tombe)),{presence:n,t:o,pret:t,c:r}}function $5(e,t){if(!(t<0||t>=ct.emission))for(let n=0;n<ct.debit;n++)u.nueeGrains.push(lq(e))}function uq(){const e=gu(),t=F5({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Kx()||T1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=F5({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Zx()||T1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,$5("bleue",u.nueeBleueT),$5("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ct.frein,s.vy=Math.max(-.35,Math.min(ct.erranceMax,s.vy+(Math.random()-.5)*ct.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const I5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],fq={bleue:I5(Ri),rouge:I5(pu)};function la(e,t=1){const[n,o,r]=um(fq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Kg=Ke.coudeTrait,$u=Kg*.9;function k2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function q5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ga(e,t+(n-t)*i/s,o));return r}function dq(e,t,n){const o=ev(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(k2(e,q5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),la(t.cote),Kg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));k2(e,q5(t,t.sBas,i,o),la(t.cote),Kg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Gc(t,i,n),l=Gc(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Ga(t,t.sBas,o):[a.x,a.y],h=l?Ga(t,t.sHaut,o):[f.x,f.y];let p=la(t.cote),m=$u;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=la(t.cote,1-.75*Math.min(1,g)),m=$u+(.5-$u)*Math.min(1,g)}else{const g=Lk(t,i,n);g>0&&(p=la(t.cote,1-.5*g),m=$u+(.6-$u)*g)}k2(e,[d,h],p,m)}}function hq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)dq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=la(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=la(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function at(e,t){return e+Math.random()*(t-e)}const nt={w:Ke.ref,bord:0,r:Ke.coudeR,cote:Ke.coudeCote,rb:Ke.coinBas,bas:Ke.basLong};function pq(e){Object.assign(nt,e)}function cd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function Mk(e=nt){const t=cd(e);return t.total>0?t.droit/t.total:1}function mq(e=nt){const t=cd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function gq(e,t=nt){const n=cd(t),o=n.droit+n.arc+n.cote*Ke.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function La(e,t,n=nt){const o=cd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function yq(e,t){return La(e,fl(t)).x/nt.w}function bq(e,t){return La(e,fl(t)).y}function fm(e){u.filetGrains.length<Ke.max&&u.filetGrains.push(e)}function xq(e,t){const n=yq(e,t),o=bq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ke.traineeDebit;s++){const i=Math.round(at(22,46));fm({cote:e,u:n,y:o+at(-1,1),vx:r*at(0,.35),vy:at(-.25,.45),vie:i,vieMax:i,r:at(.6,1.5)})}}function vq(e){const t=La(e,1),n=t.x/nt.w,o=e==="bleue"?1:-1;for(let r=0;r<Ke.bris;r++){const s=Math.round(at(20,40));fm({cote:e,u:n,y:t.y,vx:o*at(.2,1.4),vy:at(-.8,1.4),vie:s,vieMax:s,r:at(.8,1.8)})}}function Mq(e){if(Aq(e),Math.random()>Ke.fumee)return;const t=Math.round(at(50,95)),n=at(.01,.49);fm({cote:e,u:e==="bleue"?n:1-n,y:at(-1,1),vx:at(-.12,.12),vy:at(-.22,.22),vie:t,vieMax:t,r:at(.6,1.7)})}function wq(e,t){const n=nt.bord+t;return{u:(e==="bleue"?n:nt.w-n)/nt.w,y:nt.r+Math.random()*nt.cote}}function Aq(e){if(nt.cote<=0||Math.random()>Ke.fumeeCote)return;const t=Math.random()<.5,n=wq(e,t?-at(1,3):at(1,4)),o=Math.round(at(50,95)),r=e==="bleue"?1:-1;fm({cote:e,u:n.u,y:n.y,vx:r*(t?-at(.02,.1):at(.05,.3)),vy:at(-.15,.15),vie:o,vieMax:o,r:at(.6,1.7),pale:t?1:Ke.dedans})}function Cq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,fl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ke.coudeTombe),r.a===0&&(r.e=0))}function kq(e){if(u.injecting)return null;const t=FI(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function Lq(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Cq(n,o,r,kq(n)),e)continue;o>0&&xq(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&vq(n),r&&o<0&&Mq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ke.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const _5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Eq={bleue:_5(Ri),rouge:_5(pu)};function ba(e,t){const[n,o,r]=um(Eq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let O5=null,wk=0,Xr=null,D1=!1;function Sq(){if(!Xr)return null;const e=Xr.y0-Xr.oy;return{yF:e,r:nt.r,haut:e+nt.r,bas:e+nt.r+nt.cote,xG:nt.bord-Xr.ox,xD:nt.w-nt.bord-Xr.ox}}let Xd=null;function Pq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;wk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Xr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return pq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ke.basLong,(t/2-m-f)/2))}),d}function Tq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Pq(e,t,n);if(e!==O5&&(O5=e,Xd=e.getContext("2d"),D1=!1),!Xd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,D1=!1),Xd.setTransform(r,0,0,r,0,0),{c:Xd,w:t,h:n,y0:o}}function U5(e,t,n,o){const r=La(t,fl(n)),s=r.x,i=o+r.y,a=fl(n),c=fl(Math.max(0,n-Ke.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=La(t,c+(a-c)*y/l),M=La(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=ba(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Br();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ba(t,1)),h.addColorStop(.45,ba(t,.55)),h.addColorStop(1,ba(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function B1(e){const t=u.coudes[e];return t.a>0&&t.e>Mk()}function Dq(){return!B1("bleue")&&!B1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function N5(e,t,n){const o=u.coudes[t],r=Mk();if(!B1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=mq(),c=cd(nt),l=(c.droit+c.arc+c.cote*Ke.fonduDepuis)/c.total,f=(w,A,C)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/C)),k=[];for(let P=0;P<=E;P++){const T=La(t,w+(A-w)*P/E);k.push({x:T.x,y:n+T.y})}return k},d=w=>{e.beginPath(),w.forEach((A,C)=>C===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=Br(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ke.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ba(t,s),e.lineWidth=Ke.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let w=0;w+1<x.length;w++){const A=l+(i-l)*(w+.5)/(x.length-1),C=1-gq(A),E=[x[w],x[w+1]];e.strokeStyle=g(o.a*C),e.lineWidth=Ke.coudeGomme,d(E),e.stroke(),e.strokeStyle=ba(t,s*C),e.lineWidth=Ke.coudeTrait,d(E),e.stroke()}}function Q5(e,t){if(!e)return;const n=B1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(nt.bord+nt.r-wk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function j5(){const e=Tq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");Q5(s,"bleue"),Q5(i,"rouge");const a=Dq()||ya();if(!(a&&!D1)&&(t.clearRect(0,0,n,o),D1=!a,!a)){N5(t,"bleue",r),N5(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ke.grainAlpha*(c.pale??1);t.fillStyle=ba(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&U5(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&U5(t,"rouge",u.nueeRougeC,r),Xr&&hq(t,Xr.ox,Xr.oy),Yx(t)}}function Bq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Zg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[w,A]=e[b+1],[C,E]=ld(M,x,w,A,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(x-i)<Math.abs(A-i))&&(g=b)}const y=(b,M)=>{const x=[b];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const C=e[w],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),w===g)break;w=(w+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function dm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function ey(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function lf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function ld(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function L2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let w=g;w<=y;w++)c[x*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Rq=[];function Ak(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Rq}function E0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Fq(e,t,n){const o=e/2,r=t/2;let s=t*Wt.hauteur/2,i=s*Wt.rapport;i>e*Wt.largeur/2&&(i=e*Wt.largeur/2,s=i/Wt.rapport);const a=[];for(let p=2;p<=Wt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Wt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function $q(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Iq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function G5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const z5=(e,t)=>(e+1048576)*2097152+(t+1048576);function qq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function _q(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Wt.desordre)*t,i+(y+.5+(n()-.5)*Wt.desordre)*t])}const d=Wt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const w=M-y+1,A=x-b+1,C=Array.from({length:w*A},()=>[]);f.forEach(([k,P],T)=>{C[(Math.floor(P/d)-b)*w+Math.floor(k/d)-y].push(T)});const E=[];return f.map((k,P)=>{let T=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const $=Math.floor(k[0]/d),F=Math.floor(k[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const O=$+I-y,U=F+B-b;if(O<0||U<0||O>=w||U>=A)continue;const J=C[U*w+O];for(const j of J){const Y=f[j];j!==P&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&E.push(j)}}E.sort((I,B)=>I-B);let R=G5(T,k);for(const I of E){const B=f[I];if(T.length<3||Math.hypot(B[0]-k[0],B[1]-k[1])<1e-6)continue;const O=B[0]-k[0],U=B[1]-k[1];O*O+U*U>4*R*(1+1e-9)+1e-6||([T,S]=Iq(T,S,k,B,I),R=G5(T,k))}return{x:k[0],y:k[1],poly:T,nb:S}})};let p=h();for(let y=0;y<Wt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?qq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let A=-1;A<=1;A++)for(let C=-1;C<=1;C++){const E=m.get(z5(M+A,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const w=[y,b];return m.set(z5(M,x),w),w};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,w)=>{const A=g(x);if(b.length&&b[b.length-1]===A){M[M.length-1]=y.nb[w];return}b.push(A),M.push(y.nb[w])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Oq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Ck(e,t){return Math.max(Wt.passage*e,2*t+1+2*Wt.ploieMin)}const kk=e=>e/2-1,Kd=3;function V5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function Uq(e,t,n,o,r,s,i,a=Wt.voronoi){const c=Fq(e,t,r),l=o==="voronoi"?_q(c,n*a,r):$q(c,e,t,n),f=l.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=Ck(o==="voronoi"?n*a:n,s),h=(z,N)=>{const K=l[z],Z=K.nb[N];return Z>=0&&!!f[Z]&&Oq(K,N)>=d},p=(z,N)=>{const K=l[z].nb[N];return K<0||!f[K]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((z,N)=>{if(!f[N]||m[N]>=0)return;const K=g.length;let Z=0;m[N]=K;for(const ie=[N];ie.length;Z++){const he=ie.pop();l[he].nb.forEach((Me,Ue)=>{h(he,Ue)&&m[Me]<0&&(m[Me]=K,ie.push(Me))})}g.push(Z)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,w=1/0,A=[[0,0],[0,0]],C=0;if(l.forEach((z,N)=>{if(!f[N]||m[N]!==y)return;const K=z.poly.length,Z=ie=>{const[he,Me]=z.poly[ie],[Ue,kt]=z.poly[(ie+1)%K];return p(N,ie)&&Me-kt>=Math.abs(Ue-he)&&Me>kt};for(let ie=0;ie<K;ie++){if(!Z(ie)||Z((ie-1+K)%K))continue;let he=ie;for(;Z((he+1)%K)&&(he+1)%K!==ie;)he=(he+1)%K;const Me=z.poly[ie],Ue=z.poly[(he+1)%K],kt=Me[1]-Ue[1],ke=kk(n);if(ke<i+2||kt<2*ke+2||Math.abs(Ue[0]-Me[0])>.6*kt)continue;const pe=Math.min(Math.max(z.y,Ue[1]+ke+1),Me[1]-ke-1),Le=(Me[0]+Ue[0])/2+Math.abs(pe-t/2)*3;if(Le>=w)continue;const je=ar=>[Me[0]+(Ue[0]-Me[0])*(Me[1]-ar)/kt,ar],Mn=je(pe-ke),Kt=je(pe+ke),Or=Math.max(Mn[0],Kt[0])+ke+1;S(z.poly,Or,Mn[1],Kt[1])&&T(N,ie,he,Math.min(Mn[0],Kt[0])-.5,pe-ke-Kd,pe+ke+Kd)&&(w=Le,b=N,M=ie,x=he,A=[Mn,Kt],C=Or)}}),b<0)return null;{const z=l[b],N=z.poly.length;if(x!==M){const K=[];for(let he=0;he<N;he++)(M<=x?he>M&&he<=x:he>M||he<=x)||K.push(he);const Z=K.map(he=>z.poly[he]),ie=K.map(he=>he===M?-1:z.nb[he]);M=K.indexOf(M),z.poly=Z,z.nb=ie}}const E=new Uint8Array(l.length);E[b]=1;for(const z=[b];z.length;){const N=z.pop();l[N].nb.forEach((Z,ie)=>{h(N,ie)&&!E[Z]&&(E[Z]=1,z.push(Z))})}l.forEach((z,N)=>{E[N]||(f[N]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((z,N)=>{f[N]&&(k[N]=P.length,P.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function T(z,N,K,Z,ie,he){for(let Me=0;Me<l.length;Me++){if(!f[Me]||m[Me]!==y)continue;const Ue=l[Me],kt=Ue.poly.length;for(let ke=0;ke<kt;ke++)if(!h(Me,ke)&&!(Me===z&&(N<=K?ke>=N&&ke<=K:ke>=N||ke<=K))&&V5(Ue.poly[ke],Ue.poly[(ke+1)%kt],Z,ie,he))return!1}return!0}function S(z,N,K,Z){return[K+s,(K+Z)/2,Z-s].every(ie=>lf(z,N,ie)&&Qq(z,N,ie)>=s)}const $=[];l.forEach((z,N)=>{if(!f[N])return;const K=k[N];P[K].nb=z.nb.map((Z,ie)=>h(N,ie)?k[Z]:(Z>=0&&f[Z]&&Z>N&&$.push({base:[z.poly[ie],z.poly[(ie+1)%z.poly.length]],cases:[K,k[Z]]}),-1))});const F=[],R=l[b],I=R.poly[M],B=R.poly[(M+1)%R.poly.length];l.forEach((z,N)=>{f[N]&&z.poly.forEach((K,Z)=>{!p(N,Z)||N===b&&Z===M||F.push({a:K,b:z.poly[(Z+1)%z.poly.length],i:k[N],pris:!1})})});const O=(z,N)=>Math.abs(z[0]-N[0])<.01&&Math.abs(z[1]-N[1])<.01,U=[I,B];let J=B,j=[B[0]-I[0],B[1]-I[1]];for(let z=0;z<=F.length&&!O(J,I);z++){let N=null,K=1/0;for(const Z of F){if(Z.pris||!O(Z.a,J))continue;const ie=[Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]],he=Math.atan2(j[0]*ie[1]-j[1]*ie[0],j[0]*ie[0]+j[1]*ie[1]);he<K&&(K=he,N=Z)}if(!N)return null;N.pris=!0,U.push(N.b),J=N.b,j=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(J,I))return null;U[U.length-1]=I;for(const z of F)z.pris||$.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:X}=Zg(U,A),ve=[Y,X].map(z=>{const[N,K,Z]=z,ie=Math.hypot(K[0]-N[0],K[1]-N[1])<Wt.recolle,[he,Me]=ie?[K,Z]:[N,K];return Me&&Me[0]-he[0]<-.5*Math.abs(Me[1]-he[1])?null:he});if(!ve[0]||!ve[1]||(A=[ve[0],ve[1]],!S(R.poly,C,A[0][1],A[1][1])))return null;{const z=Math.min(A[0][0],A[1][0])-.5,N=A[0][1]-Kd,K=A[1][1]+Kd;for(let Z=1;Z<U.length;Z++)if(V5(U[Z-1],U[Z],z,N,K))return null}return{cases:P,cote:n,entree:k[b],contour:jq(U,r),bouche:A,xEntree:C,fixes:$,grille:null,creusage:{suite:Wt.suite,porte:Wt.porte}}}function Nq(e,t,n,o,r,s){const i=n,a=kk(n);if(a<r+2)return null;const c=Ck(n,o),l=Math.min(t*Xi.hauteur/2,e*Xi.largeur/2),f=Math.max(2,Math.floor(l/i-Xi.coeur)),d=B=>(Xi.coeur+B-1)*i,h=[1,Xi.premier];for(let B=2;B<=f;B++){const O=h[B-1],U=2*Math.PI*(d(B)+i/2)/O,J=2*d(B)*Math.sin(Math.PI/(2*O));h.push(U>Xi.dedouble*i&&J>=c?O*2:O)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,O)=>{const U=h[B];return p[B]+(O%U+U)%U},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,w=Math.PI-x/2,A=B=>w+(B%m+m)%m*x,C=(B,O)=>{const U=A(O);return[b+B*Math.cos(U),M+B*Math.sin(U)]},E=(B,O)=>[b+B*Math.cos(O),M+B*Math.sin(O)],k=(B,O,U)=>{const J=Math.max(2,Math.ceil((U-O)*x*B/4)),j=A(O),Y=[C(B,O)];for(let X=1;X<J;X++)Y.push(E(B,j+(U-O)*x*X/J));return Y.push(C(B,U)),Y},P=d(f+1),T=Math.asin(a/P),S=E(P,Math.PI-T),$=E(P,Math.PI+T),F=()=>{const B=Math.max(1,Math.ceil((x/2-T)*P/4)),O=A(0),U=A(1),J=[C(P,0)];for(let j=1;j<B;j++)J.push(E(P,O+(Math.PI-T-O)*j/B));J.push(S,$);for(let j=1;j<B;j++)J.push(E(P,Math.PI+T+(U-Math.PI-T)*j/B));return J.push(C(P,1)),J},R=[];{const B=d(1),O=y(1),U=Array.from({length:Xi.premier},(J,j)=>k(B,j*O,(j+1)*O));R.push({x:b,y:M,poly:U.map(J=>J[0]),nb:U.map((J,j)=>g(1,j)),arcs:U,fin:U.flatMap(J=>J.slice(0,-1))})}for(let B=1;B<=f;B++){const O=h[B],U=y(B),J=d(B),j=d(B+1);for(let Y=0;Y<O;Y++){const X=Y*U,ve=X+U,z=[],N=[],K=[];if(B===f){const Ue=B===f&&Y===0?F():k(j,X,ve);z.push(Ue[0]),N.push(-1),K.push(Ue)}else{const Ue=h[B+1]/O,kt=y(B+1);for(let ke=0;ke<Ue;ke++){const pe=k(j,X+ke*kt,X+(ke+1)*kt);z.push(pe[0]),N.push(g(B+1,Y*Ue+ke)),K.push(pe)}}z.push(C(j,ve)),N.push(g(B,Y+1)),K.push(null),z.push(C(J,ve)),N.push(B===1?0:g(B-1,Math.floor(Y*h[B-1]/O))),K.push(k(J,X,ve).reverse()),z.push(C(J,X)),N.push(g(B,Y-1)),K.push(null);const Z=[];z.forEach((Ue,kt)=>{const ke=K[kt];ke?Z.push(...ke.slice(0,-1)):Z.push(Ue)});const ie=A(X)+U*x/2,[he,Me]=E((J+j)/2,ie);R.push({x:he,y:Me,poly:z,nb:N,arcs:K,fin:Z})}}const I=[];for(let B=0;B<m;B++){const O=R[g(f,B)].arcs?.[0];I.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:R,cote:n,entree:g(f,0),contour:I,bouche:[$,S],xEntree:Math.max($[0],S[0])+a+1,fixes:[],grille:null}}function Qq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=ld(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function jq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Gq(){const e=Sq();if(e)return e;const t=u.width,n=u.height,o=Ke.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ve,xD:t+Ve}}let R1=0;const ty=(e,t,n)=>e+(t-e)*n,zq=(e,t,n)=>{const o=V((n-e)/(t-e),0,1);return o*o*(3-2*o)},vt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],$l=e=>e.cote==="bleue"?-1:1;function Vq(e){const t=V(e,0,1);return V(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Jq(e){let t=Il(e);const n=ov(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=rv(t,n),o++;return Math.max(1,o)}function ev(e){if(e.cote==="bleue")return e.bord0+u.dlXG+Ve;const t=u.dlLab,n=u.width+Ve;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Ga(e,t,n){if(t<e.arc){const o=-Math.PI/2+$l(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Gc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Wq(e,t){return zq(e.necrose,e.cede,t)}function Lk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:Wq(e,n)*(1-t/Ee.jonction*.6)}function Hq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=u.dlFilD,l=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Ee.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ga(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=V(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(vt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function Yq(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=Jq(e),u.dlRetrait={bleue:!1,rouge:!1},R1=u.dlS,te())return;const t=Gq();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(Hq(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function Xq(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function hm(e){u.dlGrains.length<Ee.grains&&u.dlGrains.push(e)}function J5(e,t,n){hm({k:"fibre",cote:e.cote,x:t-$l(e),y:n,vx:-$l(e)*vt(15,65)/60,vy:vt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Ek(e,t,n,o,r){const s=Math.round(vt(30,42));hm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:vt(.6,1.3)})}function ny(e,t,n,o){hm({k:"cendre",cote:e.cote,x:t,y:n,vx:vt(o?-30:-18,o?30:18)/60,vy:(vt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:vt(.45,1)})}function Kq(e,t,n,o){const r=Math.round(vt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;hm({k:"cendre",cote:e.cote,x:t,y:n,vx:vt(-6,6)/60,vy:(vt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:vt(.5,1.1),tient:r,suit:o})}function oy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Sk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?$l(e):-$l(e);s.px=s.x-a*Ee.fouet*i*n}}function Sk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+vt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function Zq(e,t,n){const o=u.height,r=u.dlS,s=ev(e),i=t.xPente-dd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*V(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=V((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:ty(ud(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:ty(fd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,V(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,V(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&Sk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,oy(e,n))}function e_(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(vt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(vt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+ty(Ee.defaitMin,Ee.defaitMax,V(i,0,1))*vt(.85,1)}}function t_(e,t){const n=u.dlS,o=u.dlXG,r=u.width+Ve,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-dd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[ud,fd]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function n_(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function o_(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=R1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+Ve;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&lf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of t_(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(n_([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Kq(e,y+vt(-1.2,1.2),b+vt(-1.2,1.2),a):ny(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=vt(10,50)/60;Ek(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function r_(e,t,n){const o=e.pts.length-1,r=$l(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Gc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,C]=h.ph;g+=Ee.tord*(Math.sin(7.3*l+w)+.7*Math.sin(12.9*l+A)),y+=Ee.tordY*Math.sin(9.1*l+C)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*Lk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Gc(e,h,t)?[p.x,p.y]=Ga(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Gc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Gc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function s_(e,t,n){const o=ev(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Vq(t/Math.max(1,Ee.decolle*u.dlFilD)),e.sHaut>=e.long&&oy(e,t)):n?Zq(e,n,t):oy(e,t),e.lache<0)){const[s,i]=Ga(e,e.sHaut,o);if(e.sHaut>0&&J5(e,s,i),e.sBas<e.long){const[a,c]=Ga(e,e.sBas,o);J5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&e_(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(r_(e,t,o),e.cote==="rouge"&&n&&o_(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Ee.jonction));Ek(e,s.x,s.y,vt(-18,18)/60,vt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&ny(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)ny(e,c,l,!0)}}function i_(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function a_(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)s_(r,e,t);u.dlFils=u.dlFils.filter(r=>!i_(r,e));const n=u.dlS-R1;R1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const pm=6,Pk=Math.PI/6,W5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Th(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function H5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Y5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Tk(e,t,n,o,r){const s=H5(e,t,n),i=H5(e,t,o),a=Y5(e,t,n),c=Y5(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const w=x/b,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function tv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const c_=Math.PI/9;function F1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=tv(e[a-n],e[a],e[a+n]),s>c_))break}return r}function X5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=tv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Th(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(F1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(F1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...Tk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function K5(e,t,n=pm){const o=Th(e),r=Th(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,F1(a,c,-1,l),F1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Th(a),h=Tk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const Z5=()=>!1;function l_(e,t=pm,n=!1,o=Pk,r=Z5,s=Z5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!W5(c,a))&&i.push(a)}if(n){for(;i.length>2&&W5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return X5([d,...h,d],t,o,r,s)}return i.length<3?i:X5(i,t,o,r,s)}const u_=.12,e4=.14;function t4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function Dk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function f_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function d_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=f_(Dk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-e4,Math.min(e4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*u_}}}const Ve=.75,tr=e=>{const t=V(e,0,1);return t*t*(3-2*t)};function za(){return oe.boule+.75}function h_(e){return Math.max(0,(e-2*za()-1)/2)}function p_(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ve,xPente:Math.min(l-n,Math.max(n,e*oe.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function n4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=E0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ve,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const m_=["rectangle","grille","voronoi","rond"];function g_(e,t=Ie){const n=m_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*y_(e,t,n,o,r){if(o==="rond"){const i=Nq(e,t,n,za(),De,r);if(i)return{plan:n4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Uq(e,t,n,o,r,za(),De);if(a)return{plan:n4(e,t,a),forme:a};yield}const s=p_(e,t,n);return{plan:s,forme:Bq(s)}}let Bk=null;function iae(e){Bk=e}function ud(e,t,n){return n>=e.xBouche?null:Rk(e,n,t/2-e.demi,e.milieu-e.g)}function fd(e,t,n){return n>=e.xBouche?null:Rk(e,n,t/2+e.demi,e.milieu+e.g)}function dd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function Rk(e,t,n,o){const r=dd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const dl=e=>1<<e;function nv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function o4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of nv(e,s))e.ouvert[s]&dl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Va(e,t){const n=e.cases[t];return[n.x,n.y]}function b_(e,t){return nv(e,t).filter(([,n])=>e.ouvert[t]&dl(n)).length}function x_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],T=nv(e,P).filter(([F])=>!l[F]);if(!T.length){f.splice(k,1);continue}const[S,$]=T[Math.floor(t()*T.length)];c[P]=c[P]|dl($),c[S]=c[S]|dl(s[S].nb.indexOf(P)),l[S]=1,f.push(S)}const d=o4({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&b_({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=o4({cases:s,ouvert:c},p),g=ey(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=E0(g),w={x0:y,y0:b,x1:M,y1:x},A=Zg(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((T,S)=>{if(!(c[P]&dl(S)))return;const $=k.poly[(S+1)%k.poly.length];C=Math.min(C,Math.hypot($[0]-T[0],$[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:h_(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:L2(s.map(k=>E0(k.fin??k.poly)),w,e.cote,0),seauxMurs:L2([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=A_(E,e.fixes,t),E.joints=v_(E.murs,g),e.grille||(E.contour=w_(e.contour,E.joints),E.enroule=Zg(ey(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=L2(E.murs.map(k=>E0(k.base)),w,e.cote,2*za()+E.ploie),E}function v_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=ld(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function M_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function Fk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function w_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function A_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=Va(e,e.entree),[d,h]=Va(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[w,A]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(w-l,A-f)?b:[...b].reverse(),[k,P]=E[0],[T,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(T-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&dl(M))return;const x=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[x,w];m(y,b,x[0]<w[0]||x[0]===w[0]&&x[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Ja(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=P=>{const T=Math.pow(Math.sin(Math.PI*P),1.3),S=Math.sin(Math.PI*P+o*.03+t*6);return r*n*T*(.8*x+.2*S)},A=[];if(e.length===2){for(let P=0;P<=s;P++){const T=P/s,S=w(T);A.push([i+f*T+p*S,a+d*T+m*S])}return A}const C=[0];for(let P=1;P<e.length;P++){const[T,S]=e[P-1],[$,F]=e[P];C.push(C[P-1]+Math.hypot($-T,F-S))}const E=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const T=P/s,S=T*E;for(;k<e.length-1&&C[k]<S;)k++;const[$,F]=e[k-1],[R,I]=e[k],B=Math.hypot(R-$,I-F)||1,O=P===s?1:(S-C[k-1])/B,U=w(T);A.push([$+(R-$)*O-(I-F)/B*U,F+(I-F)*O+(R-$)/B*U])}return A}function hd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(V((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function $k(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=V(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function r4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=$k(e,t,s,i,a,c);l&&o(l)}}function Ik(e){return Math.ceil(dm(e)/4)}function C_(e,t,n,o,r){const s=za(),i=e.ploie,a=Ak(e.seauxMurs,t.x,t.y);for(const c of e.contour)r4(t,s,Ja(c.base,c.graine,n,o,i,Ik(c.base)),r);for(const c of a){const l=e.murs[c];r4(t,s,Ja(l.base,l.graine,n,o,i),r)}k_(e,t,s)}function k_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=ld(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=lf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function L_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,C_(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*l,i.vy-=(1+oe.rebond)*d*f)});return i}function Ea(e){return e.cote*.42}function E_(e,t,n){const[o,r]=Va(e,e.sortie);return Math.hypot(t-o,n-r)<Ea(e)}function $1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>Ja(l.base,l.graine,t,n,o,Ik(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(Fk(e,g[0],g[1])||tv(p[p.length-2],g,m[1])<=Pk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=K5(s[f],s[l]);continue}const[y,b]=K5(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function qk(e,t,n){return ey($1(e,t,n),e.contour.map(o=>o.rebours))}function _k(e,t,n){const o=oe.sortie,r=Ea(e);if(n<o.effaceFin){const[a,c]=Va(e,e.sortie),l=V((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=V((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*tr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=V((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=V((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=V((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function mm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return S_(h)}function S_(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function P_(e,t,n){return t+n>=e.xGoulot}function T_(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return tr(Math.min(1,e/oe.paniqueMonte))}return 0}function D_(e){return e.xEntree-za()+.5}function Ok(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=ud(e,t,f+m),y=fd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=V(s,d+i,Math.max(d+i,h-i));return[l,p]}function ov(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function rv(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function pd(e){const t=1-u.dlS/Il(e);return V((t-.45)/.5,0,1)}function Uk(e,t){return tr((e-.1-.6*t)/.3)}function B_(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,hn=null,ac(),cm()}let hn=null;function R_(){const e=u.width,t=u.height;if(hn&&(hn.W!==e||hn.H!==t)&&(hn=null),!hn){const n=c1("formeDedale"),o=Bk??g_(u.dlForme,n),r=c1("dedale");hn={W:e,H:t,forme:o,rng:r,essais:y_(e,t,Nk(oe.cases),o,r),trace:null}}if(!hn.trace){const n=hn.essais.next();return n.done&&(hn.trace=n.value),!1}return!0}function Nk(e){return e[Math.min(u.dlCompte,e.length-1)]}function F_(){const e=R_(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<oe.blanc||!e||!hn?.trace)return;const{plan:o,forme:r}=hn.trace;u.dlForme=hn.forme,u.dlPlan=o,u.dlLab=x_(r,hn.rng),hn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Il(o),u.dlXG=-Ve,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(Nk(oe.chrono)*60),u.dlChrono=u.dlChronoMax,Yq(o)}function Il(e){return u.width+Ve-e.xPente+dd(e)+10}function md(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,Xq(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,Zf(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=d8,u.invulnTimer=90)}function $_(e){(u.dlBoule>0||I_(u.dlS,ov(Il(e),u.currentSpeed))<=oe.mue+oe.roulade||P_(e,u.birdX-u.dlS,De))&&Qk()}function I_(e,t){let n=0;for(;e>0&&n<1e4;)e=rv(e,t),n++;return n}function Qk(){const e=u.dlBoule+1/oe.mue;u.dlBoule=e>1-1e-9?1:e}function q_(){return De+(za()-De)*u.dlBoule}function __(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:ud(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:fd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function O_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const l=Math.hypot(c.vx,c.vy);l>oe.vMax&&(c.vx*=oe.vMax/l,c.vy*=oe.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,w]of __(e,t,n,o,c.x,a)){const A=$k(c,a,b,M,x,w);A&&f(A)}const[h,p]=Ok(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function U_(e,t,n,o){const r=u.birdX,s=u.birdY;$_(e);const i=q_();if(u.dlBoule>0){const a=o>1?1/o:1,c=O_(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=mm(u.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=bi*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=Ok(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function N_(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Tx(u)&&(u.dlTimer--,u.dlTimer<=0&&B_());return}if(u.dlPeurT++,u.dlPhase==="calme"){F_();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){md(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=rv(u.dlS,ov(Il(o),u.currentSpeed));const i=1-u.dlS/Il(o);u.dlXG=-Ve+(D_(o)+Ve)*i,U_(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/oe.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){Qk(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=L_(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,hd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=mm(u.dlRot,l.x-a,l.y-c,oe.boule),E_(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*oe.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=Va(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-tr((s/oe.porte-.05)/.4),s>=oe.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,z_(r));return}if(u.dlPhase==="teleporte"){V_(r,s);return}Q_(s)}function Q_(e){const t=mr;if(e===t.detache&&(pC()||(u.lives--,u.lives>0&&u.coups++),zF(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){sv(e),e>=t.finPartie&&(u.lives=0,$i(),md(!1),cc.onDeath());return}e>=t.detache&&!te()&&u.porteur?j_(e):G_(e)}function j_(e){const t=mr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)xC(n,o,r);if(e<t.accroche){sv(e);return}const[s,i]=NF(n,o,r);e>t.accroche&&(u.dlRot=mm(u.dlRot,s-u.birdX,i-u.birdY,oe.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+oe.boule*3?0:1,e>=ai.mue&&(u.dlBoule=Math.max(0,1-(e-ai.mue)/t.formation)),e>=ai.mueFin&&(u.lookX=0,u.lookY=-1),e>=ai.vol&&md(!0)}function G_(e){const t=mr.repli;if(e<t.remonte){sv(e);return}u.dlEchelle=1,em(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&md(!0)}function sv(e){e<=oe.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+oe.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function z_(e){const t=hd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...$1(e,t,n).map((r,s)=>t4(r,e.contour[s].chute)),...e.murs.map(r=>t4(Ja(r.base,r.graine,t,n,o,10),r.graine))]}function V_(e,t){const n=oe.sortie,o=_k(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ve+.5}:null;for(const a of u.dlDebris)d_(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Ea(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=V((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=mm(u.dlRot,c-u.birdX,0,oe.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-V(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&md(!0)}const gm=-1,jk=-2,s4=new WeakMap;function Ii(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function J_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Zd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function W_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=ld(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function H_(e,t){const n=t[0],o=t[t.length-1],r=J_(t);for(const a of Ak(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(Zd(l,n)&&Zd(f,o)||Zd(l,o)&&Zd(f,n))return a}let s=jk,i=.05;return e.contour.forEach((a,c)=>{const l=W_(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function Y_(e,t){const n=dm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Gk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ii(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function zk(e,t,n,o){const r=Gk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Vk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Jk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function i4(e,t,n){const o=Ii(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const X_=.7;function a4(e,t,n){const o=Ii(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>X_*Math.abs(i-r)}function gd(e){const t=s4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(dm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?gm:H_(e,Ii(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[w,A]=p[(x+1)%p.length];m+=b*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=E0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=zk(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:Y_(Ii(l,h[1].k),1.5),yc:h[1].y})}),s4.set(e,a),a}function yd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-oe.effondre):0}function c4(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return pd(e)>0;case"jeu":case"porte":return!0;case"effondre":return yd()===0;default:return!1}}function ym(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return tr(pd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-tr(yd()/(bn.retombee*60));default:return 0}}function K_(){const e=u.dlLab,t=ym();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=gd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||lf(l,f-n,d)||lf(l,f-n,d-h))}}const eh=0,ry=1,Zu=2,hl=3,lr=bn.gouttes*2,Z_=169,l4=1.2,eO=.035;function Wk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Hk=(()=>{const e=Wk(53);return Array.from({length:lr},()=>({l:4+e()*5,v:e()}))})();function tO(){return{lab:null,alea:Wk(4321),x:new Float32Array(lr),y:new Float32Array(lr),al:new Float32Array(lr),mode:new Uint8Array(lr).fill(hl),dir:new Int8Array(lr),cible:new Float32Array(lr),ici:new Int16Array(lr),bord:new Int16Array(lr)}}function Yk(e){return Math.min(lr,Math.round(bn.gouttes*e.cases.length/Z_))}function Xk(e,t,n,o){return Ja(e.base,e.graine,t,n,o,e.n)}function Kk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Xk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const w=b+(x-b)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:Vk(h,t)}function Zk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(i4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==gm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return i4(f,p,d)?{i:l,k:p,passe:!0}:null}function nO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(a4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=Zk(e,t,y.i,y.k,g);if(!x)return null;const w=e.cases[x.i];if(a4(w,x.k,g))return null;x.passe&&b++;const A=t.bords[x.i]?.[x.k];if(A===gm)return{d:b,ligne:Ii(w,x.k)};if(A===jk)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=oO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const u4=1.5;function oO(e,t){const[n,o]=Jk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-u4){a=d;continue}a=f===h?l:l+(d-l)*(i-u4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function f4(e){e.lab=null,e.mode.fill(hl),e.al.fill(0)}function rO(e){const t=u.dlLab;if(!t){e.lab&&f4(e);return}e.lab!==t&&(f4(e),e.lab=t);const n=ym(),o=yd()>0,r=gd(t),{cases:s}=t,i=Yk(t),a=hd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>Kk(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Hk[p].v*.8)*bn.chute;if(m===hl){if(n<=0||o||e.alea()>eO)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],w=r.droite[M]-x,A=Math.min(3,w/4),C=x+A+e.alea()*(w-2*A),E=Gk(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=eh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?hl:eh;continue}if(m===eh){const M=e.x[p];let x=e.y[p]+y;const w=zk(s[b],M,e.y[p],f)?.[1];if(!w)e.mode[p]=Zu;else{const A=r.bords[b]?.[w.k];if(A>=0){const C=h(A,M,w.y)-l4;if(x>=C){x=C;const E=nO(t,r,b,w.k,e.alea);E?(e.mode[p]=ry,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=Zu}}else x>=w.y&&(A===gm?e.ici[p]=s[b].nb[w.k]:e.mode[p]=Zu)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===ry){const M=e.dir[p],x=e.x[p]+M*bn.glisse;let w=b,A=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,P]=Jk(Ii(s[w],A));if(M<0?x>=k:x<P)break;const T=Zk(t,r,w,A,M);if(!T){C=!0;break}w=T.i,A=T.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=x,C)e.mode[p]=Zu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,x,Vk(Ii(s[w],A),x))-l4);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=eh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=hl)}}}function sO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?pd(e):1,s:t?u.dlS:0,tau:yd(),mol:hd(),q:u.dlJeuT,reduit:te()}}const d4=14;function iO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*dm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function aO(e,t){const n=gd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Uk(t.f,a.rang);d>.001&&i.push(iO(a.base,d));continue}const c=Xk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=d4*(1-Math.exp(-l/d4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const eL=5;function cO(e,t,n,o){const r=gd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:Kk(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+bn.respire*.35*Math.sin(n*.021+i*1.7),p=bn.brumeHaut*e.cote*h*(1-o/eL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function lO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[qk(e,t.mol,t.q)]}const wn=16,E2=8,S2=4;let Gr=null;function uO(e,t){if(!Gr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Gr={c:n,x:o}}return(Gr.c.width!==e||Gr.c.height!==t)&&(Gr.c.width=e,Gr.c.height=t),Gr.x}function Iu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function fO(e,t){const n=u.dlLab,o=u.dlPlan,r=ym();if(!n||!o||r<=.001)return;const s=gd(n),i=sO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?qk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:lO(n,i))Iu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?tr(c/(bn.retombee*60)):0,M=l?1:1+(bn.resserre-1)*(1-r),x=bn.portee*n.cote*(a?M:1)*(1+1.2*b),w=a?.35+.65*r:1-b,A=2/bn.flou,C=Math.ceil((h+2*wn)*A),E=Math.ceil((p+2*wn)*A),k=uO(C,E);if(!k||!Gr)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(A,0,0,A,(wn-f)*A,(wn-d)*A);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),Iu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:T,debout:S}=aO(n,i);for(let F=0;F<E2;F++){const R=(F+1)*x/E2;k.globalAlpha=.04+.42*(1-F/E2),k.lineWidth=R,Iu(k,T,0,R/2),k.stroke()}for(let F=0;F<S2;F++){const R=(F+1)*x*.5/S2;k.globalAlpha=(.06+.5*(1-F/S2))*bn.debout,k.lineWidth=R,Iu(k,S,-R/2,0),k.stroke()}for(let F=0;F<eL;F++)k.globalAlpha=bn.brume*.24*(a?r:1),Iu(k,cO(n,i,t.image,F)),k.fill();P&&k.restore();const $=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,R)=>$.addColorStop(R/Math.max(1,t.teintes.length-1),F)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=$,k.fillRect(f-wn,d-wn,h+2*wn,p+2*wn),e.globalAlpha=w,e.drawImage(Gr.c,0,0,(h+2*wn)*A,(p+2*wn)*A,m+f-wn+i.s,g+d-wn,h+2*wn,p+2*wn),e.globalAlpha=1}function dO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=yd()>0?1:ym();if(a<=0)return;const c=Yk(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===hl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=Hk[p].l;e.moveTo(g,y),t.mode[p]===ry?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===Zu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(bn.encreGouttes*a*d/f),e.stroke())}}const P2=2026,hO=7e3,pO=2200,th=1500,h4=10,pl=.4,mO=2,gO=8e6;function yO(e,t,n){return n*pl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function bO(e,t,n){const o=e*2*t*(1+2*pl),r=Math.min(mO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(gO/o)):r}function*xO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*pl),i=bO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=zo(P2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=$e.fond,c.fillRect(0,0,r,s);const d=(b,M,x,w,A)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${w},${A})`),k.addColorStop(1,`rgba(${w},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>yO(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?$e.nebuleuses[0]:$e.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?$e.lueurs[0]:$e.lueurs[1],.07),b%h4===h4-1&&(yield)}for(let b=0;b<hO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?$e.etoiles[0]:$e.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%th===th-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,$e.poussiere,.5)}yield;for(let b=0;b<pO;b++){c.fillStyle=`rgba(${$e.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%th===th-1&&(yield)}const p=r*.3,m=n*pl+n*.22,g=n*.07;vO(c,r,s,{x:p,y:m,r:g},zo(P2+1)),yield,MO(c,p,m,g,i,zo(P2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*pl,densite:i}:null}function vO(e,t,n,o,r){const s=$e.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?$e.etoiles[0]:$e.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function MO(e,t,n,o,r,s){const i=$e.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=$e.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=$e.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[w,A,C]of i.mers){const E=h.createRadialGradient(w*o,A*o,0,w*o,A*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((w-C)*o,(A-C)*o,2*C*o,2*C*o)}for(let w=0;w<i.crateres;w++){const A=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(A)*C*o,k=Math.sin(A)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=w=>{const A=e.globalAlpha;e.globalAlpha=A*w,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=A};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let w=0;w<x;w++){const A=i.terminateur+i.flou*(w/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),A>=0?M.ellipse(0,0,Math.max(.001,A*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-A*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const zr=$e.filantes;function wO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/zr.periode),r=Math.max(0,zr.periode-zr.duree),s=o*zr.periode+de(8,o,0,0)*r,i=(e-s)/zr.duree;if(i<0||i>1)return null;const a=de(8,o,1,0)<.5?-1:1,c=.25+de(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=zr.course*t,h=a>0?t*(.08+de(8,o,3,0)*.55):t*(.37+de(8,o,3,0)*.55),p=n*(.06+de(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=zr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function AO(e,t,n,o,r,s){const i=wO(t,r,s);if(!i||i.eclat<=.01)return;const a=$e.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=zr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=zr.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const sy=375,CO=(e,t,n)=>e+(t-e)*n,kO=(e,t)=>(e%t+t)%t,I1=4;function tL(){return{debut:Je,fin:Cr()}}const LO=Array.from({length:I1},tL);function iv(e){return LO[e]??tL()}function EO(e,t){const{debut:n,fin:o}=iv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function SO(e,t){return t>=iv(e).fin}function nL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function PO(e,t,n,o,r){return r.vit[e]*(n.d0+nL(o,t))/n.s0}function TO(e,t,n){const o=e.cretes[t],r=kO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return CO(o[s],o[s+1],r-s)}function DO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function _r(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function ml(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function oL(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+q.profondeur,f=N8({avance:e}),d=Cg(c,f),h=p1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-q.entree,g=M=>vo.courbe*(Cg(c,m(M))-d),y=M=>vo.courbe*(p1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(q.proche,l),d=Math.min(q.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function av(e,t){const n=N8(e),o=-(Cg(e.table,n)/(Math.PI/2)*t.w*vo.glisse),r=p1(e.table,n)/(Math.PI/4)*t.h*vo.leve*vo.glisse,s=pl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function cv(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=gR(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function BO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ht=(e,t)=>`rgba(${e.join(",")},${t})`,p4=4,m4=.03,qu=3,RO=.012,e0=(e,t)=>(e%t+t)%t,ws=10.5,lv=.4,rL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],uv=rL(W),ua=rL(Ze),FO=uv.map((e,t)=>Math.round(e+(ua[t]-e)*.42)),$O=uv.map((e,t)=>Math.round(e+(ua[t]-e)*.21));function fv(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-tn.ecrase,1+tn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,ht(FO,.85*tn.volume)),l.addColorStop(.45,ht($O,.5*tn.volume)),l.addColorStop(1,ht(uv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?RB(r.balle,r.w,_*tn.flou*y):r.balle,M=tn.couture.force*(y?.4:1)/(f>1?1.25:1);$B(b,o).forEach((x,w)=>{if(x.length){e.lineWidth=tn.couture.large*o*[.55,.8,1][w],e.strokeStyle=ht(ua,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<x.length;A+=4)e.moveTo(x[A],x[A+1]),e.lineTo(x[A+2],x[A+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,ht(q.sombre,0)),l.addColorStop(1,ht(q.sombre,.85*tn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,ht(q.lumiere,.55*tn.verre)),l.addColorStop(1,ht(q.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,ht(ua,.35*tn.reflet)),l.addColorStop(1,ht(ua,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,ht(ua,.9*tn.reflet)),l.addColorStop(1,ht(ua,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=lv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function IO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=vx(e.roulis),s=U8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=tn.cahots*t*Math.sin(Math.PI*i),c=tn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function qO(e,t,n){return new DOMMatrix().translateSelf(t.x+e0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function _O(){return q.voile*q.paroi.voile}function iy(e,t,n,o){const r=te(),s=wx(t.sortie,r).verre,i=S8(t),a=Array.from({length:q.paroi.lignes.n},(R,I)=>qB(t.eclat,t.sortie,I,i,r)),c=Math.max(s,...a);if(c<=0)return;const l=s/c,f=a.map(R=>R/c),d=f.every(R=>R===f[0]),h=t,p=_r(n),{cx:m,cy:g,f:y}=p,b=q.cases,M=q.longueur,x=Math.PI*2/b,w=o?.rogne??n,A=q.paroi,C=A.lignes;e.save(),e.globalAlpha*=c,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const E=(R,I,B,O=1)=>m+y*(O*Math.cos(R)+B)/I,k=(R,I,B,O=1)=>g-y*(O*Math.sin(R)+B)/I,P=[],T=oL(h.avance,h);for(const R of T){const{k:I,z0:B,z1:O,fondu:U}=R;if(o&&y/O>o.rayonMax)continue;const[J,j]=ml(R,B),[Y,X]=ml(R,O),ve=vi(h,I),z=vi(h,I-1),N=pe=>!!ve&&ve.trous[e0(pe,b)]===1,K=pe=>!!z&&z.trous[e0(pe,b)]===1,Z=pe=>{const Le=pe*x+h.tour,je=Le+x;e.moveTo(E(Le,B,J),k(Le,B,j)),e.lineTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je,O,Y),k(je,O,X)),e.lineTo(E(Le,O,Y),k(Le,O,X)),e.closePath()};e.beginPath();for(let pe=0;pe<b;pe++)N(pe)||Z(pe);e.fillStyle=ht(q.verre,_O()*U*l),e.fill();const ie=Math.pow(Math.max(0,1-B/q.loin),C.fuite)*U;for(const pe of d?[-1]:f.map((Le,je)=>je)){const Le=f[Math.max(0,pe)];if(ie*Le<=.01)continue;const je=Kt=>{e.beginPath();for(let Or=0;Or<C.n;Or++){if(pe>=0&&Or!==pe)continue;const ar=h.tour+(Or+.5)*Math.PI*2/C.n+Kt;N(Math.floor(e0(ar-h.tour,Math.PI*2)/x))||(e.moveTo(E(ar,B,J),k(ar,B,j)),e.lineTo(E(ar,O,Y),k(ar,O,X)))}},Mn=Math.max(C.fine,Math.min(C.epaisse,C.largeur/B));je(0),e.lineWidth=Mn,e.strokeStyle=ht(q.clair,C.force*ie*Le),e.stroke(),je(C.filet.ecart),e.lineWidth=Math.max(C.fine*.7,Mn*C.filet.largeur),e.strokeStyle=ht(q.clair,C.filet.force*ie*Le),e.stroke()}const he=I*M-h.avance,Me=(B+O)/2;if(ve?.givre&&he>q.proche&&Me<q.givre){const pe=Math.min(1,(q.givre-Me)/2)*U*l,Le=1/he,je=1/(he+M),Mn=(R.xb-R.xa)/M,Kt=(R.yb-R.ya)/M,Or=R.xa-Mn*R.za,ar=R.ya-Kt*R.za,ku=(Pe,Eu)=>m+y*Mn+y*(Math.cos(Pe*x+h.tour)+Or)*(Le+(je-Le)*Eu),Lu=(Pe,Eu)=>g-y*Kt-y*(Math.sin(Pe*x+h.tour)+ar)*(Le+(je-Le)*Eu),{pointes:qn,cristaux:Ur}=ve.givre;e.beginPath();for(let Pe=0;Pe+5<qn.length;Pe+=6)e.moveTo(ku(qn[Pe],qn[Pe+1]),Lu(qn[Pe],qn[Pe+1])),e.lineTo(ku(qn[Pe+2],qn[Pe+3]),Lu(qn[Pe+2],qn[Pe+3])),e.lineTo(ku(qn[Pe+4],qn[Pe+5]),Lu(qn[Pe+4],qn[Pe+5])),e.closePath();e.fillStyle=ht(q.pointe,.18*pe),e.fill(),e.lineWidth=.8,e.strokeStyle=ht(q.pointeTrait,.6*pe),e.stroke(),e.beginPath();for(let Pe=0;Pe+3<Ur.length;Pe+=4)e.moveTo(ku(Ur[Pe],Ur[Pe+1]),Lu(Ur[Pe],Ur[Pe+1])),e.lineTo(ku(Ur[Pe+2],Ur[Pe+3]),Lu(Ur[Pe+2],Ur[Pe+3]));if(e.strokeStyle=ht(q.cristal,.85*pe),e.stroke(),Me>.5){const[Pe,Eu]=ml(R,Me);for(let Nd=0;Nd<b;Nd++)N(Nd)&&P.push([I,Nd,Me,Pe,Eu])}}const Ue=e0(I,A.joint)===0,kt=pe=>{e.beginPath();for(let Le=0;Le<b;Le++){const je=Le*x+h.tour;!pe&&N(Le)!==N(Le-1)&&(e.moveTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je,O,Y),k(je,O,X))),(pe?!(N(Le)&&K(Le)):N(Le)!==K(Le))&&(e.moveTo(E(je,B,J),k(je,B,j)),e.lineTo(E(je+x,B,J),k(je+x,B,j)))}},ke=Math.max(.3,Math.min(2.4,1.4/B));for(const pe of Ue?[!1,!0]:[!1]){const Le=pe?A.jointForce:1;kt(pe),e.lineWidth=(pe?ke*.6:ke)+1.4,e.strokeStyle=ht(q.clair,q.lisere*Le*U*l),e.stroke(),e.lineWidth=pe?ke*.6:ke,e.strokeStyle=ht(q.sombre,.95*Le*U*l),e.stroke()}}if(P.length&&!te()){const R=h.age*_,I=Array.from({length:p4*qu},()=>[]);let B=0,O=0;const U=(j,Y,X,ve)=>{const z=Math.max(q.proche,Y);ve.push(E(j,z,B,X),k(j,z,O,X))};for(const[j,Y,X,ve,z]of P){B=ve,O=z;const N=(Y+.5)*x+h.tour,K=Math.pow(Math.max(0,1-X/q.loin),1.2)*.45*q.brume;for(let Z=0;Z<q.filets;Z++){const ie=Wr(j,Y,20,Z),he=Wr(j,Y,21,Z),Me=Wr(j,Y,22,Z),Ue=(R*.42+Z/q.filets+Me)%1,kt=.42*Math.sin(Math.PI*Ue)*K*Math.min(1,X/3);if(kt<RO)continue;const ke=Math.max(.8,Math.min(3.5,5/X))*(.6+he),pe=[];for(const Mn of[Math.max(0,Ue-.05),Ue])if(Mn<.72){const Kt=xt(Mn/.72);U(N+(ie-.5)*x*5*(1-Kt),X+(he*1.6-.3)*M*5*(1-Kt),.97,pe)}else{const Kt=(Mn-.72)/.28;U(N+(Me-.5)*x*.8*Kt,X+(Me-.5)*M*Kt,1+Kt*.9,pe)}if(Math.hypot(pe[2]-pe[0],pe[3]-pe[1])<1)continue;const Le=Math.min(p4-1,Math.floor(kt/m4)),je=Math.min(qu-1,Math.floor(ke/1.4));I[Le*qu+je].push(...pe)}}e.lineCap="round",e.strokeStyle=ht(q.brumeTeinte,1);const J=e.globalAlpha;I.forEach((j,Y)=>{if(j.length){e.globalAlpha=J*l*(Math.floor(Y/qu)+.5)*m4,e.lineWidth=(Y%qu+.5)*1.4,e.beginPath();for(let X=0;X+3<j.length;X+=4)e.moveTo(j[X],j[X+1]),e.lineTo(j[X+2],j[X+3]);e.stroke()}}),e.globalAlpha=J,e.lineCap="butt"}const S=cv(h,p),$=BO(h,te()),F=e.globalAlpha;if(e.globalAlpha=F*$*l,$>0&&(o?.zephyr??!0)){const R=te(),I=IO(h,S.r,R||h.chute>=0),B=S.x+I.x,O=S.y+I.y,U=S.r,J=()=>fv(e,B,O,U,{balle:h.balle,w:j8(h),contact:vx(h.roulis),lisere:h.eclair>0?yx:Ze});o?.balle?o.balle(e,B,O,U,J):J()}e.globalAlpha=F,e.restore()}const uf=Math.PI*2,sL=(e,t,n)=>Math.max(t,Math.min(n,e)),ay=e=>{const t=sL(e,0,1);return t*t*(3-2*t)};function OO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function iL(e,t,n,o=!1){const r=_r(n);return oI(o?Math.min(e,YC):e,t,{x:r.cx,y:r.cy})}function UO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=_r(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-qr)*_;return{...a,couvre:!0,decal:g4(e,n,o),ciel:c}}case"retour":return{...a,decal:g4(e,n,o)};default:{const c=er(e.gcT),l=iL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-ay((l.r-.85*d)/(.25*d)))*ek(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/rd(t,i),couvre:f>=1||l.r>0&&OO(l,t),fondu:f,anneau:Math.min(1,Sl.anneau*h*(1+r)),largeur:Ct.point.contour*t.h/ne.ecranRef,fil:Sl.fil*(1-ay(c.entree/.6))}}}}function g4(e,t,n){const o=e.gcTube,r=o?av(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-qr)*_*q.derive)+r.x,y:r.y}}function aL(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Sl.pluie;return ay((e.gcT*_-t)/(n-t))}case"retour":return TI(Math.max(0,e.gcRetour)*_);default:return 1}}function dv(e=u){return e.gcPhase!=="none"}const _u=3;function NO(e=u,t=null){const n=o=>Math.round(sL(o,0,1)*8)*_u;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*_u]:SO(I1-1,e.gcT)?[3*_u]:[];case"tube":case"choix":return[_u];case"retour":return[2*_u,n(ak(Math.max(0,e.gcRetour)*_))];default:return[]}}const cL=[1024,512,256,128,64];let Lr=null,t0=null,q1="",ql=[],Dh="",Fc=null;function hv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(qO(e,{x:0,y:0},r)))}function*QO(e,t,n){const o=[];let r=null;for(const s of cL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);hv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,uf),a.fill(),r=i,o.unshift(i),yield}lL(ql),ql=o}function lL(e){for(const t of e)t.width=0}function jO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==q1&&(q1=r,Dh="",Fc=null,t0=xO(e,t.w,t.h,o)),t0){const a=t0.next();a.done&&(Lr=a.value,t0=null);return}if(!Lr||!n.sphere)return;const s=rd(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Dh&&(Dh=i,Fc=QO(Lr,n.fond,s)),Fc&&Fc.next().done&&(Fc=null)}function GO(){Lr=null,t0=null,q1="",lL(ql),ql=[],Dh="",Fc=null}function zO(e,t,n,o,r=0){if(u.gcPhase==="none")return q1&&GO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=UO(u,s,i,te(),r);return a&&jO(e,s,a),a}function pv(e,t,n,o,r,s,i,a){Lr?(hv(Lr,n,o,t.fond,t.decal),e.fillStyle=Lr.motif):e.fillStyle=$e.fond,e.fillRect(r,s,i,a)}function VO(e,t,n){e.fillStyle=$e.fond,e.fillRect(0,0,t,n)}function JO(e,t,n,o){const r=t.sphere;pv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&AO(e,t.ciel,0,0,n,o)}function WO(e,t,n,o){pv(e,t,t.fond,1,0,0,n,o)}function HO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=ql.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=cL[0]&&!ql.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,uf),Lr&&!c?(hv(Lr,s,t.echelle,t.fond,t.decal),e.fillStyle=Lr.motif):e.fillStyle=$e.fond,e.fill()}if(t.anneau>.004&&YO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Sl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,uf),e.lineWidth=Sl.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,pv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function YO(e,t,n,o){const[r,s,i]=Sl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,uf),e.arc(t.x,t.y,t.r,0,uf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const y4=Math.PI*2,Bh=(e,t,n)=>Math.max(t,Math.min(n,e)),b4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Rh=(e,t=1)=>`rgba(${Math.round(Bh(e[0],0,255))},${Math.round(Bh(e[1],0,255))},${Math.round(Bh(e[2],0,255))},${t})`,on=4,T2=3;function XO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=y4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+y4*Vx(e,c,31,7))}),r*xe.monts.ondulation*o}function KO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-on;f<=t+on;f+=on){const d=f+o.dec;c.push(o.crete(d)+XO(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-on,n+20),c.forEach((h,p)=>e.lineTo(-on+p*on,h+f)),d&&(e.lineTo(t+on,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<T2;h++){const p=1-(h+1)/T2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(T2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Rh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function ZO(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const C=ak(o);if(C<=0)return;e.globalAlpha=l*C,c(e),e.globalAlpha=l;return}const f=n/375,d=L1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=C=>{const E=[];for(let k=-on;k<=t+on;k+=on)E.push(d.y+vI(k,f)+C);return E},y=(C,E)=>{if(e.beginPath(),C.forEach((k,P)=>e.lineTo(-on+P*on,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-on+k*on,E[k]);else e.lineTo(t+on,n+2),e.lineTo(-on,n+2);e.closePath()},b=b4(r,s,Bh(d.y/n,0,1)),M=b4(b,i,-.6),x=g(-p),w=e.createLinearGradient(0,d.y-p-m,0,d.y-p);w.addColorStop(0,Rh(M,0)),w.addColorStop(1,Rh(M,1)),e.fillStyle=w,y(g(-p-m),x),e.fill();const A=g(0);e.fillStyle=Rh(M),y(x,A),e.fill(),e.save(),y(A,null),e.clip(),c(e),e.restore()}const x4=Math.PI*2,eU=(e,t,n)=>Math.max(t,Math.min(n,e)),xc=e=>{const t=eU(e,0,1);return t*t*(3-2*t)},nh=ne.montee+ne.effondrement+ne.entree;function tU(e,t=!1){const n=wt(e)*_,o=ne.montee,r=er(e).montee,s=tI(e),i=n>=0&&n<nh,a=1-xc((n-bc.b)/Math.max(.05,nh-bc.b)),c=xc((n-o)/Math.max(.1,bc.milieu-o)),l=(.25*xc((r-.3)/.7)+.75*c)*a,f=i?pt.noircit*(1-ek(e)):0,d=i?pt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,pt.ondule/3),p=nh-pt.tourDuree,m=(n-p)/pt.tourDuree,g=m>0&&m<1&&pt.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:pt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:pt.allonge*xc((n-(bc.milieu-y))/y)*(1-xc((n-bc.milieu)/Math.max(.1,nh-bc.milieu))),angle:g?pt.tours*x4*xc(m):0,vit:g?pt.tours*x4*6*m*(1-m)/pt.tourDuree:0}}function nU(e,t,n,o,r=pt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function oU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function rU(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function sU(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function bu(e=u.gcT,t=te()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Ou.get(o);if(r)return r;const s=iL(e,rU(),sU(),t);return Ou.size>=iU&&Ou.delete(Ou.keys().next().value),Ou.set(o,s),s}const iU=8,Ou=new Map;function _l(e=u.gcT,t=te()){const n=bu(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const aU=2;function Kr(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function uL(){const e=_r({x:0,y:0,w:u.width,h:u.height});return rd(Kr(),{x:e.cx,y:e.cy})}function mv(e=te()){return{sphere:t=>_l(t,e),rFin:uL(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function cU(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const lU=Math.PI*2,vc=$e.fondRgb.join(","),uU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function gv(e=u,t=te()){if(!uU(e))return null;const n=tU(e.gcT,t),o=IC(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const _1={copie:0,pose:0,appels:0};function bm(e,t,n){_1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),_1.appels++}const v4=new WeakMap;function fL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=v4.get(t);n||(n=document.createElement("canvas"),v4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),_1.copie+=n.width*n.height,n):null}function dL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const hL=()=>(Q.hauteur||375)/ne.ecranRef;function pL(e,t,n,o,r,s,i){const a=hL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=fL(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=nU(f,o.y+r,d,s.t,d<pt.onduleFine?pt.bandes/2:pt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),dL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),bm(e.canvas,c.width,M))}e.restore()}const M4=new WeakMap;function mL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=M4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},M4.set(s,i));const a=Math.max(1,Math.round(s.width*pt.traineReduite)),c=Math.max(1,Math.round(s.height*pt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),dL(l,o.x,o.y,-r.vit*.025,1+r.allonge/pt.echos),l.globalAlpha=.24*(1-1/(pt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=pt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),_1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),bm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function w4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function fU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=hL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${vc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${vc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${vc},0)`),e.fillStyle=a,w4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${vc},${i})`),c.addColorStop(.6,`rgba(${vc},${.6*i})`),c.addColorStop(1,`rgba(${vc},0)`),e.fillStyle=c,w4(e,t,n,o,a)}}function dU(e,t,n,o,r){!o||!r||o.r<=0||(pL(e,t,n,o,0,r,!1),mL(e,t,n,o,r))}function hU(e,t,n){const o=gv();if(!o||!IC().surLeVol)return;const r=bu();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,pL(e,t,n,i,s.y,o,!0),mL(e,t,n,i,o),e.restore()}let n0=!1;function pU(){return n0}function mU(e=document.body){const t=gv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-lU*pt.tours)<1e-4){n0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),n0=!1);return}const o=bu(),r=Q.largeur,s=Q.hauteur,i=oU(n,o.x,o.y,r,s);n0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,n0=!0}let cy=null,Fh=null;function A4(){cy=null,Fh=null}const gU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function yU(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Fh&&A4(),null;const s=u.gcDefile;Fh!==s&&(A4(),Fh=s);const i=u.gcT,a=n();cy??={d0:t-nL(s,i),s0:e/sy};const c=cy,l=e/sy,f=Array.from({length:I1},(h,p)=>PO(p,i,c,s,a)*l),d=i>=iv(I1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-gU(EO(p,i)):1)}}const bU="nom-juste",As=1200,Ol=1e3,gL=Math.round(Qe.de*to),yL=Math.round(Ct.duree*to)-gL,ti=[0,1,2].map(e=>Ct.calme+e*(Ct.onde.fin+Ct.entre)-(e===2?Ct.point.monte:0));function bL(e){for(let t=0;t<ti.length-1;t++)if(e<ti[t]+Ct.onde.fin)return ti[t];return ti[ti.length-1]}function xU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-bL(t)}const C4=Math.atan(Math.PI)/Math.PI,vU=1/(Math.sin(Math.PI*C4)*Math.exp(-C4));function MU(e,t,n){const o=Ct.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function $h(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Ct.onde.queue||t<=0)return 0;const o=e.creux*vU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function wU(e,t,n=Ct.onde.couture){const o=[],r=Math.max(0,e.R-Ct.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=$h(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=$h(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=$h(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const S0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};ti[1]+Ct.onde.fin;function AU(e,t=Ct.point.coeurAcoup){const n=Ct.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*S0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*S0(e/n.monte):t+(1-t)*S0((e-n.monte)/n.retombe)}function CU(e,t,n=!1){const o=Ct.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<gL?yL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=S0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*S0(s/o.grandit),c=bL(s),l=c===ti[ti.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*AU(s-c,l)}}function xL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const kU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function LU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=Ps,s=r.disperse*(1-r.ecart),i=kU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}const EU="Esquive et retiens le chemin.";function vL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:de(11,o,1,0),v:de(11,o,2,0),allume:de(11,o,3,0),depart:de(11,o,4,0),phase:de(11,o,5,0)*Math.PI*2,taille:de(11,o,6,0)}))}function yv(){const e=Ps,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function SU(e,t=!1){const n=Ps,o=e*_,r=yv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function D2(e,t,n,o,r,s,i=Ps.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function PU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(i,a,c,l=!0)=>{const f=Math.round(Math.max(0,Math.min(1,c))*100)/100,d=f>0?a:l&&i.textContent||"",h=`${d}|${f}`;r.get(i)!==h&&(r.set(i,h),i.textContent!==d&&(i.textContent=d),i.style.opacity=String(f),i.style.visibility=f>0?"":"hidden")};return{annonce(i){s(n,EU,i??0,i!==null)},etiquette(i,a){s(o,i,a)},mesurerAnnonce(i){return xL(n,i)},retirer(){t.remove()}}}function ML(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function k4(e,t){return t(zo(e.graine))}function wL(e){return 1+e.chutes+e.refaits}function TU(e,t){const n=wL(t);if(n<=1)return e;const o=Xf(e.traces.map((r,s)=>s),zo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function AL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function DU(e,t,n=!1){return!e||n?1:Math.min(1,AL(e,t)/v8.fondu)}function CL(e){return!e||e.depuis<0}function BU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=AL(e,t),{vient:r,part:s}=v8.etiquette,i=yv().lu,a=`Essai ${wL(e)}`;if(o>=i+s)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=i?1:1-(o-i)/s;return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const L4=e=>`${e} fois`;function RU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${L4(e.chutes)} · Tube refait ${L4(e.refaits)}`}const FU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],$U=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function bv(e){return e.etape==="meme"?$U:FU}function E4(e,t){const n=ys.couleurs;return e==="meme"&&t?n[t]:n[e]}function IU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function kL(e){return e!=="retenir"}function xv(e){return e!=="esquiver"}const qU=1/60,_U=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function OU(e,t,n,o=!1){const r=ys,s=((n-e.debut)*qU-t*r.entre)/r.allume;return o?s>=0?1:0:_U(s)}const xm=(e,t,n)=>Math.max(t,Math.min(n,e)),fa=(e,t,n)=>e+(t-e)*n,ff=e=>{const t=xm(e,0,1);return t*t*(3-2*t)},B2=Math.PI*2,UU=(e,t)=>(e%t+t)%t,Wa=Ds+Math.round(_e.zephyr.spirale*ne.effondrement/_);function LL(e){return 1-(1-xm((wt(e)-Wa)/(wt(qr)-Wa),0,1))**2}function NU(e){const t=er(e).effondrement,n=_e.zephyr;return ff((t-n.rouleDe)/n.rouleEn)}function R2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function EL(e){const t=_r(e);return{...cv({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function QU(e,t){const n=t.sphere(e),o=EL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/ws,s:n}}function jU(e,t,n){const o=_e.zephyr,r=EL(n.cadre).r/ws,s=ff((wt(e)-Wa)*_/o.retrecit),i=n.sphere(Ds).r,a=i>0&&n.rFin>i&&t.r>0?xm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return fa(fa(1,o.fond,s),r,ff((a-.25)/.75))}function SL(e,t){const n=_e.zephyr,o=t.sphere(Wa),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=UU(Math.PI/2-i,B2)+B2*n.tours,l=GU,f=Math.min(n.prise,l),[d,h]=PL(f,l,l);let p=2*B2*Tr.elan/Tr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const GU=Math.max(.1,(wt(qr)-wt(Wa))*_);function PL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function zU(e,t){const n=xm((wt(t)-wt(Wa))*_,0,e.duree),[o,r]=PL(Math.min(_e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function S4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function vv(e,t,n,o=!1){const r=er(e);if(e<Ds||r.entree>=1)return null;const s=_e.zephyr,i=NU(e);if(o){const R=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:HC(e),regard:1,alpha:1-r.entree,croise:!0,sx:R.x,sy:R.y}}const a=LL(e),c=n.sphere(e),l=ff((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=SL(t,n),d=QU(e,n),h=fa(s.plat,1,a),p=fa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+zU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=jU(e,c,n),M=ff(a/s.borneEn),x=s.marge*b+1,w=n.cadre,A=R=>fa(Math.min(Math.max(0,R),x),x,M),C=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),k=w.y+A(t.y-w.y),P=w.y+w.h-A(w.y+w.h-t.y);let T=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<P){const R=S4(c,g,y,C,E,k,P),I=n.sphere(Wa),B=Math.min(Math.max(0,t.x-w.x),x),O=Math.min(Math.max(0,w.x+w.w-t.x),x),U=Math.min(Math.max(0,t.y-w.y),x),J=Math.min(Math.max(0,w.y+w.h-t.y),x),j=S4(I,Math.cos(f.a0),Math.sin(f.a0),w.x+B,w.x+w.w-O,w.y+U,w.y+w.h-J),Y=fa(Math.max(1,f.d0/j),1,M);T=Math.max(0,R2(p,-1e9,R*Y,s.borneDouce*M))}const S=R2(c.x+g*T,C,E,s.borneDouce*M),$=R2(c.y+y*T,k,P,s.borneDouce*M),F=fa(1,s.regardTube,r.entree);return{x:S,y:$,echelle:b,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const VU={beta:0,el:se.regard};function TL(e){return{beta:se.tour.cote*e,el:se.regard*(1-e)}}const vm=(e,t,n)=>Math.max(t,Math.min(n,e)),zc=e=>{const t=vm(e,0,1);return t*t*(3-2*t)};function JU(e,t=!1){const n=e.traces.map(o=>Lx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const Mv=e=>e.sortie<0?-1/0:e.sortie*_,wv=se.parait+se.couche+se.coucheEn;function WU(e,t=!1){const n=Mv(e);return t?n>=wv?1:0:zc((n-se.parait-se.couche)/se.coucheEn)}const HU=.12;function YU(e,t,n=!1){const o=Mv(e);if(n)return o>=wv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-se.parait;return i<0?{part:0,alpha:0,marques:0}:{part:zc((i-.1)/se.ecrit),alpha:1,marques:zc(i/se.vient),aRebours:!0}}const r=o-se.parait-HU-(t-1)*se.decale,s=zc(r/se.vient);return{part:zc((r-se.vient*.6)/se.ecrit),alpha:s,marques:s}}function XU(e){return Mv(e)>=wv}function P4(e,t,n,o=VU){return DL(o)(e,t,n)}function DL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Vc(e){const t=se.carte,n=e.y+se.haut+t.dessus,o=Math.max(t.hMin,e.h-se.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const T4=new WeakMap,KU=24;function ZU(e,t,n,o=0){let r=T4.get(e);r||T4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=TL(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=P4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const w of[x.z,p]){const A=P4(x,w,p,a);g=Math.min(g,A[0]-m[0]),y=Math.max(y,A[0]-m[0]),b=Math.min(b,A[1]-m[1]),M=Math.max(M,A[1]-m[1])}return c=Math.min(c,t*se.carte.remplit/Math.max(y-g,1),n*se.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=KU&&r.clear(),r.set(s,f),f}function BL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*zc(e.bascule*_/se.carte.bascule))-e.glisse}function bd(e,t,n){const o=se.carte,r=Vc(n),s=t-BL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const A=Math.min(1,-s);i-=A*(n.w/2+r.w/2+o.sortie),f=-8*A*Math.PI/180}else{const A=Math.min(s,o.pile.max+1);c=1-o.pile.s*A,a+=A*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*A,d=Math.max(0,1-s)}const{e:h,milieux:p}=ZU(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,w]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-w*M,e:M}}function RL(e){const t=se.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function FL(e,t,n){const o=e.pts[t],r=e.sols[t],s=DL(TL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function eN(e,t,n,o){const r=bd(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const Av=e=>e.pts.length;function Cv(e,t){const n=vm(Math.round(t),0,Av(e)-1);e.de=BL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function D4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===Av(e)-1&&t<0;e.glisse=n?t*se.carte.resiste:t}function tN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>se.carte.seuil||Math.abs(t)>se.carte.vite?n<0?1:-1:0;Cv(e,e.ici+o)}function O1(e,t,n=e.pan){e.zoom=vm(t,se.zoomMin,se.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function nN(e,t){const n=vm(e.zoom*t,se.zoomMin,se.zoomMax),o=n/e.zoom;O1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function oN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function rN(e){O1(e,1)}function $L(e,t=e.ici){e.verdict>=0||t<0||t>=Av(e)||(e.coche=e.coche===t?-1:t)}function IL(e){return e.verdict<0&&e.coche>=0}function qL(e){return IL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Cv(e,e.choisi),!0):!1}const sN="Quel tunnel as-tu parcouru ?",iN="Juste, c’était celui-là.",aN="Non : c’était celui en vert.";function cN(e){return e.verdict<0?"":$s(e)?iN:e.cache?"":aN}function $s(e){return e.choisi>=0&&e.choisi===e.iVrai}function lN(e,t){Cv(e,e.ici+t)}function uN(e){e.verdict>=0||(e.coche>=0?qL(e):$L(e))}function fN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=se.carte.bascule&&(e.bascule=-1)}function dN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/se.encre)}function _L(e){return e.verdict>=0&&(!e.cache||$s(e))}function hN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&_L(e)?1:.45,faux:t===e.choisi&&!$s(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const qo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function pN(e,t,n){const o=e-t<qo.memoire,r=e-n<qo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const mN=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Zr=[];let cr=null,B4=!1;function gN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yN(){cr||(cr=document.createElement("canvas"),cr.className="etincelles",cr.setAttribute("aria-hidden","true"),document.body.appendChild(cr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(cr.width!==Math.round(t*e)||cr.height!==Math.round(n*e))&&(cr.width=Math.round(t*e),cr.height=Math.round(n*e));const o=cr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function bN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function nn(e,t){return e+Math.random()*(t-e)}function yn(e,t){const[n,o,r]=OL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function OL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function xN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=qo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,yn(o,.85*r)),l.addColorStop(.35,yn(o,.35*r)),l.addColorStop(1,yn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=qo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,yn(o,.45*r)),h.addColorStop(1,yn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,yn(o,.9*r)),p.addColorStop(1,yn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function vN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+nn(-.4,.4),n+nn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function R4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function MN(e,t,n,o){const r=n?1:-1,s=Math.floor(qo.debit*o+Math.random());for(let i=0;i<s&&Zr.length<qo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?nn(30,48):c==="gerbe"?nn(16,26):nn(qo.vieMin,qo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Zr.push({x:e,y:t,vx:d?nn(-.4,.9)*r:nn(1.2,3.4)*r*f,vy:d?h*nn(1.1,2.3)*f:nn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&Zr.length<qo.max+8){const i=Math.round(nn(34,56));Zr.push({x:e,y:t-1,vx:nn(.15,.35)*r,vy:nn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function wN(e){e.lineCap="round";const t=[];for(let n=Zr.length-1;n>=0;n--){const o=Zr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=nn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Zr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=R4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(nn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+nn(-.5,.5),vy:o.vy*.5+nn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=R4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Zr.length<qo.max+12&&Zr.push(n);e.globalAlpha=1}function UL(e){requestAnimationFrame(UL);const t=yN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of mN){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&bN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>qo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=pN(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;xN(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(vN(t,l,f,o.meche),MN(l,f,o.bout==="droite",o.meche))}wN(t)}function AN(){B4||gN()||typeof requestAnimationFrame!="function"||(B4=!0,requestAnimationFrame(UL))}function CN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function NL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function kv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function kN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function QL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function LN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:NL(r,i).trim(),boite:c,st:i})}return t}function Mm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:NL(n,i),boite:s,st:i}}function jL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=LN(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:$,st:F}of n){M.font=kv(F),"letterSpacing"in M&&(M.letterSpacing=kN(F)),M.fillStyle=F.color;const R=M.measureText(S),I=parseFloat(F.fontSize)||16;M.fillText(S,$.left,QL(R,I,$.top,$.height))}const x=M.getImageData(0,0,f,d).data,w=[],A=[];let C=1/0,E=-1/0,k=1/0,P=-1/0;for(let S=0;S<d;S++)for(let $=0;$<f;$++)(x[(S*f+$)*4+3]??0)<=8||(w.push($),A.push(S),S<C&&(C=S),S>E&&(E=S),$<k&&(k=$),$>P&&(P=$));if(!w.length)return null;const T=CN(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:w,ys:A,haut:C,bas:E,gauche:k,droite:P,lignes:T}}function GL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Ul=Oe.fil;function EN(e,t,n,o,r,s,i,a,c,l){const f=Ul.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function SN(e){const t=Ul.effrite;return t.de+e/Math.max(1,Ul.points-1)*t.duree}function PN(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Ul.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<SN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function F4(e){return e.manges.every(Boolean)}function zL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Ul.minceEn));return e.larg*(1+(Ul.mince-1)*n)}const VL=Math.PI*2;function Lv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Wi(e){return Math.abs(Lv(e))}function uc(e){if(Lv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Ev(e){return Math.max(_e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Sv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function TN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function JL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Pv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*VL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function U1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function DN(e){return w$(_e.pas)*e}function WL(e,t){return{parts:Math.max(_e.partsMin.rond,Math.round(VL*e/t)),anneaux:Math.max(_e.anneauxMin,Math.round(e/t))}}function BN(e,t,n,o){const{parts:r}=WL(n,o);return Pv(e,t,n,Math.max(Ev(n),3*r))}function HL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*_e.bougeX*a:0,m=h%s?(i()-.5)*_e.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function YL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function RN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const FN=1e-6;function $N(e,t){const n=t.length/2,o=Lv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<FN)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),w=f(b,M);if(x>=0&&h.push(m,g),x>=0!=w>=0){const A=x/(x-w);h.push(m+(b-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const IN=1e-6,qN=64;function ly(e,t,n,o){const[r,s,i,a]=JL(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of HL(r,s,i,a,c,l,o)){const h=$N(d,e);h.length&&Wi(h)>IN&&f.push(h)}if(f.length>=n||c*l>=qN)return f;c++,l++}}function _N(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function $4(e,t,n,o){if(RN(e))return ly(e,t,n,o);const[r,s]=Sv(e),i=Math.max(n,Math.round(_N(e)/t)),a=Math.max(_e.anneauxMin,Math.round(Math.sqrt(Wi(e)/Math.PI)/t));return YL(r,s,e,i,a,o)}function I4(e,t,n,o,r){const{parts:s,anneaux:i}=WL(n,o);return YL(e,t,BN(e,t,n,o),s,i,r)}function wm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function ON(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||wm(e)&&!e.ar}function UN(e){return wm(e)&&!!e.ar||e.t==="heart"}const Tv=2;function N1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function xd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function vd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function NN(e,t,n,o){return QN(e,t,DN(n),o).map(uc)}function QN(e,t,n,o){const r=e.y??0,s=_e.partsMin;if(e.t==="dot"&&!e.ar)return I4(e.x,r,(e.s??0)*.5,n,o);if(wm(e)&&!e.ar)return $4(XL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Ts(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...HL(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...ly(f,n,s.forme,o),...ly(d,n,s.forme,o)]}case"bomb":return I4(e.x,r,xd(e),n,o);case"bombsq":{const i=vd(e),a=U1(e.x-i,r-i,2*i,2*i,3,_e.pointsCoin);return $4(a,n,s.carre,o)}default:return[]}}function XL(e){return uc(KL(e))}function KL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Pv(e.x,t,n*.5,Ev(n*.5));case"square":return U1(e.x-n/2,t-n/2,n,n,4,_e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return U1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,_e.pointsCoin)}default:return[]}}function jN(e,t){const n=e.y??0;if(wm(e))return[KL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Ts(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=ZL(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=xd(e);return[Pv(e.x,n,o,Ev(o))]}case"bombsq":{const o=vd(e);return[U1(e.x-o,n-o,2*o,2*o,3,_e.pointsCoin)]}default:return[]}}function ZL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const q4=24,GN=22,uy=[12,21],eE=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${uy.join(" ")}${eE.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function tE(e,t,n,o){const r=o/q4,s=a=>t+(a[0]-q4/2)*r,i=a=>n+(a[1]-GN/2)*r;e.moveTo(s(uy),i(uy));for(const[a,c,l]of eE)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const Dv=1.2;function df(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Md(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function nE(e,t,n,o,r,s,i=Yp.lavis,a=xi.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,df(r,i.centre)),f.addColorStop(.75,df(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),tE(e,t,n,o),e.fill(),e.globalAlpha=l*s*xi.opacite,e.strokeStyle=Md(r,xi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const zN=(e,t,n)=>e+(t-e)*n,VN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function ko(e,t,n,o,r,s,i){const a=Po.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Po.obstacle:1),c=(r()-.5)*2*Po.ecart,l=Po.loin*s*(.4+.6*r()),f=(r()-.5)*2*Po.tourne,d=n*_/Po.grandit,h=i===void 0?1:Po.grain*zN(Po.petit,1,VN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function oE(e){return!1}function rE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Po.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function JN(e,t){return 0}function _4(e,t){return 0}function no(e){return e/ne.ecranRef}const li=_e.obstacles;function Ai(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function xu(e,t){if(e.t==="couloir")return Ts(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function sE(e,t,n){return xu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function WN(e,t){let n=1/0;for(const[o,r,s,i]of xu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function O4(e,t,n){let o=n?1/0:-1/0;for(const r of xu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function HN(e,t,n){return xu(e,n).every(o=>o[2]<=t)}function Is(){const e=_l(Je,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:jx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function wd(e,t,n){return Ha(e,t+e.ox,n+e.oy)}function Ha(e,t,n){return j$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const fy=3;let oh=null;function YN(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(oh&&oh.cle===o)return oh.t;const r=Math.max(1,Math.ceil(n/fy)),s=[];for(let a=0;a<=r;a++)s.push(wd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(_e.bordNoir*s.length)-1)];return oh={cle:o,t:i},i}function U4(){return u.gcPhase!=="montee"||u.gcT<Je?!1:u.gcT>=YN(Is())}function XN(e,t,n){const o=[];for(const[r,s,i,a]of xu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/fy)),p=Math.max(1,Math.ceil((d-l)/fy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function KN(e,t){let n=1/0;for(const[r,s,i,a]of xu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Qe.proche*R$(n-Gx(t.H),t.dmax);return q$(o)}function ZN(e,t,n=u.gcT,o=!1,r=0){const s=KN(e,t);if(s>n+r)return s;const i=XN(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=wd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function Jc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ai(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ai(e):Ai(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function iE(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?Jc(e,"palit",o,o,n):ON(e)?Jc(e,"fendu",o,-1,n):UN(e)&&!(e.t==="heart"&&e.rare)?Jc(e,"entier",o,-1,n):Jc(e,"palit",o,o,n)}function aE(e){if((e.t==="bomb"||e.t==="bombsq")&&N1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function eQ(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||aE(o),!o.gc)){if(!sE(o,e,t)){o.dead=!0;continue}o.gc=iE(o,n,!1)}}function tQ(e,t,n){aE(e),t.x0=e.x,t.y0=Ai(e);for(const o of NN(e,u.height,no(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function cE(){return 1-(1-Fs())*xs()}function dy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function nQ(e){return e.t==="gate"?(e.flash??0)>0?Oa:et:W}function hy(e,t){const n=_l(u.gcT,!1);return n.r>li.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-li.margeSphere}function lE(e,t,n,o,r,s,i=0){const a=u.height,c=uE(t,-o,-r),l=i?c:TN(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=Sv(l),h=cE();return u.gcPremier.pieces.push({sorte:"eclat",p:ko(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,no(a),Wi(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Oe.elan*o,encre:dy(nQ(e),h),terne:dy(et,h),trait:i}),!0}function oQ(e,t,n,o,r){const s=cE(),i=dy(mu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:ko(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,no(u.height)),rang:-1,larg:(e.s??0)*Dv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:xi.large})}function rQ(e){const[t,n,o,r]=JL(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function uE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function sQ(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Is();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Jc(c,"palit",t,t);else if(sE(c,n,o)&&HN(c,n,o))c.gc=iE(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ai(c);if(l.px=c.x,l.py=Ai(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Dr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=ZN(c,a,t,!m,m?_e.fleches/_:0);m?g-t<=_e.fleches/_&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(_e.fleches/_)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=O4(c,o,l.sorte==="entier"),p=s&&(WN(c,o)<li.pres||f>0&&h<li.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*_>=Oe.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*_>=li.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&tQ(c,l,e);const m=c.x-l.x0,g=Ai(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const w=uE(M.poly,m,g),[A,C]=Sv(w);if(M.tb===1/0&&t>=l.tb&&(b||wd(a,A,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(hy(A,C))M.avale=t;else{const E=lE(c,w,t,f,d,e);M.cache=E?t+Oe.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=li.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!iQ(c,l,t,f,d,e)&&f>0&&O4(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Dr(c))&&(c.flash=(c.flash??0)-1)}function iQ(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Dv/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(hy(e.x,i)?t.avale=n:(oQ(e,n,e.x-o,i-r,s),t.cache=n+Oe.relais),!0)}const a=XL(e);return rQ(a)?(hy(e.x,i)?t.avale=n:(lE(e,a,n,o,r,s,e.ar?Tv:0),t.cache=n+Oe.relais),!0):!1}function aQ(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=Jc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function cQ(){for(const e of u.obs)e.gc&&(Dr(e)?e.dead=!0:delete e.gc)}function lQ(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function Bv(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/li.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Oe.palit)):1}function uQ(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/li.avale))}function fE(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(_e.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const hf=(e,t,n)=>Math.max(t,Math.min(n,e)),Wc=(e,t,n)=>e+(t-e)*n,Rv=e=>{const t=hf(e,0,1);return t*t*(3-2*t)},fQ=Math.PI*2,Ih=6,Sa=.001,pf=.999,dQ=Je,gl=wt(ic),dE=wt(qr)+it.reforme/_,hQ=Math.ceil(qr+it.reforme/_);function py(e,t=!1){return 0}function pQ(e){const t=wt(e);return t<gl?t>=Cr()?1:0:(1-hf((t-gl)/(dE-gl),0,1))**2}function N4(e,t=!1){return t?0:e>=ic?1:0}function hE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const pE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=it.boite,r=it.pas,{queue:s,bec:i}=it.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=hf((d-s)/(i-s),0,1),m=hf(it.hasard*de(Ih,l,f,0)+(1-it.hasard)*p,.001,.999),g=hE(dQ,ic,b=>pQ(b)>=m),y=gl+(1-Math.sqrt(m))*(dE-gl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=ws,tr:y,an:fQ*de(Ih,l,f,1),loin:it.loin+it.plusLoin*de(Ih,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of pE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function mQ(e){return[]}const mE=[0,1].map(e=>{const t=it.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:it.oeilDe+it.oeilEn*de(Ih,100+e,o,r)});return n});function Fv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const ui=2/it.oeil;function gQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=ws,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function yQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function bQ(e,t=!1){return[]}function $v(e){const t=er(e).effondrement;return Rv((t-_e.zephyr.rouleDe-it.detacheApres)/it.detacheEn)}function xQ(e){const t=it.rentre/_;return Rv((wt(e)-(gl-t))/t)}const my=hE(Ds,ic,e=>$v(e)>0);function vQ(e,t){const n=ic-my+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=vv(my+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function MQ(e,t){const n=hf(t-my,0,e.long.length-1);return e.long[Math.floor(n)]}function wQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Wc(e.xs[r],e.xs[s],i),y:Wc(e.ys[r],e.ys[s],i)}}const Am=e=>3.5*(1+.75*e);function AQ(e,t,n,o){const r=$v(e),s=xQ(e);if(r<=.01||s>=pf)return null;const i=MQ(o,e),a=ws*t.echelle,c=Am(t.peur)*t.echelle,l=it.chevauche,f=1-Rv(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=wQ(o,m),[y,b]=n[h];return{x:Wc(Wc(g.x,y,f),t.x,s),y:Wc(Wc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function Q4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const gE=2*Te.aller+Te.tenue,CQ=Math.max(gE,Te.retard+1);function kQ(e){return e<0||e>=gE?0:e<Te.aller?Q4(e/Te.aller):e<Te.aller+Te.tenue?1:1-Q4((e-Te.aller-Te.tenue)/Te.aller)}function LQ(e){const t=Math.hypot(1,Te.haut);return[e*Te.portee/t,-.35*Te.portee/t]}function Q1(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=kQ(s),[a,c]=LQ(r);return[e+(a-e)*i,t+(c-t)*i]}function yE(e){return e<0?Ri:pu}const EQ=9;function SQ(e){u.smoke.push({x:u.birdX+e*EQ,y:u.birdY-2,vx:e*Te.elan,vy:-1.6*Te.monte,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,pouvoir:e})}function j4(e,t){return e<0?-1:(e===Te.retard&&SQ(t),e+1>=CQ?-1:e+1)}function PQ(){if(u.apercu)return;const e=Kx()||T1(u.pretBleu,u.slowGauge,u.slowActive),t=Zx()||T1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:j4(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:j4(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function Iv(){return u.gcPhase==="montee"&&u.gcT>=Je}const mf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),gy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function bE(){return 1-(1-Fs())*xs()}function xE(e,t,n,o,r,s,i,a){const c=o/2,l=uc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:ko(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,no(u.height),Wi(l)),poly:l,v:0,encre:s,terne:i})}function G4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const z4=new Map;function vE(e){const t=z4.get(e);if(t)return t;const n=Ah.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;G4(c,l,e,n*.75)&&r.push({x:c,y:l,encre:G4(c,l,e)})}const s={pas:n,c:r};return z4.set(e,s),s}function TQ(e,t,n=u.gcT,o=Is(),r=Math.random){const{pas:s,c:i}=vE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=te(),f=mf(Bi),d=gy(mf(et),bE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;wd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&xE(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function ME(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Oe.relais}function DQ(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!ME(e,n,t))return!1;return!0}function BQ(e){return e.porte?mf(Oa):e.pouvoir!==void 0?mf(yE(e.pouvoir)):Fx(e.glycine??0)}function RQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Ah.fil!==0)return;const s=t.fil!==void 0?Yv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=BQ(t),a=t.pouvoir!==void 0||!!t.porte;xE(e,t.x,t.y,Math.max(Ah.grainMin,Math.min(Ah.grainMax,s)),n,a?i:gy(i,o),gy(mf(et),o),r)}let Uu=new Uint8Array(64);function FQ(e,t=u.gcT,n=Is(),o=Math.random){const r=u.smoke;if(!r.length)return;Uu.length<r.length&&(Uu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=wd(n,d.x,d.y)<=t?1:0;Uu[f]=h,s+=h}if(!s)return;const i=te(),a=bE(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Uu[f]===1;if(h&&!i&&RQ(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Uu[d]!==1)}const $Q=w0.bouchee/_;function IQ(e=Math.random){u.gcPremier=Sx(),u.gcPremier.heuresEclats=wR(e),u.gcPremier.bandeau=AR(yk(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Dx,e),qQ(u.gcPremier)}function qQ(e){const t=Is(),n=qs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Ha(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>y1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=id(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Mm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(sd(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,Ha(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>y1?1/0:l}}function wE(){u.gcPremier=Sx()}function _Q(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?OQ(t,n,e):u.gcPhase==="effondrement"&&ZQ(t,n,e),u.gcPhase==="montee"&&nj(t),JQ(t,n),Iv()&&FQ(t,n),tj(t,n),WQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of PN(s,n))zQ(t,s,a,i,n,e)}t.fils.some(F4)&&(t.fils=t.fils.filter(s=>!F4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+$Q>=n&&(o[r++]=i)}o.length=r}function OQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=jQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Nl(e,s)||yy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Nl(e,s)&&id(s)&&yy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&V4(e,t,n,"tawFerveur")}else V4(e,t,n,"tawPauseBtn")}UQ(e,t,n),NQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&CE(e,t,o);for(const o of e.heuresEclats)o===t&&VQ(e,t,n)}function UQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=id(i),f=l?Mm(l.n,l.i)?.boite:null,d=qs();c=f&&f.width>0?Ha(Is(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Nl(e,i)&&yy(e,t,n,i)}}}function NQ(e,t,n){if(e.heuresCoeurs.size)for(const o of z8(Math.max(0,u.lives),qv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=sd(o)?.getBoundingClientRect(),i=qs();r=s&&s.width>0?Ha(Is(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&AE(e,t,n,o)}}function V4(e,t,n,o){const r={sorte:"case",id:o};if(!Nl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of LE(r,qs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:ko(i,a,t,{sorte:"bandeau"},n,no(u.height))})}}}function qs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function QQ(){return bu(u.gcT,!1)}function qv(e){const t=new Set(eq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function jQ(e,t,n){const o=z8(Math.max(0,u.lives),qv(e));return o.length?(AE(e,t,n,o[0]),!0):!1}function AE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=sd(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=qs();e.pieces.push({sorte:"coeur",p:ko(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,no(u.height)),rang:o,larg:s.width,couleur:EE(getComputedStyle(r).color)??mu})}function yy(e,t,n,o){const r=id(o);e.aCacher.push({piece:o,des:t});const s=r?Mm(r.n,r.i):null;if(!s)return;const i=qs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:ko(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,no(u.height)),ch:s.ch,police:kv(s.st),couleur:gf(qi(s.st.color)??Kn(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function CE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Oe.fil.vide)return;const f=qs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(EN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,QQ(),no(Q.hauteur),n==="bleue"?Ri:pu,Q.largeur>0?GQ(Is()):void 0))}const GQ=e=>(t,n)=>Math.min(y1,Ha(e,t,n));function zQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=zL(t,r)*Oe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:ko(a,c,r,{sorte:"cadre"},s,t.s,Wi(b)),poly:uc(b),v:0,encre:qi(t.couleur)??Kn(t.couleur),terne:Kn(et)})}function J4(e,t){return Dr(e)||!!e.gc&&t>=e.gc.tb}function VQ(e,t,n){const o=Oe.eclats,r=ye/o.mur,s=o.bout*r,i=no(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||vs(x)||J4(x,t)))for(const w of Ts(x,u.height)){const[A,C,E,k]=w.rect;(c(A)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:w.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||vs(x)||x.bouncy||x.libre||J4(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,w,A,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(A))?x:A)-m,h=w+s+n()*Math.max(1,C-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Rl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=xd(f);d=f.x+Math.cos(w)*A-m,h=x+Math.sin(w)*A}else{const w=vd(f),A=Math.floor(n()*4),C=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:C),h=x+(A===2?-w:A===3?w:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=uc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Fs();e.pieces.push({sorte:"eclat",p:ko(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,Wi(g)),poly:g.map((x,w)=>x-(w%2?b:y)),v:Oe.elan*m,encre:yl(Kn(W),M),terne:yl(Kn(et),M)})}function JQ(e,t){const n=mQ();if(Iv()&&it.actif,!n.length||te())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=vv(t,{x:u.birdX,y:u.birdY},mv(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=vu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=gQ(a,c.queue),g=xs(),y=1-(1-Fs())*g,b=yl(Kn(W),y),M=yl(Kn(et),y),x=qi(Bl(Br(),g))??Kn(W),w=gf(yl(x,y)),A=no(u.height),C=(k,P)=>{const T=k*h,S=P*p;return[r+T*f-S*d,s+T*d+S*f]},E=k=>{if(!yQ(k.x,k.y,m))return;const[P,T]=C(k.x,k.y),S=P+Q.origine.x,$=T+Q.origine.y,F=k.s*i/2,R=uc([-F,-F,F,-F,F,F,-F,F]);let I=0;const B=()=>de(6,k.i,50,I++);e.pieces.push({sorte:"miette",p:ko(S,$,t,{sorte:"zephyr"},B,A,Wi(R)),poly:R,encre:b,terne:M,lisere:w})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function WQ(e,t,n){const o=kE(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&YQ(e,t,n,r,o)}function kE(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<ul-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=HQ(n,e)}function HQ(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:sI),c=e?.encre??(s&&qi(s.borderTopColor))??Kn(W),l=yl(Kn(et),Fs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=qs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=iI(m,Math.max(0,p-a/2),Oe.cadre.pas),y=Is();d=cI(g,(b,M)=>Ha(y,b,M),ul,nk),e&&(d=lI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function YQ(e,t,n,o,r){const s=uc(uI(o,r.largeur));e.pieces.push({sorte:"eclat",p:ko((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,no(u.height),Wi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function XQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Nl(e,t){return ZI(t)||e.aCacher.some(n=>XQ(n.piece,t))}function W4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function H4(e,t,n){const o=Mm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:kv(o.st),couleur:gf(qi(o.st.color)??Kn(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function LE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=id(e),o=n?H4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=sd(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...W4(o,t),rang:e.rang,larg:o.width,couleur:EE(getComputedStyle(n).color)??mu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=H4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...W4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:gf(qi(r.borderTopColor)??Kn(W)),barres:gf(qi(r.color)??Kn(W))}]}default:return[]}}function KQ(e=Math.random){lm();const t=u.gcPremier,n=qs(),o=[],r=d=>{if(Nl(t,d))return;const h=LE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=yk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=_e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:Ds+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*ne.effondrement/_),fait:!1}))}function ZQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||CE(e,t,r.cote);continue}if(!Nl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:ko(i,a,t,{sorte:"bandeau"},n,no(u.height))})}}}}function ej(){for(const e of u.gcPremier.restes)e.fait=!0}function tj(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Oe.relais?!0:(Xg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function nj(e){const t=Math.max(0,u.lives);for(const n of qv(e))n>=t&&oj(e,n,!1)}function oj(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):tq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function qi(e){return OL(e)}function EE(e){const t=qi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Kn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function yl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function gf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const SE=["montee","effondrement","entree","tube","choix","retour"],Uo=e=>SE.indexOf(e),rj=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function sj(){if(!Bs()){if(u.gcOuverture>=0){++u.gcOuverture>=yL&&aj();return}!u.gcGarde&&b1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&ac()),u.flightFrames>=u.gcA&&!Px(u)&&ij()}}function ij(){Bs()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&ac())}function aj(){Bs()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=ML(Math.floor(c1("tube")()*2**32)),u.gcTube=Cm(),u.gcTube.avance=DE(Ds),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,IQ(),ac())}function Cm(){const e=u.gcEssais??(u.gcEssais=ML(Math.floor(c1("tube")()*4294967296)));let n=k4(e,o=>z3(o,C1.actif,Tr.duree));if(yf()==="retenir"){const o=n.chemin;n=k4({graine:(e.graine^1540483477)>>>0},r=>z3(r,C1.actif,Tr.duree,o))}return kL(yf())||Ex(n),n}function yf(){return u.gcQuestion?.mode??null}function _v(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=IU(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&_D(r.mode),n.attend=!1,r.mode==="retenir"){const s=Cm();cR(n,s),s.attend=!1,u.gcTube=s}else kL(r.mode)||Ex(n)}const cj={effondrement:Ds,entree:YC,tube:qr};function lj(e){u.gcPhase=e;const t=cj[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{eQ(),KQ(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&cm(),u.relic&&u.relic.trem===void 0&&ac(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,_x(.4));break}case"entree":aQ(),ej();for(const n of rj)Xg({sorte:"case",id:n});Xg({sorte:"nom"});break;case"tube":{wE(),lQ();const n=u.gcTube??(u.gcTube=Cm());if(Zp(n,0),n.peur=_e.zephyr.peurTube,u.gcQuestion=null,!te()){const o={x:u.birdX,y:u.birdY};dR(n,SL(o,mv(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&xv(yf())&&(u.gcChoix=JU(TU(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,em(),Hx(),D("tawStick")?.classList.add("on");break}}function PE(e){D("taw")?.classList.toggle("cadre-casse",e)}function TE(){return D("taw")?.querySelector(".g-cadre")??null}let Hc=-1;function uj(e){const t=TE();if(e>=1){Hc>=0&&t?.style.removeProperty("border-color"),Hc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Hc&&(Hc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function by(){const e=te();u.gcPhase==="retour"&&uj(ck(ir(),e)),PE(RI(u,e))}function fj(){PE(!1),Hc>=0&&TE()?.style.removeProperty("border-color"),Hc=-1}function Yc(e){for(;Uo(u.gcPhase)<Uo(e);)lj(SE[Uo(u.gcPhase)+1])}function dj(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return $s(e)?t>=se.encre+As/1e3:t>=Ps.disperse}function Y4(e){const t=u.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,u.gcChoix=null,u.gcPhase="tube",u.gcTube=Cm(),D("tawStick")?.classList.add("on"))}function hj(){km();const e=h8*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const pj=Ds;function DE(e){return(wt(e)+1-wt(qr))*q.vitesse*_}function mj(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>pj||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function gj(){const e=u.gcChoix;if(xv(yf())&&(!e||!$s(e)))return;const t=se.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function yj(e){if(!Bs())return;u.gcT++,mj(),Uo(u.gcPhase)<Uo("tube")&&(Yc(nI(u.gcT).phase),_Q(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Zp(u.gcTube,DE(u.gcT)),u.gcTube.peur=rf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?Y4(!1):(MR(t,e),t.sortie>=0&&Yc("choix"),!xv(yf())&&t.sortie*_>=P8&&Yc("retour"),u.gcChoix&&fN(u.gcChoix),dj()&&($s(u.gcChoix)?Yc("retour"):Y4(!0)))),u.gcPhase==="retour"){const n=Jg();if(++u.gcRetour,!n&&Jg()&&gj(),u.gcRetour>=gI){hj();return}}by()}function bj(e){if(!(!Bs()||Uo(u.gcPhase)>=Uo(e))){if(e==="choix"){Yc("tube"),by(),_v("deux",!1),xR(u.gcTube);return}Yc(e),kE(),by()}}const xj=6;function aae(){!Bs()||Uo(u.gcPhase)>Uo("tube")||(Uo(u.gcPhase)<Uo("tube")&&bj("tube"),_v("deux",!1),bR(u.gcTube,xj))}function km(){cQ(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,wE(),Hx(),xk(null),D("tawStick")?.style.removeProperty("opacity"),fj();for(const e of xy)e()}const xy=[];function Ad(e){xy.includes(e)||xy.push(e)}const vy=Math.PI*2,qh=()=>(Q.hauteur||ne.ecranRef)/ne.ecranRef;function BE(e){const t=bu(0,e);return{x:t.x,y:t.y}}function vj(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Ov(e){if(e)return null;const t=xU(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=BE(e),o=vj(n.x,n.y),r=MU(t,o,qh());return r?{o:r,x:n.x,y:n.y,anneaux:wU(r,o)}:null}function F2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const X4=new WeakMap;function Mj(e){let t=X4.get(e);return t||(t=document.createElement("canvas"),X4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function RE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,vy),o>0&&e.arc(t,n,o,0,vy,!0)}function K4(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),RE(e,r,s,a,l),e.clip();for(const[x,w,A,C]of c){const E=Math.max(x,g),k=Math.max(w,y),P=Math.min(A,b),T=Math.min(C,M);if(P-E<.5||T-k<.5)continue;const S=r+(E-r)/h,$=s+(k-s)/h;e.drawImage(t,S*p,$*m,(P-E)/h*p,(T-k)/h*m,E,k,P-E,T-k),bm(e.canvas,(P-E)*p,(T-k)*m)}e.restore()}function FE(e,t,n,o,r,s,i){if(!s.length)return;const a=fL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];K4(e,a,t,n,o,r,g,0,F2(o,r,g.a,g.b,t,n))}e.restore();return}const c=Mj(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=F2(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)K4(c,a,t,n,o,r,m,m.a,F2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",RE(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),bm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function wj(e,t,n,o){const r=Ct.point,s=CU(u,qh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,vy);const i=Math.min(1,s.coeur/(r.coeur*qh()));e.lineWidth=2*r.contour*qh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function Aj(e,t,n,o=te()){if(u.gcOuverture<0)return;const r=Ov(o);r&&FE(e,t,n,r.x,r.y,r.anneaux,!1)}function Cj(e,t,n){if(u.gcOuverture<0)return;const o=Ov(te());if(!o)return;const r=Q.origine;FE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const kj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",P0=new Map;function Z4(){for(const e of P0.keys())e.style.removeProperty("translate");P0.clear()}function Lj(){const e=u.gcOuverture>=0?Ov(te()):null,t=e?D("lavisFond"):null;if(!e||!t){P0.size&&Z4();return}const n=t.getBoundingClientRect();for(const o of eo(kj)){let r=P0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},P0.set(o,r),Ad(Z4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?$h(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function Ej(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=te(),n=BE(t);wj(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const Sj=60,Pj=5e3;let Uv="",My=null,$c=null,br=null,ot=null,Nv=null,bf=null,Qv="",Ql=-1/0,wy=-1/0,Pa=null,xf=!1,ew=0,tw=0,nw=!1;const mo=[],Xc=[];function Ay(){ot&&(ot.width=0),ot=null,Nv=null,bf=null,Qv="",br=null,$c=null,Uv="",My=null,Ql=-1/0,wy=-1/0,Pa=null,mo.length=0,Xc.length=0}const Tj=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function Dj(){return Tj()&&u.gcT>=Je-Sj?!0:(Uv&&Ay(),!1)}const Bj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function $E(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function ow(e,t,n){ot||(ot=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);ot.width=Math.max(1,Math.ceil(e*o)),ot.height=Math.max(1,Math.ceil(t*o));const r=ot.getContext("2d");if(!r){ot=null;return}r.setTransform(o,0,0,o,0,0),Nv=n.peindre(r),bf=n.teinte,Qv=$E(bf(e/2,t/2)),br&&Y$(br,n.astres),Ql=Je-1,mo.length=0,Xc.length=0}const Zt=new Float32Array(8),Rj={};function Fj(e,t){const n=br,{i0:o,i1:r}=V$(n,Ql,e);if(Ql=e,r<=o||!ot)return;const s=ot.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=no(t);for(let a=o;a<r;a++){const c=n.ordre[a];WC(n,c,Zt),s.moveTo(Zt[0],Zt[1]);for(let y=2;y<8;y+=2)s.lineTo(Zt[y],Zt[y+1]);if(s.closePath(),!n.envol[c])continue;z$(n,c,Zt);const l=(Zt[0]+Zt[2]+Zt[4]+Zt[6])/4,f=(Zt[1]+Zt[3]+Zt[5]+Zt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Zt[y]-l,h[y+1]=Zt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=ko(l,f,d,{sorte:"ciel"},zo(J$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||mo.push({p:m,poly:h,couleur:$E(bf?bf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function $j(e){let t=0;for(const r of mo)r.fin>e?mo[t++]=r:Xc.push(r.p);mo.length=t;const n=w0.bouchee/_;let o=0;for(const r of Xc)r.tb+r.T>e-n&&(Xc[o++]=r);Xc.length=o}function Ij(e,t,n,o){nw||(Ad(Ay),nw=!0);const r=u.gcT;if((My!==u.gcDefile||e!==ew||t!==tw)&&(Ay(),My=u.gcDefile,ew=e,tw=t,Uv=`${e}x${t}`),!br){if($c||($c=G$(e,t,bu(Je),Rj,FC(Qe.envol*Qe.densite),Pj)),r>=Je){for(let i=$c.next();;i=$c.next())if(i.done){br=i.value;break}}else if(r!==wy){wy=r;const i=$c.next();i.done&&(br=i.value)}}return Pa=r,xf=o,r<Je||!br?{pouls:0,peint:!1}:r>Cr()&&!mo.length?(ot&&(ot.width=0),ot=null,{pouls:_4(),peint:!0}):((!ot&&r<=Cr()||ot&&r<Ql)&&ow(e,t,n()),!o&&ot&&r>Ql&&Fj(Math.min(r,Cr()),t),$j(r),{pouls:_4(),peint:!0})}const qj=[...gs.echos,[0,Po.opacite]],_j={x:0,y:0,e:0,rot:0,u:0,vers:0},Mc=new Map;function Oj(e,t,n,o,r){const s=o.e*(1+gs.etire*o.u*o.u)*n,i=o.e*(1-gs.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function rw(e,t,n,o){const r=Pa;let s=0;for(const i of t){if(o&&(r-i.p.tb<gs.echoDes*i.p.T||!oE(i.p)))continue;const a=rE(i.p,r-o*i.p.T,n.x,n.y,_j);a&&(s||e.beginPath(),Oj(e,i.poly,1,a,0),s++)}return s>0}function sw(){return!xf&&ot?ot:null}function Uj(e,t,n,o){const r=Pa??u.gcT;if(VO(e,t,n),ot){const s=e.globalAlpha;xf&&(e.globalAlpha=s*(1-Bj((r-Je)/(Cr()-Je)))),e.drawImage(ot,0,0,ot.width,ot.height,0,0,t,n),e.globalAlpha=s}return o&&!xf&&mo.length&&Nj(e,o),Nv}function Nj(e,t){for(const s of Mc.values())s.length=0;for(const s of mo){let i=Mc.get(s.couleur);i||(i=[],Mc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Mc)i.length||Mc.delete(s);const n=Qv||mo[mo.length>>1].couleur,o=e.globalAlpha,r=A$();for(const[s,i]of qj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){rw(e,mo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Mc)rw(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Qj(){return!br||Pa===null?null:xf?Pa>=Cr():H$(br,Pa)}const jj={x:0,y:0,e:0,rot:0,u:0,vers:0},vf=[...gs.echos,[0,Po.opacite]],iw=new WeakMap;function Gj(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(w0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=JN(s.p))}return Math.min(w0.poulsMax,e+o*w0.pouls)}function zj(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)Zj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Oe.palit;i<=0||(e.globalAlpha=i,$2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Jj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Yt((r-s.p.tb)*_/Oe.efface);if(i<=0)continue;e.globalAlpha=i,$2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}oE(s.p);for(let i=0;i<vf.length;i++){const[a,c]=vf[i];if(a)continue;const l=rE(s.p,r-a*s.p.T,t.x,t.y,jj);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Wj(i,a>0,s,l,f);continue}e.globalAlpha=c,$2(e,s,l,f)}}Hj(e)}e.restore()}function Vj(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<ul||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Yt((o-ul)/(nk-ul)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const jv=vf.map(()=>[new Map,new Map,new Map]),IE=new WeakMap;function Jj(){for(const e of jv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Wj(e,t,n,o,r){const s=Xj(n),i=Kj(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=jv[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&IE.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+gs.etire*o.u*o.u),d=o.e*(1-gs.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Hj(e){for(let t=0;t<vf.length;t++){const n=vf[t][1],o=jv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=Tv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?IE.get(s):void 0;l&&(e.globalAlpha=n*it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=l,e.stroke())}}}}function $2(e,t,n,o){const r=n.e*(1+gs.etire*n.u*n.u),s=n.e*(1-gs.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=iw.get(t);i===void 0&&(i=QL(e.measureText(t.ch),t.corps,-t.h/2,t.h),iw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":nE(e,0,0,t.larg,t.couleur,1,Yp.cueilli,t.bord??Oe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const I2=8,aw=new WeakMap,rh=new Map,Yj=512;function Xj(e){let t=aw.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},aw.set(e,t)),t}function Kj(e,t,n){const o=Math.max(0,Math.min(I2-1,Math.floor(n*I2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=rh.get(s),r===void 0){const i=o/(I2-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,rh.size>=Yj&&rh.clear(),rh.set(s,r)}t.crans[o]=r}return r}function Zj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Oe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=zL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const At=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Pt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Jo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function _i(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const bl=1-jt.part,cw=Math.min(jt.passage,jt.part/2),j1={midi:bl/2,crepuscule:bl,minuit:bl+jt.part/2},sh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:j1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:j1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:At(e.haut),bas:At(e.bas),encre:At(e.encre),soleil:At(e.soleil)}));function qE(e){let t=0;for(;t<sh.length-2&&e>sh[t+1].h;)t++;const n=sh[t],o=sh[t+1],r=Jo((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function Cd(e){return e<=bl?0:Math.min(Jo((e-bl)/cw),Jo((1-e)/cw))}const _E=At("#EEF1F5"),OE=At("#1E2947"),eG=me(_E,OE,jt.haut),tG=me(_E,OE,jt.horizon),UE=At("#141A33");function jl(e,t,n,o=0){const r=rG(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Cy(r.haut,nG,Rt.fonceHaut*o,Rt.encreCiel),bas:Cy(r.bas,oG,Rt.fonceBas*o,Rt.encreCiel),contraste:r.contraste*(1+.15*o)}}const nG=At("#0F1426"),oG=At("#232B45"),lw=At(W);function Cy(e,t,n,o){if(uw(lw,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;uw(lw,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function NE(e){return Cy(e,UE,Rt.nuee,Rt.encreMin)}function QE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,NE(e.haut),vF(t))}}function rG(e,t,n){const o=qE(e),{trou:r}=t;let s=me(o.haut,At("#F2D6CC"),n*cs.force),i=me(o.bas,At("#F7E4DC"),n*cs.force*.8),a=me(o.encre,At("#5C1A10"),n*cs.encre);s=me(s,At("#D9D7CF"),r*.9),i=me(i,At("#E6E4DD"),r*.7),a=me(a,At("#0B0B07"),r);const c=Cd(e),l=Bt.contraste*(1+.6*r)*(1-Gv(t))*(1+(jt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,eG),bas:f(o.bas,i,tG),encre:f(o.encre,a,UE),soleil:o.soleil,contraste:l,hautJour:s}}function G1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function uw(e,t){const n=G1(e),o=G1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const sG=qE(j1.midi).haut;function ky(e,t){const n=(G1(e.haut)+.05)/(G1(sG)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-jt.suit*(1-fw(o)/fw(t))}function fw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const jE=.28,iG=.163;function GE(e){return 1-jt.teinte*Math.min(1,Math.max(0,e))}function Br(){const e=od(),t=QE(jl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=ky(t,jE)/GE(t.nuit);return At(Ze).map(o=>Math.min(255,Math.round(o*n)))}function aG(e,t){const n=((e+t)/jt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Mo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function cG(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function Gv(e){const{paliDefi:t,paliDedale:n}=Bt;return e.defi*(t+(n-t)*(e.dedale??0))}const zv=667,kd=375,zE=16,xa=Math.ceil(Math.max(zE,fe.trait.long)*fe.rouge.couchee*1.3)+4,VE=4,lG=Math.max(zE,fe.trait.long*1.5)+4;function uG(e){return 1+fe.profondeur*(e-.5)}const fG=Math.ceil(fe.gouttes*2*(1+fe.rideaux.part)),Ly=10,z1=31,ao=(()=>{const e=_i(z1),t=_i(z1+2);return Array.from({length:fG},()=>{const n=fe.trait.court+e()*(fe.trait.long-fe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(fe.plans-1,Math.floor(s*fe.plans)),kz:uG(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function dG(){const e=ao.length,t=_i(z1+1),n=_i(z1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:JE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function JE(e){return fe.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:Bt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:_i(Bt.graine+1),allure:Bt.allureCalme,largeur:zv,hauteur:kd,pouvoirs:{bleu:0,rouge:0},pluie:dG(),couloirs:tO(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Ey(e=Date.now()){const t=e/1e3/Bt.duree;Sy=Py!==void 0?Py:hG()?j1.minuit:null,Q.heure=Sy??t%1,Q.jours=Math.floor(t)%jt.lunaison}let Sy=null,Py;function cae(e,t=Date.now()){Py=e,Ey(t)}function hG(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function WE(e){const{monte:t,tient:n,retombe:o}=cs;return e<0?0:e<t?Jo(e/t):e<t+n?1:1-Jo((e-t-n)/o)}function pG(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:H.active||H.injecting||u.injecting||c4()?1:0,dedale:c4()?1:0}}function mG(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function gG(e,t){const n=Q.hauteur,o=Mo[e],r=Jv(n)[e].pts,s=tS(t+Q.defile*o.vit,Wv(e,n))/(n/kd);return r[Math.min(r.length-1,Math.round(s/2))].y}function yG(){const e=Q,t=_i(Bt.graine+2+u.defisGagnes),n=pn.plan,o=[.7,1,1.4][n],r=e.largeur*pn.depuis,s=Math.ceil((pn.oiseaux-1)/2)*12*o,i=Array.from({length:pn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:gG(n+1,r-m*pn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(zv*(1-pn.depuis)+40+s),l=Math.round(pn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*pn.cime,duree:l,oiseaux:i}}function bG(e,t,n){const o=n-t.rang*pn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Jo(r*3),c=pn.serre+(1-pn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(pn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:Jo(o/14)*Jo((e.duree-o)/10)}}function xG(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=pn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!dv()?yG():e.fete&&++e.fete.age>pn.etale+e.fete.duree&&(e.fete=null)}function vG(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Bt.allureCalme}function MG(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function HE(e,t){return{lx:e+2*xa,ly:t+VE+lG}}function YE(){const e=Math.min(2,Q.largeur*Q.hauteur/(zv*kd));return Math.min(ao.length,Math.round(fe.gouttes*e*(1+gF())))}function wG(e){const t=e/fe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return fe.penche+fe.sautes*n}function Ty(e,t){return Jo((e-t*fe.tour)/(1-fe.tour))}function AG(){const e=Q.pluie,t=fe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+xa+t*.5,w:t,a:fe.coups.force*(.6+.4*e.alea()),v:fe.coups.vitesse*(.8+.4*e.alea())})}function XE(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function KE(e){const t=fe.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function CG(e,t){let o=0;for(let r=0;r<48;r++)o+=KE(e+(r+.5)/48*t);return o/48}function q2(e){const t=(e+.5)/fe.plans,n=fe.profondeur;return{encre:Math.min(.95,fe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function ZE(){return Math.min(ao.length,Math.ceil(YE()*(1+fe.rideaux.part))+Ly)}function kG(e){const t=Q,n=t.pluie,o=1/(fe.fondu*60),r=MG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=wG(t.image),i=.55+.45*sC(),a=(Ix()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=fe.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=HE(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(AG(),n.prochainCoup=JE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-xa)),d&&(n.coups=[]),n.rideau+=s*1.7+fe.emport*e;const h=YE(),p=CG(-xa,l),m=d?0:fe.flotte.ampleur*.55,g=Math.PI*2/(fe.flotte.rythme*60),y=ZE();for(let b=0;b<y;b++){const M=ao[b],x=Ty(t.pouvoirs.bleu,M.tour),w=Ty(t.pouvoirs.rouge,M.tour)*(1-x),A=1-x-w,C=n.x[b]*l-xa,E=n.coups.length?XE(C):0,k=1.7*(1+2*fe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+fe.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,$=A*k+w*i*S,F=A*(T-P*k)-w*i*c*S,R=A*(1+fe.profondeur*(1.2*M.z-.6))+w,I=F+(x*fe.bleu.remonte-R*fe.emport)*e,B=n.x[b]+I/l,O=n.y[b]+$/f;n.x[b]=B-Math.floor(B),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=w,n.couche[b]=$>.01?F/$:0;const U=fe.rideaux.part*(KE(n.x[b]*l-xa)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Ly/2-b)/Ly))}}function LG(){const e=Q;e.image++;const t=1/(Bt.passage*60),n=pG();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=cs.monte+cs.tient+cs.retombe&&(e.coupAge=-1)),e.allure+=(vG()-e.allure)*Bt.lissage;const o=e.allure*(1-Bt.freinDefi*e.etats.defi);e.defile+=o,e.heure=Sy??e.heure+1/(Bt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%jt.lunaison);const r=dv();mF(Cd(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Bt.vols/3600&&!r&&mG();for(const s of e.vols)s.x-=.35+o*Mo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),xG(),kG(o),rO(e.couloirs)}let Qr=null;function Vv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function dw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let ih=null;function Jv(e){if(ih&&ih.H===e)return ih.plans;const t=_i(Bt.graine),n=Mo.map((o,r)=>{const s=cG(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return ih={H:e,plans:n},n}const EG=14,SG=e=>(30+150*(1-Bt.brume))*(e/375),PG=()=>.06+.3*(1-Bt.brume);function TG(e){return 1+Bt.flou*e.flouMul*.5}function DG(e,t,n){const o=TG(e),r=Vv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])dw(i,a,h,0,n),i.fill();const c=EG,l=SG(n),f=PG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])dw(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function BG(e,t){if(Qr&&Qr.W===e&&Qr.H===t)return Qr;const n=Vv(e,t);if(!n)return null;let o=Qr&&Qr.H===t?Qr.masques:null;if(!o){const r=Jv(t);o=[];for(let s=0;s<Mo.length;s++){const i=DG(Mo[s],r[s],t);if(!i)return null;o.push(i)}}return Qr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Qr}let ah=null;function eS(e){if(ah&&ah.H===e)return ah.m;const t=e/kd,n=Jv(e),o={vit:Mo.map(r=>r.vit),periode:Mo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return ah={H:e,m:o},o}function Wv(e,t){return Mo[e].periode*(t/kd)}const tS=(e,t)=>(e%t+t)%t;function xl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=Wv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-tS(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Pt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let _2=null;const O2=new WeakMap;function nS(e){if(!O2.has(e)){if(!_2){const t=Vv(160,160);if(!t)return null;const n=_i(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);_2=t[0]}O2.set(e,e.createPattern(_2,"repeat"))}return O2.get(e)??null}const RG=At(Ri),FG=At(pu);function oS(e,t,n,o){const r=Q.pluie,s=ZE(),{lx:i,ly:a}=HE(t,n),c=A=>r.x[A]*i-xa,l=A=>r.y[A]*a-VE,f=(A,C,E=1)=>{const k=c(A),P=l(A);e.moveTo(k,P),e.lineTo(k-r.couche[A]*C*E,P-C)},d=K_(),{x:h,y:p}=Q.origine,m=A=>!!d?.dedans(c(A)-h,l(A)-p,ao[A].l*ao[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=aL();if(y>=1)return;const b=y>0?A=>r.vis[A]*(1-Ty(y,ao[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<fe.plans;A++){const{encre:C,epaisseur:E}=q2(A);e.lineWidth=E,e.strokeStyle=Pt(o,C),e.beginPath();for(let k=0;k<s;k++){const P=ao[k];P.plan===A&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Pt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=ao[k];P.plan===A&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const C=b(A);if(C<=0||C>=1||!g(A))continue;const E=ao[A],{encre:k,epaisseur:P}=q2(E.plan),T=m(A)?1-(d?.k??0):1;T<=0||(e.lineWidth=P,e.strokeStyle=Pt(o,k*C*T),e.beginPath(),f(A,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=me(o,RG,fe.pigment),x=me(o,FG,fe.pigment),w=fe.bleu.point;e.strokeStyle=Pt(x,fe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&b(A)===1&&f(A,ao[A].l);e.stroke(),e.fillStyle=Pt(M,fe.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||b(A)!==1)continue;const C=c(A),E=l(A);e.moveTo(C+w,E),e.arc(C,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const C=r.bleu[A],E=r.rouge[A],k=b(A);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const P=ao[A],T=q2(P.plan),S=1-C-E,$=me(me(o,M,C),x,C<1?E/(1-C):0),F=k*(S*T.encre+C*fe.bleu.encre+E*fe.rouge.encre),R=P.l*(S*P.kz+E);R>.3&&(e.strokeStyle=Pt($,F),e.lineWidth=S*T.epaisseur+C*.7+E*.9,e.beginPath(),f(A,R),e.stroke()),C>0&&(e.fillStyle=Pt($,F),e.beginPath(),e.arc(c(A),l(A),Math.max(.35,w*C),0,7),e.fill())}}function $G(e,t,n,o){const r=t.k;e.strokeStyle=Pt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function IG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=bG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Pt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function rS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/bl));return{sx:e*.72,sy:t*(.42-.22*o+.3*Cd(n)),mx:e*.2,my:t*.2}}function qG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function _G(){return!!u.dlLab||dv()||u.gcOuverture>=0}function OG(){const e=te()?0:WE(Q.coupAge),t=jl(Q.heure,Q.etats,e,od());return[...t.bas,...t.encre,255*Gv(Q.etats),...NO(u,Qj())]}function UG(e){return e<.7?Jo(e/.7):Jo((1-e)/.3)}function sS(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function vl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=sS(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Pt(r,.55*Bt.brume*UG(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function NG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),oS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function QG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=sS(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),vl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function jG(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=Mo[n],d=Q.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const w=wI(n,o);if(w<=0)return;xl(e,t,n,d,h,0,w),vl(e,f,c,l,r,w);return}const p=eS(l),m=l/sy,g=MI(n,o,c,l,DO(p,n)*m);if(!g)return;if(g.sec){xl(e,t,n,d,h),vl(e,f,c,l,r);return}const y=xe.monts,b=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:Wv(n,l),crete:w=>TO(p,n,w/m)*m,perle:M,grain:null};xl(e,t,n,d,b,0,1,w=>KO(w,c,l,{...x,grain:nS(w)},g)),vl(e,f,c,l,r,g.brume)}function iS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,Pt(g)),w.addColorStop(1,Pt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=Cd(c.heure),{sx:C,sy:E,mx:k,my:P}=rS(n,o,c.heure);if(A<.99&&(e.fillStyle=Pt(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&jt.lueur>0){const S=jt.lueurPortee*p,$=e.createRadialGradient(k,P,6*p,k,P,S);for(let F=0;F<=8;F++)$.addColorStop(F/8,Pt(Mf,.55*jt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=$,e.fillRect(k-S,P-S,S*2,S*2)}const T=me(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Pt(me(T,Mf,m)),qG(e,k,P,16*p,aG(c.jours,c.heure)),e.fill(),Dg(e,n,o,l,p,1),xl(e,t,1,c.defile*.04,me(y,b,Math.min(1,x*.35)),o*.7),SF(e,n,o,l,NE(g),a,c.defile,c.image),hC(e,l,p,0,y,c.defile,f),w}const U2=8;function GG(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Cd(a.heure),{sx:y,sy:b,mx:M,my:x}=rS(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,C=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),Mf,c),P=jt.lueurPortee*m;return{peindre:T=>iS(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,S)=>{const $=(Math.min(U2-1,Math.floor(Math.max(0,S/n)*U2))+.5)/U2;let F=me(l,f,$);w>0&&Math.hypot(T-y,S-b)<w&&(F=me(F,C,E));const R=Math.hypot(T-M,S-x);return c>.01&&jt.lueur>0&&R<P&&(F=me(F,Mf,.55*jt.lueur*c*Math.pow(1-R/P,2))),R<16*m&&(F=k),F},astres:{sx:y,sy:b,rs:w,mx:M,my:x,rl:A}}}function zG(e,t,n){if(t<1||n<1)return;const o=BG(t,n);if(!o)return;const r=Q,s=te(),{trou:i}=r.etats,a=Gv(r.etats),c=a/Bt.paliDedale,l=s?0:WE(r.coupAge),f=od(),d=jl(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=yU(n,r.defile,()=>eS(n),s),M=Dj()?Ij(t,n,()=>GG(o,t,n,l?jl(r.heure,r.etats,0,f):d,c,i,f),s):null,x=zO(e,t,n,r.origine,Gj(M?.pouls??0,s));if(x?.couvre){e.save(),JO(e,x,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Rt.defi*r.etats.defi),C=bF(A,w),E=M?.peint?Uj(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):iS(e,o,t,n,d,{lueurs:C,attenue:A},{ef:c,et:i},f),k=u.gcPhase==="retour"?ir():null;for(let S=0;S<Mo.length;S++){const $=Mo[S];if(k!==null)jG(e,o,S,k,m,g,y,s);else if(!b)xl(e,o,S,r.defile*$.vit,me(m,g,Math.min(1,y*$.prof))),vl(e,$,t,n,m);else if(!b.parti[S]){const R=me(m,g,Math.min(1,y*$.prof)),{dec:I,opacite:B}=b,O=sw();xl(e,o,S,I[S],R,0,B[S],null,O),O?QG(e,o,$,m,B[S],O):vl(e,$,t,n,m,B[S])}const F=me(m,g,Math.min(1,y*($.prof+.25)));for(const R of r.vols)R.plan===S&&$G(e,R,n,F);r.fete&&r.fete.plan===S&&IG(e,r.fete,me(m,g,Math.min(1,y*($.prof+.25)*pn.encre))),S===0?(Dg(e,t,n,C,w,.35),hC(e,C,w,1,m,r.defile,A)):S===1&&Dg(e,t,n,C,w,.12)}const P=y/(1-a)*bn.encre;if(fO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Mo.map(S=>Pt(me(m,g,Math.min(1,P*S.prof)))),image:r.image}),!s){const S=me(me(m,g,Math.min(1,y*1.8)),A1,.5*xF(C)),$=b?sw():null;$?aL()<1&&NG(e,o,S,$):oS(e,t,n,S);const F=me(m,g,Math.min(1,y/(1-a)*1.8));dO(e,r.couloirs,r.origine.x,r.origine.y,R=>Pt(F,R))}const T=nS(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){Vj(e,s),zj(e,x.sphere,s);const S=gv(u,s);fU(e,t,n,x.sphere,S),HO(e,x,t,n,Pt(g)),dU(e,t,n,x.sphere,S)}if(Aj(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(l*cs.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*l*cs.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}k!==null&&x&&ZO(e,t,n,k,p,m,Mf,s,S=>WO(S,x,t,n)),e.restore()}const Mf=At(Ze),Be={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function vu(){return IR(u.smokeTimer,u.agite,u.penche)}function VG(e){const t=Math.abs(e),{min:n}=Be.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function JG(e){const[t,n]=jR(e);return[t+Be.recul,n*(1-Be.recul/4)]}function WG(e){const t=vu(),[n,o]=e==="queue"?JG(t.queue):GR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function hw(e,t,n,o,r){const[s,i]=WG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function HG(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),hw("queue",o.queue,Be.vie,Be.eventail,n);const r=VG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Be.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Be.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);hw(r.de,o.filPointe,i,a,n)}function Gl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Hv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function aS(e){const t=Be.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function cS(e){return 1-Hv((Gl(e)-aS(e))/Be.bascule.fondu)}function lS(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function YG(e){return Hv(lS(e))}function XG(){const e=Be.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=aS(n);if(Gl(n)<o)continue;n.defait=!0;const r=n.large??Be.eventail,s=e.chance*(r/Be.eventail)*(n.dePointe?Be.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Yv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Be.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Be.eventail)*Math.max(e.col,uS(n))-i),a:tm*(n.life/n.maxLife)*e.densite,fondu:Be.bascule.fondu*n.maxLife,avance:(Gl(n)-o)/Be.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function KG(e){return Math.min(1,(e.debut??Be.bascule.debut)+(e.avance??0)*Be.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function ZG(e){return Q.pluie.coups.length?XE(e+(Q.largeur-u.width)/2):0}function ez(){if(te())return;const e=Be.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?KG(n):Gl(n),e.depart),r=ZG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Be.coup.agite*r)*i*o,n.x-=Be.coup.etire*r*o,n.bulle){const a=Hv(lS(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Yv(e){const t=e.large??Be.eventail,n=e.dePointe?Be.pointe.trait:Be.trait;return(n+(t-n)*Math.pow(Gl(e),Be.courbe))*uS(e)*(1-Be.bascule.amincit*(1-cS(e)))}function tz(e,t){const n=Be.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function uS(e){const t=Be.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Gl(e),t.depart)*(2*r-1)}function nz(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const w=r[m],A=Yv(w)/2;s.push([w.x-M*A,w.y+b*A]),i.push([w.x+M*A,w.y-b*A])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Ft=Tt;function fS(e,t){const n=Ft;Ft=e;const o=t();return Ft=n,o}function ur(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Bx(e),s=Rx(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=Ft;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,Ft=h/n;const p=t();return u.birdX=f,u.birdY=d,Ft=h,p}function dS(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return x1(u.birdX,u.birdY,Ft,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return x1(u.birdX,u.birdY,Ft,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(Ft+n)*(Ft+n)}function hS(){const{birdX:e,birdY:t}=u,n=Ft*.7;return[[e,t],[e-Ft,t],[e+Ft,t],[e,t-Ft],[e,t+Ft],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Xv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of hS())if(Eg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Eg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function oz(e){const t=H8(e);for(const[n,o]of hS())if(Eg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Kv(e){return td(e,u.height).some(([t,n,o,r])=>x1(u.birdX,u.birdY,Ft,t,n,o-t,r-n))}function pw(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(Ft+t)*(Ft+t)}function rz(e,t){return x1(u.birdX,u.birdY,Ft,e.x-t,(e.y??0)-t,t*2,t*2)}function pS(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Ie()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+Ie()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function sz(){Gi("ramassable");const e=u.width+22;u.relic={x:e,y:pS(e,13),s:13,bob:0,rot:0}}function iz(){Gi("ramassable");const e=u.width+22;u.braise={x:e,y:pS(e,11),s:11,bob:0,rot:0}}const Dy={taille:15,pousse:2.4};function az(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Dy.taille}function cz(e){if(!ur(e,()=>dS(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Tt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Ms(e),e.vx0=r*Dy.pousse,e.vy0=s*Dy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function lz(){if(u.svPhase==="none"){Tx(u)||(u.svTimer--,u.svTimer<=0&&uz());return}u.svT++,u.svPhase==="salve"&&u.svT>=mn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=mn.repit&&(u.svPhase="none",u.svT=0,Zf(u,"sv"))}function uz(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,ac(),cm()}function fz(){return u.svPhase==="repit"}function dz(e){return Math.max(mn.intervalleMin,Math.round(e/mn.cadence))}function hz(){return Math.max(mn.mecheMin,EC(Xn(mn.pres,mn.loin)))}function pz(e){const t=e<mn.carrees,n=t?e/mn.carrees:(e-mn.carrees)/(1-mn.carrees),o=n<mn.gigognes?"gigogne":n<mn.gigognes+mn.muettes?"muette":"simple";return{carree:t,variante:o}}function mz(e,t,n,o,r=mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function gz(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const mw={meche:hz,hauteur:(e,t)=>mz(e,gz(),t,u.height-t)};function yz(){Gi("decor");const{carree:e,variante:t}=pz(Ie());e?Sh(t,mw):Eh(t,mw)}function bz(){u.bouOn=!1,u.bouT=0,u.bouPh=0,rF()}function xz(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ee.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function mS(){Zx()&&xz()}function By(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function vz(e){return fS(ee.r,()=>ur(e,()=>e.t==="gate"?Xv(e):Kv(e)))}function gS(e){const t=e.w??ye,n=V(u.birdX,e.x,e.x+t),o=e.t==="couloir"?td(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=V(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function Zv(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:vB})}function Mz(e){const[t,n]=gS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},$x(Math.atan2(n-u.birdY,t-u.birdX),.75),tf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function wz(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(lk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function yS(e,t){const[n,o]=gS(e),r=t.length;e.t==="couloir"?Wg(e,t):wz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),Z3(a.x,a.y??0),Z3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;tf(n,o,s,0,1),$x(Math.atan2(o-u.birdY,n-u.birdX),1),qx(n,o,ee.trophMur),Zv(ee.ptsMur,n,o)}function Az(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Ms(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ee.r,s=u.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;$x(Math.atan2(n,t),i?.6:.25),tf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,qx(r,s,ee.trophObjet),Zv(ee.ptsObjet,r,s))}function Cz(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||vs(t)||Dr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&vz(t)&&Mz(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ee.r+By(t);r>=s||Az(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function kz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function Lz(){const e=tF().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||vs(o)||Dr(o)||!kz(o))continue;if(o.t==="couloir"||o.t==="gate"){fS(t,()=>ur(o,()=>o.t==="gate"?Xv(o):Kv(o)))&&yS(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+By(o))continue;if(i<t*ee.popDetruit){o.dead=!0,tf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(qx(o.x,o.y??0,ee.trophObjet),Zv(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Ms(o),o.tnTouche=1;const a=1-i/(t+By(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ee.popRepit),_x(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;tf(u.birdX+Math.cos(r)*ee.r,u.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function Ez(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,_x(.4)):(u.bouPh+=ee.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ee.dur),Cz(),u.bouT<=0&&(u.bouOn=!1,Lz())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&yS(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));oF()}function Sz(){u.slowWave=Qt.dur,u.slowGraine=Math.random()}function zl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function V1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Qt,a=u.height,c=zl(e/i)*zl((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function bS(e){const{veines:t,veineL:n}=Qt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function xS(){return Qt.dur-u.slowWave}const Pz=new Set(["mote","dislo","bcercle","betoile","batt"]);function vS(e,t,n,o){return zl((u.width-e)/n)*zl(t/o)}function Tz(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||Pz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Ts(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=vS(o.x,i,Qt.ecluseAmont,Qt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=gw(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ka(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:gw(r,i,c)})}return{ecluses:t,cailloux:n}}function gw(e,t,n){const o=n+Qt.caillouPad;return vS(e,t,o*Qt.caillouAmont,o*Qt.caillouAval)}function Ry(e,t,n,o,r){return e<t?zl(1-(t-e)/o):e>n?zl(1-(e-n)/r):1}function Fy(e,t,n){const o=Qt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*Ry(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*Ry(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:eM(t,r,n)}}function Dz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Qt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function eM(e,t,n){const o=Qt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ry(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function MS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Qt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function Bz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Qt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function Rz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Qt,r=Bz(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=xS();let p=f;for(let b=0;b<3;b++)p=f-V1(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+V1(p,l,h),y=Fy(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:MS(bS(p),m,h)*eM(l,f+y.y-g,e)})}}function Fz(e,t){const{caillouPousse:n,caillouPousseR:o}=Qt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function $z(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Qt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=xS();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=bS(g.ligne),b=Fy(g.ligne+V1(g.ligne,g.hx,m),g.hx,t),M=Dz(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let w=g.hx+x,A=g.x+x;const C=w>u.width;C&&(w-=u.width,A-=u.width);const k=Fy(g.ligne+V1(g.ligne,w,m),w,t).y-g.hy,P=C?k:Math.max(-2,Math.min(Qt.glisse,k));g.y+=P,g.x=A,g.hx=w,g.hy+=P,g.lum=MS(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,S=g.y-u.birdY,$=T*T+S*S;if(e&&$<d&&$>.01){const F=Math.sqrt($),R=(1-F/r)*s;g.vx+=T/F*R,g.vy+=S/F*R}e&&Fz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=eM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function Iz(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=Tz();e&&(Rz(t),u.slowWave--),$z(e,t)}const wS=Math.PI/180;function No(e,t=0,n=1){return e<t?t:e>n?n:e}function yw(e){const t=No(e);return t*t*(3-2*t)}function Lm(e=Xe.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=Ht(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return No(1-(o-n)/Math.max(1,r-n))*t.fade}function qz(e){return Xe.loin*Math.pow(Xe.pres/Xe.loin,No(e))}function AS(){if(u.apercu)return 0;if(u.tnPhase==="warn")return Xe.pressent*Math.min(1,u.tnWarn/wh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(Xe.pressent+(1-Xe.pressent)*Lm())}function CS(e=!1){return e?AS():u.peur.effroi}function _z(e,t,n=!1){const o=CS(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+Ht()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return kS(e,t,a/l,c/l,o)}function kS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const T0=["Non","!"],J1=.3,LS=5,ES=3.5,SS=bx,xr=3,bw=56,xw=20;function $y(e,t,n,o){return e*(t+n+o*J1)+Math.max(0,e-1)*2*o*J1}function Oz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*J1,i:1}),s+=t+n+3*o*J1;return r}function PS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function vw(e){if(Math.cos(e)<-.9)return!1;const t=SS+PS(e,bw,xw)+Xe.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=xr+bw/2,s=xr+xw/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function Uz(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Xe.eventail*wS;let c=a;if(!vw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&vw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function Nz(e=Math.random){const{peur:t}=u;t.effroi+=(AS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Lm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/qz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Xe.maxi&&Uz(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Xe.duree)}}function Qz(e,t,n,o){const r=No(e.age/Xe.duree),s=1+Xe.grossit*e.p,i=Xe.corps*s,a=t*s+2*LS,c=i+2*ES,l=1-Math.pow(1-r,3),f=yw(e.age/5),d=SS+PS(e.a,a,c)*f+Xe.elan*e.loin*l;return{x:No(e.x+Math.cos(e.a)*d,xr+a/2,n-xr-a/2),y:No(e.y+Math.sin(e.a)*d,xr+c/2,o-xr-c/2),l:a,h:c,corps:i,echelle:f*(1+Xe.rebond*Math.sin(Math.PI*No(e.age/11))),rot:e.penche*Xe.penche*wS*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-yw((r-.6)/.4))}}function jz(e){return e<=0?0:e<.34?1:e<.67?2:3}function TS(e,t,n,o){const r=Xe.corps+2*ES,s=t-18-r<xr,i=e+12+n>o-xr;return{x:No(i?e-12-n/2:e+12+n/2,xr+n/2,o-xr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Gz=LS;function zz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=No(r-c-5,0,7);if(l<1.5)return null;const f=a?No(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:No(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function wf(e,t=0,n=1){return e<t?t:e>n?n:e}function N2(e){const t=wf(e);return t*t*(3-2*t)}function Vz(){return u.injecting||u.dlLock?0:Lm(Ot.portee)}function Jz(e){return Ot.videLoin*Math.pow(Ot.videPres/Ot.videLoin,wf(e))}function Wz(e){return Ot.cadLoin*Math.pow(Ot.cadPres/Ot.cadLoin,wf(e))}function Hz(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Ht()*1.5,r-bx),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Yz(){return Math.floor(Ot.plafond*u.avale.entree)}function Xz(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Vz();o>0&&n.entree===0&&(n.entree=u.souffle);const r=Yz(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/Jz(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Ot.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Wz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Ot.maxi&&(n.charge=Math.max(0,n.charge-1),Hz(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Ot.chute)}function Kz(e){const t=wf(e.age/Ot.chute),n=Ht()*cn.dessin*.7,o=Ot.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Ot.tours*2*Math.PI*Math.pow(r,1.2),a=N2(e.age/5)*(1+.3*Math.sin(Math.PI*wf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=bx+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Ot.corps*(1+Ot.grossit*e.q),echelle:a*(1-.85*N2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-N2((t-.82)/.18)}}function DS(e){return`−${e}`}function Zz(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Ot.corps,o),texte:DS(t.perdu)}}function tM(e,t=0,n=1){return e<t?t:e>n?n:e}function BS(){return Ht()*cn.dessin*1.3}function eV(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=BS()+zn.plein,o=Math.max(n+1,zn.portee*Ht());return Math.pow(tM(1-(t-n)/(o-n)),zn.monte)*e.fade}function tV(e){const t=u.happe;t.age++;const n=eV(),o=n>t.e,r=o?zn.tension:zn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-zn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=tM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const nV=-3;function oV(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-nV,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),zn.partie)*Math.min(1,y/8);let M=o*zn.longueur*b;if(M>0){const A=Math.max(0,r-s-zn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*l)*zn.pince*f*b*(.4+.6*tM(M/10));return w-=zn.courbe*M*M/28,a||(w+=zn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+l*w]}}function rV(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return oV({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:BS(),age:o.age,reduit:t})}const sV=9;function iV(){u.serieAge=0,rq()}function aV(){u.smoke.push({x:u.birdX-sV,y:u.birdY,vx:-1.6,vy:0,life:Te.vie,maxLife:Te.vie,r0:Te.taille,a:Te.encre,derive:Te.emporte,gonfle:Te.taille*Te.gonfle,porte:!0})}function cV(){const e=u.serieAge;e<0||(e%f2.ecart===0&&aV(),u.serieAge=e+1>(f2.bouffees-1)*f2.ecart?-1:e+1)}function lV(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function uV(e){const t=(e%sn.cadence+sn.cadence)%sn.cadence/sn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function fV(e){return 1+sn.ampleur*uV(e)}const Mw=8;function dV(e){const t=[];for(const n of[0,sn.anneau*sn.second]){const o=(e-n)/sn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:Mw+(sn.rayon-Mw)*r,encre:sn.encre*(1-lV(o)),trait:sn.trait*(1-.6*o)})}return t}const hV=Math.ceil(sn.anneau*(1+sn.second));function RS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const ww=8;function pV(e){const t=e/Wn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:ww+(Wn.rayon-ww)*n,encre:Wn.encre*(1-RS(t)),trait:Wn.trait*(1-.6*t)}}function mV(e){return e<0||e>=Wn.rentre?null:RS(e/Wn.rentre)}function gV(e){return e>=Wn.yeuxApres&&e<Wn.yeuxApres+Wn.yeux}const yV=Math.max(Wn.anneau,hV,Wn.rentre,Wn.yeuxApres+Wn.yeux);function Q2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function FS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=d1;if(e<t){const g=Q2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*Q2(h),a:f*(h<d?1:1-Q2((h-d)/(1-d)))}}function bV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function xV(){if(bV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Ic=[];function vV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function $S(){const e=u.coeursPerdus;for(;Ic.length>e.length;)Ic.shift()?.remove();for(;Ic.length<e.length;)Ic.push(vV());e.forEach((t,n)=>{const o=FS(t.age),r=Ic[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function MV(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>d1.elan&&(t.glisse+=d1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>FS(t.age)!==null)}(Ic.length||u.coeursPerdus.length)&&$S()}function nM(){u.coeursPerdus=[],$S(),WF()}const wV=8;function IS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>wV,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,w=x*x;for(let A=Math.max(0,Math.floor(g-x));A<=Math.min(n-1,Math.ceil(g+x));A++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=A*t+C;(C-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(x/2),C=g-Math.floor(w/2);for(let E=Math.max(0,C);E<Math.min(n,C+w);E++)for(let k=Math.max(0,A);k<Math.min(t,A+x);k++){const P=E*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,T=Math.floor(k/t);m+=P,g+=T,P<y&&(y=P),T<b&&(b=T),P>M&&(M=P),T>x&&(x=T)}const w=h.length||1,A=m/w+.5,C=g/w+.5;let E=0;for(const k of h){const P=Math.hypot(k%t+.5-A,Math.floor(k/t)+.5-C);P>E&&(E=P)}return{pixels:h,cx:A,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function AV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const CV=2;function qS(e,t=1024){const n=CV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function kV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Iy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(kV(e,t,n,o,r)),i.putImageData(a,0,0),s}function _S(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const _h=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function LV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-We.lancer*(1-Math.exp(-r/We.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=_h(1-o/We.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(_h(o/.14),_h((1-o)/.45))}}function OS(e){return e*We.ecart}function EV(e){return OS(Math.max(0,e-1))+We.effrite+We.vie[1]}const SV={cote:40,haut:220,bas:20};function j2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const W1=new Set;function PV(){for(const e of W1)e.boucle.stop(),e.cv.remove();W1.clear()}function TV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function US(e,t,n){if(TV())return!1;const o=jL(e,SV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=IS(a,i,o.ch,f,{forme:"rond",petite:We.petite*s,grande:We.grande*s},Math.random),h=_S(a,i,f,o);if(!h||!d.length)return!1;const p=qS(d),m=Iy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,S)=>{const $=T.cx/s,F=T.cy/s,R=AV(T.cy,o.lignes),I=o.lignes[R],B=I?(I.haut+I.bas)/2/s:F,O=(o.gauche+o.droite)/2/s,U=Math.atan2(F-B,$-O)+(Math.random()-.5)*.8,J=We.eclat[0]+Math.random()*(We.eclat[1]-We.eclat[0]),j=Math.max(1.2,2*T.rayon/s),Y=_h((j-We.petite)/Math.max(.5,We.grande-We.petite));g.push({b:{x:$,y:F,d:j,depart:OS(R)+Math.random()*We.effrite,vie:We.vie[0]+Math.random()*(We.vie[1]-We.vie[0]),ex:Math.cos(U)*J,ey:Math.sin(U)*J,vitesse:We.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:We.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:We.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=yn(j2("--muted"),We.cerne.gris),M=yn(j2("--bad"),We.cerne.faux),x=j2("--surface"),w=yn(x,We.reflet),A=yn(x,0),C=EV(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:S,place:$,faux:F}of g){const R=LV(T,E);if(!R)continue;const I=T.d*R.s/2;if(R.encre>0){r.globalAlpha=R.encre;const J=S.x1-S.x0+1,j=S.y1-S.y0+1,Y=J/s*R.s,X=j/s*R.s;r.drawImage(m,$.x,$.y,J,j,R.x+(S.x0/s-T.x)*R.s,R.y+(S.y0/s-T.y)*R.s,Y,X)}if(y(S)||R.cerne<=0)continue;r.globalAlpha=.9*R.cerne;const B=R.x-.36*I,O=R.y-.4*I,U=r.createRadialGradient(B,O,0,B,O,I*.6);U.addColorStop(0,w),U.addColorStop(.6,w),U.addColorStop(1,A),r.fillStyle=U,r.beginPath(),r.arc(R.x,R.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc(R.x,R.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Vi({step(){E+=1e3/to;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<C?!0:(P.boucle.stop(),P.cv.remove(),W1.delete(P),!1)},draw:k}),GL(o,n),k(),W1.add(P),P.boucle.start(),!0}let Ae=null,NS=null,Em=0,ni=0,Sm=!1,H1=1,qy=[],Oh=0;const QS=560,jS=320,DV=QS+jS,GS=1e3;function Af(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function BV(e,t){HS(),Em=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();NS=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Fl(t),s.style.setProperty("--mult-l",`${$V(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),u1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;Af(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function RV(){return Ae}function zS(e,t){Ae&&(Ae.classList.add("en-paire"),Af(Ae,e,t))}function FV(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&zS(t.left+t.width/2,t.top)}function $V(e){return Math.max(Fl(Math.max(1,e)).length,...pk.map(t=>Fl(t).length))}function IV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,Af(Ae,n.left+n.width/2,n.top)}function qV(){return NS}function _V(){Ae?.classList.add("withmult")}function VS(e){if(Sm){H1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Fl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Pm()&&(n.offsetWidth,n.classList.add("saut"))}const JS=840;function Pm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function OV(e){oM(),Ae&&(Sm=!0,qy=[setTimeout(()=>rM(e,!0),u1.descente+u1.lecture)])}function oM(){for(const e of qy)clearTimeout(e);qy=[],Sm=!1,H1=1}function UV(e){WS(e),oM();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(rM(e),!0)}function rM(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Oh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Oh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Sm=!1;const f=H1;H1=1,f>1&&VS(f)};if(Pm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Ae!==n||r!==Oh)return;const f=Math.min(1,(performance.now()-c)/JS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function NV(){Ae?.classList.add("acquis")}function WS(e){Em=Math.max(0,Math.floor(e))}const QV=620;function jV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=a8(Em,e),r=parseInt(n.textContent??"",10)||0;if(ni&&cancelAnimationFrame(ni),ni=0,Pm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),Aw(n,{nombre:5,retard:80,teinte:"faux"}),Aw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/QV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),ni=a<1?requestAnimationFrame(i):0};ni=requestAnimationFrame(i)}function GV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const _n={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function Aw(e,t={}){if(Pm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??_n.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=_n.min+Math.pow(Math.random(),1.6)*(_n.max-_n.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=_n.eclatMin+Math.random()*(_n.eclatMax-_n.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(_n.monteeMin+Math.random()*(_n.monteeMax-_n.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*_n.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*_n.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+_n.etalement+50)}}function zV(){if(!Ae)return;const e=Ae;Ae=null,US(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},GS)}function HS(){ni&&cancelAnimationFrame(ni),ni=0,oM(),Oh++,Em=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function VV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Af(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Af(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},jS)},QS)}const ut={setMult:VS,start:BV,toEl:IV,origine:qV,showMult:_V,porterFerveur:OV,valider:UV,fondre:rM,miser:WS,entamer:jV,acquire:NV,setValue:GV,bloc:RV,placer:zS,suivre:FV,evaporate:zV,kill:HS,home:VV};function YS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function Cw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const XS=e=>Math.min(5,Math.max(1,e));function KS(e){return Yf(Math.round(XS(e.p)))}function ZS(e){return e.mode==="ressort"?e.cible:KS(e)}function JV(e,t,n){e.v=t,e.cible=Yf(Math.round(XS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function WV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Tm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const kw=4;function HV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/kw;for(let i=0;i<kw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Tm(e,e.cible),!1):!0}function YV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const XV=1/60;let ze=YS(),_y=null,D0=!1,Cf=!1,Oy=1,Dm=0,Uy=[],e9=()=>{},Kc=null,G2=0,Lw=0,wc=1,Ns=[],vr=0;function sM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const iM=()=>Dm*st.repere,B0=()=>st.ecart;function KV(e){re(e),Uy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Uy.push({el:n,u:t})}}function ZV(){const e=D("tiLuCorps");e&&!sM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(st.vibre)}catch{}}function t9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=L0(e)),n&&(n.textContent=Fl(sf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${L0(e)}, mise ${Fl(sf(e))}`)}function kf(){const e=iM();for(const n of Uy){const o=YV(n.u,ze.p,st.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/st.fondu),i=e-o.y*B0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=KS(ze);t!==Oy&&(Oy=t,t9(t),ZV(),e9(t))}function Uh(){_y??=Vi({step:()=>HV(ze,XV,st.raideur,st.amorti),draw:kf}),_y.start()}function Ny(e){if(JV(ze,e,st.elan),sM()){Tm(ze,ze.cible),kf();return}Uh()}function eJ(e,t){const n=e-t.getBoundingClientRect().top,o=st.rayon,r=Math.max(-1,Math.min(1,(iM()-n)/(o*B0())));return Yf(Math.round(Math.min(5,Math.max(1,ze.p+o*Math.asin(r)))))}function tJ(e){e.addEventListener("pointerdown",n=>{if(!(!D0||Cf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Kc=n.pointerId,ze.mode="tire",ze.v=0,wc=ze.p,G2=Lw=n.clientY,Ns=[{t:n.timeStamp,y:n.clientY}],Uh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Kc||ze.mode!=="tire")return;const o=n.clientY-G2;for(G2=n.clientY,wc+=o*st.sensibilite/B0(),ze.p=Cw(wc,st.elastique),Ns.push({t:n.timeStamp,y:n.clientY});Ns.length>2&&n.timeStamp-(Ns[0]?.t??0)>100;)Ns.shift()});const t=n=>{if(n.pointerId!==Kc||(Kc=null,ze.mode!=="tire"))return;if(Math.abs(n.clientY-Lw)<4){WV(ze,eJ(n.clientY,e)),sM()?(Tm(ze,ze.cible),kf()):Uh();return}const o=Ns[0],r=Ns[Ns.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Ny(s*st.sensibilite/B0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{D0&&(Dm=e.clientHeight,n9(),kf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!D0||Cf)return;ze.mode!=="tire"&&(wc=ze.p),ze.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;wc-=o*st.molette/B0(),ze.p=Cw(wc,st.elastique),Uh(),vr&&clearTimeout(vr),vr=setTimeout(()=>{vr=0,Ny(0)},130)},{passive:!1})}let Ew=!1;function n9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${st.largeur}px`),t("--repere",`${iM()}px`),t("--lu-echelle",String(st.badge)),t("--cran-echelle",String(st.cranEchelle)),t("--cran-ms",`${st.cranMs}ms`),t("--jouer-d",`${st.bouton}px`),t("--jouer-y",`${Dm*st.boutonHaut}px`),t("--jouer-bord",`${st.boutonBord}px`)}function nJ(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(Ew||(Ew=!0,tJ(t)),e9=e,Dm=t.clientHeight,n9(),KV(n),ze=YS(1),Oy=1,Cf=!1,D0=!0,t9(1),kf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function oJ(){vr&&(clearTimeout(vr),vr=0),ze.mode==="tire"&&Ny(0),Cf=!0,Kc=null;const e=ZS(ze);return D("tiRoulette")?.classList.add("valide"),e}function rJ(){return ZS(ze)}function sJ(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function o9(){D0=!1,Cf=!1,Kc=null,vr&&clearTimeout(vr),vr=0,_y?.stop(),Tm(ze,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=Yn.vitrail,qe=EB,Oi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Bo=(e,[t,n])=>Oi((e-t)/(n-t)),Wo=e=>{const t=Oi(e);return t*t*(3-2*t)},Y1=e=>{const t=Oi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Qy=e=>1-(1-Oi(e))**3;function z2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function iJ(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Oi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const va=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function aJ(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const Sw=(1+Math.sqrt(5))/2,cJ=(()=>{const e=[];for(const t of[-1,1])for(const n of[-Sw,Sw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Ci=e=>cJ[e],aM=(()=>{const e=(r,s)=>{const i=Ci(r),a=Ci(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function r9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const qc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Io=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],es=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],X1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],s9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],R0=e=>es(e,1/(Math.hypot(...e)||1));function Pw(e,t,n,o){const r=qc(e,t),s=Math.cos(o),i=Math.sin(o);return Io(t,Io(Io(es(r,s),es(s9(n,r),i)),es(n,X1(n,r)*(1-s))))}function jy(e,t){const[n,o,r]=aM[e],s=[Ci(n),Ci(o),Ci(r)].map(c=>r9(c,t.a)),i=R0(Io(Io(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function lJ(e,t,n,o,r,s){const i=qe.petale,[a,c,l]=aM[e],[f,d,h]=[Ci(a),Ci(c),Ci(l)].map(U=>r9(U,t.a)),p=(U,J)=>{const j=es(Io(U,J),.5);return es(j,1+(1/Math.hypot(...j)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,J,j)=>{const Y=R0(s9(qc(J,U),qc(j,U)));return X1(Y,Io(Io(U,J),j))<0?es(Y,-1):Y},x=Math.floor(va(e+.5)*3)%3,[w,A,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=R0(qc(A,w)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*va(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*va(e+.8)));let P=i.angle*o+k;Math.hypot(...Pw(C,w,E,.1))<Math.hypot(...C)&&(P=-P);const T=U=>{const J=qc(U,w),j=qc(J,es(E,X1(J,E)));return Pw(Io(U,es(j,i.pointe*s+i.effile*o)),w,E,P)},[S,$,F,R,I,B]=[f,d,h,m,g,y].map(T),O=(U,J,j)=>({pts:[b(U),b(J),b(j)],n:M(U,J,j)});return{faces:[O(S,R,B),O(R,$,I),O(B,I,F),O(R,I,B)],bord:[S,R,$,I,F,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:R0(Io(Io(f,d),h))}}function i9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function Tw(e){return 1-(1-Wo(Bo(Math.min(e,le.monte[1]),le.monte)))**1.65}function Mu(e,t){const n=Tw(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*Y1(Bo(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*Tw(r)}}function Dw(e,t){if(t<0||t>=le.casse)return null;const n=Mu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Bw(e,t){const n=Mu(e,t);return[n.cx,n.cy]}const Bm=e=>e-le.pose[0];function Gy(e){const t=Bm(e);if(t<=0)return 0;const n=e-(le.casse-2*qe.souffle.periode);return Wo(t/qe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/qe.souffle.periode))}function uJ(e,t){const n=Bm(t),o=n<=0?0:Wo(n/qe.murmure.entree);let r=0,s=0,i=0;for(const a of qe.murmure.vagues){const c=a.tour*n+a.ph,l=R0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=X1(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=qe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function fJ(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function dJ(e,t){const n=f1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function hJ(e,t){const n=le.escortes,[o,r]=e.p0,s=dJ(n,t),i={...Mu(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=c=>{const l=jy(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return aM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*l/(n-1),col:s[l]}))}function a9(e,t,n,o){const r=Bm(o),s=Wo((o-t.arrivee)/12),i=.42+.58*Y1(Bo(o,le.ferme)),a=Qy((o-t.arrivee)/qe.nait),c=(qe.petale.min+(1-qe.petale.min)*Gy(o))*s,l=lJ(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=uJ(l.n,o),m=1+(qe.souffle.ampl*Gy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*qe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*qe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Wo(r/qe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*va(w))+6.28*va(w+.3))+.4*Math.sin(r*(.11+.05*va(w+.7))+6.28*va(w+.9)),C=Math.max(0,A-qe.chaos.seuil)/(1-qe.chaos.seuil)*y*qe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const T=Math.hypot(k,P)||1,S=k/T*C,$=P/T*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const R=g(F);return[R[0]+S,R[1]+$]}),col:t.col,a:Oi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function pJ(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=Mu(t,n);for(const s of e.escortes)n>=s.arrivee&&a9(o,s,r,n);return o}function mJ(e,t,n){const o=le.casse-1,r=Mu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=a9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function gJ(e){const t=qe.feuille;e.t++;const n=Wo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=qe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function c9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function yJ(e,t){const n=qe.rond;e.touche&&(e.x-=e.vent*Wo(e.t/45));const o=c9(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],C=o[(w+1)%r];o.push([(A[0]+C[0])/2,(A[1]+C[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function bJ(e,t,n,o){const r=Bm(n);if(n>=le.casse||r<=10)return;const s=qe.miette,i=n-(le.casse-2*qe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%qe.souffle.periode===qe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Mu(t,n),l=1+qe.souffle.ampl*Gy(n),f=e.escortes.filter(d=>n>=d.arrivee&&jy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=jy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function xJ(e,t,n,o,r){Number.isFinite(o)&&bJ(e,n,o,r),o===le.casse&&e.escortes.length&&mJ(e,n,r);for(const i of e.feuilles)gJ(i),e.rond&&yJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=qe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function vJ(e,t){const n=[];for(const o of e.feuilles){const r=c9(o).flat(),s=iJ(o.teinte,o.col,Wo(o.t/20));n.push({pts:r,col:s,a:Oi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:aJ(o.x,o.y,o.s,o.rot),col:o.col,a:Oi((t.hauteur-6-o.y)/40)});return n}function MJ(e,t,n,o){const r=i9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=Bw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*Bo(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Bo(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const b=Y1(Bo(t,le.elan));s.th=n.th+z2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*x],A=[w[0]-M*4*b-x*6*b,w[1]-x*4*b+M*6*b];let C=A;if(t>=le.touche[0]){const E=Qy(Bo(t+1,le.touche));C=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*Wo(Bo(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=Bw(r,le.casse),f=le.lance[1]-le.casse,d=le.casse+f,h=[l[0],l[1]+qe.pese/2*f*f],p=b=>r.thTouche+z2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-le.casse;m.cx=l[0],m.cy=l[1]+qe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),w=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((A-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=Y1(Bo(t,le.raccord));E+=(c-E)*k;const P=a+w*(1-k);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const T=Math.PI/2-E;m.th=T+z2(T,p(f))*.65**b;const S=w*(1-k)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<le.lance[1]){const b=Qy(Bo(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Wo(Bo(t,le.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Wo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Lf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),lt=(e,t,n)=>e+(t-e)*n,yt=e=>{const t=Lf(e);return t*t*(3-2*t)},Et=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Zc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(yt(e/n),yt((t-e)/n)),Rw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,wJ=e=>Math.min(Rw((e%197+197)%197),Rw((e%431+431)%431-14)),Rm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function l9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function u9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function Fw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Nu=3,Qu=20,K1=3.5,AJ=Yn.debut,CJ=Yn.arrivee,Cs=Yn.vitrail.debut,Ef=Cs+Yn.vitrail.duree,kJ=128,f9=e=>e>=Ef?e-(Ef-kJ):e,cM=e=>e>=Cs&&e<Ef;function Fm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function $o(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:K1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Js(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Sf(e,t){if(cM(t))return MJ(e,t-Cs,Sf(e,Cs-1),Sf(e,Ef));const n=f9(t),o=Fm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Et(f,0,10);return Js(o,s,d,lt(24,i,yt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=$o(s,{tours:2.5,R:2.6-.5*Et(f,0,12)}),o.peur=.3*(1-yt(f/30)),o.reg=Rm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Zc(f,20,6);return Js(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-yt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=$o(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=yt(f/14);return Js(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=$o(s,{tours:lt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*yt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=yt((f-9)/5);return o.q={...$o([lt(h[0],s[0],p),lt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Js(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=$o(s,{tours:1.5,extTours:yt(f/6),R:2.4}),o.peur=lt(.9,.2,yt(f/22)),o.reg=[0,-1],o.oG=1-.95*Et(f,26,33),o.oD=1-.95*Et(f,29,36),o}if(n<266+Nu*Qu){const f=n-266,d=Math.floor(f/Qu),h=f%Qu/Qu,p=d%2?1:-1,m=c-4,g=(m-i)/Nu,y=(K1-1.5)/Nu,b=yt(h/.6),M=m-g*(d+b);Js(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Et(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=$o(s,{tours:1.5+y*(d+b),R:lt(2.4,2.1,(d+b)/Nu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Nu*Qu);return Js(o,s,0,i),o.sx=1+.04*Et(l,0,6)-.05*Et(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Et(l,1,14),o.q=$o(s),o.reg=[0,0],o}function LJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=Fw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:AJ,v:0,pose:Fm(),fumee:[],rnd:o,vitrail:fJ(),chemin:null,rndVerre:Fw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=el(r),r}function EJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Yn.suitGeste?e.geste:e.geo.centre}function SJ(e){let t=0;for(const n of e.inclins)t+=n.a*Zc(e.v-n.v0,n.d,10);return t}function d9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function PJ(e){const t=Fm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=wJ(n),t.reg=e.regard,e.reduit)return Js(t,r,0,o.tige),t.q=$o(r,{tours:K1}),t.rieur=e.content||e.reactions.some(g=>TJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=SJ(e),c=o.tige,l=2.1,f=K1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Et(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=yt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-yt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Et(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Lf(y/2)),c+=2*Et(y,0,8),t.peur=Math.max(t.peur,.75*Lf(y/2)*(1-yt((y-4)/18))),l-=.3*Et(y,2,22);const b=Zc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,lt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Zc(M,50,8),t.douteY=2*yt(M/12))}else if(g.type==="penche"&&y<80){const b=Zc(y,76,16);a+=.22*b;const M=Et(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Et(y,34,42)+Et(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Zc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Et(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Et(y,34,52)+Et(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=yt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=lt(l,1.8,m),f+=.8*m,t.sx=lt(t.sx,.965,m),t.sy=lt(t.sy,1.02,m),t.oG=lt(t.oG,.72,m),t.oD=lt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<d9(g.type))&&(t.rieur=1),Js(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=$o(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function TJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function DJ(e){const t=Fm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=yt(n/8);return t.cx=lt(r.cx,i[0],a),t.cy=lt(r.cy,i[1],a),t.th=lt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=$o(s)),t.reg=Rm(o[0]-t.cx,o[1]-t.cy),t}if(n<Yn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=yt((n-8)/48),f=l9(i,a,c,o,l),d=u9(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=lt(lt(Math.PI/2,h,yt((n-8)/10)),0,yt((l-.75)/.25));const p=Et(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-yt((n-10)/16);return s&&m>0&&(t.q=$o(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function el(e){if(e.mode==="arrivee"){const t=Sf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?DJ(e):PJ(e)}function ki(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const zy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ta(e,t=.3){return(e.rnd()-.5)*2*t}function Nh(e,t,n,o){ki(e,[t.cx+Ta(e,3),t.cy+12],n+Ta(e),o+Ta(e),{vie:20,r0:2.2,a:.32})}function $w(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();ki(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function BJ(e,t){if(e.t<Cs&&e.t%3===0){const o=zy(t);ki(e,[o[0],o[1]+Ta(e,1.5)],-.5,0)}if(cM(e.t))return;const n=f9(e.t);n===150&&ki(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Nh(e,t,0,1.3),(n===328||n===332||n===336)&&ki(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function RJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Nh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?$w(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Nh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Nh(e,t,.2,1),o===76&&$w(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&ki(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function FJ(e,t){const n=e.retourU;if(n>=9&&n<13&&ki(e,zy(t),-1.3*Math.cos(t.th)+Ta(e),-1.3*Math.sin(t.th)+Ta(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=zy(t);ki(e,[o[0],o[1]+Ta(e,1.5)],-.6,0)}}function Iw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Cs:1/0;if(t===0&&!e.vitrail.choisi){const n=Sf(e.geo,Cs-1),o=Sf(e.geo,Ef);e.chemin=i9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=hJ(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||xJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function $J(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<d9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=EJ(e),o=e.pose,r=n==="joueur"?[0,0]:Rm(n[0]-o.cx,n[1]-o.cy);e.regard=[lt(e.regard[0],r[0],.3),lt(e.regard[1],r[1],.3)]}function IJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Cs;if(t<Yn.vitrail.ferme[1])return null;const n=Dw(e.chemin,t);if(!n)return null;const o=Dw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function qJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Iw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=CJ?(e.mode="vie",e.regard=[0,0],e.pose=el(e)):(e.pose=el(e),BJ(e,e.pose)),Iw(e)):e.mode==="vie"?($J(e),e.pose=el(e),RJ(e,e.pose)):(e.retourU++,e.retourU>=Yn.retour&&(e.mode="fini"),e.pose=el(e),e.mode==="retour"&&FJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,h9(e)):e.attente--))}function h9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=el(e)}function _J(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function p9(e,t){e.geste=t,e.gesteDepuis=e.v}function OJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Yn.retour-1;o<0?h9(e):e.attente=o}function UJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ze,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ze,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ze,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function NJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,nm(e,t.queue),e.fill(),UJ(e,t),e.restore()}function QJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,w=l9(i,l,f,a,x),A=u9(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=Rm(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:w[0]+C[0]*E,y:w[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const w=x/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Lf(1-(c-13)/60,.55,1),y=M=>d[M].helice?lt(1.3,2.4,Lf((m-1-M)/10)):lt(3,2.4,M/h)*lt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,w)=>{const A=d[M-1],C=d[M];e.strokeStyle=w,e.lineWidth=x,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Br().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w)+1,x);for(let w=h+1;w<p;w++)d[w].devant&&b(w,y(w),W)}}function jJ(e,t){e.fillStyle=et;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function GJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function V2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Xx(t.col),e.fill(),e.globalAlpha=1}}function zJ(e,t){const n=t.pose;jJ(e,t);const o=t.mode==="arrivee"&&cM(t.t)&&t.chemin?pJ(t.vitrail,t.chemin,t.t-Cs):null;if(o)for(const r of o.dos)V2(e,r);if(QJ(e,n,t.geo.K0[1]),NJ(e,n),GJ(e,n),o)for(const r of o.devant)V2(e,r,g8.devant);for(const r of vJ(t.vitrail,t.geo))V2(e,r)}const fi=16,VJ=30,m9=e=>Math.max(fi,Math.min(VJ,Math.floor(e)));let Xt=null,Lt=null,di=null,Vy=null,Jy=[0,0];function JJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ld(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function g9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function WJ(){const e=Ld();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function y9(e,t){const n=Ld();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function b9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?y9(t.left+t.width/2,t.top+t.height/2):null}function Z1(e){if(!Xt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=y9(e.clientX,e.clientY);t&&p9(Xt,t)}function x9(){if(!Xt)return;const e=b9(document.activeElement);e&&p9(Xt,e)}function HJ(e){Xt&&_J(Xt,e.signal,b9(e.cible))}function YJ(e){if(!Lt||!di)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=m9(e.top),o=Math.round(e.width+2*fi),r=Math.round(e.height+fi+n),s=`${e.left-fi}px`,i=`${e.top-n}px`;Lt.style.left!==s&&(Lt.style.left=s),Lt.style.top!==i&&(Lt.style.top=i),(Lt.width!==Math.round(o*t)||Lt.height!==Math.round(r*t))&&(Lt.width=Math.round(o*t),Lt.height=Math.round(r*t),Lt.style.width=`${o}px`,Lt.style.height=`${r}px`),di.setTransform(t,0,0,t,t*fi,t*n)}function XJ(){const e=Xt;if(!e)return;const t=Ld();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){wu();return}if(di&&Lt){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};YJ(n);const o=m9(n.top);di.clearRect(-fi,-o,n.width+2*fi,n.height+fi+o),zJ(di,e),Yx(di)}}function KJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Ld(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const v9=Vi({step(){Xt&&(Xt.vitrail.rond=Xt.vitrail.feuilles.length?KJ():null,qJ(Xt))},draw:XJ});function ZJ(){const e=Xt?IJ(Xt):null;return e?{...e,x:e.x-Jy[0],y:e.y-Jy[1]}:null}function eW(e,t){wu();const[n,o]=g9();Jy=[n,o];const{w:r,h:s}=WJ(),i=gu()?Yn.coinTel:Yn.coin,a=Ld()?.r.top??125;Xt=LJ({F:[e+n,t+o],K0:[i,.75],tige:Yn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:JJ()}),u.spectateur=!0,Lt=document.createElement("canvas"),Lt.className="zspectateur",Lt.setAttribute("aria-hidden","true"),document.body.appendChild(Lt),di=Lt.getContext("2d"),Vy=H.ecouter(HJ),document.addEventListener("pointerdown",Z1,{capture:!0,passive:!0}),document.addEventListener("pointermove",Z1,{capture:!0,passive:!0}),document.addEventListener("keydown",x9,{capture:!0}),v9.start()}function tW(e,t,n){if(!Xt)return;if(!(n>0)){wu();return}const[o,r]=g9();OJ(Xt,[e+o,t+r],n/1e3*60)}function wu(){v9.stop(),Vy?.(),Vy=null,document.removeEventListener("pointerdown",Z1,{capture:!0}),document.removeEventListener("pointermove",Z1,{capture:!0}),document.removeEventListener("keydown",x9,{capture:!0}),Lt?.remove(),Lt=null,di=null,Xt=null,u.spectateur=!1}const rn=LB;function qw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const J2=e=>Math.abs(e)<.001?0:e;function W2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=J2(t.bx*rn.amorti),t.by=J2(t.by*rn.amorti),t.bs=J2(t.bs*rn.amorti))}function nW(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=rn.amorti,n.by*=rn.amorti,n.bs*=rn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function oW(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*rn.biais*Math.abs(m)*i,f+=h*g*rn.biais*Math.abs(m)*i,[l,f]}function rW(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<rn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+rn.epaisseur+o.s*.5;if(a>=c+rn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=oW(d,h,l,f,a,c),g=qw(o);g.bx+=p*rn.prise,g.by+=m*rn.prise,g.bs+=V((p*-f+m*l)*rn.prise*rn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(rn.sortieMax,c-a);if(r!==null){const m=qw(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Pf=e=>{const t=V(e,0,1);return t*t*(3-2*t)},Wy=e=>1-(1-V(e,0,1))**3;function sW(e,t){const n=V(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const M9=2.5*fn.depassement;function iW(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(fn.etalement*V(o,0,1))}function aW(e){const t=fn.elan*fn.trajet/(3+M9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function cW(e,t,n){const o=e.arc;if(!o)return;const r=V(t/fn.trajet,0,1),s=sW(r,M9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Wy(r);const l=o.r0+(e.spin??.08)*fn.trajet*.6*Wy(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Pf((r-.6)/.4)}function w9(e){return 1-Pf(e/fn.trajet)}function Hy(e){const t=(e+3)/fn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:fn.tache*Wy(t),pigment:fn.pigment*.32*(1-Pf(t*.9-.1)),eclat:1-Pf(t*1.5)}}const A9=e=>e+fn.diffusion;function lW(e,t){const n=fn.diffusion*.35;return Pf((e-(t-n))/n)}function uW(e){const t=e/fn.bondPas;return t<=0||t>=1?1:1+fn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let kn=[],da=null,F0=null;function fW(){const e=new URLSearchParams(location.search).get("defi");return El.find(t=>t===e)??null}function lae(e){F0=e}function C9(){kn=[],da=null,F0=fW()}function dW(){Gi("sac"),kn=Jt(El);const e=kn[kn.length-1];if(kn.length>1&&e===da){const t=Ie()*(kn.length-1)|0;kn[kn.length-1]=kn[t],kn[t]=e}}function hW(){return kn.length||dW(),F0?(da=F0,F0=null,kn=kn.filter(e=>e!==da),da):(da=kn.pop(),da)}const Yy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let so=null,Tn=null,jn=null,Un=null,_o=null,en=null;const k9=1.2,L9=1.4;let ep=2.4,Xy=0,E9=0,Ky=!1,S9={x:0,y:0};function pW(){Tn=null}function mW(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Qh(e,t){return`${y8} ${e}px ${t}`}function Zy(e){try{e.letterSpacing=b8}catch{}}function gW(e,t,n,o){try{const r=mW(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,yB));Zy(i),i.font=Qh(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*bB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=Qh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Zy(i),i.font=Qh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let w=1;w<f;w+=y)h[(x*f+w)*4+3]>120&&b.push([w-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function P9(){return f1[Math.random()*f1.length|0]}function yW(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,S9={x:e.x,y:e.y},u.shards=[])}function bW(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of td(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:P9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function xW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:V(m,c,n-c),y:V(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??P9()})}}function vW(){if(!so)return;const e=V(u.shards.length,170,460),t=gW(u.injName,so.w,so.h,e);if(!t||!t.points.length){u.shards=[];return}ep=Math.max(1.6,t.step*.68),Tn={cx:so.cx,cy:so.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{jn=document.createElement("canvas"),jn.width=Math.round(t.pw*k9*n),jn.height=Math.round(t.ph*L9*n),Un=jn.getContext("2d"),_o=document.createElement("canvas"),_o.width=jn.width,_o.height=jn.height,en=_o.getContext("2d")}catch{jn=null,Un=null,_o=null,en=null}xW(u.shards,t.points.length,u.width,u.height,S9);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=so.cx+m[0],p.ty=so.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=iW(m[0],c,Math.random()),p.pose=p.depart+fn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-so.cy,d.x-so.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Xy=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Ky=F9(),E9=A9(Xy)+(Ky?0:fn.bondPas)}const H2=new Map;function _w(e,t){const n=`${e}${t?"+":""}`;if(H2.has(n))return H2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return H2.set(n,o),o}function T9(e,t,n,o){Zy(e),e.font=Qh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function MW(e){if(Tn){if(u.injPhase==="mot"){wW(e,Tn);return}u.injPhase==="tirage"&&(e.save(),T9(e,Tn,Tn.cx,Tn.cy),e.restore())}}function wW(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Hy(n-h.pose);if(p.pigment<=.005)continue;const m=_w(h.cf??W,!1);if(!m)continue;const g=ep*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=_w("#000000",!0);if(!en||!_o||!Un||!jn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*k9,i=t.ph*L9,a=t.cx-s/2,c=t.cy-i/2,l=A9(Xy);Un.setTransform(1,0,0,1,0,0),Un.clearRect(0,0,jn.width,jn.height),Un.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=ep*Hy(n-h.pose).rayon;p<=0||Un.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=lW(n,l);f>0&&(Un.globalAlpha=f,Un.fillStyle="#000",Un.fillRect(0,0,s,i),Un.globalAlpha=1),en.setTransform(1,0,0,1,0,0),en.globalCompositeOperation="source-over",en.clearRect(0,0,_o.width,_o.height),en.setTransform(r,0,0,r,0,0);const d=Ky?1:uW(n-l);en.translate(s/2,i/2),en.scale(d,d),T9(en,t,0,0),en.globalCompositeOperation="destination-in",en.setTransform(1,0,0,1,0,0),en.drawImage(jn,0,0),en.globalCompositeOperation="source-over",e.drawImage(_o,a,c,s,i)}function D9(){D("tiScoreSlot")?.classList.remove("on"),o9(),u.tapArm=!1}function AW(){D("tawInject")?.classList.add("on")}function CW(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function kW(){D9();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}so={cx:r,cy:s,w:n,h:o}}let Da=0,Ml=0,Tf=!1;const LW=u1.attente;function B9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function EW(e,t,n){return Math.floor(B9(e,t)*sf(n))}function R9(){Da&&clearTimeout(Da),Ml&&clearTimeout(Ml),Da=0,Ml=0}function F9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function $9(){Da&&clearTimeout(Da),Da=0,!(Tf||!u.injecting)&&(Tf=!0,D("tiScoreSlot")?.classList.add("on"),cc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),sf(rJ())))}function SW(e){Tf&&ut.setMult(sf(e))}function PW(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(nJ(SW),R9(),Tf=!1,u.tapArm=!0,Da=setTimeout($9,LW))}function Ow(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function TW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=V((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Uw(e){const t=ZJ();t&&rW(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?w9(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function DW(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/mB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=pB&&(u.relic=null,bW(),eW(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)Ow(n,.994,e,t),W2(n);if(Uw(null),u.injT>=gB){kW();const n=hW();u.chosenKey=n,u.injName=Yy[n].toUpperCase(),vW(),D9(),AW(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){TW(o,n),W2(o);continue}const r=o.depart??0;if(n<r){Ow(o,.95,e,t),W2(o);continue}o.arc||aW(o),cW(o,n-r,ep),nW(o,w9(n-r)),o.a=Hy(n-(o.pose??0)).eclat}Uw(n),n>=E9&&(u.shards=[],jn=null,Un=null,_o=null,en=null,so=null,PW())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<m8),u.injPhase!=="tirage"}function BW(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=oJ();$9(),u.mise=EW(u.souffle,u.mult,e);const t=ut.valider(u.mise),n=u.chosenKey,o=()=>{if(Ml=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Ml=setTimeout(o,400);return}cc.onLaunch(n,e)}},r=F9()?0:st.lancer+(t?JS:0);return r>0?Ml=setTimeout(o,r):o(),!0}function I9(){R9(),o9(),Tf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,so=null,Tn=null,jn=null,Un=null,_o=null,en=null}function RW(){const e=D("tawCanvas");if(!Tn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Tn.txt,fs:Tn.fs,fam:Tn.fam,weight:y8,track:b8,x:t.left+Tn.cx,y:t.top+Tn.cy}}catch{return null}}const He={active:!1,dx:0,dy:0,cote:0},Df=Math.PI/180;function q9(e,t){const n=e*Df,o=t*Df;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function _9(e,t){const n=t*Df,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function O9(e){return{pitch:Math.atan2(e.y,e.z)/Df,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Df}}function eb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function tb(e){const t=(Math.abs(e)-ga.mort)/ga.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ga.courbe)}function FW(e,t){let n=tb(eb(e.roll,t.roll)),o=tb(eb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function U9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function N9(){return(Math.round(U9())%360+360)%360}const Vl=new Map;let Nw=null,ha=[],Qw=0;function Q9(){Vl.clear(),ha=[],He.dx=0,He.dy=0,He.cote=0}function $W(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function jh(e){D("taw")?.classList.toggle("prise",e)}function IW(e,t,n=performance.now()){if(e===null||t===null)return;const o=N9(),r=O9(_9(q9(e,t),o));o!==Nw&&(Nw=o,ha=[],He.dx=0,He.dy=0,He.cote=0,jh(!1));let s=Vl.get(o);if(!s){if(ha.length||(Qw=n,jh(!0)),ha.push(r),n-Qw<ga.prise){jw();return}s=$W(ha),Vl.set(o,s),ha=[],jh(!1)}const i=FW(r,s);He.dx+=(i.dx-He.dx)*ga.lissage,He.dy+=(i.dy-He.dy)*ga.lissage,He.cote+=(tb(eb(r.roll,s.roll))-He.cote)*ga.lissage,Math.abs(He.dx)<.02&&(He.dx=0),Math.abs(He.dy)<.02&&(He.dy=0),Math.abs(He.cote)<.02&&(He.cote=0),jw()}function jw(){He.active||(He.active=!0,D("taw")?.classList.add("tilt"))}let Gw=!1,zw=!1,Ki=null;const tp=new Set;function Vw(){zw||(zw=!0,window.addEventListener("deviceorientation",qW))}function qW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(tp.size){const n=O9(_9(q9(e.beta,e.gamma),U9()));for(const o of tp)o(n,t)}IW(e.beta,e.gamma,t)}function np(){if(Ki)return Ki;if(typeof matchMedia!="function"||!matchMedia(ed).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Vw(),Ki=Promise.resolve(!0),Ki):(Ki=t.call(e).then(n=>(n==="granted"&&Vw(),n==="granted")).catch(()=>(Ki=null,!1)),Ki)}function j9(e){return tp.add(e),()=>tp.delete(e)}function _W(e){Vl.clear(),Vl.set(N9(),{...e}),ha=[],jh(!1)}function G9(){return Vl.size>0}function OW(){if(Gw||(Gw=!0,!matchMedia(ed).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){np();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||np().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const En={u:!1,d:!1,l:!1,r:!1},Sn={active:!1,dx:0,dy:0};function UW(){let e=0,t=0,n=0;const o=En.l||En.r||En.u||En.d;return Sn.active?(e=Sn.dx,t=Sn.dy,n=e):o||!He.active?(En.l&&(e-=1),En.r&&(e+=1),En.u&&(t-=1),En.d&&(t+=1),n=e):(e=He.dx,t=He.dy,n=He.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function $m(){En.u=!1,En.d=!1,En.l=!1,En.r=!1,Sn.active=!1,Sn.dx=0,Sn.dy=0}function Jw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Ww=!1;function NW(e){Ww||(Ww=!0,sr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return mS(),t.preventDefault(),!0;const n=Jw(t);return n?(En[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=Jw(t);n&&(En[n]=!1)}),px($m),OW(),jW(),QW(e),GW(e))}function QW(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function jW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Sn.dx=0,Sn.dy=0):(Sn.dx=l/d,Sn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Sn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Sn.active=!1,Sn.dx=0,Sn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function GW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():mS()})}function Ac(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:pC()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(xV(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,ad(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:yx})),u.lives<=0?(cc.onDeath(),!0):!1)}function zW(){const e=Math.floor(u.souffle);u.souffle=0,Ku(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:yx}),u.mult>1&&(u.mult=1,ad(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,cc.onDeath()}function VW(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*DR(ef())*V8(u.width)*BI(),u.targetGap=V(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function JW(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Rl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function WW(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Rl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<an+s?(a=2*(an+s)-a,r<0&&(r=-r)):a>t-an-s&&(a=2*(t-an-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||vs(l)||Dr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=V(i,d[0],d[2]),p=V(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const w=Math.sqrt(y);b=m/w,M=g/w;const A=s-w;i+=b*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(w,A,C,E);k===w?(b=-1,M=0,i=d[0]-s):k===A?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&PC(e)}const Ws={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function HW(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*Ws.ecart+0,y:u.birdY+t*Ws.ecart+o,vx:e*Ws.elan,vy:t*Ws.elan,life:Ws.vie,maxLife:Ws.vie,r0:2,a:.26,glycine:n})}function Hw(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=UW();N_(e,t,n);const r=!u.apercu&&!u.dlLock&&(!ya()||Jg())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,w=t/n,A=bi*(u.injecting?.45:1)*Math.min(1,n),C=x<0?PR(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=V(u.birdX+x*A*C,De,u.width-De),u.birdY=V(u.birdY+w*A,an+De,u.height-an-De),s=(u.birdX-E)/(bi*C),i=(u.birdY-k)/bi}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=qR(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=OR();r&&u.smokeTimer%Ws.tous===0&&s<-.35&&HW(1,0,c),ez(),XG();for(const x of u.smoke)x.vx===void 0?x.x-=Be.derive:(x.x+=x.vx-(x.derive??Ws.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),HG(r,i,c),Iz(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/xx),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Dl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/CB)),!u.injecting&&!u.dlLock&&!Dl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/kB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?M0.relique:u.slowActive?M0.ralenti:1;if(u.frein=FR(u.frein,l),u.slowMul=u.frein*u.bouVit,VW(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(UI(),NI(zW))return!1;lz(),sj(),yj(o)}lm(),vk();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=V((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(nB-1)*x*u.tn.fade}const d=f*u.bouVit*ER(u.width,u.height)*(u.apercu?fB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),GI();const h=u.progress+SR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*uB),g=!u.injecting&&!Px(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!U4());g&&!b1(u)&&hk.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=hB&&(sz(),u.relicTimer=p8)),y&&u.mult<vg&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(iz(),u.braiseTimer=aB)),u.spawnTimer<=0&&(!u.injecting&&p$()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!fz()&&!ya()&&!U4()&&(u.svPhase==="salve"?yz():y$()),u.spawnTimer=u.svPhase==="salve"?dz(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)JW(x);else if(x.bouncy)WW(x);else if(x.libre){const w=(x.plaqT??0)>0?u.tnScroll:Rl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*w)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let w=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Rl(x.x)),A=0;x.vx0&&(w+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(A=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=w*u.slowMul,x.y=(x.y??0)+A*u.slowMul}if(i$(),jI(),QI(),Ez(),DI()&&sQ(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!ya()){for(const x of u.obs)if(!(x.dead||x.inerte||vs(x)||Dr(x))){if(x.t==="gate"){if(ur(x,()=>Xv(x))&&Ac())return!1;const w=x.cy??0,A=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>w-A/2&&u.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:w,t:`+${E}`,life:42,col:Oa}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:w-22,t:"+50",life:60,col:Oa}),iV()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(ur(x,()=>oz(x))&&Ac())return!1}else if(x.t==="couloir"){if(ur(x,()=>Kv(x))&&Ac())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,ur(x,()=>pw(x,7))&&Ac())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[4,3,4];Pg(x).map((C,E)=>[(w[E]??4)*Math.cos(C),(w[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:g5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...M1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,ur(x,()=>rz(x,8))&&Ac())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const w=[8.5,6,8.5];Pg(x).map((C,E)=>[(w[E]??8.5)*Math.cos(C),(w[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:g5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...M1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),ur(x,()=>pw(x,(x.s??0)*.5))){x.dead=!0;const w=u.lives<(x.rare?Dx:ho);w&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},w&&oq())}}else if(az(x))cz(x);else if(ur(x,()=>dS(x))&&Ac())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),MV(),JF(),u.cueillette&&++u.cueillette.age>=yV&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!ya()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(Iv()&&TQ(b,x)||b.noir)DQ(b)&&(u.braise=null);else if(_g(b))b.trem=(b.trem??0)+1,b.rot+=Ar.vrille*b.trem/Math.max(1,Ar.tremble),b.trem>=Ar.tremble&&uk();else{const w=u.birdX-b.x,A=u.birdY-b.y,C=Tt+b.s*.7;w*w+A*A<C*C&&(u.braise=null,u.mult=Math.min(vg,u.mult+1),ad(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Bi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(_g(M))M.trem=(M.trem??0)+1,M.trem>=Ir.tremble&&fk();else{const x=u.birdX-M.x,w=u.birdY-M.y,A=Tt+M.s*.7;x*x+w*w<A*A&&u.dlPhase==="none"&&!Bs()&&!b1(u)&&cc.onRelicCaptured()}return v$(),uq(),PQ(),cV(),Nz(),Xz(te()),tV(te()),Lq(),a_(),DW()}let Yw=null,pa=null,Xw=!1;function Kw(e,t){t!==Xw&&(Xw=t,e?.classList.toggle("plie",t))}function YW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Yw&&(Yw=e,pa=e.getContext("2d")),!pa)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return pa.setTransform(s,0,0,s,0,0),pa.clearRect(0,0,o.width,o.height),pa.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Hs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function lM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Zw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function nb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[Zw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(Zw(e,t,o)),r}function fr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function XW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=lM(e);return nb(e,r,0,r[r.length-1]*t)}function eA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function tA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:fr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function KW(e,t,n,o,r,s,i){const a=Math.min(o+Ve,t.boite.x1+r),c=dd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=V(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...tA(h,r,d),...eA(h,r,a).slice(1)),g.push(...tA(p,r,d),...eA(p,r,a).slice(1));break}C>f-d||(m.push([C,ud(e,n,E)]),g.push([C,fd(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=pm?C:0,w=x(V(M-s,0,i)),A=x(V(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:b<0?g.length:b}}function ZW(e,t,n,o,r,s,i){const a=l=>Fk(t,l[0]-r,l[1]),c=t.grille?void 0:l=>M_(t,l[0]-r,l[1]);return l_(eH(KW(e,t,n,o,r,s,i)),pm,!0,void 0,a,c)}function eH(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...fr(i,[0,-1],[1,0],o),...s(t,e.nH),...fr(a,[1,0],[0,1],r),...fr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...fr(c,[-1,0],[0,-1],o),fr(i,[0,-1],[1,0],o)[0]]}function tH(e,t,n){const o=-Ve,r=e+Ve,s=-Ve,i=t+Ve,a=Math.max(0,n-Ve),c=[[o,t/2],...fr([o,s],[0,-1],[1,0],a),...fr([r,s],[1,0],[0,1],a),[r,t/2]],l=lM(c),f=l[l.length-1];return c.push(...fr([r,i],[0,1],[-1,0],a),...fr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ve-a+Math.PI*a/2}}function nH(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=tH(t,n,o),c=lM(s),l=c[c.length-1],f=(1-r)*a,d=[nb(s,c,f,i-f),nb(s,c,i+f,l-f)];for(const h of d)Hs(e,h)}function oH(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Kw(t,!1);return}e.style.display="block";const r=YW(e,t);if(!r||!pa)return;Kw(t,!0);const s=pa,{width:i,height:a}=u;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=hd(),h=o.ploie,p=Math.max(0,r.rayon-Ve);if(c==="arrivee"){const m=te(),g=Math.min(u.dlXG,n.xBouche+u.dlS);Hs(s,ZW(n,o,a,i,u.dlS,g,p));const y=m?1:pd(n);for(const b of o.murs){const M=Uk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,Hs(s,XW(b.base,m?1:M).map(([x,w])=>[x+u.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of $1(o,d,f))Hs(s,m);for(const m of o.murs)Hs(s,Ja(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)Hs(s,Dk(g));const m=oe.sortie;nA(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...$1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ja(g.base,g.graine,d,f,h,10),g.graine])];if(l-oe.effondre<rH)for(const[g,y]of m)Hs(s,z9(g,y));u.lives>0&&l>=mr.recadre&&nA(s,i,a,r.rayon,(l-mr.recadre)/(mr.recadreFin-mr.recadre));return}}const rH=120;function nA(e,t,n,o,r){const s=tr(r/.45),i=tr((r-.4)/.45),a=Math.max(0,o-Ve);if(i<=0&&s>0){const c=(t/2+Ve-a)*s;for(const l of[-Ve,n+Ve])Hs(e,[[t/2-c,l],[t/2+c,l]])}i>0&&nH(e,t,n,o,i)}function z9(e,t){const n=Math.max(0,u.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function sH(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){cH(e,t);return}let[o,r]=Va(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=te()||!m?1:V(pd(m)*1.5,0,1)}else n==="porte"?i=tr((u.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=z9([[o,r]],.5)[0]);if(s<=.01)return;const a=Ea(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?W:Ze,p=h===W?Ze:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ze,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const iH=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function aH(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=et,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function cH(e,t){const n=u.dlT,o=oe.sortie,r=te(),s=_k(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*tr(n/30):.7;aH(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...lH(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ea(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=V(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ea(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Ea(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=et;for(const d of iH){const h=f+2+d.v*(1-(1-V(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=et,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function lH(e){const[t,n]=Va(e,e.sortie);return{x:t,y:n}}const uH=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function fH(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=et;const i=a=>r[a];for(const[a,c,l]of uH){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const ob=mr,rb=ai,An=(e,t)=>e[t];function dH(e,t){return xi.large*(1-t*(1-V((1-e)/.2,.35,1)))}const ch=new Float32Array(Do),lh=new Float32Array(Do);function hH(e,t,n){const o=t.t;if(o>=rb.retraitFin)return;const r=An(t.qx,0),s=An(t.qy,0),i=An(t.qx,Do-1),a=An(t.qy,Do-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<ob.accroche?1:xt((o-rb.lache)/8);for(let p=0;p<Do;p++){const m=p/(Do-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);ch[p]=An(t.qx,p)+l*g,lh[p]=An(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Do-1,p+1),b=An(ch,y)-An(ch,g),M=An(lh,y)-An(lh,g),x=Math.hypot(b,M)||1,w=m*dH(p/(Do-1),d)/2;return[An(ch,p)-M/x*w,An(lh,p)+b/x*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Do;p++)e.lineTo(...h(p,1));for(let p=Do-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function pH(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function V9(e,t,n,o){if(t.t<ob.accroche||t.t>=rb.mue+ob.efface)return;e.save(),e.globalAlpha*=1-FF(t.t);const r=An(t.qx,0)-t.vuX,s=An(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])pH(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,xi.large,o);e.restore()}function mH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,hH(e,t,n),V9(e,t,!1,n),e.restore())}function gH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,V9(e,t,!0,n),e.restore())}function yH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let l=o/2;l<r.height;l+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(l)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,l-r.height/2]);return c}const uh=new Map;function bH(e){const t=`${e.police}|${e.texte}`;let n=uh.get(t);return n||(n=vL(yH(e.texte,e.police,e.corps,Math.max(2,e.corps*Ps.pas))),uh.size>8&&uh.clear(),uh.set(t,n)),n}const oA=(e,t)=>(e%t+t)%t,Cc=8;function J9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=Ps,a=bH(t);if(!a.length)return;const c=Array.from({length:Cc},()=>new Path2D),l=Array.from({length:Cc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=LU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40,w=y+(M-y)*h,A=h>0?o.x+oA(x+r.dx*h-o.x,o.w):x,C=h>0?o.y+oA(w+r.dy*h-o.y,o.h):w,E=.85+.15*Math.sin(n*5+d.phase),k=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,P=(i.etoile.force*h+E*p)*m,T=Math.min(Cc-1,Math.floor(P*Cc));if(!(T<=0)&&(l[T].moveTo(A+k,C),l[T].arc(A,C,k,0,Math.PI*2),p>.05)){const S=i.eclat.halo*p;c[T].moveTo(A+S,C),c[T].arc(A,C,S,0,Math.PI*2)}}const f=$e.etoiles[0];for(let d=1;d<Cc;d++){const h=(d+.5)/Cc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(l[d])}}let o0=null,r0=null;function xH(e,t,n){const o=av(e,t);return{x:(te()?0:-n*_*q.derive)+o.x,y:o.y}}function vH(e,t,n,o,r){if(te())return;const s=yv(),i=t.age*_,a=Math.round(s.lu/_),c=xH(t,n,t.age);(t.age<a||r0?.tube!==t)&&(r0={tube:t,...c}),!(i<s.lu)&&(o0?.tube!==t&&(o0={tube:t,texte:r()}),o0.texte&&J9(e,o0.texte,i-s.lu,o,{dx:c.x-r0.x,dy:c.y-r0.y}))}function MH(){o0=null,r0=null}let Gh=null;function wH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=bv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*ys.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*ys.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:vL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function AH(e,t){const n=Math.round(t.h*ys.corps),o=`${e}|${n}`;return Gh?.cle!==o&&(Gh={cle:o,texte:wH(e,n)}),Gh.texte}let op=[],On=null;function CH(){return op}const rA=(e,t)=>(e%t+t)%t,ju=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},kc=8;function kH(e,t,n,o,r,s){if(op=[],!n){On=null;return}const i=Ps,a=ys,c=te(),l=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=av(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};l<f||!On?On={tube:t,x:h.x,y:h.y,dx:0,dy:0}:On.tube!==t?Object.assign(On,{tube:t,x:h.x,y:h.y}):(On.dx+=h.x-On.x,On.dy+=h.y-On.y,On.x=h.x,On.y=h.y);const{dx:p,dy:m}=On,g=AH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=bv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),w=s.y+s.h*a.hauteur,A=_r(r),C=M.map((S,$)=>OU(n,$,o,c)),E=Array.from({length:kc},()=>new Path2D),k=Array.from({length:kc},()=>new Path2D);g.etoiles.forEach((S,$)=>{const F=C[g.ligne[$]];if(F<=0)return;const R=c?F:ju((F-S.allume*.75)/.25);let I=0;if(l>=f){const ie=i.disperse*(1-i.ecart);I=c?1:ju((l-f-S.depart*i.disperse*i.ecart)/ie)}if(R<=.01)return;const B=1-I,O=D2(x+S.tx,w+S.ty,x,y,A.cx,A.cy,a.fuite),U=s.x+S.u*s.w,J=s.y+S.v*s.h,j=O.x+(U-O.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,Y=O.y+(J-O.y)*I,X=I>0?s.x+rA(j+p*I-s.x,s.w):j,ve=I>0?s.y+rA(Y+m*I-s.y,s.h):Y,z=.85+.15*Math.sin(l*5+S.phase),N=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*O.s*B,K=(i.etoile.force*I+z*B)*R,Z=Math.min(kc-1,Math.floor(K*kc));if(!(Z<=0)&&(k[Z].moveTo(X+N,ve),k[Z].arc(X,ve,N,0,Math.PI*2),B>.05)){const ie=i.eclat.halo*O.s*B;E[Z].moveTo(X+ie,ve),E[Z].arc(X,ve,ie,0,Math.PI*2)}});const P=EH(n),T=P&&l>=f?SH($e.etoiles[0],E4(P,n.precedent),ju((l-f)/a.teinte)):$e.etoiles[0];for(let S=1;S<kc;S++){const $=(S+.5)/kc;e.fillStyle=`rgba(${T},${($*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${T},${$.toFixed(3)})`,e.fill(k[S])}l>=f+i.disperse||M.forEach((S,$)=>{if(!S.reponse)return;const F=C[$];if(F<=0)return;const R=g.lignes[$],I=D2(x+R.g-a.ecart*b,w+R.y,x,y,A.cx,A.cy,a.fuite),B=D2(x+R.d,w+R.y,x,y,A.cx,A.cy,a.fuite),O=S.reponse===P;let U=F,J=1;if(l>=f){const ie=(l-f)/i.disperse;O?(J=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),U*=1-ju((ie-.4)/.6)):U*=1-ju(ie*3)}const j=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+$),Y=Math.max(2.5,a.etoile.r*b*I.s)*j*J,X=Math.max(8,a.etoile.halo*b*I.s)*j*J,ve=E4(S.reponse,n.precedent);U>.01&&LH(e,I.x,I.y,Y,X,ve,U);const z=b*a.interligne*Math.min(I.s,B.s),N=a.cible,K=Math.min(I.x-X,B.x)-N,Z=Math.max(B.x,I.x+X)+N;op.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:Y,boite:{x:K,y:(I.y+B.y)/2-z/2,w:Z-K,h:z},ouverte:F>=1&&!n.mode})})}function LH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=ys.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${$e.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function EH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function SH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function PH(){Gh=null,op=[],On=null}const dr=Vo.depart.etoiles,Ba=Math.PI*2,sA=(e,t)=>(e%t+t)%t,us=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},lo=12;function TH(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=_r(t),a=q.cases,c=Ba/a,l=q.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of oL(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=vi(e,g),w=C=>!!x&&x.trous[sA(C,a)]===1,A=Math.pow(Math.max(0,1-y/q.loin),l.fuite)*M;if(!(A<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*Ba/l.n;if(w(Math.floor(sA(E-e.tour,Ba)/c)))continue;const[k,P]=ml(m,y),[T,S]=ml(m,b),$=Math.hypot(h(E,b,T)-h(E,y,k),p(E,b,S)-p(E,y,P)),F=Math.max(1,Math.round($/dr.ligne));for(let R=0;R<F;R++){const I=(R+de(lo,g,C,R))/F,B=1/(1/y+(1/b-1/y)*I),[O,U]=ml(m,B),J=h(E,B,O),j=p(E,B,U);d(J,j)&&f.push({x:J,y:j,force:A,ligne:C})}}}return f}function DH(e,t,n,o=0,r=dr.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>de(lo,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=Ax(c.ligne,o)+dr.long*Math.min(1,.85*f+.15*de(lo,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+de(lo,l,8,0)*n.w,y1:n.y+de(lo,l,9,0)*n.h,allume:d,depart:d+dr.tenue*(.6+.8*de(lo,l,14,0)),force:.4+.6*Math.min(1,c.force*2),taille:de(lo,l,12,0),phase:de(lo,l,13,0)*Ba}})}let Zi=null;function BH(e,t,n=t,o=e.eclat*_){const r=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}`;(!Zi||Zi.tube!==e||Zi.cle!==r)&&(Zi={tube:e,cle:r,lignes:new Map});const s=S8(e),{cx:i,cy:a}=_r(t),c=q.paroi.lignes.n;for(let f=0;f<c;f++){if(Zi.lignes.has(f)||o<Ax(f,s))continue;const d=TH(e,t,n,f);Zi.lignes.set(f,DH(d,{x:i,y:a},n,s,Math.ceil(dr.max/c)))}const l=[];for(const f of Zi.lignes.values())l.push(...f);return l}function RH(e,t){const n=us((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const o=us((t-e.depart)/dr.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Ba-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=.85+.15*Math.sin(t*3+e.phase);return{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:dr.r*(.7+.8*e.taille)*(.9+.2*r),alpha:n*e.force*(dr.calme+(dr.vif-dr.calme)*r)*l,eclat:r}}const fs=Vo.depart.carte;function FH(e,t=!1){return e<0||t?-1:e*_}function $H(e,t,n,o){const r=Math.max(0,Math.min(1,e/fs.pose)),s=us(r),i=(t.x+n.x)/2,a=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),c=1-s,l=Math.max(0,o);return{x:c*c*t.x+2*c*s*i+s*s*n.x,y:c*c*t.y+2*c*s*a+s*s*n.y,r:l+(t.r-l)*Math.pow(1-r,1.6),balle:1-us((r-.8)/.2),point:us((r-.8)/.2)}}function IH(e,t,n){const o=Math.max(0,Math.min(t,e.w/2,e.h/2)),r=e.w-2*o,s=e.h-2*o,i=Math.PI/2*o,a=2*r+2*s+4*i,c=Math.max(8,Math.round(a/fs.etoiles.pas)),l=(h,p,m)=>[h+o*Math.cos(m),p+o*Math.sin(m)],f=[[r,h=>[e.x+o+h*r,e.y]],[i,h=>l(e.x+e.w-o,e.y+o,-Math.PI/2+h*Math.PI/2)],[s,h=>[e.x+e.w,e.y+o+h*s]],[i,h=>l(e.x+e.w-o,e.y+e.h-o,h*Math.PI/2)],[r,h=>[e.x+e.w-o-h*r,e.y+e.h]],[i,h=>l(e.x+o,e.y+e.h-o,Math.PI/2+h*Math.PI/2)],[s,h=>[e.x,e.y+e.h-o-h*s]],[i,h=>l(e.x+o,e.y+o,Math.PI+h*Math.PI/2)]],d=h=>{for(let p=0;p<f.length;p++){const[m,g]=f[p];if(h<=m||p===f.length-1)return g(m>0?Math.min(1,h/m):0);h-=m}return[e.x,e.y]};return Array.from({length:c},(h,p)=>{const[m,g]=d((p+.5)/c*a);return{x0:n.x+de(lo,p,31,0)*n.w,y0:n.y+de(lo,p,32,0)*n.h,x1:m,y1:g,vient:fs.etoiles.de+fs.etoiles.etale*de(lo,p,33,0),phase:de(lo,p,34,0)*Ba}})}function qH(e,t){const n=us((t-e.vient)/fs.etoiles.vol),o=us((t-e.vient)/.3),r=1-n,s=Math.sin(n*Math.PI)*(e.phase/Ba-.5)*50,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1;return{x:e.x0*r+e.x1*n-a/c*s,y:e.y0*r+e.y1*n+i/c*s,alpha:o*(.55+.35*n)*(1-W9(t))}}function W9(e){return us((e-fs.trait.de)/fs.trait.en)}function _H(e){return us((e-fs.fond.de)/fs.fond.en)}const OH=se.parait,iA=Math.PI*2,{trait:tl,juste:aA,faux:cA}=se.couleurs;function lA(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0,d=!1){const h=t.pts[n],p=t.sols[n],m=FL(t,n,i),g=Math.max(2,Math.round(h.length*s)),y=d?h.length-g:0,b=y+g,M=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let C=y;C<b;C++){const[E,k]=m(h[C],p);C>y?e.lineTo(E,k):e.moveTo(E,k)}e.globalAlpha=M*se.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let C=Math.ceil(y/se.filsPas)*se.filsPas;C<b;C+=se.filsPas){const E=h[C];if(E.z-p<.4)continue;const[k,P]=m(E,p),[T,S]=m(E,E.z);e.moveTo(k,P),e.lineTo(T,S)}e.globalAlpha=M*se.fils*c,e.lineWidth=se.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let C=y;C<b;C++){const[E,k]=m(h[C],h[C].z);C>y?e.lineTo(E,k):e.moveTo(E,k)}if(e.globalAlpha=M*se.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=M*a,e.lineWidth=r*l,e.stroke(),y===0){const[C,E]=m(h[0],h[0].z);e.globalAlpha=M*c,e.beginPath(),e.arc(C,E,r*1.6,0,iA),e.fillStyle=$e.fond,e.fill(),e.lineWidth=1.3,e.stroke()}const x=h[b-1],[w,A]=m(x,x.z);e.globalAlpha=M*a,e.beginPath(),e.arc(w,A,r*1.2,0,iA),e.fillStyle=o,e.fill(),e.globalAlpha=M}function H9(e,t,n){const o=e.pts[t],r=o[o.length-1];return FL(e,t,n)(r,r.z)}function uM(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[UH,NH,QH]=$e.fondRgb,Y9=`rgba(${UH},${NH},${QH},${se.carte.fond})`;function sb(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=se.carte,c=e.globalAlpha;for(let l=t.pts.length-1;l>=0;l--){const f=bd(t,l,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(l):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=hN(t,l),p=s?s(l,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(xe.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const A=Vc(n);e.translate(0,-(1-d.alpha)*(f.cy-(A.y+A.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),uM(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=Y9,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?cA:aA:null;e.strokeStyle=x??tl,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,lA(e,t,l,h.faux?cA:tl,2.2,d.part,f,m,g,y,!0,!!d.aRebours),l===t.iVrai&&_L(t)&&(e.globalAlpha=b*f.trace,lA(e,t,l,aA,3,dN(t,r),f,m,g,y,!1)),e.restore());const w=b*g*f.trace*(d.marques??1);w>0&&(GH(e,RL(f),M,x??tl,w),jH(e,l+1,f,x??tl,w)),e.restore()}e.globalAlpha=c}function jH(e,t,n,o,r){const s=se.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function GH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:se.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,uM(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const hr=8;function uA(e,t,n,o=n){if(t.eclat<0)return;const r=t.eclat*_,s=Vo.depart.etoiles,i=BH(t,n,o);if(!i.length)return;const a=Array.from({length:hr},()=>[]);for(const f of i){const d=RH(f,r),h=Math.min(hr-1,Math.floor(d.alpha*hr));h<=0||a[h].push(d.x,d.y,d.r,d.eclat>.05?s.halo*d.eclat:0)}const c=$e.etoiles[0],l=(f,d)=>{e.beginPath();for(let h=0;h+3<f.length;h+=4){const p=d?f[h+3]:f[h+2];p<=0||(e.moveTo(f[h]+p,f[h+1]),e.arc(f[h],f[h+1],p,0,Math.PI*2))}e.fill()};for(let f=1;f<hr;f++){const d=a[f];if(!d.length)continue;const h=(f+.5)/hr;e.fillStyle=`rgba(${c},${(h*.12).toFixed(3)})`,l(d,!0),e.fillStyle=`rgba(${c},${h.toFixed(3)})`,l(d,!1)}}let fh=null;const fA=2.2*1.2;function zH(e,t,n,o,r,s,i=!1){const a=FH(t.sortie,i);if(a<0||a>=OH)return;const c=se.carte,l=bd(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),uM(e,l.boite,f);const h=_H(a)*l.alpha;h>0&&(e.globalAlpha=d*h,e.fillStyle=Y9,e.fill());const p=W9(a)*l.alpha;p>0&&(e.globalAlpha=d*p*c.bord,e.strokeStyle=tl,e.lineWidth=1,e.stroke());const m=l.boite,g=`${m.x}|${m.y}|${m.w}|${m.h}|${f}|${s.x}|${s.y}|${s.w}|${s.h}`;(!fh||fh.cle!==g)&&(fh={cle:g,etoiles:IH(m,f,s)});const y=Array.from({length:hr},()=>[]);for(const E of fh.etoiles){const k=qH(E,a),P=Math.min(hr-1,Math.floor(k.alpha*hr));P>0&&y[P].push(k.x,k.y)}const b=$e.etoiles[0],M=Vo.depart.etoiles.r*1.7;for(let E=1;E<hr;E++){const k=y[E];if(k.length){e.globalAlpha=d,e.fillStyle=`rgba(${b},${((E+.5)/hr).toFixed(3)})`,e.beginPath();for(let P=0;P+1<k.length;P+=2)e.moveTo(k[P]+M,k[P+1]),e.arc(k[P],k[P+1],M,0,Math.PI*2);e.fill()}}const[x,w]=H9(n,0,l),A=cv(t,_r(o)),C=$H(a,A,{x,y:w},fA);C.point>0&&(e.globalAlpha=d*C.point*l.alpha,e.fillStyle=tl,e.beginPath(),e.arc(x,w,fA,0,Math.PI*2),e.fill()),C.balle>0&&(e.globalAlpha=d*C.balle,fv(e,C.x,C.y,C.r,{balle:t.balle,w:j8(t),contact:vx(t.roulis),lisere:Ze,liseA:Math.min(1,C.r/A.r)})),e.restore(),e.globalAlpha=d}let s0=null;function X9(e,t,n,o,r=!1){r||t.verdict<0||(s0?.ch!==t&&(s0={ch:t,texte:o()}),s0.texte&&J9(e,s0.texte,t.verdict*_,n,void 0,t.cache&&!$s(t)))}function VH(){s0=null}const JH=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},WH=8,HH=350,YH=.0015;function Qs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function XH(e){const t=Qs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Qs("div","tc-tete"),o=Qs("div","tc-textes"),r=Qs("p","tc-question",sN),s=Qs("p","tc-verdict");s.setAttribute("role","status");const i=Qs("p","tc-aide");o.append(r,s,i);const a=Qs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Qs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&$L(l)}),a.addEventListener("click",()=>{l&&qL(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const w=g.verdict>=0,A=$s(g),C=w?g.verdict*_:-1,E=te(),k=w?E?Math.max(0,1-C/Ps.disperse):0:1;m(r,k);const P=se.question,T=w?E?C>=P.verdictDe?1:0:JH((C-P.verdictDe)/P.verdictEn):0,S=cN(g);d(s,S,()=>{s.textContent=S}),m(s,T);const $=w?x:"";d(i,$,()=>{i.textContent=$}),m(i,T);const F=IL(g);d(a,`${w},${F},${M}`,()=>{h(a,M&&!w),a.disabled=!F});const R=w?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,B=RL(bd(g,g.ici,y)),O=I?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${R},${w},${A},${O}`,()=>{c.setAttribute("aria-checked",String(R)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=w,h(c,I),I&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return xL(r,g)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,re(t),t.remove()}}}function KH(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Vc(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,w]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-w},s&&(s.glisse=!0),D4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const w=c(),[A,C]=l(y),E=r.z0*w.d/Math.max(r.d0,1);O1(g,E,{x:w.x-A-(r.cx-r.px)*E/r.z0,y:w.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>WH&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){O1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){D4(g,M/Vc(y).ecart);return}oN(g,(s.dernierY-m.clientY)/(Vc(y).h*se.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;tN(y,(m.clientX-g.x)/Vc(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,w]=a(m.clientX,m.clientY);if(!eN(y,b,x,w))return;const A=performance.now();A-i<HH?(rN(y),i=0):i=A},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),nN(g,Math.exp(-m.deltaY*YH)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const K9=.05;function rp(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of pE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+K9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function Z9(e,t,n,o,r=K9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=mE[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-ui/2)*o-r,c+(d.v-ui/2)*o-r,ui*o+2*r,ui*o+2*r)}}e.clip()}function ZH(e,t,n,o,r){if(t.echelle<=.01)return;const s=Am(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Sa){e.beginPath();for(const c of mE[n])c.h<=r||e.rect(t.x+(c.u-ui/2)*s-.1,t.y+(c.v-ui/2)*s-.1,ui*s+.2,ui*s+.2);e.clip()}e.fillStyle=Ze,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function eP(e,t,n,o,r,s,i,a=!1){const c=bQ(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=it.lisereA,e.lineWidth=it.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let zh=null;function eY(e,t,n){const o=`${e.x}|${e.y}|${n}`;return zh?.cle!==o&&(zh={cle:o,ch:vQ(e,t)}),zh.ch}Ad(()=>{zh=null});let Bn=null,ts=null,nl=null,ib=null,$0=null;const na=(e,t)=>({x:0,y:0,w:e,h:t});function tP(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const nP=()=>tP().y;function oP(e,t){const{x:n,y:o}=tP();return{x:n,y:0,w:e,h:t+o}}const Jl=(e,t)=>{const n=nP();return{x:0,y:-n,w:e,h:t+n}};function rP(){const e=u.gcTube,t=!!e&&e.sortie>=0&&!!u.gcChoix&&!te(),n={rogne:Kr(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<hQ&&!te()?{...n,balle:tY}:n}function tY(e,t,n,o,r){const s=u.gcT,i=o/ws;eP(e,s,t,n,i,u.height,Ze);const a=py(s);if(!(a>=pf)){if(a<=Sa){r();return}e.save(),rp(e,a,t,n,i),r(),e.restore()}}let Cn=null;function nY(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Cn||Cn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Cn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Cn.l!==t||Cn.h!==n||Cn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Cn.l=t,Cn.h=n,Cn.dpr=o);const{ctx:r}=Cn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function sP(){Cn&&(Cn.canvas.width=0,Cn.canvas.height=0,Cn=null)}function oY(e,t){const n=u.gcTube,o=u.gcPhase,r=te(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(wx(n.sortie,r).verre>0||s||n.sortie*_<P8)||o==="retour"&&s&&!!u.gcChoix&&!rY();if(!n||!i){sP();return}const a=nY();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){sY(a,e,t);return}if(o==="retour"){const l=fM(ir()),f=Kr();a.save(),a.beginPath(),a.rect(f.x,l,f.w,f.y+f.h-l),a.clip(),uA(a,n,na(e,t),f),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*DU(u.gcEssais,u.gcT,r),u.gcQuestion&&kH(a,n,u.gcQuestion,u.gcT,na(e,t),Kr()),iy(a,n,na(e,t),rP()),r||uA(a,n,na(e,t),Kr()),u.gcChoix&&zH(a,n,u.gcChoix,na(e,t),Jl(e,t),Kr(),r),!u.gcQuestion&&CL(u.gcEssais)&&vH(a,n,na(e,t),Kr(),()=>{const l=D("tawCanvas");return ts&&l?ts.mesurerAnnonce(l):null}),a.globalAlpha=c}Ad(sP);function rY(){const e=Kr();return fM(ir())>=e.y+e.h}function sY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=na(t,n),i=e.globalAlpha;if(te()){const S=er(r).entree;if(S<=0)return;e.globalAlpha=i*S,iy(e,o,s,rP()),e.globalAlpha=i;return}const a=tk(r);if(a<iY)return;const c=_l(r,!1),l=_l(Math.max(Ds,r-aU),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=_r(s),d=c.r/uL(),h=Kr(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(S,$)=>[f.cx+(S-c.x)/d,f.cy+($-c.y)/d],[M,x]=b(p,m),[w,A]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),iy(e,o,s,{rogne:{x:M,y:x,w:w-M,h:A-x},rayonMax:l.r/d*(1+aY),zephyr:!1,lueur:LL(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,P),Math.hypot(E,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const iY=.01,aY=.05;function fM(e){const t=D("lavisFond")?.clientHeight||u.height;return L1(e,t).y-Q.origine.y}function cY(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=ir();if(te()){sb(e,o,Jl(t,n),Vg(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=Jl(t,n),l=E5(r,a+c.y+se.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),X9(e,o,c,iP),e.globalAlpha=f}sb(e,o,c,1,!1,(f,d)=>E5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function lY(e,t){const n=u.gcChoix;if(!n)return null;const o=bd(n,n.iVrai,Jl(e,t)),[r,s]=H9(n,n.iVrai,o);return{x:r,y:s}}let oa={masque:"",stick:"",bandeau:""};function uY(e,t,n){if(u.gcPhase!=="retour")return;const o=ir(),r=te(),s=u.gcChoix,i=D("tawCanvas");if(Bn&&s&&i){const l=fM(o),f=xe.page.masque,d=r?Vg(o)<=0:l-f>=n,h=nP();Bn.poser(s,oP(t,n),d?0:r?Math.round(Vg(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==oa.masque&&(oa.masque=p,Bn.racine.style.maskImage=p,Bn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==oa.bandeau&&(oa.bandeau=a,xk((l,f)=>EI(l,f,o,r)));const c=(r?o>=sk.main?1:0:SI(o)).toFixed(2);if(c!==oa.stick){oa.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function fY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Jl(t,n),s=u.gcChoix,i=te();if(pY(),hY(CL(u.gcEssais)?!u.gcQuestion&&!s?SU(o.age,i):0:null,BU(u.gcEssais,u.gcT,i)),!s)return Bn?.cacher(),!0;const a=WU(o,i);X9(e,s,r,iP,i),sb(e,s,r,1,i,null,l=>YU(o,l,i));const c=D("tawCanvas");return c&&mY(c).poser(s,oP(t,n),a,Vh(),dY(s)),!0}function dY(e){const t=u.gcEssais;return!t||e.verdict<0||!$s(e)?"":RU(t)}function iP(){const e=D("tawCanvas");return Bn&&e?Bn.mesurerQuestion(e):null}function hY(e,t){if(!(!ts&&(e??0)<=0&&t.alpha<=0)){if(!ts){const n=D("tawStage");if(!n)return;ts=PU(n)}ts.annonce(e),ts.etiquette(t.texte,t.alpha)}}function pY(){const e=u.gcQuestion,t=CH(),n=D("tawCanvas");if(!e||!n||!t.length&&!nl)return;if(!nl){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),nl={racine:l,boutons:new Map,ecrit:""}}const o=nl,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",bv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),_v(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function mY(e){return Bn||(Bn=XH(D("tawStage")??e.parentElement??document.body),ib=KH(e,()=>({ch:u.gcChoix,b:Jl(u.width,u.height),ouvert:Vh()})),$0=t=>{const n=u.gcChoix;if(!(!n||!Vh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")lN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||uN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",$0,!0),Bn.racine.addEventListener("click",t=>{Vh()||(t.preventDefault(),t.stopPropagation())},!0),Bn)}function Vh(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&XU(u.gcTube)}function gY(){Bn?.retirer(),Bn=null,nl?.racine.remove(),nl=null,ts?.retirer(),ts=null,MH(),VH(),PH(),ib?.(),ib=null,$0&&window.removeEventListener("keydown",$0,!0),$0=null}function yY(){gY(),oa={masque:"",stick:"",bandeau:""}}Ad(yY);let v,Jh=null;function So(e){return Jh??e}function bY(e){v=e}let dA=!1,hA=!1;function xY(e,t){if(e===dA&&t===hA)return;dA=e,hA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function sp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function vY(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;sp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;sp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function aP(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function cP(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);aP(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function lP(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);aP(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function ab(e,t){v.fillStyle=e;for(let n=0;n<4;n++)cP(t,n);v.fillStyle=Md(e,.35);for(let n=0;n<4;n++)lP(t,n)}function MY(e,t,n){v.fillStyle=e,cP(t,n),v.fillStyle=Md(e,.35),lP(t,n)}function uP(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function wY(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function cb(e,t){if(e.muet)return;const n=Pg(e),o=(.3+.7*V((e.life??0)/Math.max(1,e.fuse??1),0,1))*wl;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*wY(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function dh(e){return e==="mote"?Ua:Bi}function AY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Hp/2)}function fP(e,t,n,o,r,s=Yp.lavis){nE(v,e,t,n,o,r,s)}function dP(e){const{couleur:t,alpha:n}=Ph(e*Ir.terniT,mu);return{couleur:t,alpha:n,queue:Md(t,xi.encre),alphaQueue:n*xi.opacite}}function CY(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=dP(e.terni);mH(v,e,t,n)}function kY(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=dP(e.terni);gH(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,fP(0,0,e.largeur,t,e.a*n),v.restore())}function lb(e){const t=e.y??0;if(e.t==="bomb"){const o=xd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=vd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function LY(e){const t=e.gc,n=Bv(e),o=u.gcT,r=e.x-t.x0,s=Ai(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Oa:So(et):So(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&pA(a.poly,r,s);v.fill();for(let a=i?Ra:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||hP(uQ(l))!==a||(c||v.beginPath(),pA(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Ra,v.fill())}v.globalAlpha=n,wl=n*fE(e),(e.t==="bomb"||e.t==="bombsq")&&wl>0&&cb(e,lb(e)),wl=1,v.globalAlpha=1}const Ra=8;function hP(e){return Math.max(0,Math.min(Ra,Math.round(e*Ra)))}function pA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let wl=1,i0=1;function ub(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Oa:So(et);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),ab(gn(dh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Ph(e.terni,gn(Bi),Ar),o=n?n.couleur:gn(dh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Ph(e.terni,gn(Bi),Ar),o=n?n.couleur:gn(dh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?MY(o,s,e.branche):ab(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:gn(dh("mote")),alpha:1}:Ph(e.terni,gn(Ua)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Hp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=So(et);const n=H8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=So(W);for(const{cote:n,rect:o}of Ts(e,u.height)){const[r,s,i,a]=o,c=ZL(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=So(W),v.strokeStyle=So(W),v.lineWidth=2;const n=xd(e);v.beginPath(),v.arc(e.x,t,n,0,7),N1(e)?v.stroke():v.fill(),cb(e,lb(e));return}if(e.t==="bombsq"){v.fillStyle=So(W),v.strokeStyle=So(W),v.lineWidth=2;const n=vd(e);sp(e.x-n,t-n,n*2,n*2,3),N1(e)?v.stroke():v.fill(),cb(e,lb(e));return}if(e.t==="heart"){const n=e.rare?Ua:mu,o=e.rare&&!te()?fV(e.battu??0):1,r=(e.s??0)*Dv*o;fP(e.x,t,r,n,1,Yp.cueilli),e.rare&&(v.globalAlpha=.75*i0,v.strokeStyle=Md(n,.35),v.lineWidth=.8,v.beginPath(),tE(v,e.x,t,r+sn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=So(W),v.strokeStyle=So(W),v.lineWidth=2,vY(e)}function EY(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function mA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*EY(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const gA=new WeakMap;function SY(e){const t=Ht()*cn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*cn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*sB+Jx()*cn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(gA.get(e)??0)+1;gA.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,mA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,mA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function yA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ze,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function pP(e,t,n=1){yA(2,-5,e,t,n),yA(2,5,e,t,n)}function PY(){v.strokeStyle=Ze,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function bA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=df(Ze,Xe.papier),sp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=zz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ze,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=dM(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(T0[0]).width,M=v.measureText(T0[1]).width,x=-$y(s,b,M,r)/2;for(const w of Oz(s,b,M,r))v.fillText(T0[w.i],x+w.x,.5);v.restore()}function dM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function TY(){if(u.apercu)return;const{bulles:e}=u.peur,t=te(),n=t?jz(Lm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=dM(Xe.corps);const o=v.measureText(T0[0]).width,r=v.measureText(T0[1]).width;if(t){const s=$y(n,o,r,Xe.corps)+2*Gz,i=TS(u.birdX,u.birdY,s,u.width);bA(i.x,i.y,s,i.h,Xe.corps,n,0,1,1,i.tx,i.ty)}else{const s=$y(1,o,r,Xe.corps);for(const i of e){const a=Qz(i,s,u.width,u.height);bA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function xA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=dM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ze,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function DY(){if(!u.apercu){if(te()){const e=Zz(TS(u.birdX,u.birdY,0,u.width).h);e&&xA(e.texte,e.x,e.y,Ot.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=Kz(e);xA(DS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function BY(){const e=u.cueillette;if(!e||te())return;const t=mV(e.age);t!==null&&ub({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ua:mu,o=pV(e.age);for(const r of e.rare?dV(e.age):o?[o]:[])v.strokeStyle=df(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Lc=[2,80,87],Wh=[40,171,186],RY=[74,145,159],Bf=()=>um(RY),fb=[1,99,111],vA=[24,102,113],mP=[15,109,122],FY=[171,211,235],$Y=[3,79,88],xn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,IY=18;function ln(e,t){const n=1/(Fs()||1),o=Math.min(255,(Lc[0]+(Wh[0]-Lc[0])*e)*n),r=Math.min(255,(Lc[1]+(Wh[1]-Lc[1])*e)*n),s=Math.min(255,(Lc[2]+(Wh[2]-Lc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function hM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function hi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?XR(l,r,s):[0,0],h=e*(1+t*(.5+.5*hM(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function ip(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function pi(e,t=!0){const n=e.length,o=ip(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=ip(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function MA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=V((.5+.5*hM(l-n*1.7,t*1.4))*o,0,1),d=ip(e,a===0?i-1:a-1,a),h=ip(e,a,c),p=e[a];v.strokeStyle=ln(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let Y2=null;function qY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function _Y(){if(u.bouOn){const e=u.bouPh,t=ee.r,n=ee.dur-u.bouT-(te()?0:ee.ondeImplo),o=V(n/IY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ee.endWin){const x=u.bouT/ee.endWin,w=3+Math.round(x*15),A=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/w)%2===0?1:A,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,xn(Bf(),0)),h.addColorStop(.66,xn(Bf(),(.06*r).toFixed(3))),h.addColorStop(.88,xn(fb,(.18*r).toFixed(3))),h.addColorStop(1,xn(fb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=hi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=ln(.06,.2*r),pi(y),pi(hi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=hi(t*p,.3+a,e*.85+.6,m,g,f),M=hi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=ln(.22,.42*r),pi(b),pi(M,!1),v.fill("evenodd"),MA(b,e*.85,m,i,r,1.1),MA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const w=x/22*6.2832+m*.8,A=.5+.5*hM(w,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*A)*t,k=.16*Math.sin(e*.6+x*1.7),P=V(A*i,0,1);v.strokeStyle=ln(P,(.1+.3*P)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*C,Math.sin(w)*C);const T=w+k,S=(C+E)/2;v.quadraticCurveTo(Math.cos(T)*S,Math.sin(T)*S,Math.cos(w+k*.4)*E,Math.sin(w+k*.4)*E),v.stroke()}Y2??=qY();for(const x of Y2){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const w=x.r+.07*Math.sin(e*1.3+x.ph*2),A=V((w-.76)/.4,0,1)*i;v.fillStyle=ln(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(x.a)*w*t,Math.sin(x.a)*w*t,x.s,0,7),v.fill()}v.restore()}else Y2=null;JY(),HY(),YY(),KY()}function OY(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!te()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=xn(Bf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,xn(vA,0)),r.addColorStop(1,xn(vA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const UY={bleue:Ri,rouge:pu};function NY(){if(!te())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=df(gn(UY[e.cote]),Number((ct.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function QY(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ee.r*.8,u.birdX,u.birdY,ee.chaleurR);return e.addColorStop(0,xn(Wh,.95)),e.addColorStop(.25,xn(Bf(),.8)),e.addColorStop(.6,xn(fb,.35)),e.addColorStop(1,xn(mP,0)),e}function jY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function GY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(V(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function zY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function VY(e){const t=e.bouFis;if(!t)return;const n=V((t.t+1)/ee.fisDur,0,1),o=e.w??ye,r=zY(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Ts(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=V(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=ln(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function JY(){if(u.bouOnde<0||!u.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ee.ondeImplo){const a=u.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(pi(hi(f,.08,s*.9,s*.3)),v.strokeStyle=ln(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,xn(FY,(.85*d).toFixed(3))),h.addColorStop(.5,xn(Bf(),(.45*d).toFixed(3))),h.addColorStop(1,xn(mP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;pi(hi(l,.1,s*.9,s*.3)),v.fillStyle=ln(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=ln(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);pi(hi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=ln(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function WY(e,t){if(e===0){uP(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function HY(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?V(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),WY(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=ln(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function YY(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=V(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=ln(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=et):(v.globalAlpha=1,v.fillStyle=ln(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function XY(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?xn($Y,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function KY(){if(u.bouPop<0)return;const e=u.bouPop/oC,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(u.bouPopR*1.05-ee.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=ln(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),pi(hi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=ln(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function ZY(){const{braise:e}=u;if(!e)return;v.save();const t=gn(Bi);v.fillStyle=t;const n=e.noir?[]:Qx(e,Ar);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?BC(e.trem,Ar):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=vE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{ME(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}ab(t,e.s),v.restore()}function eX(){const{relic:e}=u;if(!e)return;v.save();const t=gn(Ua);if(!u.injecting){v.fillStyle=t;for(const r of Qx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?BC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=AY(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Hp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function tX(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=gn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=gn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function nX(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function oX(){if(u.shards.length){v.save();for(const e of u.shards){let t=V(e.s/6,.25,1);if(e.a!==void 0&&(t*=V(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of nX(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Xx(e.col):W,v.fill(),v.restore()}}v.restore()}}function rX(){if(u.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/m8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function sX(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=V(V(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let X2=!1;function iX(){v.globalAlpha=1;for(const e of nz(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>Z8(i.glycine??0,i.life/i.maxLife*cS(i)*eC(tm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function aX(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=W$(u.gcT);if(t<=.01)return;const n=Bl(Br(),xs()),o=Qe.lisere.largeur;for(let r=Ra;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||vs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?hP(Bv(a)):Ra)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&N1(a))!==s)){for(const l of jN(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qe.lisere.force*t*r/Ra,v.lineWidth=s?Tv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function gP(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(cX()||uX()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!X2){X2=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),gP(e),v.restore(),X2=!1;return}const n=T_();if(u.dlBoule>0||n>0){bX(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/d8:1;if(u.rebuildT>0){v.save(),v.fillStyle=W;for(let x=0;x<11;x++){const w=x*.5712+r*.9,A=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(w)*A,u.birdY+Math.sin(w)*A),v.rotate(w+r*3),uP(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=vu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,A=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(A,A),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=u.gcPhase==="montee"?yP(u.gcT,i):0,c=u.gcPhase==="montee"?pM(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Oe.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,w)=>(l.noirYeux.get(100*x+w)??1/0)<=f:void 0,g=a>Sa||d;g&&(v.save(),rp(v,a,0,0,1,h));const y=rV(s.rot,i);y?(v.beginPath(),zR(s.queue).forEach((x,w)=>{const[A,C]=y(x);w?v.lineTo(A,C):v.moveTo(A,C)}),v.closePath()):nm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?HC(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=lv,v.strokeStyle=Bl(Br(),xs()),v.stroke(),v.globalAlpha=x,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>Sa||p;if(M){v.save();const x=u.gcPhase==="montee"?rf(u.gcT):0;Z9(v,c,Fv(x),Am(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&gV(u.cueillette.age),w=u.gcPhase==="montee",A=w?rf(u.gcT):CS(i);if(x)PY();else if(A>.01){const C=w?bP(_l(u.gcT,i),u.birdX,u.birdY,1,A):_z(...Q1(u.lookX,u.lookY),i),E=y?(k,P)=>{const[T,S]=y([k,P],zn.yeux);return[T-k,S-P]}:void 0;nd(v,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:Xe.yeux),C,E)}else{const[C,E]=Q1(u.lookX,u.lookY);pP(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function yP(e,t){return e<ic?py(Math.max(0,e-Oe.relais),t):py(e,t)}function pM(e,t){return e<ic?N4(Math.max(0,e-Oe.relais),t):N4(e,t)}function cX(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=te(),t={x:u.birdX,y:u.birdY},n=mv(e),o=vv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&K2(o,0,o.alpha*(1-o.roule)),o.roule>0&&K2(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Bl(Br(),xs());eP(v,r,o.x,o.y,o.echelle,u.height,s);const i=$v(r)>.01;return K2(o,o.roule,o.alpha,yP(r,!1),i),i&&lX(o,t,n),!0}function lX(e,t,n){const o=u.gcT,r=rf(o),s=vu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Fv(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=eY(t,n,cU()),p=AQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=pM(o,!1);m>=pf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>ZH(v,g,y,r,m)),v.restore())}function uX(){if(u.gcPhase!=="retour")return!1;const e=ir(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=te()?LI(e,t,n):kI(e,lY(u.width,u.height)??t,t,n);return o&&fX(o),!0}function fX(e){const t=vu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),nm(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Nx(v,e.roule,ws,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Br();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=Q1(u.lookX,u.lookY);pP(r,s,t.ouv)}else nd(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function K2(e,t,n,o=0,r=!1){if(o>=pf)return;const s=vu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Sa;a&&(v.save(),rp(v,o)),v.fillStyle=W,Nx(v,t,ws,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=lv/e.echelle,v.strokeStyle=Bl(Br(),xs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:er(u.gcT).entree,l=rf(u.gcT),f=e.croise?0:pM(u.gcT,!1);c<1&&!r&&f<pf&&(v.globalAlpha=n*(1-c),f>Sa&&(v.save(),Z9(v,f,Fv(l),Am(l))),nd(v,Math.max(s.ouv,Math.min(1,l*3)),l,bP({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>Sa&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&rp(v,o,e.x,e.y,e.echelle),fv(v,e.x,e.y,ws*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Bl(Br(),xs()),liseA:e.lisere}),v.restore())}function bP(e,t,n,o,r){const[s,i]=Q1(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return kS(s,i,a/l*o,c/l*o,r)}function hh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const dX=[-2.05,-1.35,-.7,-.05,.6,1.25],hX=[-1.75,-.85,.25],pX=10,mX=8,gX=60;function yX(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,dX.forEach((s,i)=>{if((Math.floor(o/mX)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,hX.forEach((s,i)=>{const a=gX,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ze,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function bX(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=TF(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(hh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(hh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/pX),b=hh(y)*Math.PI*2,M=.55+.45*hh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),C=d*(1-.18*w);if(DF(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,C),v.rotate(l),v.fillStyle=W,Nx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),nd(v,1-o,h,x),v.restore()}v.restore(),yX(m,g,h),a>0&&fH(v,u.birdX,u.birdY,n*(1+.1*w),u.dlRot,a)}function Im(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),oY(e,t),fY(v,e,t)){j5();return}cY(v,e,t),OY(e,t),XY(),NY(),TY();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),aX();const o=QY();for(const r of u.obs){if(r.dead||vs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){LY(r);continue}r.gc&&(i0=Bv(r),wl=i0*fE(r),v.globalAlpha=i0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Bx(r),c=Rx(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}ub(r);const i=r.bouChaud??0;if(i>0||o&&jY(r)&&GY(r)){const a=v.globalAlpha;i>0?(Jh=ln(i,1),v.globalAlpha=a*i):(Jh=o,v.globalAlpha=a*u.bouFond),ub(r),Jh=null,v.globalAlpha=a}r.bouFis&&VY(r),s&&v.restore(),r.gc&&(i0=1,wl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=V(r.life/tt.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&SY(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=gn(Ri),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),xY(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),tX(),ZY(),eX(),MW(v),oX(),rX(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=V(r.life/42,0,1),v.fillStyle=r.col||xB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",iX();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Oa:r.pouvoir===void 0?QR(i):gn(yE(r.pouvoir));const a=r.bulle?YG(r):1,c=r.life/r.maxLife*a*eC(r.a??tm,i);if(r.bulle){const l=tz(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,Z8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}sX(u.slowMotes,gn(Ri)),sH(v),CY(),BY(),DY(),hU(v,e,t),gP(n),kY(),_Y(),j5(),Cj(v,e,t),Lj(),oH(),Yx(v,xs()),Ej(v),uY(v,e,t)}const wA=24,AA=8;function xX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=De+wA,c=n-De-wA;for(let l=t*.2;l<=t*.4;l+=AA)for(let f=a;f<=c;f+=AA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,vX(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function vX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Ts({...e,x:t},r))a=Math.min(a,MX(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-De,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/bi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-De}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-De}function MX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-De}let ea=null,CA=null;function xP(){if(ea)return ea;const e=L("tawCanvas");return ea=hx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=V(u.birdX,De,t-De),u.birdY=V(u.birdY,an+De,n-an-De)}),bY(ea.ctx),u.width=ea.width,u.height=ea.height,ea}const vP=eB(()=>MP());function wX(){const e=u8(),t=e?performance.now():0;Im(),e?.("vol",performance.now()-t)}function Co(){return CA??=Vi({step:vP.pas,draw:wX}),CA}const kA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function MP(){if(!u.apercu)return Hw();const e=kA.map(n=>u[n]),t=Hw();return kA.forEach((n,o)=>{u[n]=e[o]}),t}const AX=40;function CX(e){bM({garderTenue:!0},!0),qm(),u.apercu=!0,e&&kX(e(u.width,u.height)),Co().start()}function kX({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+AX)/t),Im()}function LX(e){if(!u.apercu)return;const t=xX(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function EX({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,SP(),(yi.actif||gM!==null)&&(Zf(u,null),C9()),(!e||!G9())&&Q9(),yM(),lm())}function mM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function wP(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Co().stop(),$m(),D("tawPauseOverlay")?.classList.add("on"),mM(!0))}function AP(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),mM(!1),Co().start())}function db(){u.injecting||u.apercu||(u.phase==="play"?wP():u.phase==="paused"&&AP())}function uae(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Co().stop(),$m(),!0)}function fae(){u.phase==="paused"&&(u.phase="play",Co().start())}function dae(){return u.phase!=="paused"||(u.phase="play",MP(),Im(),u.phase!=="play")?!1:u.injecting?(Co().start(),!1):(u.phase="paused",!0)}function hae(e){vP.regler(e)}let gM=null;function pae(e){gM=e}function SX(){u.apercu||Kx()&&(u.slowActive=!0,u.slowTimer=xx,Sz())}let Hh=0;const PX=["left","top","width","height"];function CP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function kP(e){for(const t of PX)e.style.removeProperty(t)}function ap(){Hh&&window.clearTimeout(Hh),Hh=0;const e=L("tawStage");e.classList.remove("part","revient"),kP(e)}function TX(){ap();const e=L("tawStage"),t=()=>{ap(),e.classList.remove("show"),qm()};if(!CP(e))return t();e.classList.add("part");const n=dx(e);if(!(n>1))return t();Hh=window.setTimeout(t,n)}let Yh=0;function I0(){Yh&&window.clearTimeout(Yh),Yh=0;const e=L("tawResult");e.classList.remove("part"),kP(e)}function DX(){I0();const e=L("tawResult"),t=e.classList.contains("show")&&CP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=dx(e);return n>1?(Yh=window.setTimeout(I0,n),!0):(I0(),!1)}const LP="distance",EP="duree",LA={libre:"Vol terminé",jour:"Vol du jour"};function BX(){u.phase="over",u.live=!1,Co().stop(),nM(),km(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,yi.actif){const n=yi.finir(e);Ko("#tawResult .g-over-title").textContent=LA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${yi.resultat().meilleur}`)}else{const n=a2("zephyr",e);a2(LP,u.progress);const o=Math.floor(u.dureePas/to);a2(EP,o),Mt.noterVol({duree:o,score:e,distance:u.progress}),Ko("#tawResult .g-over-title").textContent=LA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${v0("zephyr")}`)}TX(),I0(),L("tawResult").classList.add("show")}function qm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function yM(){D("tawStick")?.classList.add("on")}function RX(){Co().stop(),wu(),nM(),km(),fx(null),H.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,$m(),ap(),I0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),qm()}function SP(){const e=yi.commencer();fx(e??gM),H.jour(e!==null),JD()}function FX(){fx(null)}function bM({garderTenue:e=!1}={},t=!1){const n=DX();ap();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=xP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),wu(),nM(),km(),t?FX():SP(),TR(),bz(),KI(),I9(),C9(),u.phase="play",u.live=!0,(!e||!G9())&&Q9(),kr("tawScore",0),kr("tawSouffle",0),ad(!1),$i(),vk(),yM(),D("tawPauseOverlay")?.classList.remove("on"),mM(!1)}function PP(){Co().start()}function TP(e={}){bM(e),PP()}function $X(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function IX(){pW(),Im()}function qX(){Co().stop(),u.phase="suspended"}function _X(e,t=0,n=0,o=e){CW(),D("tiScoreSlot")?.classList.remove("on"),I9();const r=o?a8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,$i(),u.relicTimer=p8,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,em(),tW(u.birdX,u.birdY,t);const i=Math.round(h8*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),yM(),Co().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Co().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,ad(!1)),!o){Ku(0),kr("tawScore",Math.floor(u.score)),$i(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");Ku(r),m&&ut.suivre(m);const g=t>0?Math.max(200,t-DV):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-x,3);kr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(ut.setValue(A),Ku(A),m&&ut.suivre(m),x<1){requestAnimationFrame(b);return}kr("tawScore",p),ut.setValue(0),Ku(0),ut.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let EA=!1;function OX(){if(EA)return;EA=!0,xP(),dk({onDeath:BX,onRelicCaptured:yW,onStake:(t,n,o)=>{qm(),ut.start(t,n),requestAnimationFrame(()=>ut.toEl("tiScoreSlot")),n>1?ut.porterFerveur(B9(t,n)):ut.setMult(o)}}),NW({togglePause:db,activateSlow:SX,fireTirage:BW}),L("tawAgainBtn").addEventListener("click",()=>TP());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),db()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),AP())}),px(()=>{u.phase==="play"&&wP()}),lm()}function UX(e){u.gaugesHeld=e}const Gt={install:OX,start:TP,preparer:bM,envol:PP,placeDeDepart:$X,apercu:CX,choisirDepart:LX,finApercu:EX,stop:RX,suspend:qX,togglePause:db,resumeFromInjection:_X,arreterSpectateur:wu,holdGauges:UX,nameInfo:RW,hideName:IX,features:hk};function Rn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function hb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function NX(e,t,n){return n?!!(Rn(e)===n||t.some(o=>Rn(o)===n)||n.length>=4&&(hb(n,Rn(e))<=2||t.some(o=>{const r=Rn(o);return r.length>=4&&hb(n,r)<=2}))):!1}function QX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function DP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const jX=5,GX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Hi(e){return Math.max(1,Math.min(jX,e|0))}function zX(e,t){e&&(t!=null&&(e.textContent=String(t)),_a(e,"juice-pop"))}function VX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function xM(e){return e?.querySelector(":scope > .juice-combo")??null}function Ed(e,t,n=!1){if(!e)return;let o=xM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Hi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),_a(o,"bump"),n&&_a(o,"shake")}function BP(e,t){xM(e)?.classList.toggle("warn",t)}function fc(e){const t=xM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function JX(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function dc(e){const t=e.combo??0,n=Hi(t);if(e.scoreEl&&e.scoreValue!=null&&zX(e.scoreEl,e.scoreValue),e.host&&Ed(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&VX(o,r,s);const i=GX.find(a=>a.at===t);i&&JX(i.label)}let Z2=null;function RP(){return Z2??=ux(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Z2=null,e}),Z2}const WX=`[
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
]`,HX=`{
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
}`,YX=`{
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
`,pr=JSON.parse(WX),XX=JSON.parse(HX),KX=JSON.parse(YX);function FP(e){return XX[e]??null}function ZX(e){return KX[e]??null}function a0(e){return e!==""&&e!=="—"}function eK(e){return a0(e)?e.split(" et "):[]}const SA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function tK(e,t){return SA[e.kind]===SA[t.kind]}function PA(e,t){return Rn(e.title)===t||e.accepted.some(n=>Rn(n)===t)}function nK(e,t,n){return NX(e.title,e.accepted,t)?PA(e,t)?!0:!n.some(o=>o!==e&&PA(o,t)):!1}function hc(e,t){L(e).addEventListener("click",()=>{H.active||t()})}const cp=new Set;function $P(e){return cp.add(e),()=>cp.delete(e)}function mae(e){for(const t of cp)e?t.figer():t.rendre()}function gae(){for(const e of[...cp])e.ecouler()}function Sd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return $P({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const eg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],oK=["1","2","3","4","5","6","7","8","9","0"],rK=["W","X","C","V","B","N","'","-"],vM="⌫",TA="123",sK="ABC";function iK(e,t){return t===vM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Ec(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===vM&&n.setAttribute("aria-label","Effacer"),n}function ph(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function IP(e,t){const n=ph(eg[0].map(c=>Ec(c))),o=Ec(TA,"large");e.append(n,ph(eg[1].map(c=>Ec(c))),ph([...rK.map(c=>Ec(c)),Ec(vM,"large")]),ph([o,Ec(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?oK:eg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?sK:TA};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=iK(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(ed),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const aK="(orientation: landscape) and (max-height: 500px)",Er={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},qP=42,cK=24,Al=e=>Math.min(1,Math.max(0,e)),pb=e=>e*e*(3-2*e),_P=e=>1-(1-e)**3;function Ma(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function OP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function UP(){return matchMedia(aK).matches}function lK(e,t,n,o=Er.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Al((e-t*s)/r)}function uK(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,qP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function NP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function QP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function MM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function fK(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function jP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Er.duree):Math.max(n,t-c/Er.retour)},i=Vi({step(){return s(1e3/to),t!==n},draw:r}),a=c=>{n=c,OP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){UP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Er.retour):0,pas(c){s(c),r()}}}function dK(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Ma(e,s,1)*t,y:Ma(e,s,2)*n,rayon:n*.5+Ma(e,s,4)*n*.45,retard:Ma(e,s,3)*.32}))}function hK(e,t){const{style:n}=e.el;if(t<=0){GP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-pb(Al((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Er.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),MM(n);return}n.filter=`blur(${(pb(Al(t*1.7))*Er.flou).toFixed(2)}px)`,QP(n,NP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*_P(Al((t-o.retard)/.62))}))))}function GP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),MM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function zP(e,t){let n=[];return jP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=uK(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:dK(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>hK(r,lK(o,s,n.length)))},rendre(){for(const o of n)GP(o),o.eau.remove();n=[]}})}function pK(e,t,n=cK){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Ma(f,d,7)*.4)*a,p=r+(f+.3+Ma(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function mK(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function gK(e,t){let n=null,o=[];return jP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=pK(r,mK(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,qP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Ma(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Er.ecart);n.style.opacity=(1-pb(Al((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Er.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),QP(n.style,NP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*_P(Al((r-i.d*Er.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),MM(n.style),delete n.dataset.eau),n=null,o=[]}})}const lp=new WeakMap;function VP(e){const t=lp.get(e);t!==void 0&&clearTimeout(t),lp.delete(e)}function JP(e){VP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function _m(e,t=!1){VP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!UP()||OP()){e.classList.remove("part"),re(e);return}e.classList.add("part"),lp.set(e,setTimeout(()=>{lp.delete(e),e.classList.remove("part"),re(e)},Er.listePart))}const yK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function bK(e,t,n,o=Math.random){const r=yK,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const mh=2e4,WP=45e3,DA=4e3,BA=.45,xK=2400,vK=2600,MK=3800,wK=2e3,AK=2400,CK=[0,.2,.4,.55,.7];let Om=!1,ra=[],nr=null,q0=0,as=0,Zn=!1,_0=0,Vr=0,O0=3,up=0,Qo=!1,Mr=0,fp=!0,wM=0,Ye=!1,mi=[],dp=0,Ys=0,mb=[],Um=[],Rf=0,Xs=[];const hp=new Set,Ya=zP(()=>L("stage"),()=>Xs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function kK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function LK(){const e=Ye?CK[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,wM/8);return{cap:BA-(BA-.2)*e,start:DA+(8e3-DA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function EK(){if(Ye){const t=pr.filter(n=>n.tier===H.level);return l1("pixele",t.length?t:pr,n=>n.title)}ra.length||(ra=Jt(pr.map((t,n)=>n)));let e=ra.pop();return nr&&pr[e].title===nr.title&&ra.length&&(ra.unshift(e),e=ra.pop()),pr[e]}function SK(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=bK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const PK=/[a-z0-9\u00c0-\u024f]/i;function HP(e){return PK.test(e)}function TK(e){const t=[...e].map(HP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Jt(n.filter(i=>!o(i)));return r.concat(s)}function DK(e,t){return t>0&&e>=t?1:0}function BK(e){mb=[...e].map(n=>({ch:n,letter:HP(n)})),Um=TK(e),Rf=0;const t=L("amask");t.style.setProperty("--mask-n",String(mb.length)),t.classList.remove("rate")}function gb(){const e=new Set(Um.slice(0,Rf)),t=L("amask");re(t),mb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function RK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),hp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);hp.add(a)})}function YP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function AM(){for(const e of hp)clearInterval(e);hp.clear()}function FK(e){const t=document.createElement("span");t.className="flag";const n=ZX(e);return n?(t.innerHTML=n,t):(RP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function $K(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=FP(e.val)??"";else if(e.kind==="pays")t.append(...eK(e.val).map(FK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?DP(n):n}return t}function U0(){nr=EK();const e=nr;cancelAnimationFrame(as),Zn=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",Xa(),Ya.oublier(),t.focus(),BK(e.title),gb();const n=QX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(a0),r=[];n.forEach((y,b)=>{const M=n.length>1?xK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:vK}),a0(e.year)&&r.push({kind:"year",val:e.year,at:MK}),a0(e.studio)&&r.push({kind:"studio",val:e.studio,at:wK}),FP(e.title)&&r.push({kind:"motif",val:e.title,at:AK}),a0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=mh-6e3,a=Jt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),AM();const c=L("stage");re(c),Xs=[{kind:"categorie",val:DP(e.kind),at:0},...a].map(y=>{const b=$K(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),SK(Xs);const f=LK(),d=Ye?0:Math.floor(Um.length*f.cap);let h=!1;q0=performance.now();let p=0,m=q0;const g=y=>{if(Ys){m=y,as=requestAnimationFrame(g);return}const b=y-q0,M=Math.min(1,b/mh),x=Ya.enCours();x||(p+=y-m),m=y;let w=0;Ye?w=XP(y):L("timebar").style.width=`${100-M*100}%`;const A=L("score").parentElement;if(BP(A,Zn&&(Ye?w:M)>.82&&Vr>=2),!x)if(b>=mh-f.finalWin){if(!h){h=!0;for(const k of Xs)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&YP(k.el,k.val)}}else for(const k of Xs)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+kK(k.kind)*f.flashMul,k.kind==="year"&&RK(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ye?DK(Xs.filter(k=>k.shown).length,Xs.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(mh-f.start))));if(E>Rf&&(Rf=E,gb()),Ye?w>=1:M>=1){Wl(!1);return}Zn&&(as=requestAnimationFrame(g))};as=requestAnimationFrame(g)}function XP(e){const t=Math.min(1,(e-dp)/WP);return L("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function KP(e){!Ys&&XP(e)>=1||(as=requestAnimationFrame(KP))}function RA(){if(Mr=0,Ye&&H.ecoule){Qo=!0,L("go").disabled=!0,xb();return}U0()}function Wl(e){if(!nr)return;const t=nr;Zn=!1,cancelAnimationFrame(as);const n=e&&Ya.enCours();Xa(e);const o=e?0:Ya.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(Mt.reconnaitre("pixele",t.title),Mt.mesurer("pixele",Math.round(performance.now()-q0)));const r=L("score").parentElement;BP(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ye,e||(L("go").textContent="Suivant"),AM();for(const a of n?[]:Xs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&YP(a.el,a.val);if(Rf=Um.length,gb(),L("amask").classList.toggle("rate",!e),Ye||(L("timebar").style.width="0%"),e){Vr++;const c=100*(Ye?1:Hi(Vr));_0+=c,wM++,Vr>up&&(up=Vr),dc({scoreEl:L("score"),scoreValue:_0,gain:c,host:r,combo:Vr,perfect:!0}),L("result").className="result bad",re(L("result")),Ye&&(mi.push(!0),bb(),ms(mi)&&(Qo=!0,L("go").disabled=!0,xb())),Qo||(Mr=setTimeout(RA,o+Ol))}else Vr=0,fc(r),O0--,Rs("aLives",O0,Ye?_t:3),L("result").className="result bad",re(L("result")),Ye?(mi.push(!1),bb(),s=ms(mi)||H.ecoule,s||(Mr=setTimeout(RA,o+As))):s=O0<=0;L("score").textContent=String(_0),L("streak").textContent=String(Vr),Ye&&!Qo&&!s&&(as=requestAnimationFrame(KP)),s&&(Qo=!0,L("go").disabled=!0,Mr=setTimeout(()=>{Mr=0,xb()},o+As))}function yb(e){if(!Zn||!nr)return;const t=Rn(e);if(t){if(nK(nr,t,pr)){Wl(!0);return}Wl(!1)}}let Li=[],Ro=-1;function Xa(e=!1){_m(L("sug")),Li=[],Ro=-1,e||Ya.fermer()}function ZP(){const e=L("sug");re(e),Li.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Ro&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function IK(){const e=Rn(L("answer").value),t=nr;if(!Zn||!t||e.length<1){Xa();return}if(Li=pr.filter(n=>tK(n,t)&&Rn(n.title).includes(e)).slice(0,6),!Li.length){Xa();return}Ro=-1,ZP(),JP(L("sug")),Ya.ouvrir()}function FA(e){const t=Li[e];t&&(L("answer").value=t.title,Xa(!0),yb(t.title))}function bb(){const e=D("aRemain");if(!e)return;if(!Ye){e.style.display="none";return}const t=rc(mi);e.textContent=sc(t),e.style.display="",H.showDiamonds(t)}function xb(){Qo=!0,Zn=!1,cancelAnimationFrame(as),L("go").disabled=!0,L("answer").disabled=!0;const e=Ye&&!H.ecoule&&hu(mi);lc("aOver",e);const t=L("aOverSub");re(t),Ye?(H.report(e),L("aOverScore").textContent=`${mi.filter(Boolean).length} / ${zi}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${_0}`,t.style.display="",t.append(`Série max ${up}`)),Ye||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function e7(){Mr&&clearTimeout(Mr),Mr=0}function t7(){e7(),Ye=H.active,mi=[],_0=0,Vr=0,wM=0,O0=Ye?_t:3,up=0,Qo=!1,L("score").textContent="0",L("streak").textContent="0",Ed(L("score").parentElement,0),Rs("aLives",O0,Ye?_t:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,ra=[],Zn=!1,L("result").textContent="",L("result").className="result",bb()}function vb(){Om=!0,t7(),fp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",dp=performance.now(),U0()}function qK(){Om=!0,fp=!0,t7(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function _K(){e7(),Om=!1,Zn=!1,cancelAnimationFrame(as),AM(),Xa(),_m(L("sug"),!0),Ya.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let $A=!1;function OK(){if($A)return;$A=!0;const e=L("answer");e.addEventListener("input",IK),IP(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&FA(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{Qo||fp||Mr||(Zn?e.value.trim()?yb(e.value):Wl(!1):U0())}),L("aGoBtn").addEventListener("click",vb),hc("aOverAgain",vb),sr(t=>{if(!Om)return!1;if(Mr)return t.key==="Enter";if(Qo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(fp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Ro+=t.key==="ArrowDown"?1:-1,Ro<0&&(Ro=Li.length-1),Ro>=Li.length&&(Ro=0),e.value=Li[Ro].title,ZP(),!0):t.key==="Escape"?(Xa(),!0):t.key!=="Enter"?!1:n&&Ro>=0?(t.preventDefault(),FA(Ro),!0):Zn?(e.value.trim()?yb(e.value):U0(),!0):(U0(),!0)},{section:"game",allowWhileTyping:!0})}function UK(){Qo||!Zn||!nr||Wl(!1)}function NK(){Qo||!Zn||!nr||Wl(!0)}$P({figer(){Ye&&!Ys&&(Ys=performance.now())},rendre(){if(!Ys)return;const e=performance.now()-Ys;Ys=0,q0+=e,dp+=e},ecouler(){if(!Ye)return;Ys=0,dp=performance.now()-WP-1}});const QK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:qK,stop:_K,begin:vb,passer:UK,reussir:NK},Pd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],jK=Pd.length,CM=3,n7=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Mb=n7.length,GK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],IA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},zK=4e4;let c0=0,wa=1,pp=CM,ma=0,ft=!1,gi=[],Ho=2,oi=2,Fa=[],ks=[],jo=0,dt="idle",o7=0;const mp=new Set;function kM(e,t){const n=setTimeout(()=>{mp.delete(n),e()},t);mp.add(n)}function Au(){for(const e of mp)clearTimeout(e);mp.clear()}const Nm=Sd({fillId:"mtimeFill",duration:zK,onExpire:()=>{!ft||dt==="over"||Cb(!1)}}),r7=e=>n7[Math.min(e,Mb)-1];function VK(e){const t=r7(e)[2];return e<=Mb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Mb)))}const qA=e=>25*e;function JK(e){const t=H.level,n=GK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function WK(e){return Xf([...Array(Pd.length).keys()]).slice(0,e)}const tg=e=>`var(${Pd[e].jeton})`;function wb(){const e=L("mhud");re(e);const t=rc(gi);if(ft){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=sc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Rs("mLives",pp,ft?_t:CM),ft&&H.showDiamonds(t)}function HK(){const e=L("mgrid");re(e),e.style.gridTemplateColumns=`repeat(${oi},1fr)`,e.style.width=IA[oi]??IA[4];for(let t=0;t<Ho;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{dt==="recall"&&(jo=t,Ui())}),e.appendChild(n)}}function Ui(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),dt==="observe"){t.style.backgroundColor=tg(Fa[n]);return}if(dt==="reveal"){t.style.backgroundColor=tg(Fa[n]),ks[n]===Fa[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=ks[n];t.style.backgroundColor=r>=0?tg(r):"transparent",dt==="recall"&&n===jo&&t.classList.add("m-cur")})}function YK(){const e=L("mswatches");re(e),Pd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>a7(n)),e.appendChild(o)})}function s7(e){for(const t of eo("#mswatches button"))t.disabled=e}function Ab(){Au();const e=ft?JK(Math.min(gi.length,2)):r7(wa);Ho=Math.min(e[0],jK),oi=e[1],Fa=WK(Ho),ks=new Array(Ho).fill(-1),jo=0,dt="idle",HK(),wb(),Ui(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),re(L("mbanner")),kM(i7,950)}function i7(){if(L("mstartBtn").classList.add("hidden"),dt="observe",o7=performance.now(),Ui(),re(L("mbanner")),ft){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}kM(Qm,VK(wa))}function _A(){dt==="observe"&&(L("mstartBtn").classList.add("hidden"),Qm())}function Qm(){dt="recall",ks=new Array(Ho).fill(-1),jo=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,s7(!1),re(L("mbanner")),Ui()}function a7(e){dt==="recall"&&(ks[jo]=e,jo=Math.min(Ho-1,jo+1),Ui())}function gp(){if(dt!=="recall")return;dt="reveal",L("mvalidBtn").disabled=!0,s7(!0);let e=0;for(let r=0;r<Ho;r++)ks[r]===Fa[r]&&e++;Ui();const t=e===Ho;t&&Mt.mesurer("memoire",Math.round(performance.now()-o7));const n=Fa.findIndex((r,s)=>ks[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){c0++;const r=qA(wa)*e*(ft?1:Hi(c0));ma+=r,L("mtotal").textContent=String(ma),dc({scoreEl:L("mtotal"),scoreValue:ma,gain:r,host:o,combo:c0,perfect:!0})}else c0=0,ma+=qA(wa)*e,L("mtotal").textContent=String(ma),fc(o),pp--,wb();if(ft&&(gi.push(t),wb()),!t){const r=L("mbanner");re(r);const s=document.createElement("b");s.textContent=`${e}/${Ho}`,r.append(s," cases")}ft&&ms(gi)&&Nm.pause(),kM(()=>{if(ft){if(ms(gi)){Cb(hu(gi));return}wa++,Ab();return}if(pp<=0){Cb(!1);return}t&&wa++,Ab()},t?Ol:As)}function Cb(e){Au(),Nm.stop(),dt="over",ft||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),re(L("mbanner"))),lc("mresult",e),ft?(H.report(e),L("mgain").textContent=`${gi.filter(Boolean).length} / ${zi}`):L("mgain").textContent=`Total ${ma} points`,L("mroundName").textContent="",ft||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function c7(){Au(),ft=H.active,gi=[],wa=ft?5:1,pp=ft?_t:CM,ma=0,c0=0,Ed(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",ft),L("mresult").classList.remove("show"),YK(),L("mswatches").classList.remove("hidden"),Ab(),Nm.start(ft)}function XK(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function KK(){Au(),Nm.stop(),dt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),re(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function l7(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",c7()}let OA=!1;function ZK(){OA||(OA=!0,L("mstartBtn").addEventListener("click",()=>{ft?_A():i7()}),L("mvalidBtn").addEventListener("click",gp),hc("mnextBtn",c7),L("mGoBtn").addEventListener("click",l7),sr(e=>{if(ft&&dt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),_A(),!0;if(dt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Ho/oi);let o=Math.floor(jo/oi),r=jo%oi;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(oi-1,r+1));const s=o*oi+r;return s<Ho&&(jo=s),Ui(),!0}if(t==="Enter")return e.preventDefault(),gp(),!0;if(t==="Backspace")return e.preventDefault(),ks[jo]=-1,Ui(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Pd.length&&(e.preventDefault(),a7(n-1)),!0}return!1},{section:"memoire"}))}function eZ(){!ft||dt==="over"||dt==="reveal"||(Au(),L("mstartBtn").classList.add("hidden"),dt!=="recall"&&Qm(),gp())}function tZ(){!ft||dt==="over"||dt==="reveal"||(Au(),L("mstartBtn").classList.add("hidden"),dt!=="recall"&&Qm(),ks=[...Fa],gp())}const nZ={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:XK,stop:KK,begin:l7,passer:eZ,reussir:tZ};let ng=null;function u7(){return ng??=ux(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw ng=null,e}),ng}function oZ(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const rZ=1.5,sZ=1.04;function iZ(e){const[t,n,o,r]=e,s=LM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function LM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*rZ,Math.max(t,n)*sZ)}const aZ=.1,cZ=.1,UA=new WeakMap;function f7(e){let t=UA.get(e);return t||(t=lZ(e.d),UA.set(e,t)),t}function lZ(e){const t=uZ(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*aZ),r=NA(o.map(c=>c.boite)),s=hZ(r),i=LM(r)*cZ,a=t.filter(c=>o.includes(c)||pZ(c.boite,s)||mZ(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:NA(a.map(c=>c.boite))}}function uZ(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:dZ(f),aire:fZ(f)})}return t}function fZ(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function dZ(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function NA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function hZ(e){const[t,n,o,r]=e,s=LM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function pZ(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function mZ(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const d7=["contour","drapeau","capitale"],h7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),gZ=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function yZ(e){return d7.filter(t=>!(t==="capitale"&&h7.has(e.fr))&&!(t==="drapeau"&&gZ.has(e.fr)))}function bZ(){const e=new URLSearchParams(location.search).get("forme");return d7.find(t=>t===e)??null}function xZ(e,t=Ie){const n=yZ(e),o=bZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function vZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return h7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const QA=2,MZ=4;function wZ(e,t,n){const o=Rn(e);if(!o)return null;const r=t.find(c=>Rn(c.fr)===o);if(r)return r;if(o.length<MZ)return null;const s=c=>hb(o,Rn(c.fr));if(n&&s(n)<=QA)return n;let i=null,a=QA+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const EM=[1e3,750,500,300,150],AZ=45e3,jA="http://www.w3.org/2000/svg";let l0=0,un=null,ds=0,dn=!1,Hl=0,N0=0,SM=[],GA=null,Yl=3,Aa=0,wo=!1,Fe=!1,Ka=[],Rr=!1,p7=0,go=[],yp=new Map,m7={},kb=0;const bp=new Set;function xp(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);bp.add(n)}function g7(){for(const e of bp)clearTimeout(e);bp.clear()}const PM=Sd({fillId:"ctimeFill",duration:AZ,onExpire:()=>CZ()});function CZ(){!Fe||wo||!un||(dn=!0,wo=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Ni(),TM(un.fr,!0,!0),fc(Ko("#carte .g-hud")),xp(()=>{Rr||Gm()},As))}function Lb(){return Ko("#carte .g-hud")}function jm(){L("cHudTotal").textContent=String(Hl),L("ctotal").textContent=String(Hl),Rs("cLives",Yl,Fe?_t:3)}function y7(){const e=D("cRemain");if(!e)return;if(!Fe){e.style.display="none",e.textContent="";return}const t=rc(Ka);e.textContent=sc(t),e.style.display="block",H.showDiamonds(t)}function kZ(e){return wZ(e,go,un)}function TM(e,t,n=!1){const o=L("cmask");re(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let ns=[],Fo=-1,b7=null;const Td=gK(()=>L("cshape").querySelector("svg"),()=>b7),Dd=zP(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Ni(e=!1){_m(L("csug")),ns=[],Fo=-1,!e&&(Td.fermer(),Dd.fermer())}function x7(){const e=L("csug");re(e),ns.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Fo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function LZ(){const e=Rn(L("canswer").value);if(!Fe||dn||e.length<1){Ni();return}if(ns=go.filter(t=>Rn(t.fr).includes(e)).slice(0,6),!ns.length){Ni();return}Fo=-1,x7(),JP(L("csug")),Td.ouvrir(),Dd.ouvrir()}function Gu(e){if(!Fe||dn)return;const t=kZ(e);t&&DM(t===un)}function DM(e){Ni(e),dn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Mp(!0,EM[ds]):(Yl--,jm(),Mp(!1,0))}function EZ(){const e=yp.get(H.level)??[];return l1("carte",e.length?e:go,t=>t.fr)}function v7(){const e=L("cstages");re(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=ds&&(r.className="on"),e.appendChild(r)}const t=L("chint");re(t);const n=document.createElement("b");n.textContent=String(EM[ds]),t.append(n," pts en jeu")}function SZ(e){const t=SM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function zA(e){const t=L("cchoices");re(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>FZ(n,o)),t.appendChild(o)}}function PZ(){if(!un)return;const e=un;if(Fe){const o=yp.get(e.tier)??[];let r=Jt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Jt(go.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}zA(Jt([e,...r]));return}const t=Aa<=6?4:Aa<=9?5:6;let n;if(Aa<=3)n=Jt((yp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Jt(go.filter(r=>r!==e&&r.cont===e.cont));if(Aa>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Jt(go.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Jt(go.filter(o=>o!==e&&!n.includes(o))))),zA(Jt([e,...n.slice(0,t-1)]))}function TZ(e){const t=f7(e),[n,o,r,s]=t.vb;b7=t.vb;let i;if(Fe)i=iZ(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");re(a);const c=document.createElementNS(jA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(jA,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function DZ(e){const t=L("cshape");re(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(m7[e.fr]??"")}`,t.appendChild(n)}function BZ(e){const t=L("cshape");re(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function RZ(e,t){Td.oublier(),Dd.oublier(),t==="drapeau"?DZ(e):t==="capitale"?BZ(e):TZ(e)}function M7(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=N0<SM.length?"":"hidden")}function vp(){if(dn=!1,ds=0,N0=0,Aa++,Fe)un=EZ();else do un=TB(go);while(go.length>1&&un.fr===GA);const e=un;GA=e.fr;const t=xZ(e);if(SM=vZ(e,t),RZ(e,t),p7=performance.now(),re(L("cclues")),v7(),Fe){TM(e.fr,!1),Ni(),re(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,xp(()=>{!Rr&&Fe&&!dn&&o.focus()},60)}else PZ();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),M7(),L("cnextBtn").textContent="Suivant",jm()}function w7(){if(!(ds>=4)){for(ds++,v7();N0<ds;)SZ(N0),N0++;M7()}}function FZ(e,t){if(!dn){if(e===un){dn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Mp(!0,EM[ds]);return}t.classList.add("wrong"),t.disabled=!0,Yl--,jm(),Yl<=0||ds>=4?(dn=!0,Mp(!1,0)):w7()}}function Mp(e,t){if(!un)return;const n=un,o=e?0:Math.max(Td.retourRestant(),Dd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(Mt.reconnaitre("carte",n.fr),Mt.mesurer("carte",Math.round(performance.now()-p7))),!Fe&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Fe&&TM(n.fr,!0,!e),!e&&!Fe)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Fe||(l0++,r=t*Hi(l0)):l0=0,Hl+=r,jm(),e?dc({scoreEl:L("cHudTotal"),scoreValue:Hl,gain:r,host:Lb(),combo:Fe?0:l0,perfect:!0}):fc(Lb()),Fe){Ka.push(e),y7(),wo=ms(Ka),xp(()=>{Rr||(wo?Gm():vp())},o+(e?Ol:As));return}if(e){xp(()=>{Rr||vp()},o+Ol);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(bU);const s=L("cgain");re(s),s.className="pts",Yl<=0&&(wo=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function Gm(){PM.stop(),g7(),Fe||L("cresult").classList.remove("show");const e=Fe&&!H.ecoule&&hu(Ka);lc("cOver",e),Fe?(H.report(e),L("cOverScore").textContent=`${Ka.filter(Boolean).length} / ${zi}`,re(L("cOverSub"))):(L("cOverScore").textContent=`Total ${Hl} points`,L("cOverSub").textContent=`${Aa} pays affrontés`),L("cOver").classList.add("show")}function Eb(){Fe=H.active,Ka=[],Rr=!1,Yl=Fe?_t:3,Hl=0,Aa=0,wo=!1,l0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Fe),L("cTotalWrap").style.display=Fe?"none":"",Ni();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,re(L("cmask")),y7(),Ed(Lb(),0),vp(),PM.start(Fe)}function A7(){return Promise.all([u7(),RP()]).then(([e,t])=>{go.length||(go=e,yp=oZ(e),m7=t)})}function C7(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",go.length){Eb();return}const e=++kb;Fe=H.active,Ka=[],un=null,wo=!1,Rr=!1,dn=!0,A7().then(()=>{e===kb&&!Rr&&!wo&&Eb()},()=>{})}function $Z(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function IZ(){dn=!0,Rr=!0,kb++,Ni(),_m(L("csug"),!0),Td.oublier(),Dd.oublier(),PM.stop(),g7(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let VA=!1;function qZ(){if(VA)return;VA=!0;const e=L("canswer");e.addEventListener("input",LZ),IP(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Fo+=t.key==="ArrowDown"?1:-1,Fo<0&&(Fo=ns.length-1),Fo>=ns.length&&(Fo=0),e.value=ns[Fo].fr,x7();return}if(t.key==="Escape"){Ni(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Fe||Rr||dn))){if(o&&Fo>=0){const r=ns[Fo];e.value=r.fr,Gu(r.fr);return}Gu(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=ns[Number(n.dataset.i)];o&&(e.value=o.fr,Gu(o.fr))}),L("cgo").addEventListener("click",()=>{Fe&&Gu(e.value)}),L("cmoreBtn").addEventListener("click",()=>{dn||w7()}),L("cnextBtn").addEventListener("click",()=>{wo?Gm():vp()}),hc("cOverAgain",Eb),L("cGoBtn").addEventListener("click",C7),sr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Fe||Rr||dn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Gu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function _Z(){if(!(!Fe||wo)){if(!un){wo=!0,Gm();return}dn||DM(!1)}}function OZ(){!Fe||wo||!un||dn||DM(!0)}const UZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:$Z,stop:IZ,begin:C7,passer:_Z,reussir:OZ},Q0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],k7=e=>`var(${e.jeton})`,L7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];L7.map(e=>e.tries);const E7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],NZ=75e3;let u0=0,wp=0,Ap=0,It=3,Qi=5,$a=6,Sb=!1,Cp=[],Go=[],Hn=[],In=!1,Xl=0,zm=!1,Dn=0,kp=3,Ls=!1,$t=!1,Ia=!1;const JA=e=>Ie()*e|0,Vm=Sd({fillId:"ktimeFill",duration:NZ,onExpire:()=>{!$t||Ls||(In=!0,Ia=!1,Ls=!0,fc(Ko("#code .g-hud")),BM(),FM())}});function BM(){const e=D("kRemain");if(!e)return;if(!$t){e.style.display="none",e.textContent="";return}const t=rc(Ls?[Ia]:[],1);e.textContent=sc(t),e.style.display="",H.showDiamonds(t)}function Pb(){L("kHudTotal").textContent=String(Xl),L("ktotal").textContent=String(Xl);const e=D("kHudTotalWrap"),t=D("kLives");if($t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Rs("kLives",kp,3)}function QZ(){if(Sb)return Array.from({length:It},()=>JA(Qi));const e=Array.from({length:Qi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=JA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,It)}function jZ(e){let t=0;const n=new Array(Q0.length).fill(0),o=new Array(Q0.length).fill(0);for(let s=0;s<It;s++)e[s]===Cp[s]?t++:(n[Cp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<Q0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Ff(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=Q0[e];n.style.backgroundColor=k7(o),n.setAttribute("aria-label",o.name)}return n}function GZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<It;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function zZ(){return It<=3?38:It===4?36:It===5?34:30}function VZ(){return It<=4?10:9}function WA(e){for(let t=0;t<It;t++){const n=Hn[t],o=n!=null?Ff(n):Ff(-1,"slot");t===Dn&&o.classList.add("sel"),o.addEventListener("click",()=>{In||(Dn=t,Bd())}),e.appendChild(o)}}function Bd(){const e=L("kboard");re(e),$t?(e.style.setProperty("--kpeg",`${zZ()}px`),e.style.setProperty("--kgap",`${VZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String($a)),t.style.setProperty("--k-long",String(It)),t.style.setProperty("--k-couleurs",String(Qi));for(let o=0;o<$a;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Go.length){const a=Go[o];r.classList.add("done");for(const c of a.g)i.appendChild(Ff(c));r.appendChild(i),r.appendChild(GZ(a.fb.ex,a.fb.co))}else if(o===Go.length&&!In)r.classList.add("active"),WA(i),r.appendChild(i);else{for(let a=0;a<It;a++)i.appendChild(Ff(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(re(n),!In&&Go.length<$a){const o=document.createElement("div");o.className="k-pegs",WA(o),n.appendChild(o)}L("kokBtn").disabled=In||Hn.includes(null)||Hn.length!==It}function JZ(){const e=L("kpalette");re(e);for(let t=0;t<Qi;t++){const n=Q0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=k7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>S7(t)),e.appendChild(o)}}function HA(){for(let e=0;e<It;e++)if(Hn[e]==null)return e;return-1}function S7(e){if(In||e>=Qi||((Dn<0||Dn>=It)&&(Dn=HA()),Dn<0))return;Hn[Dn]=e;const t=HA();t>=0&&(Dn=t),Bd()}function YA(){if(!In){if(Hn[Dn]!=null)Hn[Dn]=null;else for(let e=Dn-1;e>=0;e--)if(Hn[e]!=null){Hn[e]=null,Dn=e;break}Bd()}}function XA(){if(In||Hn.includes(null))return;const e=Hn.map(o=>o),t=jZ(e);Go.push({g:e,fb:t});const n=t.ex===It;Hn=new Array(It).fill(null),Dn=0,(n||Go.length>=$a)&&RM(n),Bd()}function P7(){const e=$t?L7[Math.min(4,Math.max(0,H.level-1))]:E7[wp];It=e.len,Qi=e.colors,$a=e.tries,Sb=e.repeats,!$t&&Ap>0&&($a=Math.max(7,$a-Ap)),Cp=QZ(),Go=[],Hn=new Array(It).fill(null),Dn=0,In=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(re(t),!$t){const n=document.createElement("b");n.textContent=String(It);const o=document.createElement("b");o.textContent=String(Qi),t.append(n," cases · ",o,Sb?" couleurs · répétitions":" couleurs · sans répétition")}JZ(),Bd(),Vm.start($t)}function RM(e){Vm.stop(),In=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,_t),e&&Mt.mesurer("code",Go.length),$t||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(Go.length-1)*120):0;e?(u0++,t*=$t?1:Hi(u0)):u0=0,Xl+=t,Pb();const n=Ko("#code .g-hud");if(e?dc({scoreEl:L("kHudTotal"),scoreValue:Xl,gain:t,host:n,combo:$t?0:u0,perfect:!0}):fc(n),$t){Ia=e,Ls=!0,BM(),FM();return}L("kverdict").textContent=e?`résolu en ${Go.length} essai${Go.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");re(o);for(const s of Cp)o.appendChild(Ff(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(kp--,Pb()),e&&(wp<E7.length-1?wp++:Ap++),kp<=0&&(Ls=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function FM(){Vm.stop(),$t||L("kresult").classList.remove("show"),lc("kOver",Ia),$t?(H.report(Ia),L("kOverScore").textContent=`${Ia?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${Xl} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function T7(){$t=H.active,Ia=!1,wp=0,Ap=0,Xl=0,kp=3,Ls=!1,zm=!0,u0=0,L("kPlayArea").classList.toggle("kdefi",$t),L("kOver").classList.remove("show"),Ed(Ko("#code .g-hud"),0),BM(),Pb(),P7()}function D7(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",T7(),L("kTotalWrap").style.display=$t?"none":""}function WZ(){zm=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function HZ(){zm=!1,In=!0,Vm.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let KA=!1;function YZ(){KA||(KA=!0,L("keraseBtn").addEventListener("click",YA),L("kokBtn").addEventListener("click",XA),L("knextBtn").addEventListener("click",()=>{Ls?FM():P7()}),hc("kOverAgain",T7),L("kGoBtn").addEventListener("click",D7),sr(e=>!zm||In?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Qi?(S7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),YA(),!0):e.key==="Enter"?(XA(),!0):!1,{section:"code"}))}function XZ(){!$t||In||Ls||RM(!1)}function KZ(){!$t||In||Ls||RM(!0)}const ZZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:WZ,stop:HZ,begin:D7,passer:XZ,reussir:KZ},eee=["+","−","×","÷"],tee=3,og=["calcul","voles","symboles"],$M=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],nee=$M.length;function Jm(e){return $M[B7(e)-1]}function B7(e){return Math.min(nee,Math.max(1,Math.floor(e)||1))}function oee(e,t="calcul"){const n=Jm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function ree(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const R7=Math.max(...$M.map(e=>String(ree(e)).length));function js(e,t){return To(Math.min(e,t),Math.max(e,t))}function Tb(e,t){const n=Jm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=js(o,n.addMax-o),s=js(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=js(Math.min(2*o,n.addMax),n.addMax),s=js(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=js(n.tableMin,n.tableMax),s=js(n.multMin,n.multMax);return To(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=js(n.tableMin,n.tableMax),s=js(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function F7(){let e=[];return()=>(e.length===0&&(e=Jt(eee)),e.pop())}function see(e){return`${e.a} ${e.op} ${e.b}`}const iee=400,aee=200;function $7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const rg=e=>String(e).split("").map(Number);function cee(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if($7(l,t,f)===d&&++o>1)return o}return o}function ZA(e,t){const n=t.map((o,r)=>[e,r]);return Jt(n).slice(0,Math.max(1,t.length-1))}function e6(e,t){const n=[rg(e.a),rg(e.b),rg(e.answer)],o=[ZA(0,n[0]),ZA(1,n[1])],r=Jt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),cee(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function lee(e,t){const n=Jm(e).trous;for(let o=0;o<iee;o++){const r=o<aee?n:To(1,n),s=e6(Tb(e,t),r);if(s)return s}for(;;){const o=e6(Tb(e,t),1);if(o)return o}}function uee(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const I7=["rond","triangle","carre","etoile"],t6=["+","−","×"],n6=999,fee=400;function o6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=$7(n,o,t[e.symboles[r+1]])}),n}function dee(e,t,n){const o=Array.from({length:e},()=>To(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][To(0,2)]];for(let b=1;b<e;b++){const M=To(0,b-1),x=t6[To(0,2)],w=To(0,1)?[b,M]:[M,b],A=o6({symboles:w,ops:[x]},o);if(!(A>=1)||A>n6)return null;i.push({symboles:w,ops:[x],resultat:A})}const a=(b,M,x)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(b)&&w.symboles.includes(M)&&(!x||w.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[To(0,f.length-1)],p=t6.filter(b=>!a(d,h,b)),m=p[To(0,p.length-1)],g={symboles:To(0,1)?[d,h]:[h,d],ops:[m]},y=o6(g,o);return!(y>=0)||y>n6?null:{valeurs:o,formes:Jt(I7).slice(0,e),indices:i,question:g,reponse:y}}function hee(e){const t=Jm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,I7.length);r>=2;r--)for(let s=0;s<fee;s++){const i=dee(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const pee={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function mee(e){const t=o=>o.symboles.map((r,s)=>pee[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function gee(e,t,n){switch(e){case"calcul":{const o=Tb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=lee(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=hee(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function yee(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function IM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function bee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function xee(e){switch(e.epreuve){case"calcul":return see(e.calcul);case"voles":return uee(e.voles);case"symboles":return mee(e.symboles)}}const vee=" ";function Sr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function $f(e,t,n=!1){const o=Sr(e||vee,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function q7(e,t,n){const o=n?$f(e.reponse,n,!0):$f(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(_7)),o}const _7=R7,zu="http://www.w3.org/2000/svg";function O7(e){const t=document.createElementNS(zu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(zu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(zu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(zu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(zu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function U7(e){const t=Sr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Mee(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=U7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append($f(String(a),n));else{const f=t[l];r.append($f(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Sr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Sr(" = ","co-op"))}),r}function r6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(O7(e.formes[o]));const s=t.ops[r];s&&n.append(Sr(s,"co-op"))}),n}function wee(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(r6(o,a),Sr("=","co-op"),Sr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(q7(e,t,n)),r.append(r6(o,o.question),Sr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(O7(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function Aee(e,t,n,o){switch(re(e),t.epreuve){case"calcul":{const r=t.calcul,s=U7(`${r.a}${r.b}`.length+6+_7);s.append(String(r.a),Sr(` ${r.op} `,"co-op"),String(r.b),Sr(" = ","co-op"),q7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Mee(t.voles,n,o));return;case"symboles":e.appendChild(wee(t,n,o))}}function Cee(e,t,n){if(re(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append($f(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const kee=120,s6=700,Lee=75e3;let f0=0,zt=!1,Za=1,Wm=0,If=3,Ut=!1,ec=[],Db=0,rt=null,or=!1,Hm=null,Bb=0,N7=F7(),wr="",Rb=0,qM=0;const Lp=new Set;function Ym(e,t){const n=setTimeout(()=>{Lp.delete(n),e()},t);return Lp.add(n),n}function Rd(){for(const e of Lp)clearTimeout(e);Lp.clear(),Ei=null,d0=null}const Xm=Sd({duration:Lee,onExpire:()=>{zt&&Fd(!1)}});function qf(){return L("co_frame")}function Q7(){qf().classList.remove("on")}function _M(){if(!rt)return;const e=qf();Aee(e,rt,wr,Hm),e.setAttribute("aria-label",xee(rt)),e.classList.add("on")}function j7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function G7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Ei=null,d0=null,z7=0,V7=0,OM=0;function J7(e,t=e){Ut||(G7(e,!1,t>0?e/t:1),Ei&&clearTimeout(Ei),z7=t,V7=Date.now()+e,Ei=Ym(()=>{zt&&Fd(!1)},e))}function Eee(){Ei&&(clearTimeout(Ei),OM=Math.max(0,V7-Date.now())),Ei=null}const See=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Pee(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");re(e);for(const t of See){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Fb(t)),e.appendChild(n)}Ep("")}function Ep(e){wr=e,Cee(L("co_entry"),zt?rt:null,e),rt&&qf().classList.contains("on")&&_M()}function Fb(e){if(!(!zt||or||!rt)){if(qM=performance.now(),e==="⏎"){IM(rt,wr)&&UM();return}if(e==="⌫")Ep(wr.slice(0,-1));else if(wr.length<yee(rt,R7))Ep(wr+e);else return;Tee()}}function Tee(){if(d0&&clearTimeout(d0),d0=null,!rt||!IM(rt,wr)){!Ei&&!Ut&&zt&&!or&&J7(Math.max(OM,1),z7);return}Eee(),G7(s6,!0),d0=Ym(UM,s6)}function UM(){!zt||or||!rt||Fd(bee(rt,wr))}function NM(e){L("co_ask").textContent=e}function Dee(){const e=D("co_remain");if(!e)return;if(!Ut){e.style.display="none";return}const t=rc(ec);e.textContent=sc(t),e.style.display="",H.showDiamonds(t)}function QM(){Rs("co_lives",If,Ut?_t:3),Dee()}function W7(){if(!zt)return;Rd();const e=og[Ut?Math.min(ec.length,og.length-1):Bb%og.length];Bb++;const t=gee(e??"calcul",Za,N7);rt=null,or=!1,Hm=null,Q7(),NM(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),Ut||j7(),Ym(()=>Bee(t),kee)}function Bee(e){zt&&(rt=e,Rb=performance.now(),qM=Rb,OM=0,Pee(),_M(),J7(oee(Za,e.epreuve)))}function Ree(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&rt&&(t.textContent=`${wr||"—"} → ${rt.reponse}`)}function Fd(e){if(!(!zt||or)){or=!0,Rd(),j7(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&Mt.mesurer("compte",Math.round(qM-Rb)),rt&&(Hm=e?"juste":"faux",Ree(e),_M());for(const t of eo("#co_keys .co-key"))t.style.pointerEvents="none";if(NM(""),e){f0++;const t=Za*(Ut?1:Hi(f0));Wm+=t,Ut||Db++,dc({gain:t,anchor:L("co_stage"),combo:f0,perfect:!0})}else f0=0,If--;Ut&&ec.push(e),QM(),Ut||(Za=B7(1+Math.floor(Db/tee))),Ym(()=>{if(!zt)return;(Ut?ms(ec)||H.ecoule:If<=0)?Fee():W7()},e?Ol:As)}}function Fee(){zt=!1,Xm.stop(),Rd(),Ut||L("co_zone").classList.remove("show");const e=Ut&&!H.ecoule&&hu(ec);lc("co_result",e),Ut?(H.report(e),L("co_finalScore").textContent=`${ec.filter(Boolean).length} / ${zi}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${Wm}`,L("co_finalLevel").textContent=`Niveau ${Za}`),L("co_result").classList.add("show")}function H7(){Q7(),re(qf()),qf().removeAttribute("aria-label"),NM(""),Ep(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),re(L("co_keys"))}function $b(){Ut=H.active,ec=[],Db=0,Za=Ut?H.level:1,Wm=0,If=Ut?_t:3,zt=!0,f0=0,rt=null,or=!1,Hm=null,Bb=0,N7=F7(),H7(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),QM(),Xm.start(Ut),W7()}function $ee(){zt=!1,Xm.stop(),Rd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),H7(),Za=1,Wm=0,If=3,QM()}function Iee(){zt=!1,Xm.stop(),Rd(),L("co_result").classList.remove("show")}let i6=!1;function qee(){i6||(i6=!0,L("co_goBtn").addEventListener("click",$b),hc("co_againBtn",$b),sr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):zt&&!or&&rt&&IM(rt,wr)?(e.preventDefault(),UM(),!0):!1:!zt||or||!rt?!1:e.key==="Backspace"?(e.preventDefault(),Fb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Fb(e.key),!0):!1,{section:"compte"}))}function _ee(){!zt||or||!rt||Fd(!1)}function Oee(){!zt||or||!rt||Fd(!0)}const Uee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:$ee,stop:Iee,begin:$b,passer:_ee,reussir:Oee},Nee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Qee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,jee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Gee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,zee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Vee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Jee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Wee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Hee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Yee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Xee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,Kee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Zee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,ete=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,tte=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,nte=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,ote="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",rte=""+new URL("ori-rvMasorS.svg",import.meta.url).href,ste=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,ite=""+new URL("per-C3XGuirF.svg",import.meta.url).href,ate=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,cte=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,lte=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,ute=""+new URL("uma-CazFfclM.svg",import.meta.url).href,fte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",dte=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,hte=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,pte=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,mte=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,gte=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,yte=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,bte=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,xte=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,vte=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Mte=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,wte=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Ate=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Cte=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,kte=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Lte=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Ete=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Ste=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Pte=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Tte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Dte=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Bte=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Rte=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Fte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,$te=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Ite=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,qte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,_te=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Ote=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Ute=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Nte=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Qte=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,jte=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Gte=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,zte=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Vte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Jte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Wte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Hte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Yte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Xte=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,Kte=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Zte=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,ene=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,tne=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,nne=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,one=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,rne=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,sne=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,ine=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,ane=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,cne=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,lne=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,une=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,fne=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,dne=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,hne=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,pne=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,mne=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,gne=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,yne=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,bne=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,xne=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,vne=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Mne=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,wne=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Ane=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Cne=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,kne=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Lne=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Ene=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Sne=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Pne=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Tne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Dne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Bne=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Rne=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Fne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,$ne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Ine=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,qne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,_ne=Object.assign({"../assets/constellations/and.svg":Nee,"../assets/constellations/aql.svg":Qee,"../assets/constellations/aur.svg":jee,"../assets/constellations/boo.svg":Gee,"../assets/constellations/cas.svg":zee,"../assets/constellations/cep.svg":Vee,"../assets/constellations/cma.svg":Jee,"../assets/constellations/crb.svg":Wee,"../assets/constellations/cru.svg":Hee,"../assets/constellations/crv.svg":Yee,"../assets/constellations/cyg.svg":Xee,"../assets/constellations/del.svg":Kee,"../assets/constellations/dra.svg":Zee,"../assets/constellations/gem.svg":ete,"../assets/constellations/her.svg":tte,"../assets/constellations/leo.svg":nte,"../assets/constellations/lyr.svg":ote,"../assets/constellations/ori.svg":rte,"../assets/constellations/peg.svg":ste,"../assets/constellations/per.svg":ite,"../assets/constellations/sco.svg":ate,"../assets/constellations/sgr.svg":cte,"../assets/constellations/tau.svg":lte,"../assets/constellations/uma.svg":ute,"../assets/constellations/umi.svg":fte,"../assets/monuments/aboussimbel.webp":dte,"../assets/monuments/alhambra.webp":hte,"../assets/monuments/angkor.webp":pte,"../assets/monuments/arc.webp":mte,"../assets/monuments/basile.webp":gte,"../assets/monuments/bigben.webp":yte,"../assets/monuments/borobudur.webp":bte,"../assets/monuments/brandebourg.webp":xte,"../assets/monuments/carcassonne.webp":vte,"../assets/monuments/chambord.webp":Mte,"../assets/monuments/chichen.webp":wte,"../assets/monuments/citeinterdite.webp":Ate,"../assets/monuments/colisee.webp":Cte,"../assets/monuments/djenne.webp":kte,"../assets/monuments/eiffel.webp":Lte,"../assets/monuments/gizeh.webp":Ete,"../assets/monuments/goldengate.webp":Ste,"../assets/monuments/himeji.webp":Pte,"../assets/monuments/liberte.webp":Tte,"../assets/monuments/machupicchu.webp":Dte,"../assets/monuments/moais.webp":Bte,"../assets/monuments/msm.webp":Rte,"../assets/monuments/muraille.webp":Fte,"../assets/monuments/neuschwanstein.webp":$te,"../assets/monuments/notredame.webp":Ite,"../assets/monuments/pantheon.webp":qte,"../assets/monuments/parthenon.webp":_te,"../assets/monuments/persepolis.webp":Ote,"../assets/monuments/petra.webp":Ute,"../assets/monuments/pise.webp":Nte,"../assets/monuments/pontcharles.webp":Qte,"../assets/monuments/pontdugard.webp":jte,"../assets/monuments/potala.webp":Gte,"../assets/monuments/sagrada.webp":zte,"../assets/monuments/saintesophie.webp":Vte,"../assets/monuments/shwedagon.webp":Jte,"../assets/monuments/stonehenge.webp":Wte,"../assets/monuments/tajmahal.webp":Hte,"../assets/monuments/templeduciel.webp":Yte,"../assets/monuments/towerbridge.webp":Xte,"../assets/portraits/bach.webp":Kte,"../assets/portraits/balzac.webp":Zte,"../assets/portraits/baudelaire.webp":ene,"../assets/portraits/beethoven.webp":tne,"../assets/portraits/berlioz.webp":nne,"../assets/portraits/bernhardt.webp":one,"../assets/portraits/catherine2.webp":rne,"../assets/portraits/chopin.webp":sne,"../assets/portraits/curie.webp":ine,"../assets/portraits/darwin.webp":ane,"../assets/portraits/dumas.webp":cne,"../assets/portraits/eiffel.webp":lne,"../assets/portraits/einstein.webp":une,"../assets/portraits/elisabeth1.webp":fne,"../assets/portraits/freud.webp":dne,"../assets/portraits/galilee.webp":hne,"../assets/portraits/hugo.webp":pne,"../assets/portraits/lavoisier.webp":mne,"../assets/portraits/lincoln.webp":gne,"../assets/portraits/liszt.webp":yne,"../assets/portraits/louis14.webp":bne,"../assets/portraits/lovelace.webp":xne,"../assets/portraits/marie-antoinette.webp":vne,"../assets/portraits/marx.webp":Mne,"../assets/portraits/mendeleiev.webp":wne,"../assets/portraits/mozart.webp":Ane,"../assets/portraits/napoleon.webp":Cne,"../assets/portraits/newton.webp":kne,"../assets/portraits/nightingale.webp":Lne,"../assets/portraits/pasteur.webp":Ene,"../assets/portraits/rembrandt.webp":Sne,"../assets/portraits/rousseau.webp":Pne,"../assets/portraits/sand.webp":Tne,"../assets/portraits/shakespeare.webp":Dne,"../assets/portraits/sissi.webp":Bne,"../assets/portraits/tesla.webp":Rne,"../assets/portraits/tolstoi.webp":Fne,"../assets/portraits/van-gogh.webp":$ne,"../assets/portraits/verne.webp":Ine,"../assets/portraits/voltaire.webp":qne}),One={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Une=(()=>{const e={};for(const[t,n]of Object.entries(_ne)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Nne(e){const t=One[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Qne(e){const t=Nne(e);return t?Une[t]??null:null}function jne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const Y7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Gne(e,t,n=Y7){const o=zne(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return l1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return l1("pansophie",a.length?a:i,c=>c.id)}function zne(){const e=new URLSearchParams(location.search).get("famille");return Y7.find(t=>t.famille===e)?.famille??null}function Vne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Ie()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Jne=3,Wne=5,Hne=45e3;let _s=!1,Fn=!1,Kl=1,$d=3,jM=0,h0=0,Zl=[],Ib=0,eu=null,tc=!1,qb=null,X7=0;const Sp=new Set;function Yne(e,t){const n=setTimeout(()=>{Sp.delete(n),e()},t);Sp.add(n)}function Id(){for(const e of Sp)clearTimeout(e);Sp.clear()}const Cu=Sd({duration:Hne,onExpire:()=>{_s&&!tc&&qd(null)}});function Xne(){const e=L("pa_remain");if(!Fn){e.style.display="none";return}const t=rc(Zl);e.textContent=sc(t),e.style.display="",H.showDiamonds(t)}function GM(){Rs("pa_lives",$d,Fn?_t:3),Xne()}function zM(){return eo("#pa_props .pa-prop")}function K7(e){const t=e?Qne(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=jne(e.famille)}function Z7(){if(!_s)return;Id();const e=Gne(Kl,qb);eu=e,qb=e.famille,tc=!1,L("pa_question").textContent=e.question,K7(e);const t=L("pa_props");re(t),Vne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>qd(r)),t.append(r)}),X7=performance.now(),Cu.resume()}function qd(e){if(!_s||tc||!eu)return;tc=!0,Cu.pause();const t=eu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of zM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&Mt.mesurer("pansophie",Math.round(performance.now()-X7)),n){h0++;const r=Kl*(Fn?1:Hi(h0));jM+=r,Fn||Ib++,dc({gain:r,anchor:L("pa_lecture"),combo:h0,perfect:!0})}else h0=0,$d--;Fn&&Zl.push(n),GM(),Fn||(Kl=Math.min(Wne,1+Math.floor(Ib/Jne))),Yne(Kne,n?Ol:As)}function Kne(){if(!_s||!tc)return;(Fn?ms(Zl)||H.ecoule:$d<=0)?Zne():Z7()}function Zne(){_s=!1,Cu.stop(),Id();const e=Fn&&!H.ecoule&&hu(Zl);lc("pa_result",e),Fn?(H.report(e),L("pa_finalScore").textContent=`${Zl.filter(Boolean).length} / ${zi}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${jM}`,L("pa_finalLevel").textContent=`Niveau ${Kl}`),L("pa_result").classList.add("show")}function eT(){L("pa_question").textContent="",re(L("pa_props")),K7(null)}function _b(){Id(),Fn=H.active,Kl=Fn?H.level:1,$d=Fn?_t:3,jM=0,h0=0,Zl=[],Ib=0,eu=null,tc=!1,qb=null,_s=!0,eT(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),GM(),Cu.start(Fn),Z7()}function eoe(){_s=!1,Cu.stop(),Id(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),eT(),Kl=1,$d=3,Fn=!1,GM()}function toe(){_s=!1,Cu.stop(),Id(),L("pa_result").classList.remove("show")}function noe(){qd(null)}function ooe(){if(!eu)return;const e=zM().find(t=>t.textContent===eu?.bonne)??null;e&&qd(e)}let a6=!1;function roe(){a6||(a6=!0,L("pa_goBtn").addEventListener("click",_b),hc("pa_againBtn",_b),sr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!_s||tc||!/^[1-4]$/.test(e.key))return!1;const t=zM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),qd(t),!0):!1},{section:"pansophie"}))}const soe={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:eoe,stop:toe,begin:_b,passer:noe,reussir:ooe},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},ioe=-Math.SQRT1_2,aoe=-Math.SQRT1_2,p0=Ce.vitesse*Ce.duree+1;function coe(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<p0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,w=b*b+M*M-e.R*e.R;if(x<0&&w>-.001){const A=x*x-w;if(A>0){const C=-x-Math.sqrt(A);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=p0){g=p0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(p0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const A=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*A+c*C;a-=2*E*A,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function tT(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=coe(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function loe(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function nT(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function oT(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function rT(e,t){const n=nT(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of oT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>p0)continue;const l=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function uoe(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of rT(e,t)){for(let m=0;m<r;m++)c[m]=loe(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*ioe+y.uy*aoe;if(x*=1-Ce.reflets*.5*w,w>.15){const A=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,b.x-b.ux*A,b.y-b.uy*A)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function foe(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of rT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function doe(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function hoe(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ce.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,C,E,k,P)=>{h[A]=C-t/2,p[A]=E-t/2,m[A]=k,g[A]=P},b=(A,C,E,k)=>y(A,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let C=A*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(A,s+C,0,0,1):E===1?b(A,o-s,s,-Math.PI/2+C/s):E===2?y(A,o,s+C,-1,0):E===3?b(A,o-s,r-s,C/s):E===4?y(A,o-s-C,r,0,-1):E===5?b(A,s,r-s,Math.PI/2+C/s):E===6?y(A,0,r-s-C,1,0):b(A,s,s,Math.PI+C/s)}const x=(A,C,E)=>A<s?-c*(s-A)/s:A>C-s?E+c*(A-(C-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const C=A.x+t/2,E=A.y+t/2,k=A.cote===0?x(C,o,i):A.cote===1?i+c+x(E,r,a):A.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const Vu=1e3/240;function poe(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Vu),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let A=-l;A<=l;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of oT(e))if(Number.isFinite(A.delai))for(let C=0;C<A.nb;C++){const E=A.amp0*Math.pow(Ce.decroit,C),k=A.delai+C*A.ecart;for(const P of e.rais)for(const T of P.bords){const S=k+T.s/Ce.vitesse;if(S>=Ce.duree)break;const $=Math.round(S/Vu)*o,F=t.indice(T),R=E*nT(S)*Math.pow(a,T.b);for(let I=-l;I<=l;I++){const B=$+(F+I+o)%o;i[B]=i[B]+R*f[I+l]}}}const d=Vu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let T=0;T<o;T++){const S=y[T],$=(y[(T+o-1)%o]-2*S+y[(T+1)%o])/(r*r);b[T]=(2*S-g[T]*(1-m)+d*d*(h*$-p*p*S))/(1+m)+i[(A-1)*o+T]*d}const C=Math.min(1,Math.max(0,(Ce.duree-A*Vu)/n.fin)),E=C*C*(3-2*C),k=A%2===0;for(let T=0;T<o;T++){const S=b[T]*E;Math.abs(S)>w&&(w=Math.abs(S)),k&&(x[A/2*o+T]=S)}const P=g;g=y,y=b,b=P}for(let A=0;A<x.length;A++)x[A]=x[A]/w*n.creux;return{n:o,pas:Vu*2,lignes:M,table:x}}function moe(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let j0=0,Xh=!1;function sT(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function VM(){Xh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function iT(){j0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(j0),j0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),VM()}function aT(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let gh=null;function cT(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(gh?.cle===i)return gh;const a=hoe(e,r,s);return gh={cle:i,contour:a,ondulation:poe(n??tT(e),a)},gh}function goe(){if(sT())return;const e=aT();e&&cT(e.scene,e.cadre)}function yoe(){if(iT(),sT())return!1;const e=aT();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=tT(e.scene),{contour:p,ondulation:m}=cT(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),w=x.borderTopColor,A=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Xh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let F=0;F<p.n;F++){const R=g[F],I=p.x[F]+p.nx[F]*R,B=p.y[F]+p.ny[F]*R;F===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},P=new Map,T=(F,R,I,B,O,U,J)=>{if(I<.004)return;const j=Math.min(1,Math.round(I*48)/48);if(j<=0)return;const Y=`${F?1:0}|${R.toFixed(2)}|${j}`;let X=P.get(Y);X||(X={papier:F,w:R,a:j,pts:[]},P.set(Y,X)),X.pts.push(B,O,U,J)},S=performance.now(),$=()=>{const F=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ce.duree){j0=0,n.classList.remove("sur-echo"),VM();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),Xh&&(moe(m,F,g),k(),d.clip()),P.clear(),uoe(h,F,T),d.lineCap="butt",d.lineJoin="round";for(const Y of P.values()){d.strokeStyle=Y.papier?yn(C,Y.a):yn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const X=Y.pts;let ve=NaN,z=NaN;for(let N=0;N<X.length;N+=4)(X[N]!==ve||X[N+1]!==z)&&d.moveTo(X[N],X[N+1]),ve=X[N+2],z=X[N+3],d.lineTo(ve,z);d.stroke()}d.restore(),Xh&&(k(),d.strokeStyle=yn(w,1),d.lineWidth=A,d.stroke());const R=n.getBoundingClientRect(),I=R.width/s.width||1,B=(R.left+R.width/2-r.left)*c-l,O=(R.top+R.height/2-r.top)*c-f,U=(R.width-M*I)/2*c,J=foe(h,F),j=Ce.contour;d.beginPath();for(let Y=0;Y<=j;Y++){const X=-Math.PI+2*Math.PI*Y/j,ve=U-doe(J,X)*I;Y===0?d.moveTo(B+ve*Math.cos(X),O+ve*Math.sin(X)):d.lineTo(B+ve*Math.cos(X),O+ve*Math.sin(X))}d.closePath(),d.strokeStyle=yn(b,1),d.lineWidth=M*I*c,d.stroke(),j0=requestAnimationFrame($)};return $(),!0}const boe=[[2e3,3200],[3400,5e3],[5200,6800]],c6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Pp="A",Es=0,Pr="idle";function Fr(e){Pr=e,L("pstage").dataset.phase=e}let l6=0,tu=3,hs=0,Nt=!1,m0=1,sa=0,Kh=0,nc=[],Ob=[];const Tp=new Set;function JM(e,t){const n=setTimeout(()=>{Tp.delete(n),e()},t);Tp.add(n)}let Zh=null;function lT(e,t){WM(),Zh=setInterval(e,t)}function WM(){Zh!==null&&(clearInterval(Zh),Zh=null)}function Os(){for(const e of Tp)clearTimeout(e);Tp.clear(),WM()}function xoe(){if(Nt){const e=c6[H.level-1]??c6[0],t=Ob[Math.min(Ob.length-1,hs)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return hs<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:hs<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function voe(){const e=D("pRemain");if(!e)return;if(!Nt){e.style.display="none",e.textContent="";return}const t=rc(nc);e.textContent=sc(t),e.style.display="",H.showDiamonds(t)}function HM(){L("pHudRounds").textContent=String(hs);const e=D("pHudRoundsWrap");e&&(e.style.display=Nt?"none":""),Rs("pLives",tu,Nt?_t:3),voe()}function uT(){yoe()||_a(L("pwave"),"go")}function Moe(){_a(L("psquare"),"pulse")}function Cl(e){return(e/1e3).toFixed(2).replace(".",",")}function YM(){Os(),Fr("countdown");const e=xoe();Pp=e.blind?"B":"A",m0=e.mul,sa=e.tol,Es=e.lo+Math.floor(Ie()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Nt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),lT(()=>{t--,t>=1?(L("pnum").textContent=String(t),goe()):(WM(),woe())},Nt?1e3:760)}function woe(){Fr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Pp==="A"?Cl(0):"",uT();const e=Date.now();Pp==="A"&&lT(()=>{const t=Date.now()-e;t<Es&&(L("pnum").textContent=Cl(t))},40),JM(Aoe,Es)}function Aoe(){Os(),Fr("wait"),Pp==="A"&&(L("pnum").textContent=Cl(Es)),Moe(),JM(()=>{L("pnum").textContent="",Fr("ready")},600)}function u6(){if(Pr==="ready")Fr("running"),L("pnum").textContent="",uT(),l6=Date.now();else if(Pr==="running")Fr("result"),XM(Date.now()-l6);else return!1;return!0}function Coe(e,t){const n=L("prows");re(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function koe(e,t,n,o){const r=L("prows");re(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Cl(Es)} s · toi ${Cl(n)} s · écart ${i}${Cl(Math.abs(o))} s${a}`,r.append(s,c)}function XM(e){Os();const t=e-Es,n=Math.abs(t)/Es;let o,r="";if(sa>0){const i=Math.abs(t);i<=sa*.2?(o="Parfait",r="good"):i<=sa*.4?(o="Excellent",r="good"):i<=sa*.7?o="Bien":i<=sa?o="Presque":o="Loin"}else n<=.04*m0?(o="Parfait",r="good"):n<=.08*m0?(o="Excellent",r="good"):n<=.15*m0?o="Bien":n<=.25*m0?o="Presque":o="Loin";hs++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&Mt.mesurer("parfait",Math.abs(t)),s?(Kh++,dc({scoreEl:L("pHudRounds"),scoreValue:hs,host:L("pHud"),combo:Nt?0:Kh,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(Kh=0,tu--,fc(L("pHud"))),Nt&&nc.push(s),HM(),Nt){const i=sa*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Coe(s,a)}else koe(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Nt){JM(()=>{ms(nc)?fT():YM()},As);return}L("pnextBtn").textContent=tu<=0?"Voir le score":"Suivant"}function fT(){Os(),VM(),Nt||L("presult").classList.remove("show");const e=Nt&&hu(nc);lc("pOver",e),Nt?(H.report(e),L("pOverScore").textContent=`${nc.filter(Boolean).length} / ${zi}`):L("pOverScore").textContent=`${hs} instants saisis`,L("pOver").classList.add("show")}function Loe(){Os(),Fr("idle"),tu=3,hs=0,nc=[],HM(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function Eoe(){Os(),iT(),Fr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function Ub(){Nt=H.active,nc=[],tu=Nt?_t:3,hs=0,Kh=0,Ob=Jt(boe),L("parfait").classList.toggle("pdefi",Nt),HM(),YM()}let f6=!1;function Soe(){f6||(f6=!0,L("pgoBtn").addEventListener("click",Ub),L("pnextBtn").addEventListener("click",()=>{tu<=0?fT():YM()}),hc("pOverAgain",()=>{L("pOver").classList.remove("show"),Ub()}),Ko("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||u6()&&e.preventDefault()}),sr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Pr!=="ready"&&Pr!=="running"?!1:(e.preventDefault(),u6(),!0),{section:"parfait",allowWhileTyping:!0}),px(()=>{Pr!=="idle"&&Os()}))}function Poe(){!Nt||Pr==="idle"||Pr==="result"||(Os(),Fr("result"),XM(Es*3))}function Toe(){!Nt||Pr==="idle"||Pr==="result"||(Os(),Fr("result"),XM(Es))}const Doe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Loe,stop:Eoe,begin:Ub,passer:Poe,reussir:Toe},Boe=.995,Nb=e=>parseFloat(e)||0;function Dp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Dp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Dp(n,t))}return t}function Roe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Nb(t.borderTopWidth),{bas:o}=Dp(e,{haut:1/0,bas:n});return o>n?o-n+Nb(t.paddingBottom):0}function Foe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Nb(getComputedStyle(n).paddingBottom):0)}function $oe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Dp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Ioe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Foe(e),o=Roe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Boe)return;const s=Math.round($oe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let d6=!1;function qoe(){if(d6)return;d6=!0;const e=eo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Ioe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||fK(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Pn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},ta=1/240,h6=.25,_oe=12;class dT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Pn.longueur*o/Pn.segments;this.reprendre(Array.from({length:Pn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>h6&&(this.t=t-h6);this.t+ta<=t;)this.t+=ta,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Pn.segments,i=Pn.longueur*n/s,a=Math.max(0,1-Pn.air*ta),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Pn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*ta*ta,f.y+=h+Pn.poids*n*ta*ta}for(let l=0;l<_oe;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Gs=e=>Math.round(e*100)/100;function hT(e){if(e.length<2)return"";const t=e;let n=`M${Gs(t[0].x)} ${Gs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Gs(t[r].x)} ${Gs(t[r].y)} ${Gs(s.x)} ${Gs(s.y)}`}const o=t[t.length-1];return`${n}L${Gs(o.x)} ${Gs(o.y)}`}function Ooe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Pn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(hT(t))),e.beginPath(),e.arc(r.x,r.y,Pn.epais*Pn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const ol={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},e1={tenu:0,souplesse:.5,suit:1.4},g0=[12,18.5],Uoe=12-2.6,co={trait:1,tranche:.7,ecrit:.6},Bp=new WeakSet,Qb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Bp.add(n),n},yh=([e,t])=>[24-e,t],KM=e=>{const t=[yh(e[0]),yh(e[1]),yh(e[2]),yh(e[3])];return Bp.has(e)&&Bp.add(t),t},Noe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],p6=[Noe,Qb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Qb([12,20.8],[12,16.2])],m6=[Qb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Rp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],g6=[KM(Rp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Qoe=[[12,20.8],[12,22.4]],joe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],pT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Goe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},mT=e=>e*e*(3-2*e),y6=e=>Math.max(0,Math.min(1,e));function sg(e,t){const n=[];for(const o of e){const r=Bp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(pT(o,s/r))}return t&&n.pop(),n}function gT(e){const t=y6(Math.abs(e-g0[0])/Uoe);return mT(y6((t-e1.tenu)/(1-e1.tenu)))**e1.souplesse}function yT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-g0[0],s=t-g0[1],i=Math.cos(o),a=Math.sin(o);return[g0[0]+r*i-s*a,g0[1]+r*a+s*i]}const ig=(e,t)=>yT(e,t*gT(e[0]));function zoe(){const e=Rp[0],t=e[3],n=Goe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+ol.descente];return[r,[r[0],r[1]+ol.galbeCol],[t[0]+n[0]/o*ol.galbeEcrit,t[1]+n[1]/o*ol.galbeEcrit],t]}const bT=zoe(),Voe=KM(bT);function b6(e,t){const n=t*gT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(yT(pT(e,s),n*s**e1.suit))}return o}function xT(e,t){const n=(c,l,f=!1)=>({pts:sg(c,f).map(d=>ig(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:sg(c.map(KM),f).map(d=>ig(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:sg([c],!1).map(f=>ig(f,-t)),k:l,ferme:!1}),s=[n(p6,co.trait,!0),o(p6,co.trait,!0),...m6.map(c=>n([c],co.tranche)),...m6.map(c=>o([c],co.tranche)),...Rp.slice(1).map(c=>n([c],co.ecrit)),...g6.slice(1).map(c=>r(c,co.ecrit))],i=b6(bT,e),a=b6(Voe,-t);return{pages:s,ecrits:[n([Rp[0]],co.ecrit),r(g6[0],co.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function vT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*mT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const x6=e=>Math.round(e*1e3)/1e3;function os(e,t=!1){return"M"+e.map(n=>`${x6(n[0])} ${x6(n[1])}`).join("L")+(t?"Z":"")}const Jr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},v6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],M6=1.5*24/Jr.taille,w6=[12,22.4],Joe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Woe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function A6(e,t=!1){const n={dy:0,aile:0,reflets:v6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Jr.soufflePeriode)*Woe(0,.8,e);n.dy=-3*o,n.aile=Jr.pages*o;const r=e-Jr.premierReflet;if(r>=0){const s=r%Jr.periode;v6.forEach((i,a)=>{const c=(s-a*Jr.refletEcart)/Jr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Joe(c)*(i.a-i.de),long:Jr.refletLong*i.l})})}return n}let jb=!1,C6=0,bh=!1;const xh=new dT;let t1=null;function Hoe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Jr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Yoe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let k6=0;function Yoe(e,t){if(t===k6)return;k6=t;const n=xT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",os(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",os(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",os(vT(i,M6,M6*co.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",os(n.gomme,!0))}function Xoe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:w6[0]+a.x*o,y:w6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",hT(r)),s?.setAttribute("stroke-width",String(Pn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Pn.epais*Pn.noeud*o))}function Koe(e){t1=e}function Zoe(e,t){if(e&&!jb&&(C6=t,bh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,t1&&!bh?xh.reprendre(t1,{x:0,y:0},0):xh.pendre({x:0,y:0},0),t1=null),jb=e,!e)return;const n=(t-C6)/1e3;Hoe(A6(n,bh)),bh||xh.avancer(n,o=>({x:0,y:A6(o).dy})),Xoe(xh.points())}function ere(){jb=!1}const Yo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},MT="http://www.w3.org/2000/svg",tre="retour",Ju="RETOUR",oc=11,L6=1.3,nre=.2*11,ore=[3.7,13,22.1,32.1,42.5,52.5],rre=56.2,wT=e=>e*e*(3-2*e),E6=e=>1-(1-e)**3,rl=e=>Math.max(0,Math.min(1,e)),Gb=e=>e*Math.PI/180;function sre(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function ire(){return Math.min(Yo.largeur,Yo.largeur*(1-Math.cos(Gb(Yo.ouverture))))}function S6(e,t){const n=Yo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=oc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*ire(),vy:a+n.fuiteY*n.hauteur}}function are(e,t){const n=Yo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:oc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:oc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function cre(e,t,n,o){const r=Yo;if(o<0)return{x:e.lettres[t],y:oc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=rl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-wT(rl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function y0(e){return{angle:Yo.ouverture,lettres:e.lettres.map(t=>({x:t,y:oc,sx:1,sy:1,opacite:1,dedans:!1}))}}function AT(e){return Math.max(...e.map((t,n)=>n*Yo.decalage+t.duree))}function lre(e){const t=Yo;return AT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function ure(e,t,n){const o=Yo,r=AT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return y0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>cre(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:oc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-rl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*rl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=rl((n-a)/o.reouverture);return{angle:o.ouverture*E6(l),lettres:e.lettres.map(f=>({x:f,y:oc-o.revient*(1-E6(l)),sx:1,sy:1,opacite:wT(rl(l*1.4-.25)),dedans:!1}))}}function Eo(e,t){const n=document.createElementNS(MT,e);return n.setAttribute("class",t),n}function zs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const fre=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function dre(e){const t=Yo;re(e),e.setAttribute("aria-label",tre);const n=document.createElementNS(MT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Eo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Eo("rect","");o.append(s);const i=Eo("rect","porte-embrasure"),a=Eo("g","porte-lettres"),c=Eo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...Ju].map(P=>{const T=Eo("text","porte-lettre");return T.textContent=P,T}),f=Eo("path","porte-trait"),d=Eo("path","porte-trait"),h=Eo("circle","porte-poignee"),p=Eo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=ore,g=rre;function y(){const P=Eo("text","porte-lettre porte-mesure");n.append(P);const T=$=>(P.textContent=$,P.getComputedTextLength?.()??0),S=T(Ju);if(S>0){const $=Number.parseFloat(getComputedStyle(P).letterSpacing),F=Number.isFinite($)?$:nre;g=S-F,m=[...Ju].map((R,I)=>T(Ju.slice(0,I))+(T(Ju[I])-F)/2)}P.remove()}let b=S6(g,m),M=[],x=0;function w(){b=S6(g,m),M=b.lettres.map((S,$)=>are(b,$)),x=lre(M);const P=t.perspective*t.largeur*Math.sin(Gb(t.ouverture)),T=b.yB+P+t.trait;zs(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*L6,height:T*L6})}function A(P){const{x0:T,xR:S,yT:$,yB:F}=b,R=Gb(P.angle),I=S-t.largeur*Math.cos(R),B=t.perspective*t.largeur*Math.sin(R),O=Math.max(0,Math.min(I,S)-T);zs(i,{x:T,y:$,width:O,height:t.hauteur}),zs(s,{x:T-30,y:$-3,width:O+30,height:t.hauteur+6}),zs(d,{d:`M${S} ${$}L${S} ${F}L${I} ${F+B}L${I} ${$-B}Z`}),zs(f,{d:sre(T,S,I,$,F)});const U=Math.abs(S-I)/t.largeur,J=.2,j=I+(S-I)*J,Y=$-B*(1-J),X=Y+(F+B*(1-J)-Y)*t.poigneeY,ve=U>=.2;zs(h,{cx:j,cy:X,r:t.poigneeEpais*.75,opacity:ve?1:0}),zs(p,{x1:j,y1:X,x2:j+(Math.sign(S-I)||1)*t.poignee*U,y2:X,"stroke-width":t.poigneeEpais,opacity:ve?1:0}),l.forEach((z,N)=>{const K=P.lettres[N],Z=K.dedans?c:a;z.parentNode!==Z&&Z.append(z),zs(z,{transform:`translate(${K.x} ${K.y}) scale(${K.sx} ${K.sy})`,opacity:K.opacite})})}let C=0,E=!1;const k=Vi({step(){C+=1},draw(){const P=C*1e3/to-t.premier,T=P<0?-1:P%t.periode,S=T<0||T>=x;S&&E||(E=S,A(S?y0(b):ure(b,M,T)))}});return w(),A(y0(b)),{demarrer(){y(),w(),A(y0(b)),C=0,E=!0,!fre()&&!k.running&&k.start()},arreter(){k.stop(),A(y0(b))}}}const Fp="http://www.w3.org/2000/svg",_f=" ",ps={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},hre={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},b0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Si=!1,Of=null,nu="pixele",Ks=null,Ca="",ZM=null,CT=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Wu(e,t,n){const o=document.createElementNS(Fp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const $n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),ji=(e,t,n)=>`${$n(e)} ${e>1?n:t}`;function $p(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const pre=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function mre(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const gre=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function yre(){const e=ce("div","carnet-vol"),t={duree:v0(EP),score:v0("zephyr"),distance:v0(LP)},n=Mt.dernierVol;for(const[o,r]of pre){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?mre(a,s):o==="distance"?a.append($n(s),ce("small","","m")):a.textContent=$n(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ce("div",l?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?gre(c):o==="distance"?`${$n(c)} m`:$n(c);f.append(d,ce("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${_f}: ${p}`)),i.append(f)}e.append(i)}return e}function bre(){const{n:e,nuls:t}=Mt.vols;if(e===0)return null;const n=`sur${_f}${$n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${$n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function kT(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ca&&(Ca="",Ip()),e3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function LT(){const e=new Map(pr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:Mt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function xre(e){if(e==="pixele"){const t=LT().titres.length;return["films",t>0?ji(t,"titre","titres"):"titres"]}if(e==="carte"){const t=Mt.reconnus("carte").length;return["pays",t>0?ji(t,"pays","pays"):"pays"]}return null}const vre=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Mre(){const e=ce("div","carnet-liste");for(const t of El){const n=Mt.niveaux(t),o=ce("div",t===nu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",Yy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===nu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${Yy[t]}, ${ji(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=xre(t);a&&i.append(kT(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ce("i",vre(l)));o.append(i,c),o.addEventListener("click",()=>Cre(t)),e.append(o)}return e}function wre(e,t){const{haut:n,rayon:o,bord:r}=b0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*b0.pas],c=document.createElementNS(Fp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(Wu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(Wu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/b0.grains-.1}`}));else{const m=l.gagnes>0;c.append(Wu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Wu("circle","carnet-coeur",{cx:d,cy:h,r:b0.coeur}))}const p=Wu("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function ET(){const e=D("carnetMontee");e&&(re(e),e.append(wre(Mt.niveaux(nu),e.clientWidth||b0.largeur)))}const Hu=e=>`moy. ${$n(e/1e3,1)}${_f}s`,Are={pixele:Hu,memoire:Hu,carte:Hu,compte:Hu,pansophie:Hu,code:e=>`${$n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${_f}${$n(e/1e3,2)}${_f}s`};function ST(){const e=L("carnetDetail");re(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of Mt.niveaux(nu)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",ji(o.joues,"joué","joués")),ce("span","",ji(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",Are[nu](o.moyenne)))),n.append(r)}e.append(t,n),ET()}function Cre(e){nu=e;for(const t of eo(".carnet-jeu",L(ps.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}ST()}function kre(){const e=L(ps.stats);re(e);const t=ce("div","carnet-sous-vol"),n=bre();n&&t.append(n),t.append(kT("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(yre(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(Mre(),s),e.append(o,r),ST()}function Lre(){const e=L(ps.films);re(e);const{titres:t,annees:n}=LT();if(t.length===0){$p(e,"Aucun titre",` reconnu sur ${$n(pr.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}$p(e,ji(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${$n(pr.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Ere(e){const t=f7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Fp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Fp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Ip(){const e=L(ps.pays);re(e);const t=new Set(Mt.reconnus("carte")),n=Ks?Ks.filter(i=>t.has(i.fr)).length:t.size,o=Ks?` sur ${$n(Ks.length)}`:"",r=n>0?$p(e,ji(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):$p(e,"Aucun pays",` reconnu${o}`);if(Ca&&t.has(Ca)&&r.append(` · ${Ca}`),!Ks)return;const s=ce("div","carnet-pays carnet-corps");for(const i of Ks){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Ere(i)),a.addEventListener("click",()=>{Ca=i.fr;const c=e.scrollTop;Ip(),e.scrollTop=c}),s.append(a)}e.append(s)}function Sre(){const e=L(ps.jour);re(e);const t=ce("div","carnet-jour"),n=yi.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${$n(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${ji(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{qp(),yi.armer(),CT()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function e3(e,t=!0){const n=ps[e??"stats"],o=ps[Of??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ps)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Of=e,L("carnetTitre").textContent=hre[e??"stats"]}}function P6(){const e=Of;e&&(e3(null),L(ps.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Pre(){return Si}function t3(e){Zoe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Tre(){const e=D("carnet");Si||!e||(Si=!0,Ca="",kre(),Lre(),Ip(),Sre(),Ks||u7().then(t=>{Ks=t,Si&&Ip()},()=>{}),e3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),ZM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function qp(e=!1){if(!Si)return;Si=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),ZM?.arreter(),ere(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Dre(e){CT=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Tre()}),ZM=dre(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{Of?P6():qp(!0)}),window.addEventListener("resize",()=>{Si&&ET()}),sr(n=>!Si||n.key!=="Escape"?!1:(Of?P6():qp(!0),!0),{section:"home",priority:1})}const vh={fenetre:450,appui:120,lent:400};function T6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Bre{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>vh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/vh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-vh.fenetre&&r.t<=t-vh.appui);return o.length?T6(o):n.length?T6(n):null}}const n1=3e3,PT=1.2,zb=60,Vs=20,Hr=.75,Uf=42*Hr,TT=23*Hr;function Rre(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Fre=(()=>{const e=Rre(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<n1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Uf/Hr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Hr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Hr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Hr});else{const c=(25+e()*33)*Hr,l=(9+e()*9)*Hr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function $re(e,t){return((e.x-t)%n1+n1)%n1-zb}function DT(e,t){const n=[];for(const o of Fre){const r=$re(o,e);r<-zb||r>t+zb||n.push({...o,x:r})}return n}function D6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function B6(e,t,n,o){for(const r of DT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+TT;e.fillStyle=et;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Uf,i+c*a),e.lineTo(s+Uf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")D6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Hr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&D6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Sc=.5;class Ire{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Vs)*Sc),l=Math.ceil((n+2*Vs)*Sc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Sc,0,0,Sc,Vs*Sc,Vs*Sc),a.globalAlpha=1,a.clearRect(-Vs,-Vs,t+2*Vs,n+2*Vs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),B6(a,n,t,o)):B6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ne=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},ou=e=>1-(1-Math.max(0,Math.min(1,e)))**3,ru=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},qre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function BT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const yo={descente:56,remontee:38,pose:40},_d=(()=>{let e=0;const t={};for(const n of Object.keys(yo))t[n]=e,e+=yo[n];return t.fin=e,t})(),_re=_d.fin,R6=440,F6=22,Ore=.82;function RT(e,t){const n=_d,o=-t*Ore;if(e<n.remontee){const r=e/yo.descente;return R6+(o-R6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/yo.remontee;return o+(F6-o)*ru(r)}if(e<n.fin){const r=(e-n.pose)/yo.pose;return F6*(1-ru(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Ure(e,t){const n=BT(),o=_d;if(n.saut=RT(e,t),e<o.remontee){const r=e/yo.descente,s=Ne((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/yo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ne(r),n.sy=.96+.04*Ne(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/yo.pose,s=1-Ne(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Nre(e,t){const n=_d,o=[],r=RT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ne(e/yo.descente*1.6):1-Ne((e-n.remontee)/yo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(yo.remontee+yo.pose);o.push([0,1/(1+Math.max(0,r)/70),Ne((s-.4)/.6)])}return o}const Pc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Qre(e){const t=(e%400+400)%400;let n=0;for(;n+1<Pc.length&&Pc[n+1][0]<=t;)n++;const o=Pc[(n+Pc.length-1)%Pc.length][1],[r,s]=Pc[n],i=Ne((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function $6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Vb=170,FT=300,o1=34;function jre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min($6(e%197),$6(e%431-14)),peur:0,regard:Qre(e),rieur:!1};if(t&&e>=Vb){const r=(e-Vb)%FT;if(r<10){const s=Ne(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<o1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<o1+10){const s=Math.sin(Math.PI*(r-o1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Ln={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},n3=Math.PI/2;function Gre(e){return-n3*qre((e-Ln.rotation)/Ln.rotationDuree)}const zre=!1;function $T(e,t){return 0}function Vre(e){const t=(n,o)=>({k:ou(n/Ln.flecheTrace),alpha:1-Ne((n-o)/14)});if(e>=Ln.fleche&&e<Ln.flecheFin+14)return t(e-Ln.fleche,Ln.flecheFin-Ln.fleche);if(e>=Ln.rappel){const n=(e-Ln.rappel)%Ln.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function IT(e){return e===270||e===-90?1:-1}const ia={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function qT(e,t=Math.random){const n=()=>({tours:Math.min(ia.toursMax,Math.floor(t()*(ia.toursMax+1)))+.25,duree:Math.round(ia.dureeMin+t()*(ia.dureeMax-ia.dureeMin))});return{oiseau:{...n(),tours:ia.oiseau},lettres:Array.from({length:e},n)}}function Jre(e){return 1-(1-Math.max(0,Math.min(1,e)))**ia.freinage}function _T(e,t,n=.25){return t*n*4*n3*(1-Jre(e))}const OT={ecart:5};function Wre(e){return Math.max(0,...e.lettres.map((t,n)=>n*OT.ecart+t.duree))}function Hre(e,t,n,o){return _T((t-e*OT.ecart)/o.duree,n,o.tours)}const Jb=34;function Yre(e,t,n){return(e+t*n3)*(1-ru(n/Jb))}const Xre=34;function Kre(e,t,n){if(!(n||!(t>=0&&t<Xre))){if(t<7){const o=ou(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const _p=60;function Zre(e){return e===null||e<=0?1:1-2*Ne((e-10)/35)}function o3(e,t){return t.h>0?e.h/t.h:1}function ese(e,t,n,o){const r=o3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of DT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Uf):d.x;f.push({t:"gate",x:i(p),w:Uf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+TT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function tse(e,t){return PT/o3(e,t)}function nse(e,t,n){const o=o3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function ose(e){return ru(e/_p)}function rse(e){return Ne((e-_p*.4)/(_p*.6))}const Dt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function UT(){const e=Dt.touche-Dt.entre,t=Dt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Dt.entre,plane:Dt.entre+e*.38,freine:Dt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const NT=(22.4-12)/24,oo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function ag(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Mh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function I6(e){const t=Dt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Dt.ecart+n:e.oiseau.gauche-Dt.ecart-n,a={x:e.cible.x+8*Dt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function sse(e){return[[e.entre,Dt.battements],[e.plane-.06,Dt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function ise(e){return[[e.entre,Dt.ailes],[e.plane-.06,Dt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Dt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function ase(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Tc=1/240;class cse{constructor(t){this.scene=t}horaire=UT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new dT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+NT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=sse(n),r=Math.ceil((n.fin-n.entre)/Tc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Tc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*oo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Tc,a+=2*Math.PI*ag(o,g)*Tc}const l=i[Math.round((n.touche-n.entre)/Tc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=I6(this.scene),d=[0];let h=Mh(f,0);for(let m=1;m<=400;m++){const g=Mh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Tc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=I6(o),i=Dt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Mh(r,c);const d=Mh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=ag(ise(n),t);t>n.freine+.08&&t<n.touche&&(p=Dt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=ag(ase(n),t)+p*Math.sin(h);const g=i*26*oo(n.touche-.02,n.touche+.06,t)*(1-oo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const w=.18-.1*oo(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-oo(n.freine-.1,n.freine+.1,t)),b+=-13*oo(n.freine-.06,n.freine+.2,t)*(1-oo(n.touche-.1,n.touche,t));const A=oo(n.plane-.05,n.plane+.15,t)*(1-oo(n.freine-.15,n.freine,t))*oo(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Dt.balance*Math.sin(C)*A,b+=7*Math.cos(C)*A,y+=5*Math.cos(C)*A,m-=5*Math.cos(C)*A}else{const w=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);x=1-A,M=1+.6*A;const C=(k,P,T)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*T):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Dt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=oo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=oo(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let q6=null;function lse(){return typeof Path2D>"u"?null:(q6??=joe.map(e=>new Path2D(e)),q6)}let Dc=null;function use(e){return Dc??=document.createElement("canvas"),(Dc.width!==e.width||Dc.height!==e.height)&&(Dc.width=e.width,Dc.height=e.height),Dc.getContext("2d")}function fse(e,t,n,o,r){const s=lse();if(!s||t.fini)return;const i=use(e.canvas);if(!i)return;const a=n/24,c=o/a,l=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+NT*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=xT(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(os(w.pts,w.ferme)));i.lineWidth=c*co.tranche,i.stroke(new Path2D(os(Qoe))),i.globalCompositeOperation="destination-out";const x=new Path2D(os(M.gomme,!0));i.lineWidth=c+2*ol.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*co.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(os(w.pts)));for(const w of M.bords)e.fill(new Path2D(os(vT(w,c,c*co.ecrit),!0)));e.translate(0,ol.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const fo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},dse='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',hse=44,QT=30,jT=34,GT=9;(fo.texte.length-1)*GT+QT+jT;function pse(e,t){return`${e.poids} ${t}px ${dse}`}function zT(e,t,n){e.font=pse(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function _6(e,t,n,o,r){const s=zT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function O6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=zT(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*GT,p=Math.max(0,Math.min(1,h/hse)),m=Math.max(0,Math.min(1,(h-QT)/jT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),b!==0){const w=r*.36;e.translate(l+y/2,n-w),e.rotate(b),e.translate(-(l+y/2),-(n-w))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const rs=3,Nf=20,U6=Nf+_d.remontee,su=Nf+_re,cg=UT().fin*60,VT=su-30,mse=12,gse=72,JT=60,yse=40,bse=90,Ge={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Pi=null,$r=null,Wb=null,WT=0,ae=0,we="repos",Re=!1,Op=0;const qt=1/0;let iu=qt,au=qt,rr=qt,G0=-1,Up=0,HT=Math.random,qa=qT([...fo.texte].length,HT),Qf=0,Np=0,lg=null,Xo=qt,Km=qt,Od=qt,Ud=qt,Qp=qt,Zm=!1,jp=null,Gn=null,Ti=null,bo=null,Oo={x:0,y:0},jf=!1,Gf=!1,Vn=null,z0=!1,xo=!1,r3=qt,e2=0,r1=1,Hb=0,V0=null,zf=!1,Di=null,Vf=!1;function Ss(){return typeof matchMedia=="function"&&matchMedia(ed).matches}function xse(){if(!xo)return null;if(Di)return Di.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const vse=56;function vn(){const e=$r?.width??0,t=$r?.height??0,n=t>e,o=t/2,r=xse();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+vse:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function YT(e){return e.h/2-11*rs-(e.port?56:22)}function XT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!$r||!t)return null;const n=$r.ctx,o=fo.taille*e.titreEch,r=_6(n,e.cx,fo,o,0),s=_6(n,e.cx,fo,o,[...fo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*rs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function N6(e,t){if(!Re&&e<Nf)return null;let n=t.cx,o=t.cy,r=rs,s;Re?s=BT():e<su?s=Ure(e-Nf,YT(t)):s=jre(e-su,we==="repos"),n+=s.dx,Re||Kre(s,e-iu,Ss());let i=0;if(e>=au&&e<rr){const h=e-au;i=$T();const p=(h-Ln.rotation)/Ln.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-rr;if(a>=0&&!Re&&zre){i=Yre(Up,G0,a);const h=Math.abs(Up+G0*(Math.PI/2));if(h>.1&&a<Jb){const p=a/Jb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ne(p*1.4)))}}else if(a>=0&&!Re&&a<qa.oiseau.duree){const h=a/qa.oiseau.duree;i=_T(h,G0,qa.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ne((h-.75)/.25))}we==="calibre"&&e>=Xo&&(n+=Oo.x,o+=Oo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Oo.x,Oo.y)/12)));const c=e-Od;!Re&&c>=0&&c<JT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-Ud;if(f>=0&&Gn)if(f<Ge.elan){const h=Ne(f/Ge.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ge.elan)/(Ge.pose-Ge.elan)),p=ru(h);n=Gn.de.x+(Gn.vers.x-Gn.de.x)*p,o=Gn.de.y+(Gn.vers.y-Gn.de.y)*p,r=rs+(1-rs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ne(h*2)}let d=o+s.dy*(r/rs)-s.saut*(r/rs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Mse(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,nm(e,t.o.queue),e.fill(),t.o.rieur?VR(e):nd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function wse(e,t,n){if(t.ombre<=0)return;const o=ae-Nf;if(!Re&&o>=0&&ae<su){for(const[i,a,c]of Nre(o,YT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/rs),3.6*s*(t.s/rs),0,0,7),e.fill(),e.restore()}function Ase(){const e=[],t=Math.min(iu,ae);for(let n=su+Vb+o1;n<t;n+=FT)e.push([n,.45]);return Ss()||e.push([iu+24,.35]),e}function Cse(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Ase()){const s=ae-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=et;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*ou(i)*(.6+l*.3)),n-2-6*ou(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function kse(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Lse(e,t){if(ae<au)return;const n=(1-Qf)*(1-Math.min(1,Math.max(0,ae-rr)/10));if(n<=0)return;const o=ae-au,r=Re?-Math.PI/2:Gre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/Ln.trace);if(e.setLineDash([a*640,9999]),kse(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ne((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ae>=rr)return;const c=Re?{k:1,alpha:1}:Vre(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ne((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Ese(e,t){if(we==="calibre"&&ae>=Xo){const r=ae-Xo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*ou(a),0,7),e.stroke(),e.restore()}return}const o=ae-Od;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ne(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*ou(r),0,7),e.stroke(),e.restore()}}function Sse(e,t){const n=Gn?.cadre;if(!n)return;const o=Ne(t/.5),r=Ne((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let sl=0,Q6=-1;function KT(e){Math.abs(e-Q6)<.004||(Q6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function j6(e,t,n){sl=1-(1-sl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function s3(){if(!$r)return;const e=$r.ctx,t=vn();e.clearRect(0,0,t.w,t.h),sl=0;const n=ae-Ud;let o=n>=0?1-Ne((n-Ge.voile[0])/(Ge.voile[1]-Ge.voile[0])):1;if(xo){o=Math.min(o,1-Ne((ae-Km)/bse));const i=1-Ne((ae-r3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,sl=1-(1-sl)*(1-i*o),e.fillStyle=Ze,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&j6(e,t,o),Wb?.cacher()}else{const i=Re?1:Ne(ae/50);zf=t.port&&Ss(),Wb?.dessiner(t.w,t.h,e2,i*.85,o,zf?"couche":"droit"),o>0&&j6(e,t,o)}n>=0&&!xo&&Sse(e,(n-Ge.cadre[0])/(Ge.cadre[1]-Ge.cadre[0]));const r=Vn&&n<0?Vn.etat(ae/60):null;if(Re||ae>=U6){const i=fo.taille*t.titreEch;if(n<Ge.titre[0]||!Gn?.titre)n<Ge.titre[0]&&O6(e,t.cx,t.titreY,fo,i,Re?1/0:ae-U6,z0?0:1,Pse());else{const a=ru((n-Ge.titre[0])/(Ge.titre[1]-Ge.titre[0])),c=Gn.titre,l={...fo,esp:fo.esp+(c.esp-fo.esp)*a};O6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,z0?0:1-Ne((a-.7)/.3))}}const s=N6(ae,t);if(s&&jf===!1){if(wse(e,s,t),n<0&&Cse(e,s),Lse(e,t),Ese(e,t),n>=Ge.elan&&n<Ge.pose+12){e.save(),e.fillStyle=et;for(let i=1;i<=5;i++){const a=N6(ae-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ne((n-Ge.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Mse(e,s)}r&&Vn&&!r.fini&&!z0&&(Ooe(e,Vn.ficelle.points(),Vn.scene.taille/48,W),fse(e,r,Vn.scene.taille,1.5,W)),KT(sl)}function Pse(){const e=ae-rr;if(!(Re||!(e>=0)||e>Wre(qa)))return t=>Hre(t,e,G0,qa.lettres[t])}let Yb="";function ZT(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ae>=Xo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ae-Xo<yse);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Yb)return;Yb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Tse(){if(vn().port&&Ss()){eD();return}tD()}function eD(){we="tourne",au=ae,Km=qt,rr=qt,Qf=Np=0,lg=null,V0=null,bo?.(),bo=Zm?j9(e=>{if(we!=="tourne")return;lg??=e.roll,V0=e.roll-lg;const t=Math.abs(V0);Np=Math.max(0,Math.min(1,(t-12)/30))}):null}function tD(){if(!Zm||Vf){Zb(z6());return}we="calibre",Xo=ae+z6(),Km=Xo,Ti=new Bre,Qp=qt,bo?.(),bo=j9((e,t)=>{we!=="calibre"||!Ti||ae<Xo||(Ti.ajouter(e,t),Qp=ae)})}function nD(e){if(!Pi||!$r||we==="depart"||we==="parti")return;const t=!Re&&Ss()&&!e.port;if(t&&!xo){const n=zf;zf=!1;const o=IT(cD());Pi.ouvrirApercu(n?(r,s)=>Dse(e,o,r,s):void 0),xo=!0,r3=n?-qt:ae,D("taw")?.classList.add("apercu","entree-titre"),rD()}else!t&&xo&&(t2(),D("taw")?.classList.remove("apercu","entree-titre"),Pi.fermerApercu(),xo=!1)}function G6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Dse(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=G6("#tawCanvas",s,i),l=G6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Di={t:ae,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:ese(e2,a,f,t),allure:tse(a,f)}}const i3=()=>document.querySelector("#taw .g-cadre"),oD=()=>document.querySelector("#taw .g-bande");function rD(){if(!Di)return;const e=ae-Di.t,t=i3(),n=oD();if(e>=_p||!t){t2();return}const{canevas:o,ecran:r,origine:s}=Di,i=ose(e),a=nse(i,r,o),c=rse(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function t2(){Di=null,D("taw")?.classList.remove("liaison");const e=i3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=oD();t&&(t.style.opacity="")}function Bse(e){const t=i3();if(!Di||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Rse(){const e=Math.max(0,ae-Hb);if(Hb=ae,Re)return;const t=we==="tourne"&&Zm?Zre(V0):1;r1+=(t-r1)*.3,e2+=PT*r1*e}let Xb=!1;function sD(e){const t=Xb&&!e.port;Xb=e.port,!(!t||!Ss())&&(we==="repos"||we==="demande"||we==="tourne")&&iD()}function iD(){Up=we==="tourne"?$T():0,rr=ae,G0=IT(cD()),qa=qT([...fo.texte].length,HT)}function z6(){return rr===qt?0:Math.max(0,rr+qa.oiseau.duree+mse-ae)}function aD(e){z0=Ss()&&!e.port&&we!=="repos"&&we!=="demande"}function Kb(){Rse(),sD(vn()),nD(vn()),rD(),Gf&&we==="repos"&&ae>=VT&&Gp();const e=vn();if(we==="demande")jp!==null&&(Re||Ss()||ae-iu>=24)&&Tse();else if(we==="tourne")Qf+=(Np-Qf)*.3,e.port||(rr===qt&&iD(),bo?.(),bo=null,tD());else if(we==="calibre"&&Ti){if(e.port&&Ss()){eD();return}const t=Ti.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Oo={x:Oo.x+(n.x-Oo.x)*.3,y:Oo.y+(n.y-Oo.y)*.3},ae-Xo>gse&&Qp===qt&&(bo?.(),bo=null,Zb())}else if(we==="note")ae-Od>=(Re?20:JT)&&Zb();else if(we==="depart"){const t=ae-Ud,n=D("taw");xo&&t>=Ge.voile[0]&&n?.classList.remove("apercu"),t>=Ge.titreReel&&n?.classList.remove("entree-titre"),t>=Ge.bande&&n?.classList.remove("entree-bande"),t>=Ge.pose&&!jf&&(jf=!0,xo?Gt.finApercu({garderTenue:Vf}):Gt.envol()),t>=Ge.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ge.fin&&lD()}}function cD(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Fse(){if(we!=="calibre"||!Ti||ae<Xo)return;const e=Ti.reference(performance.now());e&&_W(e),Vf=!0,bo?.(),bo=null,we="note",Od=ae,Oo={x:0,y:0}}function Zb(e=0){if(!Pi)return;if(we="depart",Ud=ae+e,xo){Gt.choisirDepart(Ge.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Gn=Bse(V6);return}if(Re){Pi.ouvrirVol(Vf),Gt.envol(),jf=!0,lD();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Pi.ouvrirVol(Vf),Gn=V6()}function V6(){const e=vn(),t=Gt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function lD(){we="parti",KT(0),t2(),xo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Op),bo?.(),bo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Pi?.fermerAccueil()}function uD(e){if(we==="parti"||(ae=Re?ae+1:(e-WT)/1e3*60,Kb(),we==="parti"))return;if(aD(vn()),Vn&&ae<cg&&(Vn.scene=XT(vn())??Vn.scene),Vn?.avancerFicelle(ae/60),Vn&&ae>=cg){const n=Vn.relaisFicelle();n&&Koe(n)}s3(),ZT(vn());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),t3(we==="repos"&&!Gf&&(Re||ae>=Math.max(su,cg))),Op=requestAnimationFrame(uD)}function Gp(){if(!(we!=="repos"||Pre())){if(t3(!1),!Re&&ae<VT){Gf=!0,np();return}Gf=!1,iu=ae,we="demande",jp=null,np().then(e=>{Zm=e,jp=e,Re&&Kb()}),Re&&Kb()}}function $se(){if(!$r)return;$r.measure(),Xb=vn().port,cancelAnimationFrame(Op),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,WT=performance.now(),ae=0,we="repos",iu=au=rr=Xo=Km=Od=Ud=qt,Qf=Np=0,Up=0,z0=!1,Qp=qt,jp=null,Gn=null,Ti=null,jf=!1,Gf=!1,xo=!1,r3=qt,t2(),e2=0,r1=1,Hb=0,V0=null,zf=!1,D("taw")?.classList.remove("apercu"),Oo={x:0,y:0},Yb="",D("accueilMot")?.classList.remove("on"),yi.quitter(),qp();const e=Re?null:XT(vn());Vn=e?new cse(e):null,t3(Re),s3(),Op=requestAnimationFrame(uD)}function Ise(e){Pi=e,Wb=new Ire(L("accueilFond")),$r=hx(L("accueilCanvas"),()=>{we!=="parti"&&(nD(vn()),aD(vn()),sD(vn()),s3(),ZT(vn()))}),L("home").addEventListener("click",Gp),L("home").addEventListener("pointerdown",Fse),sr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Gp(),!0),{section:"home"})}const qse=new Set(["parfait"]),_se=8e3;let cu=null,J0=0,ro=null;function fD(){return cu?D(cu.section):null}function dD(){return!!fD()?.querySelector(".g-over.show")}function Ose(){ro?.classList.remove("on")}function Use(){if(J0=0,!cu||dD())return;const e=fD()?.querySelector(".g-cadre");e&&(ro||(ro=document.createElement("button"),ro.type="button",ro.className="link g-passe",ro.textContent="Je passe",ro.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Nse()})),ro.parentElement!==e&&e.appendChild(ro),ro.offsetWidth,ro.classList.add("on"))}function Nse(){const e=cu;!e||dD()||e.passer()}function Qse(e){a3(),!qse.has(e.key)&&(cu=e,J0=setTimeout(Use,_se))}function a3(){J0&&clearTimeout(J0),J0=0,Ose(),ro?.remove(),cu=null}const zp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function jse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=mt.vie[0]+(mt.vie[1]-mt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=mt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(mt.monte[0]+(mt.monte[1]-mt.monte[0])*a),M=mt.frein,x=mt.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*mt.flotte*zp(f*2),C=t/l;return{x:e.x+y*w/M+A,y:e.y+x*f+(b-x)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Gse=mt.effrite+mt.vie[1],zse={cote:150,haut:140,bas:260};let s1=null;function ex(){s1?.boucle.stop(),s1?.cv.remove(),s1=null}function Vse(){return f1.map(e=>Xx(e,1))}function Jse(e,t){return mt.effrite*zp(e+(t-.5)*.25)}function Wse(e,t){const n=zp(e/(t*mt.vert));return{vire:n*n*(3-2*n),installe:zp(e/mt.installe)}}const Hse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Yse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Xse(e){if(ex(),Yse())return!1;const t=jL(e,zse);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=IS(s,r,t.ch,m,{forme:"papier",petite:mt.petit*o,grande:mt.grand*o,long:mt.long},Math.random),y=_S(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=qS(g),x=Vse(),w=g.map((T,S)=>{const $=T.cx/o,F=T.cy/o,R=[0,0,0,0,0,0,0].map(()=>Math.random()),I=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:$,y:F,ox:h,oy:p,h:R},m:T,place:M.places[S]??{x:0,y:0},depart:Jse(Math.hypot($-h,(F-p)*2)/b,Math.random()),teinte:I,papier:T.pixels.length>=o*o,parti:!1}}),A=Iy(s,r,g,M),C=Iy(s,r,g,M,T=>Hse(w[T]?.teinte??"#16160F"));if(!A||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of w){const S=jse(T.p,E-T.depart);if(!S)continue;const $=mt.vie[0]+(mt.vie[1]-mt.vie[0])*T.p.h[2],{vire:F,installe:R}=Wse(E-T.depart,$),I=T.m,B=I.x1-I.x0+1,O=I.y1-I.y0+1,U=B/o,J=O/o,j=I.x0/o-T.p.x,Y=I.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*R),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*R),F<1&&(n.globalAlpha=S.alpha*(1-F),n.drawImage(A,T.place.x,T.place.y,B,O,j,Y,U,J)),!(F<=0))if(T.papier){n.globalAlpha=S.alpha*F*(1-F),n.drawImage(C,T.place.x,T.place.y,B,O,j,Y,U,J),n.globalAlpha=S.alpha*F,n.fillStyle=T.teinte;const X=I.long?2:3,ve=I.long?4.5:3,z=U+(X-U)*F,N=J+(ve-J)*F;n.fillRect(-z/2,-N/2,z,N)}else n.globalAlpha=S.alpha*F,n.drawImage(C,T.place.x,T.place.y,B,O,j,Y,U,J)}n.globalAlpha=1},P=Vi({step(){E+=1e3/to;for(const T of w)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<Gse?!0:(ex(),!1)},draw:k});return GL(t,"zconfettis"),k(),s1={boucle:P,cv:t.cv},P.start(),!0}const Kse=420,J6=280,Zse=50,n2=380,c3=160,Bc=560,hD=180,pD=c3+20+n2,ug=pD+hD,Zs=c3+20+n2,tx=Kse,eie=380,fg=170,Yu=1900,mD="rgba(22,22,15,0.08)",gD="var(--slow)",yD="var(--bouclier)",pc=new Map,nx=new Map;let Ao=null,bD=null;function tie(e,t){for(const n of e)pc.set(n.key,n);bD=t}function ox(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function l3(){D("defiBanner")?.classList.remove("on")}let ri=null,lu=!1,W0=null,ei=null,u3="0%",Vp="0%",rx=0;function nie(){lu&&o2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),W0=e.parentElement,!W0))return;ei=document.createElement("div"),ei.dataset.zspacer="1",ei.style.height=`${o.bottom-n.top}px`,ei.style.width="100%",ei.style.pointerEvents="none",W0.insertBefore(ei,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=mD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),rx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";u3=a(s),Vp=a(i),s&&(s.style.height="100%",s.style.background=gD),i&&(i.style.height="100%",i.style.background=yD,i.style.marginLeft="auto"),document.body.append(e,t),ri=e,lu=!0,Gt.holdGauges(!0)}function o2(){if(lu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",u3],["tawWipeFill",Vp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??W0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ei?.remove()}D("zTimebar")?.remove(),Gt.holdGauges(!1),ri=null,lu=!1,W0=null,ei=null}let bt=null,Jn=null,x0=null,kl=null;function oie(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(r2(),bt=document.createElement("div"),bt.id="zHud",bt.style.left=`${o.left}px`,bt.style.top=`${o.top}px`,bt.style.width=`${o.width}px`,bt.style.height=`${o.height}px`,Jn=t.cloneNode(!0),Jn.removeAttribute("id"),Jn.removeAttribute("aria-live"),Jn.style.left=`${r.left+r.width/2-o.left}px`,x0=n.cloneNode(!0),x0.removeAttribute("id"),x0.style.left=`${s.left+s.width/2-o.left}px`,bt.append(Jn,x0),document.body.appendChild(bt),document.body.classList.add("zhud"),kl=e,e.style.visibility="hidden")}let f3=!1,H0=null;function rie(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Jf(){if(!f3||!bt||!Jn)return;const e=parseFloat(bt.style.left)||0,t=parseFloat(bt.style.top)||0,n=e+(parseFloat(bt.style.width)||0)/2,o=Jn.getBoundingClientRect().width,r=ut.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?rie():0,a=s+i+o;Jn.style.left=`${n+a/2-o/2-e}px`,r&&ut.placer(n-a/2+s/2,t)}function sie(){if(d3(),!(!bt||!Jn)){if(f3=!0,typeof ResizeObserver=="function"){H0=new ResizeObserver(()=>Jf()),H0.observe(Jn);const e=ut.bloc();e&&H0.observe(e)}Jf()}}function d3(){H0?.disconnect(),H0=null,f3=!1}function iie(){const e=kl,t=bt;gie(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${fg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${fg}ms ease`,t.style.opacity="0"),kl=null,window.setTimeout(()=>{r2(),e&&(e.style.transition="",e.style.opacity="")},fg)}function r2(){d3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),kl&&(kl.style.visibility=""),kl=null,bt=null,Jn=null,x0=null}function h3(){return Ao?pc.get(Ao)??null:null}function p3(){const e=h3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function sx(e){if(!ri||!Ao||p3())return;const t=h3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(ri.style.transition="top .30s cubic-bezier(.42,0,.18,1)",ri.offsetWidth):ri.style.transition="none",ri.style.top=`${r.top}px`)}function ix(e){if(!bt||!Ao||p3())return;const t=h3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(bt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",bt.offsetWidth):bt.style.transition="none",bt.style.top=`${o.top}px`,Jf())}function W6(){sx(!1),ix(!1)}function H6(e){return e.filter(t=>t==="plein").length}function Y6(e,t){re(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function aie(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function cie(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const lie={diamonds(e){if(!Jn)return;const t=Jn;if(t.classList.contains("dia")){const n=H6(aie(t));Y6(t,e),H6(e)>n&&cie(t),Jf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),Y6(t,e),t.style.opacity="1",Jf()},170)},entame(e){ut.entamer(e)},time(e){const t=ri?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ut.acquire(),Eie()}};function uie(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function fie(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function die(){const e=Gt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Gt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Bc}ms ${s}`,`top ${Bc}ms ${s}`,`font-size ${Bc}ms ${s}`,`letter-spacing ${Bc}ms ${s}`,`text-indent ${Bc}ms ${s}`,`font-weight ${Bc}ms ${s}`].join(", "),r.style.left=`${fie(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function hie(){const e=D("tawLives");e&&eo(".heart",e).forEach((t,n)=>{const o=90+n*Zse;t.style.transition=[`transform ${J6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${J6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function pie(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=c3+20+n2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function mie(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=rx>0?rx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Zs}ms ease`,f.style.backgroundColor=mD;n.style.transition=`background-color ${Zs}ms ease, width ${Zs}ms ${r}`,n.style.backgroundColor=gD,n.style.width=u3,o.style.transition=[`background-color ${Zs*.6}ms ease`,`width ${Zs}ms ${r}`,`margin-left ${Zs}ms ${r}`].join(", "),o.style.backgroundColor=yD,o.style.width=Vp,o.style.marginLeft=`calc(100% - ${Vp})`}function gie(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function yie(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition=[`transform ${tx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${tx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function bie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${n2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function xie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Zs}ms ease`,t.style.opacity="1")}}function uu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of eo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(lu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of eo(".zmorph-title"))o.remove()}let ax=null;function xD(e="taw"){Wf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),ax=o}function Wf(){ax?.remove(),ax=null}let cx=null;function vie(e,t,n){if(m3(),!e||!t||!(t.width>0))return;const o=Mie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),cx=o,n?Xse(o):US(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${eie}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Mie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of eo("[id]",t))n.removeAttribute("id");for(const n of eo("button",t))n.remove();return t.className="zover",XI(t),t}function m3(){cx?.remove(),cx=null}function wie(){o2(),r2(),Wf(),m3(),uu(),document.body.classList.remove("zdefi")}let il=null;const Aie="(orientation: landscape) and (max-height: 500px)";function Cie(e){const t=pc.get(e);if(!t)return;if(g3(),bt){sie();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;il=document.createElement("div"),il.className="zscore-slot",n.insertAdjacentElement("afterend",il);const o=il,r=ut.origine();window.matchMedia(Aie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ut.toEl(o))}function g3(){d3(),il?.remove(),il=null}function kie(e){if(nx.has(e.key))return;const t=D(e.againButtonId);nx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function vD(e){const t=pc.get(e),n=nx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Lie(e,t=1){const n=pc.get(e),o=bD;if(!n||!o)return;Ao=n.key,kie(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),b3()},r.style.display="none"),Gi("defi"),H.begin(n.key,t),Mt.ramasser(n.key,t),H.setPresenter(lie),document.body.classList.add("zdefi"),l3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Qse(n);const l=D(n.section);l&&!ox()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Cie(n.key),requestAnimationFrame(()=>{sx(!0),ix(!0)}),setTimeout(()=>{sx(!1),ix(!1)},430)};if(ox()){i();return}Hf(!0),setTimeout(()=>Hf(!1),ug+480),nie(),xD(),sJ(),uie();const a=die();hie(),n.key==="parfait"?bie():pie();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{oie(),s&&(s.style.transition=`opacity ${hD}ms ease`,s.style.opacity="0")},pD),setTimeout(Wf,ug+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(uu,320)):setTimeout(uu,120)},ug)}let Y0=0;function y3(){Y0&&window.clearTimeout(Y0),Y0=0}function Eie(){y3(),Y0=window.setTimeout(()=>{Y0=0,b3()},WI)}function Hf(e){document.body.classList.toggle("zbascule",e)}let Jp=!1,lx=[];function Sie(){for(const e of lx)clearTimeout(e);lx=[],Jp=!1}function b3(){if(y3(),!Ao||Jp)return;const e=Ao,t=pc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;a3(),t?.stop(),vD(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(Mt.clore(i&&r===0),H.setPresenter(null),l3(),ox()||!lu){Wf(),X6(e,i,0,r,s),o2(),r2(),uu();return}Jp=!0,Hf(!0),xD(t?.section),vie(n,o,i),X6(e,i,Yu,r,s),uu(),iie(),lx=[window.setTimeout(()=>{e==="parfait"?xie():mie()},Yu-Zs),window.setTimeout(yie,Yu-tx),window.setTimeout(()=>Pie(),Yu),window.setTimeout(Wf,Yu+380)]}function X6(e,t,n,o=0,r=t){const s=pc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-GS):0;a>0?window.setTimeout(()=>ut.evaporate(),a):ut.evaporate()}g3(),Ao=null,Gt.resumeFromInjection(t,n,o,r)}function Pie(){Jp=!1,Hf(!1),o2(),m3(),uu()}function Tie(){Sie(),PV(),ex(),Gt.arreterSpectateur(),y3(),Hf(!1),a3(),wie(),ut.kill(),g3(),Ao&&(vD(Ao),Ao=null),H.end(),Mt.clore(!1),H.setPresenter(null),l3()}let K6=!1;function Die(){K6||(K6=!0,AN(),window.addEventListener("resize",W6),window.addEventListener("scroll",W6,{passive:!0}),sr(e=>e.key!=="Enter"||!Ao||!p3()?!1:(e.preventDefault(),e.stopPropagation(),b3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const s2=[QK,nZ,UZ,ZZ,Uee,Doe,soe],x3=["home","taw",...s2.map(e=>e.section)],MD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Bie(){for(const e of x3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function i2(){Rie();for(const e of s2)e.stop();H.injecting?Gt.suspend():(Gt.stop(),ut.kill())}function wD(e){Bie(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=MD[e]??"Déclic"}function i1(){Tie(),i2(),wD("home"),$se()}let X0=0;function Rie(){X0&&window.clearTimeout(X0),X0=0,Ko("main").classList.remove("cede")}function Fie(){if(X0)return;const e=Ko("main");if(H.injecting||document.body.classList.contains("zbascule"))return i1();e.classList.remove("monte"),e.classList.add("cede");const t=dx(e);if(!(t>1))return i1();X0=window.setTimeout(()=>{i1(),e.classList.add("monte")},t)}function $ie(e){i2();for(const t of x3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Gt.preparer({garderTenue:e})}function Iie(e){i2();for(const t of x3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Gt.apercu(e)}function qie(){Gt.stop(),L("taw").classList.remove("show")}function _ie(){L("home").style.display="none",document.title=MD.taw??"Déclic"}function Oie(e){const t=s2.find(n=>n.key===e);t&&(i2(),wD(t.section),t.begin())}function Uie(){Ise({ouvrirVol:$ie,ouvrirApercu:Iie,fermerApercu:qie,fermerAccueil:_ie}),tie(s2,Oie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Fie);const e=Ko("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Yr=null,dg=null;function Nie(e){if(!_G()||pU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function Qie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function jie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const AD=30,Gie=3;let Z6=AD,e8="",t8=null;function zie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Gie)}function Vie(e){if(++Z6<AD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...OG(),n,t.width,t.height];if(!zie(t8,o)||yF())return;Z6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=jie(t.height,n,i);r=Qie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(t8=o,r!==e8&&(e8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function hg(){if(Yr){Nie(Yr.ctx.canvas);const e=u8(),t=e?performance.now():0;zG(Yr.ctx,Yr.width,Yr.height),e?.("lavis",performance.now()-t),mU(),Vie(Yr.ctx)}aq()}function Jie(){if(dg)return;const e=L("lavisFond");Yr=hx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,hg()}),Q.largeur=Yr.width,Q.hauteur=Yr.height,Ey(),document.addEventListener("visibilitychange",()=>{document.hidden||Ey()}),dg=Vi({step:LG,draw:hg}),dg.start(),hg()}const Wie=8,Hie=90;function Yie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Wie&&n<=Hie?n:0}function Xie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function n8(e=Xie()){document.documentElement.classList.toggle("ampute",Yie(e)>0)}let o8=!1;function Kie(){o8||(o8=!0,n8(),window.addEventListener("resize",()=>n8()))}function Zie(){SD(),Gt.install(),OK(),ZK(),qZ(),YZ(),qee(),roe(),Soe(),dk({onLaunch:Lie}),Gt.features.relics=!0,Die(),qoe(),Jie(),Kie(),Uie(),Dre(Gp),i1(),document.documentElement.classList.add("pret"),A7().catch(()=>{})}Zie();ux(()=>import("./essai-BUtXmlT8.js"),[],import.meta.url).then(e=>e.installEssai());export{y5 as A,v5 as B,Qe as C,sz as D,C$ as E,iz as F,El as G,j1 as H,eae as I,Px as J,Ac as K,$i as L,cc as M,Yy as N,Tx as O,TP as P,tae as Q,dae as R,to as S,lae as T,iae as U,ho as V,rae as a,sae as b,M$ as c,C1 as d,H as e,uae as f,mae as g,fae as h,cae as i,re as j,bj as k,aae as l,nae as m,A$ as n,IC as o,oae as p,s2 as q,hae as r,pae as s,Va as t,Gp as u,D as v,u as w,aj as x,gae as y,b3 as z};
