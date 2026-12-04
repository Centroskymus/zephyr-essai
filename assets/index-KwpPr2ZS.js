(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const bR="modulepreload",xR=function(e,t){return new URL(e,t).href},H3={},Ux=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=xR(f,o),f in H3)return;H3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":bR,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},a0=[];function vR(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function MR(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function mr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&MR(i.target)?!1:e(i),priority:n};return a0.push(s),a0.sort((i,a)=>a.priority-i.priority),()=>{const i=a0.indexOf(s);i>=0&&a0.splice(i,1)}}let Y3=!1;function wR(){Y3||(Y3=!0,document.addEventListener("keydown",e=>{for(const t of a0)if(!(t.section!==null&&!vR(t.section))&&t.handler(e)===!0)return},!0))}function tr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function lm(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let $l=null,b1=null;const cf=new Map;function Ox(e){$l=e,cf.clear(),b1=e===null?null:tr(lm(`${e}:depart`))}function X3(){return $l!==null}function Ki(e){if($l===null)return;const t=cf.get(e)??0;cf.set(e,t+1),b1=tr(lm(`${$l}:${e}:${t}`))}function x1(e){if($l===null)return Math.random;const t=cf.get(e)??0;return cf.set(e,t+1),tr(lm(`${$l}:${e}:${t}`))}function $e(){return b1?b1():Math.random()}const F8="zephyr:",$8=new Map;function Mu(e){try{return localStorage.getItem(F8+e)}catch{return $8.get(e)??null}}function wu(e,t){try{localStorage.setItem(F8+e,t)}catch{$8.set(e,t)}}function P0(e){const t=Mu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function T2(e,t){const n=Math.max(0,Math.floor(t));return n<=P0(e)?!1:(wu(`best:${e}`,String(n)),!0)}function I8(e){const t=Mu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function AR(){return I8("reussis")}function CR(e){wu("reussis",JSON.stringify(e))}function kR(){return Mu("reussis")!==null}function LR(){return I8("bandes")}function ER(e){const t=Mu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function SR(e,t){wu(`vus:${e}`,JSON.stringify(t))}function PR(){const e=Mu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function TR(e){wu("carnet",JSON.stringify(e))}function DR(){const e=Mu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function K3(e){wu("jour",JSON.stringify(e))}function RR(e){wu("modeTube",e)}const Il=["pixele","memoire","carte","code","compte","parfait","pansophie"];function id(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const BR=.2,Ot=3;function _8(e,t){const n=Math.max(0,Ot-Math.max(0,Math.floor(t)));return Math.round(e*n/Ot)}const Zi=Ot;function pc(e,t=Zi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function mc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Ms(e){return e.length>=Zi}function Au(e){return Ms(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let _u=null;const Og=new Set;function D2(e,t=null){if(de.active)for(const n of Og)n({signal:e,cible:t})}const Hc=new Map;function Z3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Il.includes(n)||o-t<1||Hc.set(n,id(o-t))}kR()?Z3(AR(),0):Z3(LR(),1);function e5(){CR(Object.fromEntries(Hc))}let R2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Hc.get(e)??0},jour(e){R2=e},get duJour(){return R2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Ot},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&_u?.verdict(e),D2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Ot,de.erreurs+Math.max(1,Math.floor(n))),_u?.entame(de.erreurs)),D2(e,t)},ecouter(e){return Og.add(e),()=>Og.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!R2&&de.level>(Hc.get(de.game)??0)&&(Hc.set(de.game,de.level),e5()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Hc.clear(),e5()},setPresenter(e){_u=e},showDiamonds(e){de.active&&_u?.diamonds(e)},showTime(e){if(!de.active)return;_u?.time(e),e<=0&&(de.ecoule=!0);const t=e<=BR;t!==de.chronoBas&&(de.chronoBas=t,D2(t?"chrono-bas":"chrono-repris"))}},q8=["pixele","carte"],FR=5,Ng=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Qg=()=>Array.from({length:FR},Ng),Kr=new Map,Yc=new Map,pa={pixele:[],carte:[]};let ds=null,fi={n:0,nuls:0},sa=null;function Hn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function t5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function $R(e){if(!Array.isArray(e))return Ng();const t=Hn(e[0]);if(t===0)return Ng();const n=Hn(e[2]),o=n>0?t5(e[3]):0;return{joues:t,gagnes:Math.min(t,Hn(e[1])),n,somme:o,meilleur:n>0?Math.min(t5(e[4]),o/n):0}}function IR(){const e=PR(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Il.includes(i)||!Array.isArray(a))continue;const c=Hn(a[0]);c!==0&&Kr.set(i,{ramassees:c,gagnees:Math.min(c,Hn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Il.includes(i)||!Array.isArray(a))continue;const c=Qg().map((l,f)=>$R(a[f]));c.some(l=>l.joues>0)&&Yc.set(i,c)}const o=e.vol;Array.isArray(o)&&(ds={duree:Hn(o[0]),score:Hn(o[1]),distance:Hn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Hn(r[0]);fi={n:i,nuls:Math.min(i,Hn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of q8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");pa[i]=[...new Set(c)].slice(-600)}}IR();function kc(){TR({reliques:Object.fromEntries([...Kr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Yc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ds?{vol:[ds.duree,ds.score,ds.distance]}:{},...fi.n>0?{vols:[fi.n,fi.nuls]}:{},reconnus:pa})}const wt={ramasser(e,t=1){const n=Kr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Kr.set(e,n);let o=null;if(!K.duJour){const r=Yc.get(e)??Qg();Yc.set(e,r),o=r[id(t)-1]??null,o&&o.joues++}sa={jeu:e,cumul:o},kc()},clore(e){const t=sa;if(sa=null,!t||!e)return;const n=Kr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),kc()},mesurer(e,t){const n=sa?.jeu===e?sa.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,kc())},reconnaitre(e,t){sa?.jeu!==e||pa[e].includes(t)||(pa[e]=[...pa[e],t].slice(-600),kc())},compte(e){return Kr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Yc.get(e)??Qg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Kr.get(e)?.ramassees??0)>0},noterVol(e){ds={duree:Hn(e.duree),score:Hn(e.score),distance:Hn(e.distance)},fi.n++,ds.score===0&&fi.nuls++,kc()},get vols(){return{...fi}},get dernierVol(){return ds},get ramassees(){let e=0;for(const t of Kr.values())e+=t.ramassees;return e},reconnus(e){return pa[e]},oublier(){Kr.clear(),Yc.clear(),ds=null,fi={n:0,nuls:0};for(const e of q8)pa[e]=[];sa=null,kc()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function cr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function ao(e,t=document){return Array.from(t.querySelectorAll(e))}function Va(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Nx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function n5(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function _R(e){return lm(`zephyr:${e}`)}function o5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function B2(e){const t=DR();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:o5(t.meilleur),essais:o5(t.essais)}}let Hr=null;const Ci={get actif(){return Hr!==null},armer(e=new Date){Hr=n5(e)},quitter(){Hr=null},commencer(){if(Hr===null)return null;const e=B2(Hr);return K3({...e,essais:e.essais+1}),_R(Hr)},finir(e){if(Hr===null)return!1;const t=B2(Hr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(K3({...t,meilleur:n}),!0)},resultat(e=new Date){return B2(Hr??n5(e))}},qR=.5;function UR(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*qR));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function OR(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function v1(e,t,n,o=$e){const r=ER(e),s=UR(t,n,X3()?r5(e):r,o);return X3()&&r5(e).push(n(s)),SR(e,OR(r,n(s))),s}const jg=new Map;function r5(e){let t=jg.get(e);return t||jg.set(e,t=[]),t}function NR(){jg.clear()}const QR=520,jR=460;function Qx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||QR,d=e.clientHeight||jR,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let U8=null;function Bce(e){U8=e}function O8(){return U8}const co=60,Xc=1e3/co,s5=5,GR=600,i5=.01,zR=1e-6;function VR(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function JR(e){const t=VR(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Xc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<i5*i)return Xc/i;const a=r/Xc,c=Math.round(a);return c>=2&&Math.abs(a-c)<i5*c?Xc*c:r}function ea(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=GR;)s-=r.shift();const h=JR(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Xc+zR);g>s5?(g=s5,o=0):o=Math.max(0,o-g*Xc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function WR(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const Gg=new Set;let a5=!1;function c5(){for(const e of Gg)e()}function jx(e){return Gg.add(e),HR(),()=>Gg.delete(e)}function HR(){a5||(a5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&c5()}),window.addEventListener("blur",c5))}const Te=7,Dt=4,be=36,pn=0,ki=3,N8=.7,lf={largeur:655,hauteur:323,min:.85,max:1.5},Aa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Gx={reaction:12,allure:.8},zg={garde:40},nt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},M1={attente:300,descente:800,lecture:700},it={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},Q8=58,zx=460,mn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},l5={pas:30,devant:40},u5=.35,YR=1.6,XR=6,Fh=70,KR=55,ZR=1.4,Zd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},j8=6,wn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ie={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Zt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},ia={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},te={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},Vg=5,eB=1500,tB=2400,nB=1e3,oB=1300,rB=1.2,sB=.82,iB=1200,G8=1200,aB=60,cB=60,lB=8,uB=80,bn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},z8=26,w1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],V8={devant:.55,teinte:.87},Ye={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},gt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},J8="500",fB=46,dB=.78,W8="0.022em",H="#16160F",We="#FBFBF9",hB="#0F6435",Vx="#962F11",pB="#006467",Oi="#9468BF",Ni="#12649A",Cu="#008A8E",Ja="#44A766",Wa="#BB8D0C",um=1.9,Vr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Rr={...Vr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},ku="#AF484D",Li={large:.9,encre:.25,opacite:.6},fm={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},f5=14.4,mB=240,gB=2700,Jg={jusqua:25,ecart:.15,voisins:2},yB=25,dn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Cr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},A1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},to={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},di={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Pe={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},F2={bouffees:3,ecart:6},Ze={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Qt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Jx=22,Kn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},tt="#9A9A90",Wx=360,T0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},bB=1800,xB=2700,Vt={dur:Wx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},et={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},lt={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},oo={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},vB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},MB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Bt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},kn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Jt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Ft={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},Mn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},gs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},re={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},mt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},H8={a:360,garde:40},Lt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},d5={debut:1.85,echelon:.8,fondu:.3},ve={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:d5,cadre:{debut:d5.debut,fondu:.6},rampe:1,pluie:1,stick:.3},_l={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ws={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},wB={irregulier:.45,lent:1.6},Qe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},D0={bouchee:.35,pouls:.012,poulsMax:1.2},_o={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ue={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},qe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Or={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},$h={braise:.25,fil:3,grainMin:1.5,grainMax:6},at={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Or.reforme*Or.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},_={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,lisere:.22,paroi:{joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:0,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,cristal:[240,248,255],cristalForce:.6,brumeTeinte:[232,238,244]},cn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},AB=42,Eo={evenements:3,pentes:.4,douceur:11,droit:AB,courbe:.5,glisse:0,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},bo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},gr={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:70,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},As={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},Y8={fondu:.4,etiquette:{vient:.25,part:.6,roule:{de:.4,duree:.5}}},CB={r:{min:.85,max:1.25,courbe:1.5},a:{min:.72,max:1,courbe:1},scint:{lent:1.5,vite:5,min:.08,max:.22}},pe={roule:2,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:48},change:{de:.15,en:2.6,fond:.35},tour:{morceaux:14,mele:4},question:{morceaux:10,cadre:12,mele:3},tete:{brille:.25,vol:1.1},valider:{morceaux:3,cadre:6,mele:2},cartes:{rentrent:1,marques:.67},carte:{de:1.7,en:1.1},balle:{de:2.7,eclat:{avant:.05,haut:.03,apres:.8}},verre:{de:2,en:2.67},lignes:{de:2,entre:.44,vol:2,long:.87,prend:1.33},joints:{etale:1.33,vol:2},fond:.5},Gt={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3,etoiles:{pas:5,arrivee:.9,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4},trait:{de:.95,en:.35},eclat:{de:1.3,haut:1.38,en:2.8,halo:12,rais:14,force:.55}}}},ne={prime:240,parait:1.3,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,bord:.9,bordPris:.95},couleurs:{trait:"#F5F2E8",juste:"#5FC98C",faux:"#E8795A"},eclatFaux:{monte:.12,tient:.12,descend:.4},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Fe={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function ad(e,t=$e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Kt(e){return ad(e.slice())}function kB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[$e()*e.length|0]}function qo(e,t){return e+($e()*(t-e+1)|0)}function ro(e,t){return e+$e()*(t-e)}const LB=Math.PI*2,X8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],C1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function K8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function Z8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return K8();const o=C1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function eC(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function EB(e){const t=C1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=C1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=X8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function dm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function hm(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=X8(r,s);return[i[0]/_.boule,i[1]/_.boule,i[2]/_.boule]}function Wg(e,t,n,o=0){eC(Z8(t,n),e,e),o%60===0&&EB(e)}function SB(e,t,n){const o=new Float64Array(9);return eC(Z8(t,-n),e,o),o}function h5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const $2=(()=>{const e=cn.couture.forme,t=1-e,n=[];for(let o=0;o<cn.points;o++){const r=o/cn.points*LB;n.push(C1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function PB(e){return e<.25?0:e<.55?1:2}function TB(e,t){const n=[[],[],[]],o=$2.length;let r=h5(e,$2[o-1]);for(let s=0;s<o;s++){const i=h5(e,$2[s]);i[2]>0&&r[2]>0&&n[PB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function J(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const ml=Gt,Ha=ml.depart.etoiles,cd=1/60,tC=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function nC(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function DB(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function Hx(e,t){return Math.max(0,Math.ceil((t-ml.avant-e.s0)/(e.v0*cd)-1e-9))}function oC(e){return DB(e,e.pas*cd).s-_.profondeur}function Yx(e,t=!1){if(e<0)return{verre:1};const n=e*cd,{verre:o,efface:r}=ml.depart;if(t)return{verre:1-tC((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function pm(e){return Math.round(e.fin*997)+31*e.iVrai}const p5=Ha.allume+Ha.joints.etale;function R0(e,t){const n=J(12,e,21,t);let o=0;for(let r=0;r<_.paroi.lignes.n;r++){if(r===e)continue;const s=J(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(p5,p5+Ha.entre*(o+(J(12,e,22,t)-.5)*.6))}function RB(e,t,n,o,r=!1){return r?Yx(t,!0).verre:e<0?1:1-tC((e*cd-R0(n,o))/Ha.defait)}const rC=Math.max(ml.depart.efface.de+ml.depart.efface.en,ml.depart.verre);function BB(e,t){const n=Math.max(0,Math.min(1,(t-e)*_.longueur/_.loin));return Ha.allume+Ha.joints.etale*(1-n)}function sC(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*cd>=BB(n,t)||o<Ha.joints.pres?"parti":"la"}const m5=2;function gl(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const FB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],$B=(e,t)=>(e%t+t)%t;function IB(e,t,n,o){const r=t.length,s=[],i=(a,c)=>{const l=a<0?n:a>0?o:t;return!!l&&l[$B(c,r)]===1};for(let a=0;a<r;a++)t[a]===1&&FB.forEach(([c,l,f,d,h,p],m)=>{if(i(h,a+p))return;const g=b=>a+c+(f-c)*b,y=b=>l+(d-l)*b;for(let b=0;b<m5;b++){const M=(b+gl(e,a,m+30,b))/m5,x=g(M),A=y(M),w=a+.5-x,k=.5-A,E=Math.hypot(w,k)||1,C=(gl(e,a,m+40,b)-.5)*1.1,S=Math.cos(C),T=Math.sin(C),P=(w*S-k*T)/E,R=(w*T+k*S)/E,F=.06+.12*gl(e,a,m+50,b);s.push(x,A,x+P*F,A+R*F);for(const $ of[.4,.7]){const I=x+P*F*$,B=A+R*F*$;for(const U of[-.7,.7]){const O=Math.cos(U),V=Math.sin(U);s.push(I,B,I+(P*O-R*V)*F*.35,B+(P*V+R*O)*F*.35)}}}});return s.length?{cristaux:Float32Array.from(s)}:null}const Xx=Math.PI/2,Kx=Math.PI/4,iC=e=>Eo.douceur*Math.abs(e)/Xx;function _B(e){return e.k==="g"?iC(e.a):e.a>0?bo.bosseLong:bo.plongeLong}function aC(e){return(e.a>0?bo.bosse+bo.fond:-8)*Math.PI/180}const eh=12;function cC(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ne.droit/Eo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=iC(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ne.relief,a=(t?i.long:_B(s))/eh,c=t?Math.sign(s.a)*i.angle*Math.PI/180:aC(s);for(let l=0;l<eh;l++){const f=c*(Math.sin(Math.PI*(l+1)/eh)-Math.sin(Math.PI*l/eh));n.push({len:a,dth:0,dps:f/a})}}}return n}function qB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of cC(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Zx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return qB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function lC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const UB=()=>[Kx,Xx];function uC(e){const t=UB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function fC(e){const t={k:"p",a:e()<bo.bosses?1:-1};return t.a=aC(t),t}const dC=e=>e()<Eo.pentes?fC(e):uC(e);function OB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function g5(e,t,n){const o=t?.evenements??Eo.evenements,r=i=>t&&i>0?t.droit:Eo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(dC(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=fC(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=uC(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!lC(Zx(s,.5,!0)))return s}return OB(s),s}const Hg=e=>e.k==="g"?`g${Math.round(e.a/Kx)}`:e.a>0?"m":"d";function y5(e){return e.v.map(Hg).join(",")}const qu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Ih=(e,t)=>e[Math.floor(t()*e.length)];function I2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function b5(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const x5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function NB(e,t,n){switch(e){case"miroir":{const o=qu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Hg(t.v[s])!==Hg(t.v[s+1]));if(!o.length)return null;const r=Ih(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(I2(t,Math.floor(n()*t.v.length)),t);case"plus":return b5(t,Math.floor(n()*(t.v.length+1)),dC(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=qu(t,"g");if(!o.length)return null;const r=t.v[Ih(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Kx:Xx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=qu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=qu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())I2(t,r);return t}case"deplacee":{const o=qu(t,"p");if(!o.length||t.v.length<2)return null;const r=Ih(o,n),s=t.v[r];I2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return b5(t,i,s),t}}}const QB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function jB(e,t){const n=new Set([y5(e)]),o=[],r=ad([...x5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Ih(x5,t),a=NB(i,QB(e),t);if(!a)continue;const c=y5(a);n.has(c)||lC(Zx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const th=.05;function GB(e){const t=cC(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/th)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*th<=a+f;i++){const p=Math.max(0,i*th-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:th,longueur:n}}function hC(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Yg(e,t){return hC(e.caps,e.ds,t)}function k1(e,t){return hC(e.pentes,e.ds,t)}const pC=Math.PI/180,_2=.05;function zB(e,t){return k1(e,t)-bo.fond*pC}function VB(e,t){const n=_.vitesse,o=bo.allureFond*n,r=bo.gravite*Math.sin(bo.fond*pC)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=bo.plancher*n,a=bo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function JB(e,t,n){const o=t-_.profondeur,r=Math.max(2,Math.ceil(o/_2)+2),s=new Float64Array(r);let i=0,a=_.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+VB(a,zB(e,f+_.profondeur-_.entree))*n);for(;c+1<r&&(c+1)*_2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:_2,pas:l}}function Ya(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,L1=Math.PI*2,ys=(e,t)=>(e%t+t)%t,mm=(e,t,n)=>Math.max(t,Math.min(n,e)),WB=.02,HB=.05;function YB(e,t){const n=t-Gt.avant;for(let o=_.entree;o<n;o+=WB)if(o+Ya(e,o-_.profondeur)*Gt.etoilesAvant>=n)return o-HB;return n}function XB(e=_.vitesse){const t=e/_.longueur;return _.rotation*_.cases/t*_.marge}function v5(e,t=!1,n=0,o=null){const r=o?g5(e,Eo.retenir,o):g5(e),s=jB(r,e).map(p=>p.chemin),i=ad([r,...s],e),a=GB(r),c=_.entree+a.longueur,l=JB(a,c,q);let f=_.sansTrou;for(let p=Math.round(n/q);p>0;p--)f+=Ya(l,f-_.sansTrou)*q;const d=YB(l,c),h={avance:0,vitesse:_.vitesse,tour:0,vitesseTour:0,roulis:0,balle:K8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,finDesTrous:d,elan:null,attend:!1,retenue:1,sansTrous:!1};return h.sure=h.sureCible=Math.floor(mC(h)),ld(h),h}function Br(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Lc(e,t,n){const o=Br(e,t);return!!o&&o.trous[ys(Math.floor(n),_.cases)]===1}function mC(e){return ys(-Math.PI/2+e.roulis-e.tour,L1)/(L1/_.cases)}function gC(e){return(e.avance+_.profondeur)/_.longueur}function yC(e){return e.avance+_.profondeur-_.entree}function KB(e,t){const n=_.densite,o=nF(n),r=tF(n),s=sF(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<_.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<_.parts.epars+_.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=M5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(_.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:M5(e,l)*f});const d=eF(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const ZB=.7;function eF(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function tF(e){return(.08+.22*e)*_.epars}function nF(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function oF(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||rF(n))return;const o=_.cases,r=Math.floor(o/2),s=1+_.ecart,i=Math.round(e.sure),a=ys(i-t+r,o)-r,c=ys(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function M5(e,t){const n=e.ouvertes[0],o=_.cases,r=Math.floor(o/2),s=n?ys(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function rF(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function sF(e){return mm(Math.round(1.6-1.2*(e-.5)),0,3)}function iF(e,t){const n=_.cases,o=new Uint8Array(n),r=t*_.longueur;if(e.sansTrous||r<Math.max(_.entree,e.sansTrou)||r>e.fin-Eo.finSansTrou||r+_.longueur>e.finDesTrous)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Ya(e.allure,r-_.profondeur),i=XB(s);e.motifs.length||KB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<_.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=_.immobile-_.prevenance&&oF(e,l.c);const f=a.motif.type==="epars"?i*ZB:i;if(e.sure+=mm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ys(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=_.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ys(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ys(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=_.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function bC(e,t){const n=Br(e,t);n&&(n.givre=IB(t,n.trous,Br(e,t-1)?.trous??null,Br(e,t+1)?.trous??null))}function ld(e){const t=_.longueur;for(;e.suivante*t<e.avance+_.loin+t;)e.rangees.push(iF(e,e.suivante)),e.suivante++,bC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+_.proche;)e.rangees.shift(),e.base++}function aF(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),gm(t,e.avance)}function ev(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function gm(e,t){t>e.avance&&(e.avance=t,ld(e))}function cF(e,t=_.roulis){return Math.max(-.5,Math.min(_.roulisMax,e*t))}const kr=1-_.boule,lF=Math.round(Or.duree/q),uF=e=>{const t=mm(e,0,1);return t*t*(3-2*t)};function fF(e,t){const n=-Math.PI/2+t*q;e.elan={x:kr*Math.cos(n),y:kr*Math.sin(n),vx:t*kr*Math.sin(n),vy:-t*kr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Xg(e){const t=Or,n=uF((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-kr-e.y)*n}}function dF(e,t){const n=Or;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<kr)return;const r=e.x/o,s=e.y/o;e.x=r*kr,e.y=s*kr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const hF=.03;function pF(e,t){const n=Xg(t),o=Math.max(1,Math.round(q/Or.pas));for(let i=0;i<o;i++)dF(t,q/o);t.pas++;const r=Xg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ys(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,L1)-Math.PI,s>kr-hF){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=hm(e.vitesse,-i,e.roulis)}t.pas>=lF&&(e.elan=null,e.roulis=0)}function mF(e){if(!e.elan)return kr;const t=Xg(e.elan);return Math.hypot(t.x,t.y)}function tv(e){return e.elan?e.elan.w:hm(e.vitesse,e.vitesseTour,e.roulis)}function gF(e,t){t.pas++,e.avance=Math.max(e.avance,oC(t)),ld(e),e.vitesse=t.v0;const n=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,Wg(e.balle,hm(t.v0,e.vitesseTour,e.roulis),q,e.age),e.sortie=Math.max(-1,t.pas-1-Hx(t,e.fin)),e.eclat<0?xC(e):e.eclat++}function xC(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+_.loin)/_.longueur)}function yF(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Gt.avant-_.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=Ya(e.allure,n)*q;ev(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/_.vitesse/q)),gm(e,n),e.vitesse=Ya(e.allure,e.avance)}function bF(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Gt.avant,e.avance+_.profondeur);e.arret??=nC(t,Ya(e.allure,t-_.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,oC(e.arret)),ld(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(Gt.etoilesAvant/q))}const w5=Math.ceil(_.grace*_.vitesse*bo.plafond*q/_.longueur)+2;function xF(e,t){for(let n=t-1;n<=t+w5;n++)Br(e,n)?.trous.fill(0);for(let n=t-2;n<=t+w5+1;n++)bC(e,n)}function A5(e,t){const n=mm(t,-1,1);if(e.age++,e.arret){gF(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?As.arret:As.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Ya(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,ld(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+_.profondeur+e.vitesse*Gt.etoilesAvant>=e.fin-Gt.avant&&xC(e),!e.elan&&(e.eclat>=0&&e.eclat*q>=Gt.envol||e.avance+_.profondeur>=e.fin-Gt.avant)){e.arret=nC(e.avance+_.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*_.rotation*L1,i=1-Math.exp(-q/_.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(Wg(e.balle,r.w,q,e.age),pF(e,r)):(e.roulis+=(cF(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),Wg(e.balle,hm(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=gC(e),c=Math.floor(a),l=a-c,f=mC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=_.peur;y++)if(Lc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=_.chute&&(xF(e,c),e.chute=-1,e.grace=_.grace);return}if(e.grace>0||!Lc(e,c,d))return;const m=_.tolerance;h<m&&!Lc(e,c,d-1)||h>1-m&&!Lc(e,c,d+1)||l<m&&!Lc(e,c-1,d)||l>1-m&&!Lc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=_.eclair,e.grace=_.graceImmortel):e.chute=0)}function nv(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:E1(Ue.fils.bleue),rouge:E1(Ue.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function E1(e){return Math.round(e*re.montee/q)}const S1=E1(1)-1;function vC(e){return Math.min(S1,E1(e))}function vF(e){const t=Ue.eclats,n=[];for(let o=0;o<t.n;o++)n.push(vC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function MF(e,t,n,o,r){const s=Ue.bandeau,i=[],a=c=>{i.push({c,t:vC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function MC(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const wF=["tn","dl","sv"];function ov(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function P1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-H8.garde*co}function rv(e){return ov(e)||P1(e)}function AF(e,t){const n=wF.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function CF(e,t=!1){const[n,o]=t?[Zd.premierMin,Zd.premierMax]:[Zd.ecartMin,Zd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function ud(e,t,n=$e){Ki("evenement");const o=AF(t,n),r=CF(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const fd="(hover: none) and (pointer: coarse)";let q2=null;function Lu(){return q2===null&&(q2=typeof matchMedia=="function"&&matchMedia(fd).matches),q2}function Kg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(lf.max,Math.max(lf.min,n)):1}function wC(e){return Lu()?N8*Kg(e,lf.largeur):1}function kF(e,t){return Lu()?N8*Kg(e,lf.largeur)*Kg(t,lf.hauteur):1}function LF(){return Lu()?oB:nB}function EF(e){return Lu()?1+2*e/ki:1}const vo=3,sv=4,u=AC();function AC(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:vo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:iB,motesRejetees:[],ondes:[],braise:null,braiseTimer:eB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:H8.a*co,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:nv(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return ud(e,null),e}function ym(){u.birdX=u.width/3,u.birdY=u.height*.5}function SF(){const{width:e,height:t}=u;Object.assign(u,AC()),u.width=e,u.height=t,ym(),u.currentSpeed=u.targetSpeed=2.4*wC(e)}function z(e,t,n){return e<t?t:e>n?n:e}function T1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Zg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function iv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??be)/2:e.x}function av(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function CC(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Fa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??be;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Is(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??be,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,pn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-pn]}),s}function dd(e,t){return Is(e,t).map(n=>n.rect)}function kC(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const LC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function uf(){return u.flightFrames/co}function EC(e){return u.flightFrames>=LC[e]*co}const D1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Fce=Math.max(...Object.values(LC),...D1.paliers.map(e=>e.a+D1.montee))*co;function PF(e){let t=1;for(const n of D1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/D1.montee);t+=(n.vitesse-t)*o}return t}const Fo=e=>e*Math.PI/180,ey=[[Fo(-60),0,Fo(60)],[0,Fo(120),Fo(240)],[Fo(90),Fo(180),Fo(270)],[0,Fo(75),Fo(165)],[0,Fo(100),Fo(195)]],TF=Math.PI*(3-Math.sqrt(5)),DF=7,C5=4;function R1(e){const t=u.fuseTurn++,n=ey[t%ey.length],o=t%DF*TF,r=EC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%C5===C5-1}}function ty(e){return e.dirs??ey[0]}function RF(e,t){const n=t-e;return Math.abs(n)<T0.seuil?t:e+n*(n<0?T0.entree:T0.sortie)}function k5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const BF=1.4;function FF(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-BF*Math.max(-1,Math.min(1,n)),ouv:Math.min(k5(e%197),k5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function $F(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const bm=.4;function L5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function IF(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(Vg-2));return di.premier+(di.plafond-di.premier)*t}function E5(e,t,n){const o=IF(n),r=o>=e?di.montee:di.retour;return(e+(o-e)*(r<=0?1:L5(t/r)))*(1-L5((t-di.tenue)/di.effacement))}function _F(){return u.mult!==u.traineeMult?(u.traineeDe=E5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,E5(u.traineeDe,u.traineeAge,u.traineeMult)}const SC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),qF=SC(tt),UF=SC(Oi);function OF(e){return e<=0?tt:`rgb(${cv(e).join(",")})`}function cv(e){const t=Math.max(0,Math.min(1,e));return qF.map((n,o)=>Math.round(n+((UF[o]??n)-n)*t))}function PC(e,t){return`rgba(${cv(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function TC(e,t){return e*(1+(di.encre/bm-1)*Math.max(0,Math.min(1,t)))}function NF(e=0){return[-11,.75*e]}const QF={haut:[-3,-10],bas:[-3,10]};function xm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function jF(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function hd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=We,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=We,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function GF(e){e.strokeStyle=We,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const DC=800,zF=1.3,VF=8,JF=46,RC=54,BC=36;function S5(e){const t=z(e,0,1);return t*t*(3-2*t)}function U2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function WF(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=te.dur-u.bouT-te.ondeImplo,t=S5(e/te.vitIn),n=S5((u.bouT-(te.endWin-te.vitOut))/te.vitOut);return 1+(te.vit-1)*t*n}function lv(e,t){u.bouChocs.push({an:e,t:0,f:z(t,0,1)}),u.bouChocs.length>VF&&u.bouChocs.shift()}function HF(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=U2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=U2(e,i+l),h=U2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function B0(e,t,n,o,r,s,i){u.bouParts.length>=DC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function ff(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);B0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;B0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;B0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function P5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;B0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function YF(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=te.r*(1+Math.random()*.15);B0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function FC(){return te.dur-u.bouT}function $C(){const e=FC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function uv(){const e=FC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return te.penteMin+(te.penteMax-te.penteMin)*z(.5+.5*t,0,1)}function XF(){if(u.bouOnde>=0&&u.bouOnde<te.ondeImplo)return;const e=$C(),t=z((u.bouVit-1)/(te.vit-1),0,1),n=te.pluie*zF*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=uv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=DC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function KF(){const e=u.currentSpeed*u.slowMul,t=uv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function fv(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=te.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:te.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:RC})}}function ZF(){return u.bouTroph.filter(e=>!e.lache)}function dv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=RC}}function e$(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function t$(){const e=WF();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(YF(),XF()),KF(),e$();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<JF);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>te.ondeImplo+te.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>BC&&(u.bouPop=-1)}function n$(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const o$=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ql=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Ei(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const hv=e=>Math.max(0,Math.min(1,e)),B1=(e,t)=>(e%t+t)%t,F1=[228,233,246],r$=[174,185,224],s$=[185,166,204],Cs=375,i$=[.05,.15],ny={retard:30,duree:300},Xa={alea:tr(Ft.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function a$(e){return Ei((e-.3)/.6)}function pd(){return Xa.presence*Ft.charge}function c$(e,t){return e<0?0:e<t.monte?Ei((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function _h(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*c$(e.age-o.d,o));return n}function vm(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function T5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),vm(e)}function l$(e,t){const n=Cs*.27,o=Cs*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function u$(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Cs*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=l$(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Ft.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return vm(s)}function f$(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Cs*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return vm(o)}function d$(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Ft.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return vm({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Cs*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function h$(e,t,n,o=!1){const r=Xa;r.presence=a$(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<ny.retard+ny.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<Ft.lointains/3600*s){const d=f$(i,t,n);r.eclairs.push(a?T5(d):d)}if(!o&&r.calme>Ft.ecart&&l<Ft.eclairs/3600*s*s*1.6){const d=u$(i,t,f<Ft.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(T5(d));else{r.eclairs.push(d);const h=Math.round(Ft.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(d$(i,d,t))}}}function p$(){let e=0;for(const t of Xa.traits){const n=(t-ny.retard)/60;n>0&&(e+=.6*Ei(n/.8)*(1-Ei((n-1.5)/3.5)))}return Ft.pluie*(.8*Xa.presence+Math.min(1,e))}function m$(){return Xa.eclairs.length>0}function g$(e,t){const n=[];if(e<=0)return n;for(const o of Xa.eclairs){const r=_h(o)*Ft.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Ei(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function y$(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const pv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function b$(e){return 1-pv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Kc=3;function x$(e,t,n){const o=tr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Cs/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=hv(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=B1(h,r),x=B1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function O2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([x$(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return hv((l/i-.5)*2.4+.5)}}function v$(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Cs*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Ei(a)*Math.min(1,.45+.75*r),l=1-Ei((i-o)/120),f=Ei(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function M$(e){return{corps:O2(e.graine,e.periode,260,5),detail:O2(e.graine+7,e.periode,70,4),bord:O2(e.graine+13,e.periode,340,3)}}let nh=null,D5=!1;function w$(){if(nh||D5)return nh;const e=[];for(const t of pv){const n=Math.ceil(Cs*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Kc),r=Math.ceil(n/Kc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return D5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=M$(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=v$(t,f,h*Kc,d*Kc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return nh=e,nh}let Ec=null;function IC(e,t){if(Ec&&Ec.W===e&&Ec.H===t)return Ec;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Kc),a.height=Math.ceil(t/Kc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Ec={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Ec)}function _C(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function qC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let R5=[];function A$(e,t,n){const o=ql(n),r=R5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),OC(i,t.width,t.height,n),R5[e]={cle:o,toile:s},s):null}let B5=null,Uu=null,oh=0;const C$=.5/255;function oy(e,t,n,o,r,s){if(!o.length)return;const i=IC(t,n);if(i){if(B5!==o){B5=o,Uu=null,oh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?s$:r$;oh=Math.min(1,oh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Uu=_C(Uu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,ql(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Uu&&oh*s>=C$&&qC(e,i.c,t,n,Uu,s)}}function k$(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),UC(e,t,n,o,r,s,i,a)}function UC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-B1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function OC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=ql(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function L$(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=w$(),l=IC(t,n);if(!c||!l)return;const f=n/Cs,d=-(1-Xa.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,k=y.r*f;h=_C(h,{x0:M-k,y0:w-k,x1:M+k,y1:w+k});const E=p.createRadialGradient(M,w,0,M,w,k);for(let C=0;C<=6;C++)E.addColorStop(C/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-C/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,w-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),pv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=A$(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-B1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,UC(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),k$(l.bx,t,n,M.clair,x,M.haut*f,A,d);const k=l.bx;k.globalCompositeOperation="source-in",k.drawImage(l.a,0,0),OC(k,l.b.width,l.b.height,F1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&qC(e,l.d,t,n,h)}function E$(e){const t=_h(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*_h(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*_h(e,n=>!!n.premier)+3*t),avance:e.age<0?hv((e.age+5)/5):1}}const NC=[[9,.05],[4,.13],[1.5,.9]];function QC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of NC)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,ql(r,0)),d.addColorStop(1,ql(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let F5=new WeakMap;function $5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=NC[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),QC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function jC(e,t,n,o,r,s,i){const a=Math.min(1,Ft.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=E$(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?o$(F1,r,.25):F1;if(e.save(),e.translate(f.x-(s-f.defile0)*i$[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;QC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${ql(y)}|${b}|${g}`;let x=F5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:$5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:$5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},F5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,k]of[[x.branches,p],[x.tronc,h]])!w||k<.01||(e.globalAlpha=k,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const $1={actif:!1};function GC(){return $1.actif&&u.lives<=1}const Ou=.17,N2=.43,Vs=.83,F0=e=>Math.max(0,Math.min(1,e)),vt=e=>{const t=F0(e);return t*t*(3-2*t)},I5=e=>{const t=F0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function S$(e){const t=vt(e/Ou),n=F0((e-Ou)/(Vs-Ou)),o=.8*vt((e-Ou)/(N2-Ou))+.2*vt((e-Vs)/((1-Vs)*.7)),r=1-vt((e-Vs)/((1-Vs)*.6)),s=F0((e-N2)/(Vs-N2)),i=F0((e-Vs)/(1-Vs)),c=-.3*t*(1-I5(n*3))+3*Math.PI*I5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function mv(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function P$(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*vt(r);e.save(),e.strokeStyle=tt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=Cr,Uo=26,Xt=Uo,hs=j.detache+j.elan,Zc=j.hisse+j.coups*j.coup,Qi=Zc+j.pose,zC=Qi+j.formation,lr=zC+j.tient,VC=lr+j.retrait,yl=VC,ma=yl+j.fane,hi={mue:Qi,mueFin:zC,lache:lr,retraitFin:VC,vol:lr+j.reprise,feuille:ma,fin:ma+j.feuille},T$=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),xe=(e,t)=>e[t];function D$(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function JC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-vt((n-.5)/.5),u:n}}const R$=e=>vt((e-Qi)/j.efface);function B$(e){return e<lr||e>=hi.vol?0:-3*Math.sin(Math.PI*(e-lr)/j.reprise)}function _5(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Xt),qy:new Float32Array(Xt),qxAvant:new Float32Array(Xt),qyAvant:new Float32Array(Xt),nee:!1,chute:null,glisse:0}}function WC(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function F$(e,t,n,o){const{poids:r,bas0:s,haut:i}=WC(e.e,o),a=r/j.raideur,c=k=>{const E=T$[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=Zc){const k=t>=yl?i+j.descend*vt((t-yl)/j.fane):i;return{x:n/3,y:k,k:j.raideur,ecrase:0,effort:0}}const l=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-l*j.coup)/j.coup,d=c(l),h=c(l+1),p=k=>k>0&&k<j.coups?j.cede*e.e:0,m=d.y+p(l),g=j.creux*e.e,y=h.y-j.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=vt(f/.2),b=m+g*A,M=d.x,x=j.raideur*.85;else if(f<.74){const k=(f-.2)/.54;w=Math.sin(Math.PI*k),A=1-vt(k/.3);const E=vt(k);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=j.raideur*1.5}else b=y+(h.y+p(l+1)-y)*vt((f-.74)/.26),M=h.x,x=j.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function $$(e,t,n,o){const{L:r,poids:s}=WC(e.e,n),i=t>=j.accroche&&t<lr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<Qi){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(b*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function I$(e,t){return e<j.arret?t*vt((e-hs)/(j.arret-hs)):e<lr?t-7:Math.max(.01,(t-7)*(1-vt((e-lr)/j.retrait)))}function _$(e,t,n,o,r,s){if(t<j.accroche||t>=lr)return null;if(t<Qi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*vt((t-Qi)/j.formation)]}function q$(e,t,n,o,r,s){if(t<hs)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=j.queue*e.e,d=I$(t,f)/(Xt-1),h=_$(e,t,n,o,r,s);for(let p=1;p<Xt;p++){const m=(xe(i,p)-xe(c,p))*.985,g=(xe(a,p)-xe(l,p))*.985;c[p]=xe(i,p),l[p]=xe(a,p),i[p]=xe(i,p)+m,a[p]=xe(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Xt-7;g<Xt;g++){const y=(g-(Xt-8))/7;i[g]=xe(i,g)+z((p-xe(i,g))*.05,-3,3)*y,a[g]=xe(a,g)+z((m-xe(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Xt-1]=h[0],a[Xt-1]=h[1];else for(let p=1;p<Xt-1;p++)i[p]=xe(i,p)+(xe(i,p-1)+xe(i,p+1)-2*xe(i,p))*.3,a[p]=xe(a,p)+(xe(a,p-1)+xe(a,p+1)-2*xe(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Xt-1;m++){const g=xe(i,m+1)-xe(i,m),y=xe(a,m+1)-xe(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Xt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=xe(i,m)+g*w*M,a[m]=xe(a,m)+y*w*M,i[m+1]=xe(i,m+1)-g*w*x,a[m+1]=xe(a,m+1)-y*w*x}if(!(t<lr))for(let p=1;p<Xt;p++){const m=xe(i,p)-xe(i,p-1),g=xe(a,p)-xe(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=xe(i,p-1)+m/y*d,a[p]=xe(a,p-1)+g/y*d)}}function q5(e,t,n){const o=z((t-hs)/(j.arret-hs),0,1),r=n-j.tenue*e.e;return D$([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function HC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=xe(e.qx,Xt-1),e.by=xe(e.qy,Xt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<hs){const g=vt((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=q5(e,o,n),[b,M]=q5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+j.gonfle);e.largeur=x+(j.largeur-x)*vt((o-hs)/(j.arret-hs))}else if(o<ma){const g=F$(e,o,t,n);r=g.ecrase,s=g.effort,$$(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=JC(o-ma,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<lr,l=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=vt((o-yl)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=yl&&o<ma&&(e.largeur=j.largeur*(1-.12*f));const d=z((o-j.hisse)/(Zc-j.hisse),0,1)*j.coute;if(o<yl?e.terni=d:o<ma?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<ma){const g=-Math.atan2(xe(e.qx,4)-xe(e.qx,0),Math.max(1,xe(e.qy,4)-xe(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=Zc?vt((o-Zc)/(Qi-Zc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;q$(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=hs&&e.y>=j.largeur*.75&&(e.relais=o)}function U$(e,t,n){return e.t<Qi?[e.vuX,e.vuY]:[t/3,n/2+B$(e.t)]}const yt=Cr;function ry(e,t,n){return Math.max(t,Math.min(n,e))}function sy(e){const t=ry(e,0,1);return t*t*(3-2*t)}function U5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const O$=yt.dessous-yt.detache-yt.elan;function Q2(e,t,n,o){const r=ry((e-yt.elan)/O$,0,1),s=r*r,i=[0,-6*yt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=U5(i,a,c,l,s),[h,p]=U5(i,a,c,l,Math.max(0,s-.03)),m=ry(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+yt.gonfle+(o-1-yt.gonfle)*sy(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function N$(e,t,n,o){if(e<yt.elan){const m=sy(e/yt.elan),g=1+yt.gonfle*m;return{dx:0,dy:-6*yt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=yt.flanche-yt.detache;if(e<r)return Q2(e,t,n,o);const s=Q2(r,t,n,o),i=Q2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=yt.tombeDernier-yt.detache,l=Math.min(e,c)-r,f=sy(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+yt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=JC(e-c,yt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function Q$(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/yt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function j$(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=_5(u.width-30,-20,yt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+yt.sous-c,bas:i.bottom,porte:yt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=_5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Gc=null;function G$(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function YC(e){return e.dernier?N$(e.age,e.cx,e.cy,e.porte):Q$(e)}function XC(){const e=u.sauveur,t=e?YC(e):null;if(!e||!t){Gc?.remove(),Gc=null;return}Gc??=G$(),Gc.style.height=`${e.bas}px`;const n=Gc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function z$(){const e=u.sauveur;e&&(e.age++,YC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||HC(t,u.width,u.height),t.t>hi.feuille&&(t.glisse+=A1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=hi.fin&&(u.porteur=null)),(Gc||u.sauveur)&&XC()}function V$(){u.sauveur=null,u.porteur=null,XC()}const df=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],O5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function J$(e){let t=O5[0]?.parts??{};for(const n of O5)e>=n.a&&(t=n.parts);return t}function W$(e,t){const n=df.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of df){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function N5(e,t){const n=df.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of df){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const j2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",Q5=e=>e==="porte"||e==="serie";function Mm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function KC(e){return Math.max(0,e-Dt)/2}function H$(e,t){return Math.max(0,e)*ki*Gx.allure+KC(t)}function Y$(e,t){return Math.max(0,e-KC(t))/(ki*Gx.allure)}function X$(e){return e==="haut"?"bas":"haut"}function iy(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function K$(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<nt.apres||n)return!1;u.dernierFendu=!0;const o=$e()<.5?"haut":"bas",r=t===1?ro(nt.distMin,nt.distMax):ro(nt.foncerMin,nt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function Z$(e,t){if(e.x-t.dist<=u.birdX+Dt+nt.gardeFonce)return!1;const n=e.x-t.dist-nt.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??be;if(o.x<e.x&&o.x+r>n)return!1}return!0}function eI(e,t){const n=e.x+(e.w??be),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-nt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=Y$(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Dt-c*Mm())}return r}function j5(e,t){return t.sens===-1&&!Z$(e,t)&&(t.sens=1,t.dist=ro(nt.distMin,nt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,eI(e,t)),t.dist>=nt.reculMin)}function tI(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-iy(t.t/nt.recul))*t.dist}function G5(e){return e.x>u.birdX+Dt+nt.garde}function z5(){return!u.injecting&&u.tnPhase==="none"}function nI(e,t){const n=e.w??be,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<nt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:nt.eclatVie})}}function oI(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??be,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=X$(t.cote),t.etat="fini",nI(e,t.cote)}function rI(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??be,r=n.sens===-1?nt.declicFonce:nt.declic;if(t.x+o/2>u.width*r)continue;z5()&&G5(t)&&j5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<nt.presage)continue;z5()&&G5(t)&&j5(t,n)?oI(t,n,e):n.etat="fini"}else{const o=iy(n.t/nt.recul);n.t=Math.min(nt.recul,n.t+u.slowMul),t.x+=(iy(n.t/nt.recul)-o)*n.dist*(n.sens??1),n.t>=nt.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const ay=["dot","square","diamond","bar"];function ZC(e,t){const n=ay[$e()*ay.length|0];if(n==="bar"){const o=ro(22,50),r=ro(8,16);return $e()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function sI(e=!1){const t=8+Math.min(8,u.progress*.015)+$e()*12,n=22,o=ZC(n+$e()*(u.height-2*n),t);cI(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function iI(e,t){const{width:n,height:o}=u,r=Mm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??be)<=u.birdX-Dt)continue;const y=tI(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Dt))/r,c=s?Math.max(0,i+(s.w??be)-(u.birdX-Dt))/r:0,l=a-Math.max(Gx.reaction,c),f=s?s.cy??o/2:u.birdY,d=H$(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function cy(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function ek(e){return!e.dead&&!e.bouncy&&ay.includes(e.t)}function aI(e,t,n){const o=zg.garde;return n>e.x-o&&t<e.x+(e.w??be)+o}function cI(e,t){const[n,o,r,s]=Fa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!aI(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Dt,g+y/2+i+Dt])}const c=uf()<Jg.jusqua?lI():[];if(!a.length&&!c.length)return;const l=u.height,f=Jg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=cy(d,t,l-t,[...a,...h])??cy(d,t,l-t,a);p!==null&&(e.y=p)}function lI(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<Jg.voisins;t--){const n=u.obs[t];!n||!ek(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function ly(e,t){const[n,o]=iI(e,t),r=$e(),s=u.width,i=u.obs.filter(l=>{if(!ek(l))return!1;const[f,,d]=Fa(l);return d>s-zg.garde&&f<s+be+zg.garde}),a=i.map(l=>{const[,f,,d]=Fa(l);return[f-e-Dt,d+e+Dt]}),c=cy(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Fa(l);if(d<=c-e-Dt||f>=c+e+Dt)continue;const h=c-e-Dt-d,p=c+e+Dt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function uI(e=null){const t=z(u.currentGap+($e()-.5)*20,60,180),o=ly(t/2,t/2+8),r={t:"couloir",x:u.width,w:be,cy:o,gap:t},s=K$(r,e);return u.obs.push(r),s}function fI(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=ro(50,100),m=h/2+20,g=f===null?ly(h/2,m+o):z(f+($e()<.5?-1:1)*ro(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:be,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=mB,u.serieCD=gB;return}let r=130-Math.min(70,u.progress*.05)-$e()*55;r=z(r,40,130);const i=r/2+20,a=ly(r/2,i+o);u.obs.push({t:"gate",x:t,w:be,cy:a,gap:r,half:i,scored:!1,flash:0})}const tk=2;function nk(){const e=z(ok(40),50,110),t=Math.max(40,e-60);return ro(t,e)}function ok(e){return(u.width-(u.birdX+e))/Mm()-tk}function V5(e,t){return Math.max(1,Math.min(ro(45,90),rk(e,t)))}function rk(e,t){const n=Mm()+Math.max(0,-t);return(e-(u.birdX+40))/n-tk}function sk(e){const t=Math.max(1,rk(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function ik(e,t){const n=e+$e()*(u.height-2*e);return t?t.hauteur(n,e):n}function qh(e="simple",t){const{dirs:o}=R1("bomb");u.obs.push({t:"bomb",x:u.width,y:ik(22,t),life:0,fuse:t?t.meche():nk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Uh(e="simple",t){const{dirs:o}=R1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:ik(30,t),life:0,fuse:t?t.meche():nk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function J5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+$e()*(u.height-44),s:e?f5*dn.taille:f5,...e?{rare:!0,battu:0}:{}})}function dI(){const e=be+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const G2=.02,hI=.03*dn.part;function pI(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=uf()+yB),uf()<u.coeurApres}function mI(){Ki("decor");const e=$e(),t=pI();if(e<G2)return u.lives<vo&&!t?J5():u.lives===vo&&e<hI&&EC("coeurRare")?J5(!0):Y5(H5(e/G2));Y5(H5(ak(e,G2,1)))}function ak(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const W5=3;function H5(e){const t=J$(uf()),n=N5(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return j2(n)&&u.mursDus.length<W5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=Q5(n)&&!r(n)?n:null,l}const s=l=>j2(l)&&u.couloirCD>0||Q5(l)&&u.porteCD>0||r(l);if(!s(n))return n;j2(n)?u.mursDus.length<W5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of df)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=W$(n,t);return N5(ak(e,a,c),i)}function Y5(e){switch(e){case"flottant":case"retour":return sI(e==="retour");case"porte":case"serie":return fI(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=uI(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return qh("simple");case"gigogne":return qh("gigogne");case"muette":return qh("muette");case"carree":return Uh("simple");case"carreeGigogne":return Uh("gigogne");case"carreeMuette":return Uh("muette")}}function gI(e){const{tn:t}=u;if(!t)return;Ki("afflux");const n=26,o=n+$e()*(u.height-2*n),r=ZC(o,e*ro(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=($e()<.5?-1:1)*ro(.42,.84),c=Math.atan2(i,s)+a,l=ro(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function uy(e){return e.trem!==void 0}function gv(e,t=Vr){const n=uy(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function ck(e,t=Vr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Oh(e,t=Wa,n=Vr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(tt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function lk(e,t=Vr,n=Wa){for(const o of gv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const yI=Math.max(Vr.terniT,Rr.terniT);function bI(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<yI&&t.terni++}const xI=[1,1.5,2];let wm=1;function $ce(){return wm}function Ice(e){xI.includes(e)&&(wm=e)}function uk(e){return e*wm}function vI(e){return e/Math.sqrt(wm)}let fk=Qe.echos;function MI(){return fk}function _ce(e){fk=e}const wI={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let fy={...wI};function dk(){return fy}function qce(e){fy={...fy,...e}}const hk=4,bl=512,mo=96,pk=1.5,X5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],AI=7,CI=9.4,mk=.9,gk=1.6,K5=Math.PI*2,Am=wB;function kI(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function LI(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const EI=1+Am.irregulier*(mk+gk),Z5=new Map;function SI(e){let t=Z5.get(e);if(t)return t;t=new Float32Array(bl*mo);const n=X5.map(([s,i],a)=>({m:s,a:i,p:J(7,e,a,0)*K5,w:(J(7,e,a,1)-.5)*CI})),o=X5.reduce((s,[,i])=>s+i,0),r=Array.from({length:AI},(s,i)=>({th:J(7,e,10+i,0)*K5,l:.12+J(7,e,10+i,1)*.25,u0:J(7,e,10+i,2),ul:.25+J(7,e,10+i,3)*.4}));for(let s=0;s<bl;s++){const i=LI(s/bl*4);for(let a=0;a<mo;a++){const c=a/(mo-1)*pk;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*mo+a]=1+Am.irregulier*(mk*l/o+gk*f)}}return Z5.set(e,t),t}function PI(e,t,n,o){const r=SI(e),s=kI(t,n)/4*bl,i=Math.min(mo-1.001,Math.max(0,o/pk*(mo-1))),a=Math.floor(s)%bl,c=(a+1)%bl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*mo+l]+(r[c*mo+l]-r[a*mo+l])*f,p=r[a*mo+l+1]+(r[c*mo+l+1]-r[a*mo+l+1])*f;return h+(p-h)*d}function TI(e,t,n,o){return Math.min(1,yk(e,t,n,o))**(1/Am.lent)}function yk(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(PI(o,e,t,r/n)*n)}function DI(e,t){return Math.min(1,Math.max(0,e)/(EI*t))**(1/Am.lent)}const RI=32,hf=4,He=Math.round(Qe.de/q),BI=Math.round(Qe.fin/q)-He,pi=(()=>{const e=Qe.accelere,t=Math.max(q,e.fin-He*q),n=BI*q,o=Math.LN2/e.doublement,r=c=>Qe.elan.part*-Math.expm1(-c/Qe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*q);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function bk(e){const t=Math.min(1,Math.max(0,e));let n=0,o=pi.length-1;for(;o-n>1;){const i=n+o>>1;pi[i]<=t?n=i:o=i}const r=pi[n],s=pi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function FI(e){const t=e-He;if(t<=0)return 0;const n=pi.length-1;if(t>=n)return 1;const o=Math.floor(t);return pi[o]+(pi[o+1]-pi[o])*(t-o)}function xk(e){return He+Math.round(bk(e))}function $I(e){return He+Math.floor(bk(e)-1e-6)}function Fr(){return xk(1)}const vk=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Mk(e){return Qe.pas*e/375}function wk(e,t,n,o,r){const s=e>0&&e<n?(J(hf,e,t,0)-.5)*Qe.bouge*r:0,i=t>0&&t<o?(J(hf,e,t,1)-.5)*Qe.bouge*r:0;return[e*r+s,t*r+i]}function II(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Nu=new Map;function yv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Nu.get(o);if(r!==void 0)return r;let s=II(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,yk(l-n.x,f-n.y,s,hk))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Nu.size>=4&&Nu.delete(Nu.keys().next().value),Nu.set(o,s),s}function e4(e,t,n){const o=Math.min(1,e/Qe.elan.part),r=Qe.proche*e+(1-Qe.proche)*o*J(hf,t,n,2);return xk(r)}function bv(e){return Lt.point.coeur*e/re.ecranRef}function t4(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return TI(g*M,y*M,i,hk)}function*Ak(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Qe.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=t4(e,t,l,f,c,n,o,r);if(d>=Qe.morceaux){const h=e4(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,e4(t4(e,t,h,p,1,n,o,r),h,p),1)}}}function _I(e){for(;;){const t=e.next();if(t.done)return t.value}}const Qu=new Map,qI=4;function UI(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Qu.get(o);if(r)return r;const s=Mk(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=yv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=wk(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);_I(Ak({ny:a,sx:l,sy:f},i,n,c,bv(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Qu.size>=qI&&Qu.delete(Qu.keys().next().value),Qu.set(o,h),h}function OI(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function NI(e,t,n,o,r,s=!1){const i=UI(n,o,r),a=OI(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*QI(e,t,n,o,r,s=2e3){const i=Mk(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let C=0;C<=a;C++){C&&C%h===0&&(yield);for(let S=0;S<=c;S++){const[T,P]=wk(C,S,a,c,i);f[C*(c+1)+S]=T,d[C*(c+1)+S]=P}}const p=He,m=Fr()-p,g=yv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*Ak({ny:c,sx:f,sy:d},a,n,g,bv(t),(C,S,T,P)=>{y[C*c+S]=T,b[C*c+S]=P},Math.max(1,Math.floor(s/(Qe.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let C=0;C<l;C++){C&&C%s===0&&(yield);const S=Math.floor(C/c),T=C-S*c,P=S*(c+1)+T,R=(S+1)*(c+1)+T,F=(f[P]+f[R]+f[R+1]+f[P+1])/4;(d[P]+d[R]+d[R+1]+d[P+1])/4;const $=y[C];if(b[C]){const I=b[C]===1?x*Qe.envolFin:x;M[C]=J(hf,S,T,3)<I?1:0}T===c-1&&Math.abs(F-e/2)<RI+i&&(A=Math.max(A,$))}const w=new Int32Array(m+2);for(let C=0;C<l;C++)w[y[C]-p+1]++;for(let C=1;C<w.length;C++)w[C]+=w[C-1];const k=w.slice(0,m+1),E=new Uint32Array(l);for(let C=0;C<l;C++)E[k[y[C]-p]++]=C;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function Ck(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function jI(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function GI(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-He+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function zI(e,t){const n=Math.floor(t/e.ny);return Math.floor(J(hf,n,t-n*e.ny,4)*4294967296)}function VI(e){if(e<He)return 0;const t=Math.max(Qe.lisere.min/q,Qe.lisere.part*(Fr()-He));return vk((e-He)/t)}function kk(e){return e<He?0:vk((e-He)/(Qe.zephyr/q))}function JI(e,t){return t>=e.basFini}function WI(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;Ck(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const xl=(e,t,n)=>Math.max(t,Math.min(n,e)),ju=(e,t,n)=>e+(t-e)*n,I1=e=>{const t=xl(e,0,1);return t*t*(3-2*t)},_s=Math.round(re.montee/q),Lk=Math.round((re.montee+re.effondrement)/q);function HI(e){const t=1-re.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(re.accel*o)-1)/(Math.exp(re.accel)-1)}const n4=(()=>{const t=1-(1-(1-re.douceur))/2;return re.accel/(Math.expm1(re.accel)*t)})(),YI=Math.round(Qe.de/q)*q/re.montee,Ek=1.3;function Sk(e,t){const o=Ek*(1-t)/((1-YI)*re.montee)*Ka/Math.max(1e-6,e);return xl((o-n4)/(1-n4),0,1)}function Pk(e,t){return t*e+(1-t)*HI(e)}function XI(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;Pk(s,t)<e?n=s:o=s}return(n+o)/2}const Ka=re.effondrement+re.entree;function KI(){const e=re.seuil,t=re.ecranRef,n=md({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/re.rMontee),r=Math.log(e.r*n/re.rMontee)/o,s=re.montee+Ka,i=Sk(o,Lt.point.coeur/re.rMontee),a=Math.min(re.montee+XI(r,i)*Ka,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Pt=KI(),Jr=Math.round((re.montee+Ka)/q)+Pt.ajout;function At(e){const t=e*q;if(t<=Pt.a)return e;const n=t-Pt.a;if(n>=Pt.horloge)return e-Pt.ajout;const o=Pt.duree/Pt.horloge,r=Math.PI*n/Pt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Pt.a+Pt.duree*i/Math.PI)/q}const Sc={milieu:Pt.milieu,b:Pt.a+Pt.duree};function ZI(e){const t=At(e)*q-Pt.a;return t>0&&t<Pt.duree?Math.sin(Math.PI*t/Pt.duree)**2:0}const gc=Math.round((Pt.a+Pt.horloge/2)/q);function Tk(e){const t=At(e)*q;return 1-I1((t-(Pt.milieu-re.seuil.eteint))/re.seuil.eteint)}const dy=Math.round(Qe.de/q);function Dk(e){return I1((At(e)*q-re.montee)/Ka)}function e_(e){const t=At(e)*q;if(t<re.montee)return{phase:"montee",part:Math.max(0,t/re.montee)};const n=t-re.montee;if(n<re.effondrement)return{phase:"effondrement",part:n/re.effondrement};const o=n-re.effondrement;return o<re.entree?{phase:"entree",part:o/re.entree}:{phase:"tube",part:0}}function ur(e){const t=At(e)*q;return{montee:xl(t/re.montee,0,1),effondrement:xl((t-re.montee)/re.effondrement,0,1),entree:xl((t-re.montee-re.effondrement)/re.entree,0,1)}}function md(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function t_(e,t,n){const o=ur(e).montee,r=t.h/re.ecranRef,s=re.rMontee*r,i=md(t,n),a=ur(dy).montee;let c=e>=dy?ju(Lt.point.coeur*r,s,((o-a)/(1-a))**Ek):0;const l=xl((At(e)*q-re.montee)/Ka,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*Pk(l,Sk(g,Lt.point.coeur/re.rMontee)))}const f=I1(FI(e))**2,d=ju(t.x+t.w*re.x,t.x+t.w/2,f),h=ju(t.y+t.h*re.y,t.y+t.h/2,f),p=Fr()*q,m=I1((At(e)*q-p)/Math.max(q,re.montee+Ka-p));return{x:ju(d,n.x,m),y:ju(h,n.y,m),r:c}}const hy=Ue.cadre,n_=(e,t,n)=>Math.max(t,Math.min(n,e)),rh=(e,t,n)=>e+(t-e)*n,vl=He,Rk=Jr-Math.round(hy.avance/q),Bk=Jr-1,o_=1.5;function r_(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=n_(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:rh(d,p,y/g),y0:rh(h,m,y/g),x1:rh(d,p,(y+1)/g),y1:rh(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function s_(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function i_(e,t,n,o){return e.map((r,s)=>{const i=s_(r);return{...r,tb:Math.min(Bk,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:J(5,s,0,1)<Math.min(1,hy.envol*uk(hy.densite))}})}function a_(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(Bk,Math.max(i.tb,n))}})}function c_(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const ta=(e,t,n)=>Math.max(t,Math.min(n,e)),l_=(e,t,n)=>e+(t-e)*n,tn=e=>{const t=ta(e,0,1);return t*t*(3-2*t)};function u_(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const f_=u_(.2,.7,.3,1),Si=ve.monts,Wn=ve.zephyr,py=Si.traversee+Si.descente,xv=[0,1,2,3].map(e=>Si.debut+e*Si.ecart),my=Wn.naissanceDebut,gy=my+Wn.naissanceDuree,yy=gy+Wn.voyage,Fk=yy+Wn.deroule,Eu=Fk+Wn.plane,d_=ve.ciel.debut+ve.ciel.duree,Lr=Math.max(xv[3]+py+Si.sechage,ve.bandeau.debut+ve.bandeau.echelon+ve.bandeau.fondu,ve.cadre.debut+ve.cadre.fondu,Eu+.3,d_+ve.page.lavage+ve.page.retardVrai),h_=ta(ve.reserve.extinction,Eu,Lr-.3),$k={main:Eu},p_=Math.round(Lr*60);function _1(e,t){const n=ve.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=ta((e-n.debut)/n.duree,0,1),a=.7*i+.3*tn(i);return{y:r+(s-r)*a,e:a}}function m_(e,t){const n=ve.ciel;let o=n.debut,r=n.debut+n.duree;if(_1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;_1(i,t).y<e?o=i:r=i}return r}function vv(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const q1=Math.PI*2,g_=q1*vv(5,1,2,3),y_=q1*vv(5,4,5,6);function b_(e,t){return ve.ciel.ondulation*t*(1/3*Math.sin(q1*e/(60*t)+g_)+2/3*Math.sin(q1*e/(220*t)+y_))}function Ik(e){return tn((e-ve.ciel.debut)/ve.ciel.duree)}function _k(e){return 1-Ik(e)}function x_(e,t,n,o,r){const s=xv[e];if(t<s)return null;const i=(t-s-py)/Si.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=ta((t-s)/py,0,1),l=a*Si.traversee/Si.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:tn(i),seche:!0}}function v_(e,t){return ta((t-xv[e])/.5,0,1)}function o4(e,t,n,o){const r=m_(t,n)+(o?ve.page.retardVrai:0);return ta((e-r)/ve.page.lavage,0,1)}function by(e){return 1-tn((e-.15)/.4)}const M_=10.5;function w_(e){if(e>=Lr)return null;const t=h_,n=1-tn((e-t)/(.6*(Lr-t))),o=1-tn((e-(t+.3*(Lr-t)))/(.7*(Lr-t))),r=ve.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function A_(e,t,n,o,r=1){if(e<my)return null;const s=Wn.naissanceRayon/M_,i=w_(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Wn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<gy){const p=tn((e-my)/Wn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=tn(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Wn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<yy){const p=tn((e-gy)/Wn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:l_(s,1,p),peur:Wn.peur*(1-p),regard:f(g,y)}}if(e<Fk){const p=(e-yy)/Wn.deroule,m=tn(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Wn.souffle*r*Math.sin(Math.PI*ta(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Eu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function C_(e,t,n){const o=tn((e-.6)/.4);if(o<=0)return null;const r=1-tn((e-(Lr-.3))/.3),s=ve.reserve,i=e<Eu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=Lr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function k_(e,t,n,o=!1){const r=ve.bandeau;return o?n>=r.debut?1:0:f_((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function qk(e,t=!1){const n=ve.cadre;return t?e>=n.debut?1:0:tn((e-n.debut)/n.fondu)}function L_(e){return ta((e-Eu)/ve.stick,0,1)}function E_(e){return e<ve.rampe?0:tn((e-ve.rampe)/(Lr-ve.rampe))}function S_(e){return 1-tn((e-(Lr-ve.pluie))/ve.pluie)}function qs(e=u){return e.gcPhase!=="none"}function Ca(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function P_(e=u){return e.gcPhase==="montee"&&e.gcT>=dy||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Nr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function yr(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function xy(e=u){return e.gcPhase==="retour"&&yr(e)>=$k.main}const z2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pf(e){const t=ur(e),n=qe.zephyr,o=Math.max(z2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,z2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*z2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function T_(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return E_(yr(e));case"effondrement":return 1-ur(e.gcT).effondrement;default:return 0}}function ks(e=u){return e.gcPhase==="retour"?Ik(yr(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-Dk(e.gcT)}function D_(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=vl+Ue.relais;case"retour":return qk(yr(e),t)<1;default:return!0}}function Ul(e,t=u){return Ca(t)||qs(t)&&t.gcPremier.coupe[e]}function R_(e,t=u){const n=t.gcPremier.depart[e];if(!qs(t)||n<0)return null;const o=(t.gcT-n)*q/Ue.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Ol(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(We.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Cm(){return Math.min(u.width,u.height)}function en(){return Cm()*mn.coeur/zx}function B_(){return Cm()*.174}function Mv(){return Cm()*mn.portee/zx}function r4(){return Cm()*mn.rupture/zx}function F_(){return u.currentSpeed*(mn.vit/2.4)}function Nl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=z((e-t.x)/B_(),0,1);return n+(1-n)*o}function Ls(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function $_(e,t,n){CC(e,t,n)}function Uk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function vy(e,t){const n=e.w??be,o=dd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(Uk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Es(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function s4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??be)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Nl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Es(x)}function I_(e,t){const n=e.x+(e.w??be)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(s4(e,n,(i+a)/2,e.w??be,a-i,1)),l-c>3&&t.push(s4(e,n,(c+l)/2,e.w??be,l-c,-1))}function km(){const{braise:e}=u;e&&(Rr.tremble>0?e.trem=0:Ok())}function Ok(){const{braise:e}=u;if(!e)return;const t=Rr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Es({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Es({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}lk(e,t,Oi),u.braise=null}function __(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Es({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function yc(){const{relic:e}=u;e&&(Vr.tremble>0?e.trem=0:Nk())}function Nk(){const{relic:e}=u;if(!e)return;const t=Vr,n=e.s*.6-um/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Es({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Es({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}lk(e),u.relic=null}function q_(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!rv(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,yc(),km())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Fh),s=e+en()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=mn.fond*r*u.slowMul;u.birdX=Math.min(e-Te,u.birdX+a/l*f),u.birdY=z(u.birdY+c/l*f,pn+Te,t-pn-Te);const d=Math.min(1,u.tnWarn/Fh);u.tnScroll=1-(1-u5)*(1-(1-d)*(1-d)),u.tnWarn>=Fh&&(u.tn={x:e+en()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=F_()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=z(o,-.5,mn.chase)*u.slowMul,n.y=z(n.y,en(),t-en()),n.ring+=.05*u.slowMul,n.x<-en()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/KR)),u.tnScroll=1-(1-u5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",ud(u,"tn"))}function U_(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Mv()),c=Math.max(0,mn.force-mn.fond),l=(mn.fond+c*Math.pow(a,mn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=z(u.birdX,Te,n-Te),u.birdY=z(u.birdY,pn+Te,o-pn-Te),i<en()?u.invulnTimer>0||$1.actif?(u.birdX=z(u.birdX-r/i*(en()+6),Te,n-Te),u.birdY=z(u.birdY-s/i*(en()+6),pn+Te,o-pn-Te),!1):(e(),!0):!1}function i4(e,t,n){CC(e,t,n)}function O_(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Nr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Fa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Nr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of dd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(i4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&sk(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(i4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Fa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function N_(){const{tn:e}=u;if(!e)return;const t=Mv()*1.1,n=en(),o=[];for(const r of u.obs){if(r.dead||Ls(r))continue;const s=e.x-iv(r),i=e.y-av(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){a4(r)&&(vy(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*mn.frag*.06*u.slowMul,(a<r4()||r.fat>=1||a4(r))&&(vy(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){__(r,o),r.dead=!0;continue}}}else $_(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<r4()){I_(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function a4(e){const t=e.w??be;return e.x+t>u.width||e.x<u.birdX+l5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=l5.pas)}function Q_(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(gI(en()),u.tnAffluxT=XR):u.tnAffluxT=0}const sh=()=>{},bc={onDeath:sh,onLaunch:sh,onRelicCaptured:sh,onStake:sh};function Qk(e){Object.assign(bc,e)}const jk={relics:!1};function $0(e){return`Niveau ${e}`}const Gk=[1,1.5,2,2.5,3];function mf(e){return Gk[e-1]??1}function Ql(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const j_=120,zk=j_+350,G_=600,z_=1e3,V_=zk+G_+z_,ih=new WeakMap;function J_(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function W_(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&ih.set(e,(ih.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=$0(t),o.append(r),o.setAttribute("aria-label",n?`${$0(t)} réussi`:$0(t)),!(e instanceof HTMLElement))return;const s=e,i=ih.get(s)??0,a=()=>ih.get(s)===i&&s.isConnected;J_(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},zk)})}function H_(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Us(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function xc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&W_(o,K.active?K.level:null,t)}let My=-1,U1=-1,gf=-1,wy=null,el=vo;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let Mo=null;const Za=()=>D("taw")?.querySelector(".g-head h2")??null;function $r(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function Y_(){My=-1,U1=-1,gf=-1,wy=null,el=vo,Av()}function Lm(){const e=Math.floor(u.score);e!==My&&(My=e,$r("tawScore",e));const t=Math.floor(u.souffle);t!==U1&&(U1=t,$r("tawSouffle",t));const n=u.avale.rougit>0;n!==wy&&(wy=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==gf&&(gf=o,ji())}function ji(){const e=Math.max(0,u.lives);e>vo&&(el=sv),Us("tawLives",e,el,el-vo),wv(),el>vo&&e<=vo&&eq()}function wv(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function Vk(){const e=Za();if(!e)return[];if(Mo===null){Mo=e.textContent??"",e.setAttribute("aria-label",Mo),ae(e);for(const t of Mo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Ay(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),wv();return;case"lettre":{Se.lettres.add(e.rang),Vk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&$r(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,Za()?.classList.add("parti");return}}function Jk(){return[...Mo??Za()?.textContent??""].length}function X_(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function K_(){return Se.coeurs}function gd(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function yd(e){if(e.sorte==="lettre"){const t=Za();if(!t||e.rang<0)return null;if(Mo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function Z_(e,t=!0){if(!Se.coeurs.delete(e)||(gf=Math.max(0,u.lives),ji(),!t))return;const n=gd(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function c4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function Wk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function Av(){if(!Wk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&wv(),Mo!==null){const n=Za();n&&(n.textContent=Mo,n.removeAttribute("aria-label")),Mo=null}for(const n of t){const o=D(n);o&&$r(n,o.textContent??"")}for(const n of Se.cases)c4(D(n));Se.cases.clear(),Se.nom&&c4(Za()),Se.nom=!1}const V2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let J2=!1;function Hk(e){if(e===null){if(!J2)return;J2=!1;for(const s of V2)D(s)?.style.removeProperty("opacity");const r=Za();r&&Mo!==null&&!Wk()&&(r.textContent=Mo,r.removeAttribute("aria-label"),Mo=null);return}J2=!0;const t=Vk(),n=t.length+V2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),V2.forEach((r,s)=>o(D(r),t.length+s))}function eq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{el=vo,ji()},{once:!0}))}function tq(){gf=Math.max(0,u.lives),ji();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>vo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function c0(e){U1=e,$r("tawSouffle",e)}function nq(){const e=D("tawSouffle");e&&(Va(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function bd(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Va(t,"bump"))}function Yk(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||Ca(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Ul("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Ul("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const oq=60;function rq(){const e=pd(),t=BS(eu(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:Zy(t,FS),gris:Zy(t,Qz),nuit:t.nuit,teinte:$S(t.nuit)}}let yf=1;function Os(){return yf}function Cv(e,t=1){const n=e.canvas;yf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-yf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let l4=-1;function sq(e=document.documentElement){const t=rq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*oq),r=t.nuit>0;if(o===l4&&r===e.classList.contains("nuit"))return;if(l4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);yf=1;return}const s=eu(Q.heure,{trou:0,defi:Q.etats.defi},0,pd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),yf=Number((t.teinte*100).toFixed(1))/100}const O1=new Map;function kv(e,t=Os()){const n=Math.min(1,V8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=O1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,O1.set(o,r)),r}function Em(e,t=Os()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function An(e,t=Os()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=O1.get(n);return o||(o=`#${Em([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,O1.set(n,o)),o}function Lv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Ul("bleue")}function Ev(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Ul("rouge")}function N1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function ah(e,t){return e+Math.random()*(t-e)}function iq(e){if(e<0||e>=lt.duree)return 0;if(e<lt.montee)return e/lt.montee;const t=(e-lt.montee)/(lt.duree-lt.montee);return 1-t*t*(3-2*t)}function aq(e){const t=Math.round(ah(lt.vieMin,lt.vieMax)),n=ah(lt.elanMin,lt.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:ah(-.15,.15),vie:t,vieMax:t,r:ah(lt.rMin,lt.rMax),cote:e}}function Ml(e){if(e<0)return 0;const t=Math.min(1,e/lt.course);return(1-Math.cos(Math.PI*t))/2}function u4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=lt.course&&(r=-1,o=0)):o>=0&&(o++,n=iq(o),o>=lt.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-lt.tombe)),{presence:n,t:o,pret:t,c:r}}function f4(e,t){if(!(t<0||t>=lt.emission))for(let n=0;n<lt.debit;n++)u.nueeGrains.push(aq(e))}function cq(){const e=Lu(),t=u4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Lv()||N1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=u4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Ev()||N1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,f4("bleue",u.nueeBleueT),f4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=lt.frein,s.vy=Math.max(-.35,Math.min(lt.erranceMax,s.vy+(Math.random()-.5)*lt.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const d4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],lq={bleue:d4(Ni),rouge:d4(Cu)};function ga(e,t=1){const[n,o,r]=Em(lq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Cy=et.coudeTrait,Gu=Cy*.9;function W2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function h4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(ec(e,t+(n-t)*i/s,o));return r}function uq(e,t,n){const o=Sv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(W2(e,h4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ga(t.cote),Cy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));W2(e,h4(t,t.sBas,i,o),ga(t.cote),Cy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=tl(t,i,n),l=tl(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?ec(t,t.sBas,o):[a.x,a.y],h=l?ec(t,t.sHaut,o):[f.x,f.y];let p=ga(t.cote),m=Gu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ga(t.cote,1-.75*Math.min(1,g)),m=Gu+(.5-Gu)*Math.min(1,g)}else{const g=nL(t,i,n);g>0&&(p=ga(t.cote,1-.5*g),m=Gu+(.6-Gu)*g)}W2(e,[d,h],p,m)}}function fq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)uq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ga(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ga(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function ct(e,t){return e+Math.random()*(t-e)}const ot={w:et.ref,bord:0,r:et.coudeR,cote:et.coudeCote,rb:et.coinBas,bas:et.basLong};function dq(e){Object.assign(ot,e)}function xd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function Xk(e=ot){const t=xd(e);return t.total>0?t.droit/t.total:1}function hq(e=ot){const t=xd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function pq(e,t=ot){const n=xd(t),o=n.droit+n.arc+n.cote*et.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function $a(e,t,n=ot){const o=xd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function mq(e,t){return $a(e,Ml(t)).x/ot.w}function gq(e,t){return $a(e,Ml(t)).y}function Sm(e){u.filetGrains.length<et.max&&u.filetGrains.push(e)}function yq(e,t){const n=mq(e,t),o=gq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<et.traineeDebit;s++){const i=Math.round(ct(22,46));Sm({cote:e,u:n,y:o+ct(-1,1),vx:r*ct(0,.35),vy:ct(-.25,.45),vie:i,vieMax:i,r:ct(.6,1.5)})}}function bq(e){const t=$a(e,1),n=t.x/ot.w,o=e==="bleue"?1:-1;for(let r=0;r<et.bris;r++){const s=Math.round(ct(20,40));Sm({cote:e,u:n,y:t.y,vx:o*ct(.2,1.4),vy:ct(-.8,1.4),vie:s,vieMax:s,r:ct(.8,1.8)})}}function xq(e){if(Mq(e),Math.random()>et.fumee)return;const t=Math.round(ct(50,95)),n=ct(.01,.49);Sm({cote:e,u:e==="bleue"?n:1-n,y:ct(-1,1),vx:ct(-.12,.12),vy:ct(-.22,.22),vie:t,vieMax:t,r:ct(.6,1.7)})}function vq(e,t){const n=ot.bord+t;return{u:(e==="bleue"?n:ot.w-n)/ot.w,y:ot.r+Math.random()*ot.cote}}function Mq(e){if(ot.cote<=0||Math.random()>et.fumeeCote)return;const t=Math.random()<.5,n=vq(e,t?-ct(1,3):ct(1,4)),o=Math.round(ct(50,95)),r=e==="bleue"?1:-1;Sm({cote:e,u:n.u,y:n.y,vx:r*(t?-ct(.02,.1):ct(.05,.3)),vy:ct(-.15,.15),vie:o,vieMax:o,r:ct(.6,1.7),pale:t?1:et.dedans})}function wq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Ml(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-et.coudeTombe),r.a===0&&(r.e=0))}function Aq(e){if(u.injecting)return null;const t=R_(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function Cq(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(wq(n,o,r,Aq(n)),e)continue;o>0&&yq(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&bq(n),r&&o<0&&xq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/et.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const p4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),kq={bleue:p4(Ni),rouge:p4(Cu)};function ka(e,t){const[n,o,r]=Em(kq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let m4=null,Kk=0,ss=null,Q1=!1;function Lq(){if(!ss)return null;const e=ss.y0-ss.oy;return{yF:e,r:ot.r,haut:e+ot.r,bas:e+ot.r+ot.cote,xG:ot.bord-ss.ox,xD:ot.w-ot.bord-ss.ox}}let ch=null;function Eq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;Kk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(ss={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return dq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(et.basLong,(t/2-m-f)/2))}),d}function Sq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=Eq(e,t,n);if(e!==m4&&(m4=e,ch=e.getContext("2d"),Q1=!1),!ch)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Q1=!1),ch.setTransform(r,0,0,r,0,0),{c:ch,w:t,h:n,y0:o}}function g4(e,t,n,o){const r=$a(t,Ml(n)),s=r.x,i=o+r.y,a=Ml(n),c=Ml(Math.max(0,n-et.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=$a(t,c+(a-c)*y/l),M=$a(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=ka(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Qr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ka(t,1)),h.addColorStop(.45,ka(t,.55)),h.addColorStop(1,ka(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function j1(e){const t=u.coudes[e];return t.a>0&&t.e>Xk()}function Pq(){return!j1("bleue")&&!j1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function y4(e,t,n){const o=u.coudes[t],r=Xk();if(!j1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=hq(),c=xd(ot),l=(c.droit+c.arc+c.cote*et.fonduDepuis)/c.total,f=(A,w,k)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/k)),C=[];for(let S=0;S<=E;S++){const T=$a(t,A+(w-A)*S/E);C.push({x:T.x,y:n+T.y})}return C},d=A=>{e.beginPath(),A.forEach((w,k)=>k===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Qr(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=et.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ka(t,s),e.lineWidth=et.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),k=1-pq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*k),e.lineWidth=et.coudeGomme,d(E),e.stroke(),e.strokeStyle=ka(t,s*k),e.lineWidth=et.coudeTrait,d(E),e.stroke()}}function b4(e,t){if(!e)return;const n=j1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(ot.bord+ot.r-Kk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function x4(){const e=Sq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");b4(s,"bleue"),b4(i,"rouge");const a=Pq()||Ca();if(!(a&&!Q1)&&(t.clearRect(0,0,n,o),Q1=!a,!a)){y4(t,"bleue",r),y4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*et.grainAlpha*(c.pale??1);t.fillStyle=ka(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&g4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&g4(t,"rouge",u.nueeRougeC,r),ss&&fq(t,ss.ox,ss.oy),Cv(t)}}function Tq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function ky(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[k,E]=vd(M,x,A,w,s,i),C=Math.hypot(k-s,E-i);C<c&&(c=C,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const k=e[A],E=x[x.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&x.push(k),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Pm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Ly(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function bf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function vd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function H2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Dq=[];function Zk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Dq}function I0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function Rq(e,t,n){const o=e/2,r=t/2;let s=t*Zt.hauteur/2,i=s*Zt.rapport;i>e*Zt.largeur/2&&(i=e*Zt.largeur/2,s=i/Zt.rapport);const a=[];for(let p=2;p<=Zt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Zt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Bq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function Fq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function v4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const M4=(e,t)=>(e+1048576)*2097152+(t+1048576);function $q(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function Iq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Zt.desordre)*t,i+(y+.5+(n()-.5)*Zt.desordre)*t])}const d=Zt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[C,S]of f)y=Math.min(y,Math.floor(C/d)),b=Math.min(b,Math.floor(S/d)),M=Math.max(M,Math.floor(C/d)),x=Math.max(x,Math.floor(S/d));const A=M-y+1,w=x-b+1,k=Array.from({length:A*w},()=>[]);f.forEach(([C,S],T)=>{k[(Math.floor(S/d)-b)*A+Math.floor(C/d)-y].push(T)});const E=[];return f.map((C,S)=>{let T=[[r,i],[s,i],[s,a],[r,a]],P=[-1,-1,-1,-1];const R=Math.floor(C[0]/d),F=Math.floor(C[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const U=R+I-y,O=F+B-b;if(U<0||O<0||U>=A||O>=w)continue;const V=k[O*A+U];for(const W of V){const X=f[W];W!==S&&Math.abs(X[0]-C[0])<=d&&Math.abs(X[1]-C[1])<=d&&E.push(W)}}E.sort((I,B)=>I-B);let $=v4(T,C);for(const I of E){const B=f[I];if(T.length<3||Math.hypot(B[0]-C[0],B[1]-C[1])<1e-6)continue;const U=B[0]-C[0],O=B[1]-C[1];U*U+O*O>4*$*(1+1e-9)+1e-6||([T,P]=Fq(T,P,C,B,I),$=v4(T,C))}return{x:C[0],y:C[1],poly:T,nb:P}})};let p=h();for(let y=0;y<Zt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?$q(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let k=-1;k<=1;k++){const E=m.get(M4(M+w,x+k));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(M4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function _q(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function eL(e,t){return Math.max(Zt.passage*e,2*t+1+2*Zt.ploieMin)}const tL=e=>e/2-1,lh=3;function w4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function qq(e,t,n,o,r,s,i,a=Zt.voronoi){const c=Rq(e,t,r),l=o==="voronoi"?Iq(c,n*a,r):Bq(c,e,t,n),f=l.map(G=>G.poly.length>=3&&c.dedans(G.x,G.y)),d=eL(o==="voronoi"?n*a:n,s),h=(G,N)=>{const Y=l[G],ee=Y.nb[N];return ee>=0&&!!f[ee]&&_q(Y,N)>=d},p=(G,N)=>{const Y=l[G].nb[N];return Y<0||!f[Y]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((G,N)=>{if(!f[N]||m[N]>=0)return;const Y=g.length;let ee=0;m[N]=Y;for(const se=[N];se.length;ee++){const ge=se.pop();l[ge].nb.forEach((Me,Oe)=>{h(ge,Oe)&&m[Me]<0&&(m[Me]=Y,se.push(Me))})}g.push(ee)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],k=0;if(l.forEach((G,N)=>{if(!f[N]||m[N]!==y)return;const Y=G.poly.length,ee=se=>{const[ge,Me]=G.poly[se],[Oe,Ct]=G.poly[(se+1)%Y];return p(N,se)&&Me-Ct>=Math.abs(Oe-ge)&&Me>Ct};for(let se=0;se<Y;se++){if(!ee(se)||ee((se-1+Y)%Y))continue;let ge=se;for(;ee((ge+1)%Y)&&(ge+1)%Y!==se;)ge=(ge+1)%Y;const Me=G.poly[se],Oe=G.poly[(ge+1)%Y],Ct=Me[1]-Oe[1],ke=tL(n);if(ke<i+2||Ct<2*ke+2||Math.abs(Oe[0]-Me[0])>.6*Ct)continue;const Ie=Math.min(Math.max(G.y,Oe[1]+ke+1),Me[1]-ke-1),Le=(Me[0]+Oe[0])/2+Math.abs(Ie-t/2)*3;if(Le>=A)continue;const pt=br=>[Me[0]+(Oe[0]-Me[0])*(Me[1]-br)/Ct,br],uo=pt(Ie-ke),Gn=pt(Ie+ke),on=Math.max(uo[0],Gn[0])+ke+1;P(G.poly,on,uo[1],Gn[1])&&T(N,se,ge,Math.min(uo[0],Gn[0])-.5,Ie-ke-lh,Ie+ke+lh)&&(A=Le,b=N,M=se,x=ge,w=[uo,Gn],k=on)}}),b<0)return null;{const G=l[b],N=G.poly.length;if(x!==M){const Y=[];for(let ge=0;ge<N;ge++)(M<=x?ge>M&&ge<=x:ge>M||ge<=x)||Y.push(ge);const ee=Y.map(ge=>G.poly[ge]),se=Y.map(ge=>ge===M?-1:G.nb[ge]);M=Y.indexOf(M),G.poly=ee,G.nb=se}}const E=new Uint8Array(l.length);E[b]=1;for(const G=[b];G.length;){const N=G.pop();l[N].nb.forEach((ee,se)=>{h(N,se)&&!E[ee]&&(E[ee]=1,G.push(ee))})}l.forEach((G,N)=>{E[N]||(f[N]=!1)});const C=new Int32Array(l.length).fill(-1),S=[];l.forEach((G,N)=>{f[N]&&(C[N]=S.length,S.push({x:G.x,y:G.y,poly:G.poly,nb:[]}))});function T(G,N,Y,ee,se,ge){for(let Me=0;Me<l.length;Me++){if(!f[Me]||m[Me]!==y)continue;const Oe=l[Me],Ct=Oe.poly.length;for(let ke=0;ke<Ct;ke++)if(!h(Me,ke)&&!(Me===G&&(N<=Y?ke>=N&&ke<=Y:ke>=N||ke<=Y))&&w4(Oe.poly[ke],Oe.poly[(ke+1)%Ct],ee,se,ge))return!1}return!0}function P(G,N,Y,ee){return[Y+s,(Y+ee)/2,ee-s].every(se=>bf(G,N,se)&&Oq(G,N,se)>=s)}const R=[];l.forEach((G,N)=>{if(!f[N])return;const Y=C[N];S[Y].nb=G.nb.map((ee,se)=>h(N,se)?C[ee]:(ee>=0&&f[ee]&&ee>N&&R.push({base:[G.poly[se],G.poly[(se+1)%G.poly.length]],cases:[Y,C[ee]]}),-1))});const F=[],$=l[b],I=$.poly[M],B=$.poly[(M+1)%$.poly.length];l.forEach((G,N)=>{f[N]&&G.poly.forEach((Y,ee)=>{!p(N,ee)||N===b&&ee===M||F.push({a:Y,b:G.poly[(ee+1)%G.poly.length],i:C[N],pris:!1})})});const U=(G,N)=>Math.abs(G[0]-N[0])<.01&&Math.abs(G[1]-N[1])<.01,O=[I,B];let V=B,W=[B[0]-I[0],B[1]-I[1]];for(let G=0;G<=F.length&&!U(V,I);G++){let N=null,Y=1/0;for(const ee of F){if(ee.pris||!U(ee.a,V))continue;const se=[ee.b[0]-ee.a[0],ee.b[1]-ee.a[1]],ge=Math.atan2(W[0]*se[1]-W[1]*se[0],W[0]*se[0]+W[1]*se[1]);ge<Y&&(Y=ge,N=ee)}if(!N)return null;N.pris=!0,O.push(N.b),V=N.b,W=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!U(V,I))return null;O[O.length-1]=I;for(const G of F)G.pris||R.push({base:[G.a,G.b],cases:[G.i,G.i]});const{haut:X,bas:oe}=ky(O,w),le=[X,oe].map(G=>{const[N,Y,ee]=G,se=Math.hypot(Y[0]-N[0],Y[1]-N[1])<Zt.recolle,[ge,Me]=se?[Y,ee]:[N,Y];return Me&&Me[0]-ge[0]<-.5*Math.abs(Me[1]-ge[1])?null:ge});if(!le[0]||!le[1]||(w=[le[0],le[1]],!P($.poly,k,w[0][1],w[1][1])))return null;{const G=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-lh,Y=w[1][1]+lh;for(let ee=1;ee<O.length;ee++)if(w4(O[ee-1],O[ee],G,N,Y))return null}return{cases:S,cote:n,entree:C[b],contour:Nq(O,r),bouche:w,xEntree:k,fixes:R,grille:null,creusage:{suite:Zt.suite,porte:Zt.porte}}}function Uq(e,t,n,o,r,s){const i=n,a=tL(n);if(a<r+2)return null;const c=eL(n,o),l=Math.min(t*ia.hauteur/2,e*ia.largeur/2),f=Math.max(2,Math.floor(l/i-ia.coeur)),d=B=>(ia.coeur+B-1)*i,h=[1,ia.premier];for(let B=2;B<=f;B++){const U=h[B-1],O=2*Math.PI*(d(B)+i/2)/U,V=2*d(B)*Math.sin(Math.PI/(2*U));h.push(O>ia.dedouble*i&&V>=c?U*2:U)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,U)=>{const O=h[B];return p[B]+(U%O+O)%O},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=B=>A+(B%m+m)%m*x,k=(B,U)=>{const O=w(U);return[b+B*Math.cos(O),M+B*Math.sin(O)]},E=(B,U)=>[b+B*Math.cos(U),M+B*Math.sin(U)],C=(B,U,O)=>{const V=Math.max(2,Math.ceil((O-U)*x*B/4)),W=w(U),X=[k(B,U)];for(let oe=1;oe<V;oe++)X.push(E(B,W+(O-U)*x*oe/V));return X.push(k(B,O)),X},S=d(f+1),T=Math.asin(a/S),P=E(S,Math.PI-T),R=E(S,Math.PI+T),F=()=>{const B=Math.max(1,Math.ceil((x/2-T)*S/4)),U=w(0),O=w(1),V=[k(S,0)];for(let W=1;W<B;W++)V.push(E(S,U+(Math.PI-T-U)*W/B));V.push(P,R);for(let W=1;W<B;W++)V.push(E(S,Math.PI+T+(O-Math.PI-T)*W/B));return V.push(k(S,1)),V},$=[];{const B=d(1),U=y(1),O=Array.from({length:ia.premier},(V,W)=>C(B,W*U,(W+1)*U));$.push({x:b,y:M,poly:O.map(V=>V[0]),nb:O.map((V,W)=>g(1,W)),arcs:O,fin:O.flatMap(V=>V.slice(0,-1))})}for(let B=1;B<=f;B++){const U=h[B],O=y(B),V=d(B),W=d(B+1);for(let X=0;X<U;X++){const oe=X*O,le=oe+O,G=[],N=[],Y=[];if(B===f){const Oe=B===f&&X===0?F():C(W,oe,le);G.push(Oe[0]),N.push(-1),Y.push(Oe)}else{const Oe=h[B+1]/U,Ct=y(B+1);for(let ke=0;ke<Oe;ke++){const Ie=C(W,oe+ke*Ct,oe+(ke+1)*Ct);G.push(Ie[0]),N.push(g(B+1,X*Oe+ke)),Y.push(Ie)}}G.push(k(W,le)),N.push(g(B,X+1)),Y.push(null),G.push(k(V,le)),N.push(B===1?0:g(B-1,Math.floor(X*h[B-1]/U))),Y.push(C(V,oe,le).reverse()),G.push(k(V,oe)),N.push(g(B,X-1)),Y.push(null);const ee=[];G.forEach((Oe,Ct)=>{const ke=Y[Ct];ke?ee.push(...ke.slice(0,-1)):ee.push(Oe)});const se=w(oe)+O*x/2,[ge,Me]=E((V+W)/2,se);$.push({x:ge,y:Me,poly:G,nb:N,arcs:Y,fin:ee})}}const I=[];for(let B=0;B<m;B++){const U=$[g(f,B)].arcs?.[0];I.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:I,bouche:[R,P],xEntree:Math.max(R[0],P[0])+a+1,fixes:[],grille:null}}function Oq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=vd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function Nq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Qq(){const e=Lq();if(e)return e;const t=u.width,n=u.height,o=et.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Je,xD:t+Je}}let G1=0;const Ey=(e,t,n)=>e+(t-e)*n,jq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},Mt=(e,t)=>e+Math.random()*(t-e),ye=(e,t)=>e.pts[t],jl=e=>e.cote==="bleue"?-1:1;function Gq(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function zq(e){let t=Gl(e);const n=Dv(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Rv(t,n),o++;return Math.max(1,o)}function Sv(e){if(e.cote==="bleue")return e.bord0+u.dlXG+Je;const t=u.dlLab,n=u.width+Je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function ec(e,t,n){if(t<e.arc){const o=-Math.PI/2+jl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function tl(e,t,n){const o=ye(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Vq(e,t){return jq(e.necrose,e.cede,t)}function nL(e,t,n){return t>=Ee.jonction||n>=e.cede?0:Vq(e,n)*(1-t/Ee.jonction*.6)}function Jq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=u.dlFilD,l=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Ee.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=ec(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(Mt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ye(f,g-1).coupe=0),p=g-1}}return f}function Wq(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=zq(e),u.dlRetrait={bleue:!1,rouge:!1},G1=u.dlS,Z())return;const t=Qq();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(Jq(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function Hq(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Tm(e){u.dlGrains.length<Ee.grains&&u.dlGrains.push(e)}function A4(e,t,n){Tm({k:"fibre",cote:e.cote,x:t-jl(e),y:n,vx:-jl(e)*Mt(15,65)/60,vy:Mt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function oL(e,t,n,o,r){const s=Math.round(Mt(30,42));Tm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:Mt(.6,1.3)})}function Sy(e,t,n,o){Tm({k:"cendre",cote:e.cote,x:t,y:n,vx:Mt(o?-30:-18,o?30:18)/60,vy:(Mt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:Mt(.45,1)})}function Yq(e,t,n,o){const r=Math.round(Mt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;Tm({k:"cendre",cote:e.cote,x:t,y:n,vx:Mt(-6,6)/60,vy:(Mt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:Mt(.5,1.1),tient:r,suit:o})}function Py(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)rL(e,r,s,t);e.cote==="rouge"&&(ye(e,e.iM).coupe=Math.min(ye(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ye(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ye(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?jl(e):-jl(e);s.px=s.x-a*Ee.fouet*i*n}}function rL(e,t,n,o){if(ye(e,t).chute===1/0){for(let r=t;r<=n;r++)ye(e,r).chute=o;for(let r=t;r<n;r++)ye(e,r).mort=o+Mt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ye(e,e.iM).coupe=Math.min(ye(e,e.iM).coupe,o))}}function Xq(e,t,n){const o=u.height,r=u.dlS,s=Sv(e),i=t.xPente-Ad(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Ey(Md(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Ey(wd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ye(e,h).s&&rL(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ye(e,e.iM).s,Py(e,n))}function Kq(e,t){for(let s=0;s<=e.fin;s++)ye(e,s).chute=Math.min(ye(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(Mt(3,e.fin-3));ye(e,i).coupe=Math.min(ye(e,i).coupe,t+Math.round(Mt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ye(e,s).mort=t+Ey(Ee.defaitMin,Ee.defaitMax,z(i,0,1))*Mt(.85,1)}}function Zq(e,t){const n=u.dlS,o=u.dlXG,r=u.width+Je,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Ad(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Md,wd]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function eU(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function tU(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=G1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+Je;for(let f=3;c&&f<=e.fin;f++){const d=ye(e,f);if(d.x<l&&bf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Zq(t,c))for(let p=3;p<=e.fin;p++){const m=ye(e,p),g=n[p];if(eU([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ye(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ye(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ye(e,f),h=ye(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Yq(e,y+Mt(-1.2,1.2),b+Mt(-1.2,1.2),a):Sy(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ye(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=Mt(10,50)/60;oL(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function nU(e,t,n){const o=e.pts.length-1,r=jl(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(tl(e,d,t))continue;const h=ye(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,k]=h.ph;g+=Ee.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Ee.tordY*Math.sin(9.1*l+k)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ye(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ye(e,h);if(p.coupe<=t)continue;const m=ye(e,h+1),g=c*(1+.9*nL(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ye(e,h);tl(e,h,t)?[p.x,p.y]=ec(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(tl(e,f,t)||ye(e,f-1).coupe<=t||ye(e,f).coupe<=t)continue;const d=ye(e,f-1),h=ye(e,f),p=ye(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ye(e,f);tl(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ye(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function oU(e,t,n){const o=Sv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Gq(t/Math.max(1,Ee.decolle*u.dlFilD)),e.sHaut>=e.long&&Py(e,t)):n?Xq(e,n,t):Py(e,t),e.lache<0)){const[s,i]=ec(e,e.sHaut,o);if(e.sHaut>0&&A4(e,s,i),e.sBas<e.long){const[a,c]=ec(e,e.sBas,o);A4(e,a,c)}}t>=e.cede&&ye(e,0).chute===1/0&&Kq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(nU(e,t,o),e.cote==="rouge"&&n&&tU(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ye(e,Math.floor(Math.random()*Ee.jonction));oL(e,s.x,s.y,Mt(-18,18)/60,Mt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ye(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ye(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Sy(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Sy(e,c,l,!0)}}function rU(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ye(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function sU(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)oU(r,e,t);u.dlFils=u.dlFils.filter(r=>!rU(r,e));const n=u.dlS-G1;G1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Dm=6,sL=Math.PI/6,C4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Nh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function k4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function L4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function iL(e,t,n,o,r){const s=k4(e,t,n),i=k4(e,t,o),a=L4(e,t,n),c=L4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Pv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const iU=Math.PI/9;function z1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Pv(e[a-n],e[a],e[a+n]),s>iU))break}return r}function E4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Pv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Nh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(z1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(z1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...iL(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function S4(e,t,n=Dm){const o=Nh(e),r=Nh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,z1(a,c,-1,l),z1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Nh(a),h=iL(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const P4=()=>!1;function aU(e,t=Dm,n=!1,o=sL,r=P4,s=P4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!C4(c,a))&&i.push(a)}if(n){for(;i.length>2&&C4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return E4([d,...h,d],t,o,r,s)}return i.length<3?i:E4(i,t,o,r,s)}const cU=.12,T4=.14;function D4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function aL(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function lU(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function uU(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=lU(aL(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-T4,Math.min(T4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*cU}}}const Je=.75,fr=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function tc(){return ie.boule+.75}function fU(e){return Math.max(0,(e-2*tc()-1)/2)}function dU(e,t,n){let o=Math.max(5,Math.floor(t*ie.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ie.largeur,r*ie.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-ie.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Je,xPente:Math.min(l-n,Math.max(n,e*ie.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function R4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=I0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-ie.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ie.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const hU=["rectangle","grille","voronoi","rond"];function pU(e,t=$e){const n=hU.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*mU(e,t,n,o,r){if(o==="rond"){const i=Uq(e,t,n,tc(),Te,r);if(i)return{plan:R4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=qq(e,t,n,o,r,tc(),Te);if(a)return{plan:R4(e,t,a),forme:a};yield}const s=dU(e,t,n);return{plan:s,forme:Tq(s)}}let cL=null;function Uce(e){cL=e}function Md(e,t,n){return n>=e.xBouche?null:lL(e,n,t/2-e.demi,e.milieu-e.g)}function wd(e,t,n){return n>=e.xBouche?null:lL(e,n,t/2+e.demi,e.milieu+e.g)}function Ad(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function lL(e,t,n,o){const r=Ad(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const wl=e=>1<<e;function Tv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function B4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Tv(e,s))e.ouvert[s]&wl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function nc(e,t){const n=e.cases[t];return[n.x,n.y]}function gU(e,t){return Tv(e,t).filter(([,n])=>e.ouvert[t]&wl(n)).length}function yU(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const C=t()<o?f.length-1:Math.floor(t()*f.length),S=f[C],T=Tv(e,S).filter(([F])=>!l[F]);if(!T.length){f.splice(C,1);continue}const[P,R]=T[Math.floor(t()*T.length)];c[S]=c[S]|wl(R),c[P]=c[P]|wl(s[P].nb.indexOf(S)),l[P]=1,f.push(P)}const d=B4({cases:s,ouvert:c},i),h=Array.from({length:a},(C,S)=>S).filter(C=>C!==i&&gU({cases:s,ouvert:c},C)===1).sort((C,S)=>d[S]-d[C]),p=h[Math.floor(h.length*r)]??a-1,m=B4({cases:s,ouvert:c},p),g=Ly(e.contour.map(C=>C.base),e.contour.map(C=>C.rebours)),[y,b,M,x]=I0(g),A={x0:y,y0:b,x1:M,y1:x},w=ky(g,e.bouche);let k=e.cote;s.forEach((C,S)=>{C.poly.forEach((T,P)=>{if(!(c[S]&wl(P)))return;const R=C.poly[(P+1)%C.poly.length];k=Math.min(k,Math.hypot(R[0]-T[0],R[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:fU(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:H2(s.map(C=>I0(C.fin??C.poly)),A,e.cote,0),seauxMurs:H2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=MU(E,e.fixes,t),E.joints=bU(E.murs,g),e.grille||(E.contour=vU(e.contour,E.joints),E.enroule=ky(Ly(E.contour.map(C=>C.base),E.contour.map(C=>C.rebours)),e.bouche)),E.seauxMurs=H2(E.murs.map(C=>I0(C.base)),A,e.cote,2*tc()+E.ploie),E}function bU(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=vd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function xU(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function uL(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function vU(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function MU(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=nc(e,e.entree),[d,h]=nc(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[C,S]=E[0],[T,P]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(C-d,S-h)<=Math.hypot(T-d,P-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&wl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function oc(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=S=>{const T=Math.pow(Math.sin(Math.PI*S),1.3),P=Math.sin(Math.PI*S+o*.03+t*6);return r*n*T*(.8*x+.2*P)},w=[];if(e.length===2){for(let S=0;S<=s;S++){const T=S/s,P=A(T);w.push([i+f*T+p*P,a+d*T+m*P])}return w}const k=[0];for(let S=1;S<e.length;S++){const[T,P]=e[S-1],[R,F]=e[S];k.push(k[S-1]+Math.hypot(R-T,F-P))}const E=k[k.length-1];let C=1;for(let S=0;S<=s;S++){const T=S/s,P=T*E;for(;C<e.length-1&&k[C]<P;)C++;const[R,F]=e[C-1],[$,I]=e[C],B=Math.hypot($-R,I-F)||1,U=S===s?1:(P-k[C-1])/B,O=A(T);w.push([R+($-R)*U-(I-F)/B*O,F+(I-F)*U+($-R)/B*O])}return w}function Cd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(z((e-ie.mouDebut)/(1-ie.mouDebut),0,1),1.2)}function fL(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function F4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=fL(e,t,s,i,a,c);l&&o(l)}}function dL(e){return Math.ceil(Pm(e)/4)}function wU(e,t,n,o,r){const s=tc(),i=e.ploie,a=Zk(e.seauxMurs,t.x,t.y);for(const c of e.contour)F4(t,s,oc(c.base,c.graine,n,o,i,dL(c.base)),r);for(const c of a){const l=e.murs[c];F4(t,s,oc(l.base,l.graine,n,o,i),r)}AU(e,t,s)}function AU(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=vd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=bf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function CU(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ie.elan)*(1-ie.frottement),i.vy=(i.vy+o*ie.elan)*(1-ie.frottement);const a=Math.hypot(i.vx,i.vy);a>ie.vMax&&(i.vx*=ie.vMax/a,i.vy*=ie.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,wU(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+ie.rebond)*d*l,i.vy-=(1+ie.rebond)*d*f)});return i}function Ia(e){return e.cote*.42}function kU(e,t,n){const[o,r]=nc(e,e.sortie);return Math.hypot(t-o,n-r)<Ia(e)}function V1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>oc(l.base,l.graine,t,n,o,dL(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(uL(e,g[0],g[1])||Pv(p[p.length-2],g,m[1])<=sL)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=S4(s[f],s[l]);continue}const[y,b]=S4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function hL(e,t,n){return Ly(V1(e,t,n),e.contour.map(o=>o.rebours))}function pL(e,t,n){const o=ie.sortie,r=Ia(e);if(n<o.effaceFin){const[a,c]=nc(e,e.sortie),l=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*fr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Rm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return LU(h)}function LU(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function EU(e,t,n){return t+n>=e.xGoulot}function SU(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return fr(Math.min(1,e/ie.paniqueMonte))}return 0}function PU(e){return e.xEntree-tc()+.5}function mL(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Md(e,t,f+m),y=wd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[l,p]}function Dv(e,t){const n=e/(ie.arriveeMax-ie.freinage/2);return Math.max(.5,t,n)}function Rv(e,t){const n=Math.max(.5,t),o=n*ie.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function kd(e){const t=1-u.dlS/Gl(e);return z((t-.45)/.5,0,1)}function gL(e,t){return fr((e-.1-.6*t)/.3)}function TU(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,vn=null,yc(),km()}let vn=null;function DU(){const e=u.width,t=u.height;if(vn&&(vn.W!==e||vn.H!==t)&&(vn=null),!vn){const n=x1("formeDedale"),o=cL??pU(u.dlForme,n),r=x1("dedale");vn={W:e,H:t,forme:o,rng:r,essais:mU(e,t,yL(ie.cases),o,r),trace:null}}if(!vn.trace){const n=vn.essais.next();return n.done&&(vn.trace=n.value),!1}return!0}function yL(e){return e[Math.min(u.dlCompte,e.length-1)]}function RU(){const e=DU(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<ie.blanc||!e||!vn?.trace)return;const{plan:o,forme:r}=vn.trace;u.dlForme=vn.forme,u.dlPlan=o,u.dlLab=yU(r,vn.rng),vn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Gl(o),u.dlXG=-Je,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(yL(ie.chrono)*60),u.dlChrono=u.dlChronoMax,Wq(o)}function Gl(e){return u.width+Je-e.xPente+Ad(e)+10}function Ld(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,Hq(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,ud(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=Q8,u.invulnTimer=90)}function BU(e){(u.dlBoule>0||FU(u.dlS,Dv(Gl(e),u.currentSpeed))<=ie.mue+ie.roulade||EU(e,u.birdX-u.dlS,Te))&&bL()}function FU(e,t){let n=0;for(;e>0&&n<1e4;)e=Rv(e,t),n++;return n}function bL(){const e=u.dlBoule+1/ie.mue;u.dlBoule=e>1-1e-9?1:e}function $U(){return Te+(tc()-Te)*u.dlBoule}function IU(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Md(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:wd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function _U(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ie.elan)*(1-ie.frottement),c.vy=(c.vy+i*ie.elan)*(1-ie.frottement);const l=Math.hypot(c.vx,c.vy);l>ie.vMax&&(c.vx*=ie.vMax/l,c.vy*=ie.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ie.rebond)*p*d,c.vy-=(1+ie.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of IU(e,t,n,o,c.x,a)){const w=fL(c,a,b,M,x,A);w&&f(w)}const[h,p]=mL(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function qU(e,t,n,o){const r=u.birdX,s=u.birdY;BU(e);const i=$U();if(u.dlBoule>0){const a=o>1?1/o:1,c=_U(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Rm(u.dlRot,c.x-r,c.y-s,ie.boule);return}if(o>.001){const a=ki*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=mL(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function UU(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!rv(u)&&(u.dlTimer--,u.dlTimer<=0&&TU());return}if(u.dlPeurT++,u.dlPhase==="calme"){RU();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Ld(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Rv(u.dlS,Dv(Gl(o),u.currentSpeed));const i=1-u.dlS/Gl(o);u.dlXG=-Je+(PU(o)+Je)*i,qU(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/ie.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){bL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=CU(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Cd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Rm(u.dlRot,l.x-a,l.y-c,ie.boule),kU(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*ie.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=nc(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-fr((s/ie.porte-.05)/.4),s>=ie.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,jU(r));return}if(u.dlPhase==="teleporte"){GU(r,s);return}OU(s)}function OU(e){const t=Cr;if(e===t.detache&&(GC()||(u.lives--,u.lives>0&&u.coups++),j$(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Bv(e),e>=t.finPartie&&(u.lives=0,ji(),Ld(!1),bc.onDeath());return}e>=t.detache&&!Z()&&u.porteur?NU(e):QU(e)}function NU(e){const t=Cr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)HC(n,o,r);if(e<t.accroche){Bv(e);return}const[s,i]=U$(n,o,r);e>t.accroche&&(u.dlRot=Rm(u.dlRot,s-u.birdX,i-u.birdY,ie.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+ie.boule*3?0:1,e>=hi.mue&&(u.dlBoule=Math.max(0,1-(e-hi.mue)/t.formation)),e>=hi.mueFin&&(u.lookX=0,u.lookY=-1),e>=hi.vol&&Ld(!0)}function QU(e){const t=Cr.repli;if(e<t.remonte){Bv(e);return}u.dlEchelle=1,ym(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Ld(!0)}function Bv(e){e<=ie.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+ie.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function jU(e){const t=Cd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...V1(e,t,n).map((r,s)=>D4(r,e.contour[s].chute)),...e.murs.map(r=>D4(oc(r.base,r.graine,t,n,o,10),r.graine))]}function GU(e,t){const n=ie.sortie,o=pL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Je+.5}:null;for(const a of u.dlDebris)uU(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Ia(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Rm(u.dlRot,c-u.birdX,0,ie.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Ld(!0)}const Bm=-1,xL=-2,$4=new WeakMap;function Gi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function zU(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const uh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function VU(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=vd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function JU(e,t){const n=t[0],o=t[t.length-1],r=zU(t);for(const a of Zk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(uh(l,n)&&uh(f,o)||uh(l,o)&&uh(f,n))return a}let s=xL,i=.05;return e.contour.forEach((a,c)=>{const l=VU(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function WU(e,t){const n=Pm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function vL(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Gi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function ML(e,t,n,o){const r=vL(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function wL(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function AL(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function I4(e,t,n){const o=Gi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const HU=.7;function _4(e,t,n){const o=Gi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>HU*Math.abs(i-r)}function Ed(e){const t=$4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Pm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Bm:JU(e,Gi(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=I0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=ML(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:WU(Gi(l,h[1].k),1.5),yc:h[1].y})}),$4.set(e,a),a}function Sd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-ie.effondre):0}function q4(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return kd(e)>0;case"jeu":case"porte":return!0;case"effondre":return Sd()===0;default:return!1}}function Fm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return fr(kd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-fr(Sd()/(kn.retombee*60));default:return 0}}function YU(){const e=u.dlLab,t=Fm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Ed(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||bf(l,f-n,d)||bf(l,f-n,d-h))}}const fh=0,Ty=1,l0=2,Al=3,vr=kn.gouttes*2,XU=169,U4=1.2,KU=.035;function CL(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const kL=(()=>{const e=CL(53);return Array.from({length:vr},()=>({l:4+e()*5,v:e()}))})();function ZU(){return{lab:null,alea:CL(4321),x:new Float32Array(vr),y:new Float32Array(vr),al:new Float32Array(vr),mode:new Uint8Array(vr).fill(Al),dir:new Int8Array(vr),cible:new Float32Array(vr),ici:new Int16Array(vr),bord:new Int16Array(vr)}}function LL(e){return Math.min(vr,Math.round(kn.gouttes*e.cases.length/XU))}function EL(e,t,n,o){return oc(e.base,e.graine,t,n,o,e.n)}function SL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=EL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:wL(h,t)}function PL(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(I4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Bm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return I4(f,p,d)?{i:l,k:p,passe:!0}:null}function eO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(_4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=PL(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(_4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Bm)return{d:b,ligne:Gi(A,x.k)};if(w===xL)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=tO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const O4=1.5;function tO(e,t){const[n,o]=AL(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-O4){a=d;continue}a=f===h?l:l+(d-l)*(i-O4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function N4(e){e.lab=null,e.mode.fill(Al),e.al.fill(0)}function nO(e){const t=u.dlLab;if(!t){e.lab&&N4(e);return}e.lab!==t&&(N4(e),e.lab=t);const n=Fm(),o=Sd()>0,r=Ed(t),{cases:s}=t,i=LL(t),a=Cd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>SL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+kL[p].v*.8)*kn.chute;if(m===Al){if(n<=0||o||e.alea()>KU)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),k=x+w+e.alea()*(A-2*w),E=vL(s[M],k)[0];if(!E)continue;const C=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(C>=0?h(C,k,E.y):E.y)+2,e.mode[p]=fh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Al:fh;continue}if(m===fh){const M=e.x[p];let x=e.y[p]+y;const A=ML(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=l0;else{const w=r.bords[b]?.[A.k];if(w>=0){const k=h(w,M,A.y)-U4;if(x>=k){x=k;const E=eO(t,r,b,A.k,e.alea);E?(e.mode[p]=Ty,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=l0}}else x>=A.y&&(w===Bm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=l0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Ty){const M=e.dir[p],x=e.x[p]+M*kn.glisse;let A=b,w=e.bord[p],k=!1;for(let E=0;E<32;E++){const[C,S]=AL(Gi(s[A],w));if(M<0?x>=C:x<S)break;const T=PL(t,r,A,w,M);if(!T){k=!0;break}A=T.i,w=T.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,k)e.mode[p]=l0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,wL(Gi(s[A],w),x))-U4);const C=e.cible[p];(M>0?x>=C:x<=C)&&(e.mode[p]=fh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Al)}}}function oO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?kd(e):1,s:t?u.dlS:0,tau:Sd(),mol:Cd(),q:u.dlJeuT,reduit:Z()}}const Q4=14;function rO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Pm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function sO(e,t){const n=Ed(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:gL(t.f,a.rang);d>.001&&i.push(rO(a.base,d));continue}const c=EL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=Q4*(1-Math.exp(-l/Q4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const TL=5;function iO(e,t,n,o){const r=Ed(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:SL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+kn.respire*.35*Math.sin(n*.021+i*1.7),p=kn.brumeHaut*e.cote*h*(1-o/TL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function aO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[hL(e,t.mol,t.q)]}const Sn=16,Y2=8,X2=4;let Zr=null;function cO(e,t){if(!Zr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Zr={c:n,x:o}}return(Zr.c.width!==e||Zr.c.height!==t)&&(Zr.c.width=e,Zr.c.height=t),Zr.x}function zu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function lO(e,t){const n=u.dlLab,o=u.dlPlan,r=Fm();if(!n||!o||r<=.001)return;const s=Ed(n),i=oO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?hL(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:aO(n,i))zu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?fr(c/(kn.retombee*60)):0,M=l?1:1+(kn.resserre-1)*(1-r),x=kn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/kn.flou,k=Math.ceil((h+2*Sn)*w),E=Math.ceil((p+2*Sn)*w),C=cO(k,E);if(!C||!Zr)return;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.globalAlpha=1,C.clearRect(0,0,k,E),C.setTransform(w,0,0,w,(Sn-f)*w,(Sn-d)*w);const S=s.droit||c>0?null:y??n.tour;S&&(C.save(),zu(C,[S]),C.clip()),C.strokeStyle="#000",C.fillStyle="#000",C.lineCap="butt",C.lineJoin="round";const{couches:T,debout:P}=sO(n,i);for(let F=0;F<Y2;F++){const $=(F+1)*x/Y2;C.globalAlpha=.04+.42*(1-F/Y2),C.lineWidth=$,zu(C,T,0,$/2),C.stroke()}for(let F=0;F<X2;F++){const $=(F+1)*x*.5/X2;C.globalAlpha=(.06+.5*(1-F/X2))*kn.debout,C.lineWidth=$,zu(C,P,-$/2,0),C.stroke()}for(let F=0;F<TL;F++)C.globalAlpha=kn.brume*.24*(a?r:1),zu(C,iO(n,i,t.image,F)),C.fill();S&&C.restore();const R=C.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,$)=>R.addColorStop($/Math.max(1,t.teintes.length-1),F)),C.globalCompositeOperation="source-in",C.globalAlpha=1,C.fillStyle=R,C.fillRect(f-Sn,d-Sn,h+2*Sn,p+2*Sn),e.globalAlpha=A,e.drawImage(Zr.c,0,0,(h+2*Sn)*w,(p+2*Sn)*w,m+f-Sn+i.s,g+d-Sn,h+2*Sn,p+2*Sn),e.globalAlpha=1}function uO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Sd()>0?1:Fm();if(a<=0)return;const c=LL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Al||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=kL[p].l;e.moveTo(g,y),t.mode[p]===Ty?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===l0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(kn.encreGouttes*a*d/f),e.stroke())}}const K2=2026,fO=7e3,dO=2200,dh=1500,j4=10,Cl=.4,hO=2,pO=8e6;function mO(e,t,n){return n*Cl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function gO(e,t,n){const o=e*2*t*(1+2*Cl),r=Math.min(hO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(pO/o)):r}function*yO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Cl),i=gO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=tr(K2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Fe.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const k of[0,-s,s])if(!(k&&(M+k+x<=0||M+k-x>=s)))for(const E of[-r,0,r]){const C=c.createRadialGradient(b+E,M+k,0,b+E,M+k,x);C.addColorStop(0,`rgba(${A},${w})`),C.addColorStop(1,`rgba(${A},0)`),c.fillStyle=C,c.fillRect(b+E-x,M+k-x,2*x,2*x)}},h=b=>mO(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Fe.nebuleuses[0]:Fe.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Fe.lueurs[0]:Fe.lueurs[1],.07),b%j4===j4-1&&(yield)}for(let b=0;b<fO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Fe.etoiles[0]:Fe.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%dh===dh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,Fe.poussiere,.5)}yield;for(let b=0;b<dO;b++){c.fillStyle=`rgba(${Fe.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%dh===dh-1&&(yield)}const p=r*.3,m=n*Cl+n*.22,g=n*.07;bO(c,r,s,{x:p,y:m,r:g},tr(K2+1)),yield,xO(c,p,m,g,i,tr(K2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Cl,densite:i}:null}function bO(e,t,n,o,r){const s=Fe.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?Fe.etoiles[0]:Fe.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function xO(e,t,n,o,r,s){const i=Fe.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Fe.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Fe.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,k]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-k)*o,(w-k)*o,2*k*o,2*k*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(w)*k*o,C=Math.sin(w)*k*o,S=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,C,S,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,S*.35),h.beginPath(),h.arc(E,C,S*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,C,S*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const es=Fe.filantes;function DL(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/es.periode),r=Math.max(0,es.periode-es.duree),s=o*es.periode+J(8,o,0,0)*r,i=(e-s)/es.duree;if(i<0||i>1)return null;const a=J(8,o,1,0)<.5?-1:1,c=.25+J(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=es.course*t,h=a>0?t*(.08+J(8,o,3,0)*.55):t*(.37+J(8,o,3,0)*.55),p=n*(.06+J(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=es.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function vO(e,t,n,o,r,s){const i=DL(t,r,s);if(!i||i.eclat<=.01)return;const a=Fe.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=es.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=es.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const Dy=375,MO=(e,t,n)=>e+(t-e)*n,wO=(e,t)=>(e%t+t)%t,J1=4;function RL(){return{debut:He,fin:Fr()}}const AO=Array.from({length:J1},RL);function Fv(e){return AO[e]??RL()}function CO(e,t){const{debut:n,fin:o}=Fv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function kO(e,t){return t>=Fv(e).fin}function BL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function LO(e,t,n,o,r){return r.vit[e]*(n.d0+BL(o,t))/n.s0}function EO(e,t,n){const o=e.cretes[t],r=wO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return MO(o[s],o[s+1],r-s)}function SO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function jn(e){const t=e.y+e.h*_.horizon,n=e.y+e.h*_.bas,o=_.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-_.boule),zb:o}}function Pi(e,t){const n=(t-e.za)/_.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function $m(e,t){const n=_.longueur,o=Math.floor((e+_.proche)/n-1)+1,r=Math.ceil((e+_.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+_.profondeur,f=yC({avance:e}),d=Yg(c,f),h=k1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-_.entree,g=M=>Eo.courbe*(Yg(c,m(M))-d),y=M=>Eo.courbe*(k1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(_.proche,l),d=Math.min(_.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/_.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function xf(e,t){const n=yC(e),o=-(Yg(e.table,n)/(Math.PI/2)*t.w*Eo.glisse),r=k1(e.table,n)/(Math.PI/4)*t.h*Eo.leve*Eo.glisse,s=Cl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Im(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=mF(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*_.boule/s}}function PO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Nt=(e,t)=>`rgba(${e.join(",")},${t})`,G4=4,z4=.03,Vu=3,TO=.012,u0=(e,t)=>(e%t+t)%t,Ss=10.5,$v=.4,FL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Iv=FL(H),ya=FL(We),DO=Iv.map((e,t)=>Math.round(e+(ya[t]-e)*.42)),RO=Iv.map((e,t)=>Math.round(e+(ya[t]-e)*.21));function _m(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-cn.ecrase,1+cn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Nt(DO,.85*cn.volume)),l.addColorStop(.45,Nt(RO,.5*cn.volume)),l.addColorStop(1,Nt(Iv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?SB(r.balle,r.w,q*cn.flou*y):r.balle,M=cn.couture.force*(y?.4:1)/(f>1?1.25:1);TB(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=cn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Nt(ya,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Nt(_.sombre,0)),l.addColorStop(1,Nt(_.sombre,.85*cn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Nt(_.lumiere,.55*cn.verre)),l.addColorStop(1,Nt(_.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Nt(ya,.35*cn.reflet)),l.addColorStop(1,Nt(ya,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Nt(ya,.9*cn.reflet)),l.addColorStop(1,Nt(ya,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=$v,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function BO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=dm(e.roulis),s=gC(e)%1*_.longueur/e.vitesse,i=Math.max(0,1-9*s),a=cn.cahots*t*Math.sin(Math.PI*i),c=cn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function FO(e,t,n){return new DOMMatrix().translateSelf(t.x+u0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Ry(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:Yx(t.sortie,r).verre,a=pm(t),c=s?[...s.lignes]:Array.from({length:_.paroi.lignes.n},(I,B)=>RB(t.eclat,t.sortie,B,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map(I=>I/l),h=d.every(I=>I===d[0]),p=t,m=jn(n),{cx:g,cy:y,f:b}=m,M=_.cases,x=_.longueur,A=Math.PI*2/M,w=o?.rogne??n,k=_.paroi,E=k.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const C=(I,B,U,O=1)=>g+b*(O*Math.cos(I)+U)/B,S=(I,B,U,O=1)=>y-b*(O*Math.sin(I)+U)/B,T=[],P=$m(p.avance,p);for(const I of P){const{k:B,z0:U,z1:O,fondu:V}=I;if(o&&b/O>o.rayonMax)continue;const[W,X]=Pi(I,U),[oe,le]=Pi(I,O),G=Br(p,B),N=Br(p,B-1),Y=Ie=>!!G&&G.trous[u0(Ie,M)]===1,ee=Ie=>!!N&&N.trous[u0(Ie,M)]===1,se=Math.pow(Math.max(0,1-U/_.loin),E.fuite)*V;for(const Ie of h?[-1]:d.map((Le,pt)=>pt)){const Le=d[Math.max(0,Ie)];if(se*Le<=.01)continue;const pt=Gn=>{e.beginPath();for(let on=0;on<E.n;on++){if(Ie>=0&&on!==Ie)continue;const br=p.tour+(on+.5)*Math.PI*2/E.n+Gn;Y(Math.floor(u0(br-p.tour,Math.PI*2)/A))||(e.moveTo(C(br,U,W),S(br,U,X)),e.lineTo(C(br,O,oe),S(br,O,le)))}},uo=Math.max(E.fine,Math.min(E.epaisse,E.largeur/U));pt(0),e.lineWidth=uo,e.strokeStyle=Nt(_.clair,E.force*se*Le),e.stroke(),pt(E.filet.ecart),e.lineWidth=Math.max(E.fine*.7,uo*E.filet.largeur),e.strokeStyle=Nt(_.clair,E.filet.force*se*Le),e.stroke()}const ge=B*x-p.avance,Me=(U+O)/2;if(G?.givre&&ge>_.proche&&Me<_.givre){const Ie=Math.min(1,(_.givre-Me)/2)*V*f,Le=1/ge,pt=1/(ge+x),uo=(I.xb-I.xa)/x,Gn=(I.yb-I.ya)/x,on=I.xa-uo*I.za,br=I.ya-Gn*I.za,J3=(rn,Iu)=>g+b*uo+b*(Math.cos(rn*A+p.tour)+on)*(Le+(pt-Le)*Iu),W3=(rn,Iu)=>y-b*Gn-b*(Math.sin(rn*A+p.tour)+br)*(Le+(pt-Le)*Iu),{cristaux:Wr}=G.givre;e.beginPath();for(let rn=0;rn+3<Wr.length;rn+=4)e.moveTo(J3(Wr[rn],Wr[rn+1]),W3(Wr[rn],Wr[rn+1])),e.lineTo(J3(Wr[rn+2],Wr[rn+3]),W3(Wr[rn+2],Wr[rn+3]));if(e.lineWidth=.8,e.strokeStyle=Nt(_.cristal,_.cristalForce*Ie),e.stroke(),Me>.5){const[rn,Iu]=Pi(I,Me);for(let Kd=0;Kd<M;Kd++)Y(Kd)&&T.push([B,Kd,Me,rn,Iu])}}const Oe=u0(B,k.joint)===0&&(s?s.joint(B):sC(p.eclat,p.jointsAvant,B,I.za,r)==="la"),Ct=Ie=>{e.beginPath();for(let Le=0;Le<M;Le++){const pt=Le*A+p.tour;!Ie&&Y(Le)!==Y(Le-1)&&(e.moveTo(C(pt,U,W),S(pt,U,X)),e.lineTo(C(pt,O,oe),S(pt,O,le))),(Ie?!(Y(Le)&&ee(Le)):Y(Le)!==ee(Le))&&(e.moveTo(C(pt,U,W),S(pt,U,X)),e.lineTo(C(pt+A,U,W),S(pt+A,U,X)))}},ke=Math.max(.3,Math.min(2.4,1.4/U));for(const Ie of Oe?[!1,!0]:[!1]){const Le=Ie?k.jointForce:1;Ct(Ie),e.lineWidth=(Ie?ke*.6:ke)+1.4,e.strokeStyle=Nt(_.clair,_.lisere*Le*V*f),e.stroke(),e.lineWidth=Ie?ke*.6:ke,e.strokeStyle=Nt(_.sombre,.95*Le*V*f),e.stroke()}}if(T.length&&!Z()){const I=p.age*q,B=Array.from({length:G4*Vu},()=>[]);let U=0,O=0;const V=(X,oe,le,G)=>{const N=Math.max(_.proche,oe);G.push(C(X,N,U,le),S(X,N,O,le))};for(const[X,oe,le,G,N]of T){U=G,O=N;const Y=(oe+.5)*A+p.tour,ee=Math.pow(Math.max(0,1-le/_.loin),1.2)*.45*_.brume;for(let se=0;se<_.filets;se++){const ge=gl(X,oe,20,se),Me=gl(X,oe,21,se),Oe=gl(X,oe,22,se),Ct=(I*.42+se/_.filets+Oe)%1,ke=.42*Math.sin(Math.PI*Ct)*ee*Math.min(1,le/3);if(ke<TO)continue;const Ie=Math.max(.8,Math.min(3.5,5/le))*(.6+Me),Le=[];for(const Gn of[Math.max(0,Ct-.05),Ct])if(Gn<.72){const on=vt(Gn/.72);V(Y+(ge-.5)*A*5*(1-on),le+(Me*1.6-.3)*x*5*(1-on),.97,Le)}else{const on=(Gn-.72)/.28;V(Y+(Oe-.5)*A*.8*on,le+(Oe-.5)*x*on,1+on*.9,Le)}if(Math.hypot(Le[2]-Le[0],Le[3]-Le[1])<1)continue;const pt=Math.min(G4-1,Math.floor(ke/z4)),uo=Math.min(Vu-1,Math.floor(Ie/1.4));B[pt*Vu+uo].push(...Le)}}e.lineCap="round",e.strokeStyle=Nt(_.brumeTeinte,1);const W=e.globalAlpha;B.forEach((X,oe)=>{if(X.length){e.globalAlpha=W*f*(Math.floor(oe/Vu)+.5)*z4,e.lineWidth=(oe%Vu+.5)*1.4,e.beginPath();for(let le=0;le+3<X.length;le+=4)e.moveTo(X[le],X[le+1]),e.lineTo(X[le+2],X[le+3]);e.stroke()}}),e.globalAlpha=W,e.lineCap="butt"}const R=Im(p,m),F=PO(p,Z()),$=e.globalAlpha;if(e.globalAlpha=$*F*f,F>0&&(o?.zephyr??!0)){const I=Z(),B=BO(p,R.r,I||p.chute>=0),U=R.x+B.x,O=R.y+B.y,V=R.r,W=()=>_m(e,U,O,V,{balle:p.balle,w:tv(p),contact:dm(p.roulis),lisere:p.eclair>0?Vx:We});o?.balle?o.balle(e,U,O,V,W):W()}e.globalAlpha=$,e.restore()}const vf=Math.PI*2,$L=(e,t,n)=>Math.max(t,Math.min(n,e)),By=e=>{const t=$L(e,0,1);return t*t*(3-2*t)};function $O(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function IL(e,t,n,o=!1){const r=jn(n);return t_(o?Math.min(e,Lk):e,t,{x:r.cx,y:r.cy})}function IO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=jn(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Jr)*q;return{...a,couvre:!0,decal:V4(e,n,o),ciel:c}}case"retour":return{...a,decal:V4(e,n,o)};default:{const c=ur(e.gcT),l=IL(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-By((l.r-.85*d)/(.25*d)))*Tk(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/md(t,i),couvre:f>=1||l.r>0&&$O(l,t),fondu:f,anneau:Math.min(1,_l.anneau*h*(1+r)),largeur:Lt.point.contour*t.h/re.ecranRef,fil:_l.fil*(1-By(c.entree/.6))}}}}function V4(e,t,n){const o=e.gcTube,r=o?xf(o,t):{x:0,y:0},s=e.gcEssais?.ciel??{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Jr)*q*_.derive)+r.x+s.x*t.w,y:r.y+s.y*t.h}}const J4={w:1,h:1};function _O(e,t,n){const o=xf(t,J4),r=xf(n,J4);return{x:e.x+o.x-r.x,y:e.y+o.y-r.y}}function _L(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=_l.pluie;return By((e.gcT*q-t)/(n-t))}case"retour":return S_(Math.max(0,e.gcRetour)*q);default:return 1}}function _v(e=u){return e.gcPhase!=="none"}const Ju=3;function qO(e=u,t=null){const n=o=>Math.round($L(o,0,1)*8)*Ju;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Ju]:kO(J1-1,e.gcT)?[3*Ju]:[];case"tube":case"choix":return[Ju];case"retour":return[2*Ju,n(_k(Math.max(0,e.gcRetour)*q))];default:return[]}}const qL=[1024,512,256,128,64];let So=null,f0=null,W1="",zl=[],Qh="",zc=null,H1=null;function qv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(FO(e,{x:0,y:0},r)))}function*UO(e,t,n){const o=[];let r=null;for(const s of qL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);qv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,vf),a.fill(),r=i,o.unshift(i),yield}UL(zl),zl=o}function UL(e){for(const t of e)t.width=0}function OO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==W1&&(W1=r,Qh="",zc=null,f0=yO(e,t.w,t.h,o)),f0){const a=f0.next();a.done&&(So=a.value,f0=null);return}if(!So||!n.sphere)return;const s=md(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Qh&&(Qh=i,zc=UO(So,n.fond,s)),zc&&zc.next().done&&(zc=null)}function NO(){So=null,f0=null,W1="",UL(zl),zl=[],Qh="",zc=null}function QO(e,t,n,o,r=0){if(u.gcPhase==="none")return W1&&NO(),H1=null,null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=IO(u,s,i,Z(),r);return a&&OO(e,s,a),a?.couvre||(H1=null),a}function Uv(e,t,n,o,r,s,i,a){So?(qv(So,n,o,t.fond,t.decal),e.fillStyle=So.motif):e.fillStyle=Fe.fond,e.fillRect(r,s,i,a)}function jO(e,t,n){e.fillStyle=Fe.fond,e.fillRect(0,0,t,n)}function GO(e,t,n,o){const r=t.sphere,s=t.ciel>=0&&(DL(t.ciel,n,o)?.eclat??0)>.01,i=JO(t,n,o,s);i===H1&&!s||(H1=i,Uv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),s&&vO(e,t.ciel,0,0,n,o))}const W4=new WeakMap;let zO=0;const VO=e=>{let t=W4.get(e);return t===void 0&&W4.set(e,t=++zO),t};function JO(e,t,n,o){const r=e.sphere,s=r??e.fond;return[t,n,So?VO(So):0,s.x,s.y,r?e.echelle:1,e.fond.x,e.fond.y,e.decal.x,e.decal.y,o?1:0].join(",")}function WO(e,t,n,o){Uv(e,t,t.fond,1,0,0,n,o)}function HO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=zl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=qL[0]&&!zl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,vf),So&&!c?(qv(So,s,t.echelle,t.fond,t.decal),e.fillStyle=So.motif):e.fillStyle=Fe.fond,e.fill()}if(t.anneau>.004&&YO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+_l.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,vf),e.lineWidth=_l.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Uv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function YO(e,t,n,o){const[r,s,i]=_l.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,vf),e.arc(t.x,t.y,t.r,0,vf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const H4=Math.PI*2,jh=(e,t,n)=>Math.max(t,Math.min(n,e)),Y4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Gh=(e,t=1)=>`rgba(${Math.round(jh(e[0],0,255))},${Math.round(jh(e[1],0,255))},${Math.round(jh(e[2],0,255))},${t})`,un=4,Z2=3;function XO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=H4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+H4*vv(e,c,31,7))}),r*ve.monts.ondulation*o}function KO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-un;f<=t+un;f+=un){const d=f+o.dec;c.push(o.crete(d)+XO(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-un,n+20),c.forEach((h,p)=>e.lineTo(-un+p*un,h+f)),d&&(e.lineTo(t+un,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ve.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<Z2;h++){const p=1-(h+1)/Z2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(Z2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ve.monts.perleLarg*s,d=ve.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Gh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&ve.monts.granulation>0&&(e.globalAlpha=ve.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function ZO(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const k=_k(o);if(k<=0)return;e.globalAlpha=l*k,c(e),e.globalAlpha=l;return}const f=n/375,d=_1(o,n),h=ve.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=k=>{const E=[];for(let C=-un;C<=t+un;C+=un)E.push(d.y+b_(C,f)+k);return E},y=(k,E)=>{if(e.beginPath(),k.forEach((C,S)=>e.lineTo(-un+S*un,C)),E)for(let C=E.length-1;C>=0;C--)e.lineTo(-un+C*un,E[C]);else e.lineTo(t+un,n+2),e.lineTo(-un,n+2);e.closePath()},b=Y4(r,s,jh(d.y/n,0,1)),M=Y4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,Gh(M,0)),A.addColorStop(1,Gh(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=Gh(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const X4=Math.PI*2,eN=(e,t,n)=>Math.max(t,Math.min(n,e)),Pc=e=>{const t=eN(e,0,1);return t*t*(3-2*t)},hh=re.montee+re.effondrement+re.entree;function tN(e,t=!1){const n=At(e)*q,o=re.montee,r=ur(e).montee,s=ZI(e),i=n>=0&&n<hh,a=1-Pc((n-Sc.b)/Math.max(.05,hh-Sc.b)),c=Pc((n-o)/Math.max(.1,Sc.milieu-o)),l=(.25*Pc((r-.3)/.7)+.75*c)*a,f=i?mt.noircit*(1-Tk(e)):0,d=i?mt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,mt.ondule/3),p=hh-mt.tourDuree,m=(n-p)/mt.tourDuree,g=m>0&&m<1&&mt.tours>0,y=re.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:mt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:mt.allonge*Pc((n-(Sc.milieu-y))/y)*(1-Pc((n-Sc.milieu)/Math.max(.1,hh-Sc.milieu))),angle:g?mt.tours*X4*Pc(m):0,vit:g?mt.tours*X4*6*m*(1-m)/mt.tourDuree:0}}function nN(e,t,n,o,r=mt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function oN(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function rN(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function sN(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function Su(e=u.gcT,t=Z()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Wu.get(o);if(r)return r;const s=IL(e,rN(),sN(),t);return Wu.size>=iN&&Wu.delete(Wu.keys().next().value),Wu.set(o,s),s}const iN=8,Wu=new Map;function Vl(e=u.gcT,t=Z()){const n=Su(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const aN=2;function Go(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function OL(){const e=jn({x:0,y:0,w:u.width,h:u.height});return md(Go(),{x:e.cx,y:e.cy})}function Ov(e=Z()){return{sphere:t=>Vl(t,e),rFin:OL(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function cN(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const lN=Math.PI*2,Tc=Fe.fondRgb.join(","),uN=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Nv(e=u,t=Z()){if(!uN(e))return null;const n=tN(e.gcT,t),o=dk(),r=Math.max(0,Math.min(1,(n.t-re.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const Y1={copie:0,pose:0,appels:0};function qm(e,t,n){Y1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),Y1.appels++}const K4=new WeakMap;function NL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=K4.get(t);n||(n=document.createElement("canvas"),K4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),Y1.copie+=n.width*n.height,n):null}function QL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const jL=()=>(Q.hauteur||375)/re.ecranRef;function GL(e,t,n,o,r,s,i){const a=jL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=NL(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=nN(f,o.y+r,d,s.t,d<mt.onduleFine?mt.bandes/2:mt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),QL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),qm(e.canvas,c.width,M))}e.restore()}const Z4=new WeakMap;function zL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=Z4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},Z4.set(s,i));const a=Math.max(1,Math.round(s.width*mt.traineReduite)),c=Math.max(1,Math.round(s.height*mt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),QL(l,o.x,o.y,-r.vit*.025,1+r.allonge/mt.echos),l.globalAlpha=.24*(1-1/(mt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=mt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),Y1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),qm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function ew(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function fN(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=jL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Tc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Tc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Tc},0)`),e.fillStyle=a,ew(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Tc},${i})`),c.addColorStop(.6,`rgba(${Tc},${.6*i})`),c.addColorStop(1,`rgba(${Tc},0)`),e.fillStyle=c,ew(e,t,n,o,a)}}function dN(e,t,n,o,r){!o||!r||o.r<=0||(GL(e,t,n,o,0,r,!1),zL(e,t,n,o,r))}function hN(e,t,n){const o=Nv();if(!o||!dk().surLeVol)return;const r=Su();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,GL(e,t,n,i,s.y,o,!0),zL(e,t,n,i,o),e.restore()}let d0=!1;function pN(){return d0}function mN(e=document.body){const t=Nv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-lN*mt.tours)<1e-4){d0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),d0=!1);return}const o=Su(),r=Q.largeur,s=Q.hauteur,i=oN(n,o.x,o.y,r,s);d0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,d0=!0}let Fy=null,zh=null;function tw(){Fy=null,zh=null}const gN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function yN(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return zh&&tw(),null;const s=u.gcDefile;zh!==s&&(tw(),zh=s);const i=u.gcT,a=n();Fy??={d0:t-BL(s,i),s0:e/Dy};const c=Fy,l=e/Dy,f=Array.from({length:J1},(h,p)=>LO(p,i,c,s,a)*l),d=i>=Fv(J1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-gN(CO(p,i)):1)}}const bN="nom-juste",Ps=1200,Jl=1e3,VL=Math.round(Qe.de*co),JL=Math.round(Lt.duree*co)-VL,ai=[0,1,2].map(e=>Lt.calme+e*(Lt.onde.fin+Lt.entre)-(e===2?Lt.point.monte:0));function WL(e){for(let t=0;t<ai.length-1;t++)if(e<ai[t]+Lt.onde.fin)return ai[t];return ai[ai.length-1]}function xN(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-WL(t)}const nw=Math.atan(Math.PI)/Math.PI,vN=1/(Math.sin(Math.PI*nw)*Math.exp(-nw));function MN(e,t,n){const o=Lt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Vh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Lt.onde.queue||t<=0)return 0;const o=e.creux*vN*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function wN(e,t,n=Lt.onde.couture){const o=[],r=Math.max(0,e.R-Lt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Vh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Vh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Vh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const _0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};ai[1]+Lt.onde.fin;function AN(e,t=Lt.point.coeurAcoup){const n=Lt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*_0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*_0(e/n.monte):t+(1-t)*_0((e-n.monte)/n.retombe)}function CN(e,t,n=!1){const o=Lt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<VL?JL+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=_0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*_0(s/o.grandit),c=WL(s),l=c===ai[ai.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*AN(s-c,l)}}function Qv(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}function ow(e,t){const n=Qv(e,t);if(!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.borderTopWidth)||0;return{texte:n,couleur:s.color,cadre:{boite:{x:o.left-r.left-t.clientLeft+i/2,y:o.top-r.top-t.clientTop+i/2,w:o.width-i,h:o.height-i},rayon:Math.max(0,(parseFloat(s.borderTopLeftRadius)||0)-i/2)},trait:i,bord:s.borderTopColor}}const kN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function LN(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=gr,s=r.disperse*(1-r.ecart),i=kN((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}function EN(e,t){const n=Math.max(0,Math.min(1,t)),o=gr.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function SN(e,t){return t.map(n=>({x:e.x+n.tx,y:e.y+n.ty,taille:n.taille,phase:n.phase}))}const PN="Esquive et retiens le chemin.";function HL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:J(11,o,1,0),v:J(11,o,2,0),allume:J(11,o,3,0),depart:J(11,o,4,0),phase:J(11,o,5,0)*Math.PI*2,taille:J(11,o,6,0),angle:J(11,o,7,0)*Math.PI*2,elan:J(11,o,8,0)}))}function jv(){const e=gr,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function TN(e,t=!1){const n=gr,o=e*q,r=jv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function eg(e,t,n,o,r,s,i=gr.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function DN(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,PN,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return Qv(n,d)},retirer(){t.remove()}}}const RN={beta:0,el:ne.regard};function YL(e){return{beta:ne.tour.cote*e,el:ne.regard*(1-e)}}const Um=(e,t,n)=>Math.max(t,Math.min(n,e)),mi=e=>{const t=Um(e,0,1);return t*t*(3-2*t)};function XL(e,t=!1){const n=e.traces.map(o=>Zx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const Gv=e=>e.sortie<0?-1/0:e.sortie*q,zv=ne.parait+ne.couche+ne.coucheEn;function BN(e,t=!1){const n=Gv(e);return t?n>=zv?1:0:mi((n-ne.parait-ne.couche)/ne.coucheEn)}const FN=.12;function $N(e,t,n=!1){const o=Gv(e);if(n)return o>=zv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-ne.parait;return i<0?{part:0,alpha:0,marques:0}:{part:mi((i-.1)/ne.ecrit),alpha:1,marques:mi(i/ne.vient)}}const r=o-ne.parait-FN-(t-1)*ne.decale,s=mi(r/ne.vient);return{part:mi((r-ne.vient*.6)/ne.ecrit),alpha:s,marques:s}}function IN(e){return Gv(e)>=zv}function rw(e,t,n,o=RN){return KL(o)(e,t,n)}function KL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function La(e){const t=ne.carte,n=e.y+ne.haut+t.dessus,o=Math.max(t.hMin,e.h-ne.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const sw=new WeakMap,_N=24;function qN(e,t,n,o=0){let r=sw.get(e);r||sw.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=YL(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=rw(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=rw(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*ne.carte.remplit/Math.max(y-g,1),n*ne.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=_N&&r.clear(),r.set(s,f),f}function ZL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*mi(e.bascule*q/ne.carte.bascule))-e.glisse}function na(e,t,n){const o=ne.carte,r=La(n),s=t-ZL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=qN(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function UN(e,t,n,o,r){const s=ne.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=Om(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const R of f)h.push(l(R,R.z),l(R,d));const p=h.reduce((R,F)=>R+F[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],C=n.boite,S=ne.carte.numero.marge*i;let T=y,P=1/0;for(const R of E){let $=R.x<C.x+S||R.y<C.y+S||R.x+R.w>C.x+C.w-S||R.y+R.h>C.y+C.h-S?1e3:0;for(const[I,B]of h)I>R.x-c&&I<R.x+R.w+c&&B>R.y-c&&B<R.y+R.h+c&&$++;if($===0)return R;$<P&&([T,P]=[R,$])}return T}function eE(e){const t=ne.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function Om(e,t,n){const o=e.pts[t],r=e.sols[t],s=KL(YL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function ON(e,t,n,o){const r=na(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const Vv=e=>e.pts.length;function Jv(e,t){const n=Um(Math.round(t),0,Vv(e)-1);e.de=ZL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function iw(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===Vv(e)-1&&t<0;e.glisse=n?t*ne.carte.resiste:t}function NN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>ne.carte.seuil||Math.abs(t)>ne.carte.vite?n<0?1:-1:0;Jv(e,e.ici+o)}function X1(e,t,n=e.pan){e.zoom=Um(t,ne.zoomMin,ne.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function QN(e,t){const n=Um(e.zoom*t,ne.zoomMin,ne.zoomMax),o=n/e.zoom;X1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function jN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function GN(e){X1(e,1)}function tE(e,t=e.ici){e.verdict>=0||t<0||t>=Vv(e)||(e.coche=e.coche===t?-1:t)}function nE(e){return e.verdict<0&&e.coche>=0}function oE(e){return nE(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Jv(e,e.choisi),!0):!1}const zN="Quel tunnel as-tu parcouru ?",VN="Non : c’était celui en vert.";function JN(e){return e.verdict<0||Ns(e)||e.cache?"":VN}function Ns(e){return e.choisi>=0&&e.choisi===e.iVrai}function WN(e,t){Jv(e,e.ici+t)}function HN(e){e.verdict>=0||(e.coche>=0?oE(e):tE(e))}function YN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=ne.carte.bascule&&(e.bascule=-1)}function XN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/ne.encre)}const KN=ne.eclatFaux.monte+ne.eclatFaux.tient+ne.eclatFaux.descend;function ZN(e,t=!1){if(e.verdict<0||Ns(e))return 0;if(t)return 1;const n=ne.eclatFaux,o=e.verdict*q;return o<n.monte?mi(o/n.monte):o<n.monte+n.tient?1:1-mi((o-n.monte-n.tient)/n.descend)}function rE(e){return e.verdict>=0&&!Ns(e)&&!e.cache}function eQ(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&rE(e)?1:.45,faux:t===e.choisi&&!Ns(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const It=Gt.depart.etoiles,Nn=Gt.depart.carte,nr=Math.PI*2,Ir=(e,t)=>(e%t+t)%t,K1=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ve=12;function sE(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=jn(t),a=_.cases,c=nr/a,l=_.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of $m(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Br(e,g),A=k=>!!x&&x.trous[Ir(k,a)]===1,w=Math.pow(Math.max(0,1-y/_.loin),l.fuite)*M;if(!(w<=.02))for(let k=0;k<l.n;k++){if(o>=0&&k!==o)continue;const E=e.tour+(k+.5)*nr/l.n;if(A(Math.floor(Ir(E-e.tour,nr)/c)))continue;const[C,S]=Pi(m,y),[T,P]=Pi(m,b),R=Math.hypot(h(E,b,T)-h(E,y,C),p(E,b,P)-p(E,y,S)),F=Math.max(1,Math.round(R/It.ligne));for(let $=0;$<F;$++){const I=($+J(Ve,g,k,$))/F,B=1/(1/y+(1/b-1/y)*I),[U,O]=Pi(m,B),V=h(E,B,U),W=p(E,B,O);d(V,W)&&f.push({x:V,y:W,force:w,ligne:k,z:B})}}}return f}function tQ(e,t,n,o=0,r=It.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>J(Ve,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=R0(c.ligne,o)+It.long*Math.min(1,.85*f+.15*J(Ve,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+J(Ve,l,8,0)*n.w,y1:n.y+J(Ve,l,9,0)*n.h,allume:d,depart:d+It.tenue*(.6+.8*J(Ve,l,14,0)),vol:It.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:J(Ve,l,12,0),phase:J(Ve,l,13,0)*nr}})}function nQ(e,t,n,o,r,s=Math.ceil(It.max/_.paroi.lignes.n)){const{cx:i,cy:a,f:c}=jn(t),l=_.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Br(e,f),m=Br(e,f-1),g=w=>!!p&&p.trous[Ir(w,l)]===1&&!!m&&m.trous[Ir(w,l)]===1,[y,b]=Pi(o,d),M=Math.max(1,Math.round(nr*c/d/It.ligne));let x=[];for(let w=0;w<M;w++){const k=(w+J(Ve,f,30,w))/M;if(g(Math.floor(k*l)))continue;const E=e.tour+k*nr,C=i+c*(Math.cos(E)+y)/d,S=a-c*(Math.sin(E)+b)/d;C<n.x||C>n.x+n.w||S<n.y||S>n.y+n.h||x.push({x:C,y:S,i:1e6+Ir(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(k=>J(Ve,k.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+J(Ve,w.i,8,0)*n.w,y1:n.y+J(Ve,w.i,9,0)*n.h,allume:r-.3,depart:r+It.tenue*(.6+.8*J(Ve,w.i,14,0)),vol:It.vol,cadre:!1,force:A,taille:J(Ve,w.i,12,0),phase:J(Ve,w.i,13,0)*nr}))}function aw(e){const t=La(e);return{boite:{x:t.x,y:t.y,w:t.w,h:t.h},rayon:ne.carte.rayon}}function Pu(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=Ir(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function oQ(e){return Math.max(8,Math.round(Pu(e).long/Nn.etoiles.pas))}function rQ(e,t){return Ir(J(Ve,0,35,t)+e*.6180339887498949,1)}function iE(e){return(e.arret?(e.eclat+Hx(e.arret,e.fin)+1-e.arret.pas)*q:Gt.etoilesAvant)+Nn.etoiles.arrivee}function sQ(e,t){return Math.max(Nn.etoiles.volMin,Math.min(Nn.etoiles.vol,t-e))}let Yt=null;function iQ(e,t,n=t,o=e.eclat*q,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=pm(e);(!Yt||Yt.tube!==e||Yt.cle!==i)&&(Yt={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:Pu(r).point,graine:a,auMoins:oQ(r),pris:0,extra:[],ciel:aQ(e)}:null});const{cx:c,cy:l}=jn(t),f=_.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>R0(p,a)-R0(m,a)||p-m);for(const p of d){if(Yt.lignes.has(p)||o<R0(p,a))continue;const m=sE(e,t,n,p);let g=tQ(m,{x:c,y:l},n,a,Math.ceil(It.max/f));const y=Yt.lignes.size>=f-1;Yt.cadre&&(g=tg(Yt.cadre,g,y,e,n,o)),Yt.lignes.set(p,g)}for(const p of $m(e.avance,e)){if(Ir(p.k,_.paroi.joint)!==0||Yt.joints.has(p.k)||sC(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=nQ(e,t,n,p,o);Yt.joints.set(p.k,Yt.cadre?tg(Yt.cadre,m,!1,e,n,o):m)}const h=[];for(const p of Yt.lignes.values())h.push(...p);for(const p of Yt.joints.values())h.push(...p);if(Yt.cadre){const p=Yt.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...tg(p,[cQ(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function aQ(e){const t=Math.max(It.allume,iE(e)-Nn.etoiles.vol-Nn.etoiles.attend);return Array.from({length:Nn.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:It.allume+(t-It.allume)*J(Ve,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function cQ(e,t,n){return{x0:n.x+J(Ve,e,8,0)*n.w,y0:n.y+J(Ve,e,9,0)*n.h,x1:0,y1:0,allume:t,depart:t+Nn.etoiles.attend,vol:It.vol,cadre:!0,force:1,taille:J(Ve,e,12,0),phase:J(Ve,e,13,0)*nr}}function tg(e,t,n,o,r,s){const i=iE(o),a=l=>{const f=e.point(rQ(e.pris++,e.graine));return{...l,x1:f.x,y1:f.y,cadre:!0,force:1,vol:sQ(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+J(Ve,f,8,0)*r.w,y0:r.y+J(Ve,f,9,0)*r.h,x1:0,y1:0,allume:s,depart:s+.15,vol:It.vol,cadre:!0,force:1,taille:J(Ve,f,12,0),phase:J(Ve,f,13,0)*nr}))}return c}function aE(e,t,n){const o=CB,r=Math.max(0,Math.min(1,e)),s=Ir(t/nr*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*Ir(s*3.7,1))*(.5+.5*Math.sin(n*i+t));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c}}function lQ(e,t){const n=K1((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const o=K1((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/nr-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=aE(e.taille,e.phase,t);let f=It.r*(.9+.2*r),d=It.calme+(It.vif-It.calme)*r;return e.cadre&&(f+=(Nn.etoiles.r-f)*o,d+=(Nn.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r}}function Wv(e,t=!1){return e<0||t?-1:e*q}function uQ(e,t=!1){if(!e.arret||t)return-1;const n=(Hx(e.arret,e.fin)+1)*q;return Math.min(1,e.arret.pas*q/(n+Nn.pose))}function cE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function fQ(e){const t=Nn.eclat;return e<=t.de||e>=t.en?0:e<t.haut?K1((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function lE(e){return K1((e-Nn.trait.de)/Nn.trait.en)}const dQ=ne.parait,Wl=Math.PI*2,Hl=_.paroi.lignes.n,Ho=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},ze=13,Ts=pe.change,Hv=pe.carte.de+pe.carte.en;function Z1(e,t){return Ts.de+Ts.en*e/Math.max(1,t)}function $y(e,t){return 1-Ho((t-e)/Ts.fond)}const uE=pe.lignes.de+pe.lignes.entre*Hl,Nm=uE+pe.joints.etale+pe.joints.vol;function Pd(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*q;return o<Nm?o:-1}function hQ(e,t){const n=J(ze,e,1,t);let o=0;for(let r=0;r<Hl;r++){if(r===e)continue;const s=J(ze,r,1,t);(s<n||s===n&&r<e)&&o++}return o}function fE(e,t){return pe.lignes.de+pe.lignes.entre*hQ(e,t)}function pQ(e,t,n){return Ho((e-fE(t,n)-pe.lignes.vol)/pe.lignes.prend)}function mQ(e){const t=Math.max(0,Math.min(1,e/_.loin));return uE+pe.joints.etale*(1-t)+pe.joints.vol}function gQ(e){return Ho((e-pe.verre.de)/pe.verre.en)}function dE(e,t){return mQ(e*_.longueur-t)}function yQ(e,t,n){const o=pm(t);return{verre:gQ(e),lignes:Array.from({length:Hl},(r,s)=>pQ(e,s,o)),joint:r=>e>=dE(r,n)}}function bQ(e){return e>=pe.roule}function xQ(e){const t=pe.cartes;return{carte:1-Ho((e-pe.carte.de)/pe.carte.en),trace:1-Ho((e-Ts.de)/Ts.en),marques:1-Ho(e/t.marques),pile:1-Ho(e/t.rentrent)}}function vQ(e){return e<pe.balle.de?-1:Math.min(1,(e-pe.balle.de)/(Nm-pe.balle.de))}function MQ(e,t,n,o){const r=cE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function wQ(e){const{de:t}=pe.balle,{avant:n,haut:o,apres:r}=pe.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?Ho((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function hE(e,t){const n=na(e,e.ici,t);return{boite:n.boite,rayon:ne.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const AQ=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function CQ(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=Om(e,n,na(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=pe.trace.pas*(1-pe.trace.inegal+2*pe.trace.inegal*J(ze,M,24,0));c+=x,a.push({x:d+(p-d)*y+(J(ze,M,25,0)-.5)*2*pe.trace.hors,y:h+(m-h)*y+(J(ze,M,26,0)-.5)*2*pe.trace.hors,allume:Math.max(0,Ts.de+Ts.en*AQ(1-b)-.12),taille:J(ze,M,20,0),phase:J(ze,M,21,0)*Wl})}l+=g}return a}function kQ(e){const t=Gt.depart.carte.etoiles;return{x0:e.x,y0:e.y,cible:{ligne:0,z:1},de:"trace",allume:e.allume,depart:1e6,arrivee:1000001,r0:t.r,a0:t.vif,taille:e.taille,phase:e.phase}}function pE(e,t,n,o){return Array.from({length:e},(r,s)=>s).sort((r,s)=>r+t*J(ze,r,o,n)-(s+t*J(ze,s,o,n)))}function LQ(e){const t=_.longueur,n=_.paroi.joint,o=_.vitesse*(Nm-pe.roule),r=Math.ceil((e+_.proche)/t/n)*n,s=Math.floor((e+_.loin+o)/t),i=[];for(let a=r;a<=s;a+=n)i.push(a);return i}const mE=pE(pe.tour.morceaux,pe.tour.mele,0,27),Iy=J(ze,0,35,0);function EQ(){const e=[];return mE.forEach((t,n)=>e[t]=Z1(n,pe.tour.morceaux)),e}function SQ(e,t,n){const o=[...e],r=t-n(e)/2,s=[];let i=0;return o.forEach((a,c)=>{const l=n(o.slice(0,c+1).join(""));a.trim()&&s.push({x0:r+i,x1:r+l}),i=l}),s}function gE(e){const t=e.lettres;if(!t.length){const n=e.reglage.morceaux,{x0:o,large:r}=TQ(e.points);return Array.from({length:n},(s,i)=>({x0:i===0?-1e6:o+i*r/n,x1:i===n-1?1e6:o+(i+1)*r/n}))}return t.map((n,o)=>({x0:o===0?-1e6:(t[o-1].x1+n.x0)/2,x1:o===t.length-1?1e6:(n.x1+t[o+1].x0)/2}))}function PQ(e,t){const n=e.findIndex(o=>t<o.x1);return n<0?e.length-1:n}function TQ(e){const t=e.map(o=>o.x),n=t.length?Math.min(...t):0;return{x0:n,large:Math.max(1e-6,(t.length?Math.max(...t):0)-n)}}function yE(e){const t=(o,r)=>{const s=[];return pE(o,e.reglage.mele,0,r).forEach((i,a)=>s[i]=Z1(a,o)),s},n=e.lettres.length||e.reglage.morceaux;return{texte:Array.from({length:n},(o,r)=>Z1(r,n)),cadre:t(e.reglage.cadre,e.slot+1)}}function DQ(e){const t=yE(e),n=gE(e),o=(c,l)=>Ts.fond*.6*J(ze,c,l,e.slot),r=e.points.map((c,l)=>({...c,allume:t.texte[PQ(n,c.x)]+o(l,36)})),s=Pu(e.plaque.cadre),i=e.reglage.cadre,a=pe.trace;for(let c=0,l=0;c<s.long;l++){const f=c/s.long,d=s.point(f);r.push({x:d.x+(J(ze,l,37,e.slot)-.5)*2*a.hors,y:d.y+(J(ze,l,38,e.slot)-.5)*2*a.hors,taille:J(ze,l,39,e.slot),phase:J(ze,l,40,e.slot)*Wl,allume:t.cadre[Math.min(i-1,Math.floor(f*i))]+o(l,41)}),c+=a.pas*(1-a.inegal+2*a.inegal*J(ze,l,42,e.slot))}return r}const RQ={trace:[],tete:[]};let Dc=null;function BQ(e,t,n,o,r=RQ,s=e.avance){const i=o.boite,a=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${i.x}|${i.y}|${i.w}|${i.h}|${o.rayon}|${s}`;if(Dc&&Dc.tube===e&&Dc.cle===a&&Dc.sources===r)return Dc.etoiles;const c=pm(e),l=Pu(o).point,f=Gt.depart.carte.etoiles,{cx:d,cy:h}=jn(t),p=Math.ceil(Gt.depart.etoiles.max/Hl),m=[],g=(S,T,P,R)=>({i:S,x0:0,y0:0,cible:T,de:"tour",allume:0,depart:P,arrivee:R,r0:f.r,a0:f.vif,taille:J(ze,S,3,0),phase:J(ze,S,4,0)*Wl});for(let S=0;S<Hl;S++){let T=sE(e,t,n,S);if(T.length>p){const $=p/T.length;T=T.filter((I,B)=>J(ze,S*10007+B,5,0)<$).slice(0,p)}const P=$=>Math.hypot($.x-d,$.y-h),R=Math.max(1,...T.map(P)),F=fE(S,c);T.forEach(($,I)=>{const B=S*10007+I,U=P($)/R,O=F+pe.lignes.long*Math.min(1,.85*U+.15*J(ze,B,6,0));m.push(g(B,{ligne:S,z:$.z},O,O+pe.lignes.vol))})}const y=m.slice(),b=pe.rond.etoiles;for(const S of LQ(s)){const T=dE(S,s);for(let P=0;P<b;P++){const R=1e6+(S&4095)*1009+P,F=pe.joints.vol*(.8+.2*J(ze,R,6,0));m.push(g(R,{rond:S,u:(P+J(ze,R,8,0))/b},T-F,T))}}const M=pe.tour,x=m.slice().sort((S,T)=>S.depart-T.depart||S.i-T.i);x.forEach((S,T)=>{const P=Math.min(M.morceaux-1,Math.floor(T*M.morceaux/x.length)),R=mE[P],F=l(Iy+(R+J(ze,S.i,28,c))/M.morceaux);S.x0=F.x,S.y0=F.y;const $=Z1(P,M.morceaux)+Ts.fond*.6*J(ze,S.i,2,c);S.allume=Math.min($,S.depart-.35)});const A=[],w=y.filter(S=>S.depart>Hv+.1),k=w.length?w:y;r.trace.forEach((S,T)=>{if(!k.length)return;const P=k[Math.floor(J(ze,T,22,c)*k.length)%k.length];A.push({...P,x0:S.x,y0:S.y,de:"trace",allume:S.allume,r0:f.r,a0:f.vif,taille:S.taille,phase:S.phase})});const E=r.tete.flatMap(S=>DQ(S));if(E.length&&y.length){const S=y.slice().sort((T,P)=>T.depart-P.depart||T.i-P.i);E.slice().sort((T,P)=>T.allume-P.allume).forEach((T,P)=>{const R=S[Math.min(S.length-1,Math.floor(P*S.length/E.length))],F=Math.min(T.allume,R.depart-.35),$=F+pe.tete.brille;A.push({...R,x0:T.x,y0:T.y,de:"tete",allume:F,depart:$,pose:Math.min(R.arrivee,$+pe.tete.vol),r0:gr.eclat.r,a0:1,taille:T.taille,phase:T.phase})})}const C=[...m.map(({i:S,...T})=>T),...A.map(S=>{const{i:T,...P}=S;return P})];return Dc={tube:e,cle:a,sources:r,etoiles:C},C}function FQ(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=jn(t),a="ligne"in o?o.z:Math.max(_.proche,Math.min(_.loin,o.rond*_.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Pi(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*Wl/Hl:e.tour+o.u*Wl;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/_.loin),1.2)}}function bE(e,t,n,o){const r=Gt.depart.etoiles,s=Ho((t-e.allume)/.3),i=Ho((t-e.arrivee)/pe.fond);if(s<=0||i>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0};const a=Ho((t-e.depart)/Math.max(.001,(e.pose??e.arrivee)-e.depart)),c=Math.sin(a*Math.PI)*(e.phase/Wl-.5)*60,l=n-e.x0,f=o-e.y0,d=Math.hypot(l,f)||1,h=aE(e.taille,e.phase,t),p=(e.r0+(r.r-e.r0)*a)*h.r,m=e.a0+(r.vif-e.a0)*a;return{x:e.x0+l*a-f/d*c,y:e.y0+f*a+l/d*c,r:p,alpha:s*m*h.a*(1-i),eclat:a*(1-i)}}function xE(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0,ciel:{x:0,y:0}}}function cw(e,t){return t(tr(e.graine))}function vE(e){return 1+e.chutes+e.refaits}function ME(e,t){const n=vE(t);if(n<=1)return e;const o=ad(e.traces.map((r,s)=>s),tr((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function wE(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function $Q(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,wE(e,t)/Y8.fondu)}function AE(e){return!e||e.depuis<0}function IQ(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1};const o=wE(e,t)-(e.apresUnFaux&&!n?Nm:0),{vient:r,part:s,roule:i}=Y8.etiquette,a=jv().lu,c=vE(e),l=`Essai ${c}`,f=String(c-1);if(o<0||o>=a+s)return{texte:l,alpha:0,avant:f,roule:1};if(n)return{texte:l,alpha:1,avant:f,roule:1};const d=o<r?o/r:o<=a?1:1-(o-a)/s,h=Math.max(0,Math.min(1,(o-i.de)/i.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h)}}const _Q=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],qQ=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function Yv(e){return e.etape==="meme"?qQ:_Q}function lw(e,t){const n=As.couleurs;return e==="meme"&&t?n[t]:n[e]}function UQ(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function CE(e){return e!=="retenir"}function Qm(e){return e!=="esquiver"}const OQ=1/60,NQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function QQ(e,t,n,o=!1){const r=As,s=((n-e.debut)*OQ-t*r.entre)/r.allume;return o?s>=0?1:0:NQ(s)}const jm=(e,t,n)=>Math.max(t,Math.min(n,e)),ba=(e,t,n)=>e+(t-e)*n,Mf=e=>{const t=jm(e,0,1);return t*t*(3-2*t)},ng=Math.PI*2,jQ=(e,t)=>(e%t+t)%t,rc=_s+Math.round(qe.zephyr.spirale*re.effondrement/q);function kE(e){return 1-(1-jm((At(e)-rc)/(At(Jr)-rc),0,1))**2}function GQ(e){const t=ur(e).effondrement,n=qe.zephyr;return Mf((t-n.rouleDe)/n.rouleEn)}function og(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function LE(e){const t=jn(e);return{...Im({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function zQ(e,t){const n=t.sphere(e),o=LE(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Ss,s:n}}function VQ(e,t,n){const o=qe.zephyr,r=LE(n.cadre).r/Ss,s=Mf((At(e)-rc)*q/o.retrecit),i=n.sphere(_s).r,a=i>0&&n.rFin>i&&t.r>0?jm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return ba(ba(1,o.fond,s),r,Mf((a-.25)/.75))}function EE(e,t){const n=qe.zephyr,o=t.sphere(rc),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=jQ(Math.PI/2-i,ng)+ng*n.tours,l=JQ,f=Math.min(n.prise,l),[d,h]=SE(f,l,l);let p=2*ng*Or.elan/Or.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const JQ=Math.max(.1,(At(Jr)-At(rc))*q);function SE(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function WQ(e,t){const n=jm((At(t)-At(rc))*q,0,e.duree),[o,r]=SE(Math.min(qe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function uw(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function Xv(e,t,n,o=!1){const r=ur(e);if(e<_s||r.entree>=1)return null;const s=qe.zephyr,i=GQ(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:kk(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=kE(e),c=n.sphere(e),l=Mf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=EE(t,n),d=zQ(e,n),h=ba(s.plat,1,a),p=ba(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+WQ(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=VQ(e,c,n),M=Mf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=$=>ba(Math.min(Math.max(0,$),x),x,M),k=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),C=A.y+w(t.y-A.y),S=A.y+A.h-w(A.y+A.h-t.y);let T=p;if(c.x>k&&c.x<E&&c.y>C&&c.y<S){const $=uw(c,g,y,k,E,C,S),I=n.sphere(rc),B=Math.min(Math.max(0,t.x-A.x),x),U=Math.min(Math.max(0,A.x+A.w-t.x),x),O=Math.min(Math.max(0,t.y-A.y),x),V=Math.min(Math.max(0,A.y+A.h-t.y),x),W=uw(I,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-U,A.y+O,A.y+A.h-V),X=ba(Math.max(1,f.d0/W),1,M);T=Math.max(0,og(p,-1e9,$*X,s.borneDouce*M))}const P=og(c.x+g*T,k,E,s.borneDouce*M),R=og(c.y+y*T,C,S,s.borneDouce*M),F=ba(1,s.regardTube,r.entree);return{x:P,y:R,echelle:b,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const Vo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function HQ(e,t,n){const o=e-t<Vo.memoire,r=e-n<Vo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const YQ=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],is=[];let xr=null,fw=!1;function XQ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function KQ(){xr||(xr=document.createElement("canvas"),xr.className="etincelles",xr.setAttribute("aria-hidden","true"),document.body.appendChild(xr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(xr.width!==Math.round(t*e)||xr.height!==Math.round(n*e))&&(xr.width=Math.round(t*e),xr.height=Math.round(n*e));const o=xr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function ZQ(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function ln(e,t){return e+Math.random()*(t-e)}function Cn(e,t){const[n,o,r]=PE(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function PE(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function ej(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Vo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,Cn(o,.85*r)),l.addColorStop(.35,Cn(o,.35*r)),l.addColorStop(1,Cn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Vo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,Cn(o,.45*r)),h.addColorStop(1,Cn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,Cn(o,.9*r)),p.addColorStop(1,Cn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function tj(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+ln(-.4,.4),n+ln(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function dw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function nj(e,t,n,o){const r=n?1:-1,s=Math.floor(Vo.debit*o+Math.random());for(let i=0;i<s&&is.length<Vo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?ln(30,48):c==="gerbe"?ln(16,26):ln(Vo.vieMin,Vo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;is.push({x:e,y:t,vx:d?ln(-.4,.9)*r:ln(1.2,3.4)*r*f,vy:d?h*ln(1.1,2.3)*f:ln(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&is.length<Vo.max+8){const i=Math.round(ln(34,56));is.push({x:e,y:t-1,vx:ln(.15,.35)*r,vy:ln(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function oj(e){e.lineCap="round";const t=[];for(let n=is.length-1;n>=0;n--){const o=is[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=ln(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){is.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=dw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(ln(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+ln(-.5,.5),vy:o.vy*.5+ln(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=dw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)is.length<Vo.max+12&&is.push(n);e.globalAlpha=1}function TE(e){requestAnimationFrame(TE);const t=KQ();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of YQ){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&ZQ(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Vo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=HQ(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;ej(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(tj(t,l,f,o.meche),nj(l,f,o.bout==="droite",o.meche))}oj(t)}function rj(){fw||XQ()||typeof requestAnimationFrame!="function"||(fw=!0,requestAnimationFrame(TE))}function sj(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function DE(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Kv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function ij(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function RE(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function aj(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:DE(r,i).trim(),boite:c,st:i})}return t}function Gm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:DE(n,i),boite:s,st:i}}function BE(e,t){if(typeof requestAnimationFrame!="function")return null;const n=aj(e);if(!n.length)return null;const o=Math.min(...n.map(P=>P.boite.left)),r=Math.max(...n.map(P=>P.boite.right)),s=Math.min(...n.map(P=>P.boite.top)),i=Math.max(...n.map(P=>P.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const P of[y,M.canvas])P.width=f,P.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:P,boite:R,st:F}of n){M.font=Kv(F),"letterSpacing"in M&&(M.letterSpacing=ij(F)),M.fillStyle=F.color;const $=M.measureText(P),I=parseFloat(F.fontSize)||16;M.fillText(P,R.left,RE($,I,R.top,R.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let k=1/0,E=-1/0,C=1/0,S=-1/0;for(let P=0;P<d;P++)for(let R=0;R<f;R++)(x[(P*f+R)*4+3]??0)<=8||(A.push(R),w.push(P),P<k&&(k=P),P>E&&(E=P),R<C&&(C=R),R>S&&(S=R));if(!A.length)return null;const T=sj(n.map(({boite:P})=>({haut:(P.top-p)*a,bas:(P.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:k,bas:E,gauche:C,droite:S,lignes:T}}function FE(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Yl=Ue.fil;function cj(e,t,n,o,r,s,i,a,c,l){const f=Yl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function lj(e){const t=Yl.effrite;return t.de+e/Math.max(1,Yl.points-1)*t.duree}function uj(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<Yl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<lj(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function hw(e){return e.manges.every(Boolean)}function $E(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/Yl.minceEn));return e.larg*(1+(Yl.mince-1)*n)}const IE=Math.PI*2;function Zv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function oa(e){return Math.abs(Zv(e))}function vc(e){if(Zv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function eM(e){return Math.max(qe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function tM(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function fj(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function _E(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function nM(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*IE;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function ep(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function dj(e){return vI(qe.pas)*e}function qE(e,t){return{parts:Math.max(qe.partsMin.rond,Math.round(IE*e/t)),anneaux:Math.max(qe.anneauxMin,Math.round(e/t))}}function hj(e,t,n,o){const{parts:r}=qE(n,o);return nM(e,t,n,Math.max(eM(n),3*r))}function UE(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*qe.bougeX*a:0,m=h%s?(i()-.5)*qe.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function OE(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function pj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const mj=1e-6;function gj(e,t){const n=t.length/2,o=Zv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<mj)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const yj=1e-6,bj=64;function _y(e,t,n,o){const[r,s,i,a]=_E(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of UE(r,s,i,a,c,l,o)){const h=gj(d,e);h.length&&oa(h)>yj&&f.push(h)}if(f.length>=n||c*l>=bj)return f;c++,l++}}function xj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function pw(e,t,n,o){if(pj(e))return _y(e,t,n,o);const[r,s]=tM(e),i=Math.max(n,Math.round(xj(e)/t)),a=Math.max(qe.anneauxMin,Math.round(Math.sqrt(oa(e)/Math.PI)/t));return OE(r,s,e,i,a,o)}function mw(e,t,n,o,r){const{parts:s,anneaux:i}=qE(n,o);return OE(e,t,hj(e,t,n,o),s,i,r)}function zm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function vj(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||zm(e)&&!e.ar}function Mj(e){return zm(e)&&!!e.ar||e.t==="heart"}const oM=2;function tp(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Td(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Dd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function wj(e,t,n,o){return Aj(e,t,dj(n),o).map(vc)}function Aj(e,t,n,o){const r=e.y??0,s=qe.partsMin;if(e.t==="dot"&&!e.ar)return mw(e.x,r,(e.s??0)*.5,n,o);if(zm(e)&&!e.ar)return pw(NE(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Is(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...UE(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??be,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[..._y(f,n,s.forme,o),..._y(d,n,s.forme,o)]}case"bomb":return mw(e.x,r,Td(e),n,o);case"bombsq":{const i=Dd(e),a=ep(e.x-i,r-i,2*i,2*i,3,qe.pointsCoin);return pw(a,n,s.carre,o)}default:return[]}}function NE(e){return vc(QE(e))}function QE(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return nM(e.x,t,n*.5,eM(n*.5));case"square":return ep(e.x-n/2,t-n/2,n,n,4,qe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return ep(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,qe.pointsCoin)}default:return[]}}function Cj(e,t){const n=e.y??0;if(zm(e))return[QE(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Is(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=jE(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??be;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Td(e);return[nM(e.x,n,o,eM(o))]}case"bombsq":{const o=Dd(e);return[ep(e.x-o,n-o,2*o,2*o,3,qe.pointsCoin)]}default:return[]}}function jE(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const gw=24,kj=22,qy=[12,21],GE=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${qy.join(" ")}${GE.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function zE(e,t,n,o){const r=o/gw,s=a=>t+(a[0]-gw/2)*r,i=a=>n+(a[1]-kj/2)*r;e.moveTo(s(qy),i(qy));for(const[a,c,l]of GE)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const rM=1.2;function wf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Rd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function VE(e,t,n,o,r,s,i=fm.lavis,a=Li.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,wf(r,i.centre)),f.addColorStop(.75,wf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),zE(e,t,n,o),e.fill(),e.globalAlpha=l*s*Li.opacite,e.strokeStyle=Rd(r,Li.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const Lj=(e,t,n)=>e+(t-e)*n,Ej=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Bo(e,t,n,o,r,s,i){const a=_o.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?_o.obstacle:1),c=(r()-.5)*2*_o.ecart,l=_o.loin*s*(.4+.6*r()),f=(r()-.5)*2*_o.tourne,d=n*q/_o.grandit,h=i===void 0?1:_o.grain*Lj(_o.petit,1,Ej(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function JE(e){return!1}function WE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**_o.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function Sj(e,t){return 0}function yw(e,t){return 0}function lo(e){return e/re.ecranRef}const gi=qe.obstacles;function Ti(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Tu(e,t){if(e.t==="couloir")return Is(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??be;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function HE(e,t,n){return Tu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function Pj(e,t){let n=1/0;for(const[o,r,s,i]of Tu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function bw(e,t,n){let o=n?1/0:-1/0;for(const r of Tu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function Tj(e,t,n){return Tu(e,n).every(o=>o[2]<=t)}function Qs(){const e=Vl(He,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:yv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Bd(e,t,n){return sc(e,t+e.ox,n+e.oy)}function sc(e,t,n){return NI(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Uy=3;let ph=null;function Dj(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(ph&&ph.cle===o)return ph.t;const r=Math.max(1,Math.ceil(n/Uy)),s=[];for(let a=0;a<=r;a++)s.push(Bd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(qe.bordNoir*s.length)-1)];return ph={cle:o,t:i},i}function xw(){return u.gcPhase!=="montee"||u.gcT<He?!1:u.gcT>=Dj(Qs())}function Rj(e,t,n){const o=[];for(const[r,s,i,a]of Tu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/Uy)),p=Math.max(1,Math.ceil((d-l)/Uy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function Bj(e,t){let n=1/0;for(const[r,s,i,a]of Tu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Qe.proche*DI(n-bv(t.H),t.dmax);return $I(o)}function Fj(e,t,n=u.gcT,o=!1,r=0){const s=Bj(e,t);if(s>n+r)return s;const i=Rj(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=Bd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function nl(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ti(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ti(e):Ti(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function YE(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?nl(e,"palit",o,o,n):vj(e)?nl(e,"fendu",o,-1,n):Mj(e)&&!(e.t==="heart"&&e.rare)?nl(e,"entier",o,-1,n):nl(e,"palit",o,o,n)}function XE(e){if((e.t==="bomb"||e.t==="bombsq")&&tp(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function $j(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||XE(o),!o.gc)){if(!HE(o,e,t)){o.dead=!0;continue}o.gc=YE(o,n,!1)}}function Ij(e,t,n){XE(e),t.x0=e.x,t.y0=Ti(e);for(const o of wj(e,u.height,lo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function KE(){return 1-(1-Os())*ks()}function Oy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function _j(e){return e.t==="gate"?(e.flash??0)>0?Ja:tt:H}function Ny(e,t){const n=Vl(u.gcT,!1);return n.r>gi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-gi.margeSphere}function ZE(e,t,n,o,r,s,i=0){const a=u.height,c=eS(t,-o,-r),l=i?c:fj(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=tM(l),h=KE();return u.gcPremier.pieces.push({sorte:"eclat",p:Bo(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,lo(a),oa(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Ue.elan*o,encre:Oy(_j(e),h),terne:Oy(tt,h),trait:i}),!0}function qj(e,t,n,o,r){const s=KE(),i=Oy(ku,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Bo(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,lo(u.height)),rang:-1,larg:(e.s??0)*rM,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Li.large})}function Uj(e){const[t,n,o,r]=_E(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function eS(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function Oj(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Qs();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=nl(c,"palit",t,t);else if(HE(c,n,o)&&Tj(c,n,o))c.gc=YE(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ti(c);if(l.px=c.x,l.py=Ti(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Nr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=Fj(c,a,t,!m,m?qe.fleches/q:0);m?g-t<=qe.fleches/q&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(qe.fleches/q)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=bw(c,o,l.sorte==="entier"),p=s&&(Pj(c,o)<gi.pres||f>0&&h<gi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*q>=Ue.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*q>=gi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&Ij(c,l,e);const m=c.x-l.x0,g=Ti(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=eS(M.poly,m,g),[w,k]=tM(A);if(M.tb===1/0&&t>=l.tb&&(b||Bd(a,w,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Ny(w,k))M.avale=t;else{const E=ZE(c,A,t,f,d,e);M.cache=E?t+Ue.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=gi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!Nj(c,l,t,f,d,e)&&f>0&&bw(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Nr(c))&&(c.flash=(c.flash??0)-1)}function Nj(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*rM/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(Ny(e.x,i)?t.avale=n:(qj(e,n,e.x-o,i-r,s),t.cache=n+Ue.relais),!0)}const a=NE(e);return Uj(a)?(Ny(e.x,i)?t.avale=n:(ZE(e,a,n,o,r,s,e.ar?oM:0),t.cache=n+Ue.relais),!0):!1}function Qj(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=nl(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function jj(){for(const e of u.obs)e.gc&&(Nr(e)?e.dead=!0:delete e.gc)}function Gj(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function sM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/gi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/Ue.palit)):1}function zj(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/gi.avale))}function tS(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(qe.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const Af=(e,t,n)=>Math.max(t,Math.min(n,e)),ol=(e,t,n)=>e+(t-e)*n,iM=e=>{const t=Af(e,0,1);return t*t*(3-2*t)},Vj=Math.PI*2,Jh=6,_a=.001,Cf=.999,Jj=He,kl=At(gc),nS=At(Jr)+at.reforme/q,Wj=Math.ceil(Jr+at.reforme/q);function Qy(e,t=!1){return 0}function Hj(e){const t=At(e);return t<kl?t>=Fr()?1:0:(1-Af((t-kl)/(nS-kl),0,1))**2}function vw(e,t=!1){return t?0:e>=gc?1:0}function oS(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const rS=(()=>{const{x0:e,x1:t,y0:n,y1:o}=at.boite,r=at.pas,{queue:s,bec:i}=at.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=Af((d-s)/(i-s),0,1),m=Af(at.hasard*J(Jh,l,f,0)+(1-at.hasard)*p,.001,.999),g=oS(Jj,gc,b=>Hj(b)>=m),y=kl+(1-Math.sqrt(m))*(nS-kl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Ss,tr:y,an:Vj*J(Jh,l,f,1),loin:at.loin+at.plusLoin*J(Jh,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of rS){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function Yj(e){return[]}const sS=[0,1].map(e=>{const t=at.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:at.oeilDe+at.oeilEn*J(Jh,100+e,o,r)});return n});function aM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const yi=2/at.oeil;function Xj(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Ss,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function Kj(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function Zj(e,t=!1){return[]}function cM(e){const t=ur(e).effondrement;return iM((t-qe.zephyr.rouleDe-at.detacheApres)/at.detacheEn)}function eG(e){const t=at.rentre/q;return iM((At(e)-(kl-t))/t)}const jy=oS(_s,gc,e=>cM(e)>0);function tG(e,t){const n=gc-jy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Xv(jy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function nG(e,t){const n=Af(t-jy,0,e.long.length-1);return e.long[Math.floor(n)]}function oG(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:ol(e.xs[r],e.xs[s],i),y:ol(e.ys[r],e.ys[s],i)}}const Vm=e=>3.5*(1+.75*e);function rG(e,t,n,o){const r=cM(e),s=eG(e);if(r<=.01||s>=Cf)return null;const i=nG(o,e),a=Ss*t.echelle,c=Vm(t.peur)*t.echelle,l=at.chevauche,f=1-iM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=oG(o,m),[y,b]=n[h];return{x:ol(ol(g.x,y,f),t.x,s),y:ol(ol(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function Mw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const iS=2*Pe.aller+Pe.tenue,sG=Math.max(iS,Pe.retard+1);function iG(e){return e<0||e>=iS?0:e<Pe.aller?Mw(e/Pe.aller):e<Pe.aller+Pe.tenue?1:1-Mw((e-Pe.aller-Pe.tenue)/Pe.aller)}function aG(e){const t=Math.hypot(1,Pe.haut);return[e*Pe.portee/t,-.35*Pe.portee/t]}function np(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=iG(s),[a,c]=aG(r);return[e+(a-e)*i,t+(c-t)*i]}function aS(e){return e<0?Ni:Cu}const cG=9;function lG(e){u.smoke.push({x:u.birdX+e*cG,y:u.birdY-2,vx:e*Pe.elan,vy:-1.6*Pe.monte,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,pouvoir:e})}function ww(e,t){return e<0?-1:(e===Pe.retard&&lG(t),e+1>=sG?-1:e+1)}function uG(){if(u.apercu)return;const e=Lv()||N1(u.pretBleu,u.slowGauge,u.slowActive),t=Ev()||N1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:ww(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:ww(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function lM(){return u.gcPhase==="montee"&&u.gcT>=He}const kf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Gy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function cS(){return 1-(1-Os())*ks()}function lS(e,t,n,o,r,s,i,a){const c=o/2,l=vc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Bo(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,lo(u.height),oa(l)),poly:l,v:0,encre:s,terne:i})}function Aw(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const Cw=new Map;function uS(e){const t=Cw.get(e);if(t)return t;const n=$h.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;Aw(c,l,e,n*.75)&&r.push({x:c,y:l,encre:Aw(c,l,e)})}const s={pas:n,c:r};return Cw.set(e,s),s}function fG(e,t,n=u.gcT,o=Qs(),r=Math.random){const{pas:s,c:i}=uS(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=kf(Oi),d=Gy(kf(tt),cS());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Bd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&lS(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function fS(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ue.relais}function dG(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!fS(e,n,t))return!1;return!0}function hG(e){return e.porte?kf(Ja):e.pouvoir!==void 0?kf(aS(e.pouvoir)):cv(e.glycine??0)}function pG(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%$h.fil!==0)return;const s=t.fil!==void 0?AM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=hG(t),a=t.pouvoir!==void 0||!!t.porte;lS(e,t.x,t.y,Math.max($h.grainMin,Math.min($h.grainMax,s)),n,a?i:Gy(i,o),Gy(kf(tt),o),r)}let Hu=new Uint8Array(64);function mG(e,t=u.gcT,n=Qs(),o=Math.random){const r=u.smoke;if(!r.length)return;Hu.length<r.length&&(Hu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Bd(n,d.x,d.y)<=t?1:0;Hu[f]=h,s+=h}if(!s)return;const i=Z(),a=cS(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Hu[f]===1;if(h&&!i&&pG(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Hu[d]!==1)}const gG=D0.bouchee/q;function yG(e=Math.random){u.gcPremier=nv(),u.gcPremier.heuresEclats=vF(e),u.gcPremier.bandeau=MF(Jk(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,sv,e),bG(u.gcPremier)}function bG(e){const t=Qs(),n=js(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=sc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>S1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=yd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Gm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(gd(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,sc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>S1?1/0:l}}function dS(){u.gcPremier=nv()}function xG(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?vG(t,n,e):u.gcPhase==="effondrement"&&FG(t,n,e),u.gcPhase==="montee"&&_G(t),SG(t,n),lM()&&mG(t,n),IG(t,n),PG(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of uj(s,n))LG(t,s,a,i,n,e)}t.fils.some(hw)&&(t.fils=t.fils.filter(s=>!hw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+gG>=n&&(o[r++]=i)}o.length=r}function vG(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=CG(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Xl(e,s)||zy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Xl(e,s)&&yd(s)&&zy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&kw(e,t,n,"tawFerveur")}else kw(e,t,n,"tawPauseBtn")}MG(e,t,n),wG(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&pS(e,t,o);for(const o of e.heuresEclats)o===t&&EG(e,t,n)}function MG(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=yd(i),f=l?Gm(l.n,l.i)?.boite:null,d=js();c=f&&f.width>0?sc(Qs(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Xl(e,i)&&zy(e,t,n,i)}}}function wG(e,t,n){if(e.heuresCoeurs.size)for(const o of MC(Math.max(0,u.lives),uM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=gd(o)?.getBoundingClientRect(),i=js();r=s&&s.width>0?sc(Qs(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&hS(e,t,n,o)}}function kw(e,t,n,o){const r={sorte:"case",id:o};if(!Xl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of gS(r,js())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Bo(i,a,t,{sorte:"bandeau"},n,lo(u.height))})}}}function js(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function AG(){return Su(u.gcT,!1)}function uM(e){const t=new Set(K_());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function CG(e,t,n){const o=MC(Math.max(0,u.lives),uM(e));return o.length?(hS(e,t,n,o[0]),!0):!1}function hS(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=gd(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=js();e.pieces.push({sorte:"coeur",p:Bo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,lo(u.height)),rang:o,larg:s.width,couleur:yS(getComputedStyle(r).color)??ku})}function zy(e,t,n,o){const r=yd(o);e.aCacher.push({piece:o,des:t});const s=r?Gm(r.n,r.i):null;if(!s)return;const i=js(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Bo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,lo(u.height)),ch:s.ch,police:Kv(s.st),couleur:Lf(zi(s.st.color)??so(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function pS(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Ue.fil.vide)return;const f=js(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(cj(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,AG(),lo(Q.hauteur),n==="bleue"?Ni:Cu,Q.largeur>0?kG(Qs()):void 0))}const kG=e=>(t,n)=>Math.min(S1,sc(e,t,n));function LG(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=$E(t,r)*Ue.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Bo(a,c,r,{sorte:"cadre"},s,t.s,oa(b)),poly:vc(b),v:0,encre:zi(t.couleur)??so(t.couleur),terne:so(tt)})}function Lw(e,t){return Nr(e)||!!e.gc&&t>=e.gc.tb}function EG(e,t,n){const o=Ue.eclats,r=be/o.mur,s=o.bout*r,i=lo(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ls(x)||Lw(x,t)))for(const A of Is(x,u.height)){const[w,k,E,C]=A.rect;(c(w)||c(E))&&C-k>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ls(x)||x.bouncy||x.libre||Lw(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,k]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,k-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Nl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=Td(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Dd(f),w=Math.floor(n()*4),k=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:k),h=x+(w===2?-A:w===3?A:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=vc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Os();e.pieces.push({sorte:"eclat",p:Bo(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,oa(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Ue.elan*m,encre:Ll(so(H),M),terne:Ll(so(tt),M)})}function SG(e,t){const n=Yj();if(lM()&&at.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const C=Xv(t,{x:u.birdX,y:u.birdY},Ov(!1));if(!C)return;r=C.x,s=C.y,i=C.echelle,a=C.roule}const c=Du(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=Xj(a,c.queue),g=ks(),y=1-(1-Os())*g,b=Ll(so(H),y),M=Ll(so(tt),y),x=zi(Ol(Qr(),g))??so(H),A=Lf(Ll(x,y)),w=lo(u.height),k=(C,S)=>{const T=C*h,P=S*p;return[r+T*f-P*d,s+T*d+P*f]},E=C=>{if(!Kj(C.x,C.y,m))return;const[S,T]=k(C.x,C.y),P=S+Q.origine.x,R=T+Q.origine.y,F=C.s*i/2,$=vc([-F,-F,F,-F,F,F,-F,F]);let I=0;const B=()=>J(6,C.i,50,I++);e.pieces.push({sorte:"miette",p:Bo(P,R,t,{sorte:"zephyr"},B,w,oa($)),poly:$,encre:b,terne:M,lisere:A})};for(const C of n)e.noirZephyr.has(C.i)||E(C)}function PG(e,t,n){const o=mS(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&DG(e,t,n,r,o)}function mS(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<vl-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=TG(n,e)}function TG(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:o_),c=e?.encre??(s&&zi(s.borderTopColor))??so(H),l=Ll(so(tt),Os()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=js(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=r_(m,Math.max(0,p-a/2),Ue.cadre.pas),y=Qs();d=i_(g,(b,M)=>sc(y,b,M),vl,Rk),e&&(d=a_(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function DG(e,t,n,o,r){const s=vc(c_(o,r.largeur));e.pieces.push({sorte:"eclat",p:Bo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,lo(u.height),oa(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function RG(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Xl(e,t){return X_(t)||e.aCacher.some(n=>RG(n.piece,t))}function Ew(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function Sw(e,t,n){const o=Gm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Kv(o.st),couleur:Lf(zi(o.st.color)??so(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function gS(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=yd(e),o=n?Sw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=gd(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...Ew(o,t),rang:e.rang,larg:o.width,couleur:yS(getComputedStyle(n).color)??ku}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=Sw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...Ew(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Lf(zi(r.borderTopColor)??so(H)),barres:Lf(zi(r.color)??so(H))}]}default:return[]}}function BG(e=Math.random){Lm();const t=u.gcPremier,n=js(),o=[],r=d=>{if(Xl(t,d))return;const h=gS(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=Jk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=qe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:_s+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*re.effondrement/q),fait:!1}))}function FG(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||pS(e,t,r.cote);continue}if(!Xl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Bo(i,a,t,{sorte:"bandeau"},n,lo(u.height))})}}}}function $G(){for(const e of u.gcPremier.restes)e.fait=!0}function IG(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ue.relais?!0:(Ay(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function _G(e){const t=Math.max(0,u.lives);for(const n of uM(e))n>=t&&qG(e,n,!1)}function qG(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):Z_(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function zi(e){return PE(e)}function yS(e){const t=zi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function so(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Ll(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Lf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const bS=["montee","effondrement","entree","tube","choix","retour"],Yo=e=>bS.indexOf(e),UG=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function OG(){if(!qs()){if(u.gcOuverture>=0){++u.gcOuverture>=JL&&QG();return}!u.gcGarde&&P1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&yc()),u.flightFrames>=u.gcA&&!ov(u)&&NG()}}function NG(){qs()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&yc())}function QG(){qs()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=xE(Math.floor(x1("tube")()*2**32)),u.gcTube=Jm(),u.gcTube.avance=wS(_s),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,yG(),yc())}function Jm(){const e=u.gcEssais??(u.gcEssais=xE(Math.floor(x1("tube")()*4294967296)));let n=cw(e,o=>v5(o,$1.actif,Or.duree));if(Kl()==="retenir"){const o=n.chemin;n=cw({graine:(e.graine^1540483477)>>>0},r=>v5(r,$1.actif,Or.duree,o))}return CE(Kl())||ev(n),n}function xS(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!Qm(Kl())?null:(rg?.tube!==e&&(rg={tube:e,ch:XL(ME(e,u.gcEssais),!0)}),rg.ch)}let rg=null;function Kl(){return u.gcQuestion?.mode??null}function fM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=UQ(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&RR(r.mode),n.attend=!1,r.mode==="retenir"){const s=Jm();aF(n,s),s.attend=!1,u.gcTube=s}else CE(r.mode)||ev(n)}const jG={effondrement:_s,entree:Lk,tube:Jr};function GG(e){u.gcPhase=e;const t=jG[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{$j(),BG(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&km(),u.relic&&u.relic.trem===void 0&&yc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,dv(.4));break}case"entree":Qj(),$G();for(const n of UG)Ay({sorte:"case",id:n});Ay({sorte:"nom"});break;case"tube":{dS(),Gj();const n=u.gcTube??(u.gcTube=Jm());if(gm(n,0),n.peur=qe.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};fF(n,EE(o,Ov(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&Qm(Kl())&&(u.gcChoix=XL(ME(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,ym(),Av(),D("tawStick")?.classList.add("on");break}}function vS(e){D("taw")?.classList.toggle("cadre-casse",e)}function MS(){return D("taw")?.querySelector(".g-cadre")??null}let rl=-1;function zG(e){const t=MS();if(e>=1){rl>=0&&t?.style.removeProperty("border-color"),rl=-1;return}const n=Math.round(Math.max(0,e)*100);n!==rl&&(rl=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Vy(){const e=Z();u.gcPhase==="retour"&&zG(qk(yr(),e)),vS(D_(u,e))}function VG(){vS(!1),rl>=0&&MS()?.style.removeProperty("border-color"),rl=-1}function sl(e){for(;Yo(u.gcPhase)<Yo(e);)GG(bS[Yo(u.gcPhase)+1])}function JG(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Ns(e)?t>=ne.encre+Ps/1e3:Z()?t>=gr.disperse:e.verdict>=WG}const WG=Math.max(2,Math.ceil(KN/q));function Pw(e){const t=u.gcEssais;if(!t)return;e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube";const n=u.gcTube;u.gcTube=Jm(),n&&(t.ciel=_O(t.ciel,n,u.gcTube)),t.avance=u.gcTube.avance,Pd(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on")}function HG(){Wm();const e=j8*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const YG=_s;function wS(e){return(At(e)+1-At(Jr))*_.vitesse*q}function XG(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>YG||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function KG(){const e=u.gcChoix;if(Qm(Kl())&&(!e||!Ns(e)))return;const t=ne.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function ZG(e){if(!qs())return;u.gcT++,XG(),Yo(u.gcPhase)<Yo("tube")&&(sl(e_(u.gcT).phase),xG(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(gm(u.gcTube,wS(u.gcT)),u.gcTube.peur=pf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=_.chute?Pw(!1):(o=Pd(n,u.gcT,Z()))>=0?bQ(o)&&A5(t,0):(n?.cartes&&(n.cartes=null),A5(t,e),t.sortie>=0&&sl("choix"),!Qm(Kl())&&t.sortie*q>=rC&&sl("retour"),u.gcChoix&&YN(u.gcChoix),JG()&&(Ns(u.gcChoix)?sl("retour"):Pw(!0)))}if(u.gcPhase==="retour"){const n=xy();if(++u.gcRetour,!n&&xy()&&KG(),u.gcRetour>=p_){HG();return}}Vy()}function ez(e){if(!(!qs()||Yo(u.gcPhase)>=Yo(e))){if(e==="choix"){sl("tube"),Vy(),fM("deux",!1),bF(u.gcTube);return}sl(e),mS(),Vy()}}const tz=6;function Oce(){!qs()||Yo(u.gcPhase)>Yo("tube")||(Yo(u.gcPhase)<Yo("tube")&&ez("tube"),fM("deux",!1),yF(u.gcTube,tz))}function Wm(){jj(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,dS(),Av(),Hk(null),D("tawStick")?.style.removeProperty("opacity"),VG();for(const e of Jy)e()}const Jy=[];function Fd(e){Jy.includes(e)||Jy.push(e)}const Wy=Math.PI*2,Wh=()=>(Q.hauteur||re.ecranRef)/re.ecranRef;function AS(e){const t=Su(0,e);return{x:t.x,y:t.y}}function nz(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function dM(e){if(e)return null;const t=xN(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=AS(e),o=nz(n.x,n.y),r=MN(t,o,Wh());return r?{o:r,x:n.x,y:n.y,anneaux:wN(r,o)}:null}function sg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const Tw=new WeakMap;function oz(e){let t=Tw.get(e);return t||(t=document.createElement("canvas"),Tw.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function CS(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Wy),o>0&&e.arc(t,n,o,0,Wy,!0)}function Dw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),CS(e,r,s,a,l),e.clip();for(const[x,A,w,k]of c){const E=Math.max(x,g),C=Math.max(A,y),S=Math.min(w,b),T=Math.min(k,M);if(S-E<.5||T-C<.5)continue;const P=r+(E-r)/h,R=s+(C-s)/h;e.drawImage(t,P*p,R*m,(S-E)/h*p,(T-C)/h*m,E,C,S-E,T-C),qm(e.canvas,(S-E)*p,(T-C)*m)}e.restore()}function kS(e,t,n,o,r,s,i){if(!s.length)return;const a=NL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];Dw(e,a,t,n,o,r,g,0,sg(o,r,g.a,g.b,t,n))}e.restore();return}const c=oz(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=sg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)Dw(c,a,t,n,o,r,m,m.a,sg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",CS(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),qm(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function rz(e,t,n,o){const r=Lt.point,s=CN(u,Wh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Wy);const i=Math.min(1,s.coeur/(r.coeur*Wh()));e.lineWidth=2*r.contour*Wh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function sz(e,t,n,o=Z()){if(u.gcOuverture<0)return;const r=dM(o);r&&kS(e,t,n,r.x,r.y,r.anneaux,!1)}function iz(e,t,n){if(u.gcOuverture<0)return;const o=dM(Z());if(!o)return;const r=Q.origine;kS(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const az="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",q0=new Map;function Rw(){for(const e of q0.keys())e.style.removeProperty("translate");q0.clear()}function cz(){const e=u.gcOuverture>=0?dM(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){q0.size&&Rw();return}const n=t.getBoundingClientRect();for(const o of ao(az)){let r=q0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},q0.set(o,r),Fd(Rw)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Vh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function lz(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=AS(t);rz(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const uz=60,fz=5e3;let hM="",Hy=null,Vc=null,Er=null,rt=null,pM=null,Ef=null,mM="",Zl=-1/0,Yy=-1/0,qa=null,Sf=!1,Bw=0,Fw=0,$w=!1;const wo=[],il=[];function Xy(){rt&&(rt.width=0),rt=null,pM=null,Ef=null,mM="",Er=null,Vc=null,hM="",Hy=null,Zl=-1/0,Yy=-1/0,qa=null,wo.length=0,il.length=0}const dz=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function hz(){return dz()&&u.gcT>=He-uz?!0:(hM&&Xy(),!1)}const pz=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function LS(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function Iw(e,t,n){rt||(rt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);rt.width=Math.max(1,Math.ceil(e*o)),rt.height=Math.max(1,Math.ceil(t*o));const r=rt.getContext("2d");if(!r){rt=null;return}r.setTransform(o,0,0,o,0,0),pM=n.peindre(r),Ef=n.teinte,mM=LS(Ef(e/2,t/2)),Er&&WI(Er,n.astres),Zl=He-1,wo.length=0,il.length=0}const sn=new Float32Array(8),mz={};function gz(e,t){const n=Er,{i0:o,i1:r}=GI(n,Zl,e);if(Zl=e,r<=o||!rt)return;const s=rt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=lo(t);for(let a=o;a<r;a++){const c=n.ordre[a];Ck(n,c,sn),s.moveTo(sn[0],sn[1]);for(let y=2;y<8;y+=2)s.lineTo(sn[y],sn[y+1]);if(s.closePath(),!n.envol[c])continue;jI(n,c,sn);const l=(sn[0]+sn[2]+sn[4]+sn[6])/4,f=(sn[1]+sn[3]+sn[5]+sn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=sn[y]-l,h[y+1]=sn[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Bo(l,f,d,{sorte:"ciel"},tr(zI(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||wo.push({p:m,poly:h,couleur:LS(Ef?Ef(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function yz(e){let t=0;for(const r of wo)r.fin>e?wo[t++]=r:il.push(r.p);wo.length=t;const n=D0.bouchee/q;let o=0;for(const r of il)r.tb+r.T>e-n&&(il[o++]=r);il.length=o}function bz(e,t,n,o){$w||(Fd(Xy),$w=!0);const r=u.gcT;if((Hy!==u.gcDefile||e!==Bw||t!==Fw)&&(Xy(),Hy=u.gcDefile,Bw=e,Fw=t,hM=`${e}x${t}`),!Er){if(Vc||(Vc=QI(e,t,Su(He),mz,uk(Qe.envol*Qe.densite),fz)),r>=He){for(let i=Vc.next();;i=Vc.next())if(i.done){Er=i.value;break}}else if(r!==Yy){Yy=r;const i=Vc.next();i.done&&(Er=i.value)}}return qa=r,Sf=o,r<He||!Er?{pouls:0,peint:!1}:r>Fr()&&!wo.length?(rt&&(rt.width=0),rt=null,{pouls:yw(),peint:!0}):((!rt&&r<=Fr()||rt&&r<Zl)&&Iw(e,t,n()),!o&&rt&&r>Zl&&gz(Math.min(r,Fr()),t),yz(r),{pouls:yw(),peint:!0})}const xz=[...ws.echos,[0,_o.opacite]],vz={x:0,y:0,e:0,rot:0,u:0,vers:0},Rc=new Map;function Mz(e,t,n,o,r){const s=o.e*(1+ws.etire*o.u*o.u)*n,i=o.e*(1-ws.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function _w(e,t,n,o){const r=qa;let s=0;for(const i of t){if(o&&(r-i.p.tb<ws.echoDes*i.p.T||!JE(i.p)))continue;const a=WE(i.p,r-o*i.p.T,n.x,n.y,vz);a&&(s||e.beginPath(),Mz(e,i.poly,1,a,0),s++)}return s>0}function qw(){return!Sf&&rt?rt:null}function wz(e,t,n,o){const r=qa??u.gcT;if(jO(e,t,n),rt){const s=e.globalAlpha;Sf&&(e.globalAlpha=s*(1-pz((r-He)/(Fr()-He)))),e.drawImage(rt,0,0,rt.width,rt.height,0,0,t,n),e.globalAlpha=s}return o&&!Sf&&wo.length&&Az(e,o),pM}function Az(e,t){for(const s of Rc.values())s.length=0;for(const s of wo){let i=Rc.get(s.couleur);i||(i=[],Rc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Rc)i.length||Rc.delete(s);const n=mM||wo[wo.length>>1].couleur,o=e.globalAlpha,r=MI();for(const[s,i]of xz)if(!(s&&!r)){if(e.globalAlpha=o*i,s){_w(e,wo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Rc)_w(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Cz(){return!Er||qa===null?null:Sf?qa>=Fr():JI(Er,qa)}const kz={x:0,y:0,e:0,rot:0,u:0,vers:0},Pf=[...ws.echos,[0,_o.opacite]],Uw=new WeakMap;function Lz(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(D0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=Sj(s.p))}return Math.min(D0.poulsMax,e+o*D0.pouls)}function Ez(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)$z(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/Ue.palit;i<=0||(e.globalAlpha=i,ig(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Pz();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-tn((r-s.p.tb)*q/Ue.efface);if(i<=0)continue;e.globalAlpha=i,ig(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}JE(s.p);for(let i=0;i<Pf.length;i++){const[a,c]=Pf[i];if(a)continue;const l=WE(s.p,r-a*s.p.T,t.x,t.y,kz);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Tz(i,a>0,s,l,f);continue}e.globalAlpha=c,ig(e,s,l,f)}}Dz(e)}e.restore()}function Sz(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<vl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-tn((o-vl)/(Rk-vl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const gM=Pf.map(()=>[new Map,new Map,new Map]),ES=new WeakMap;function Pz(){for(const e of gM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Tz(e,t,n,o,r){const s=Bz(n),i=Fz(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=gM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&ES.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+ws.etire*o.u*o.u),d=o.e*(1-ws.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function Dz(e){for(let t=0;t<Pf.length;t++){const n=Pf[t][1],o=gM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=oM,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?ES.get(s):void 0;l&&(e.globalAlpha=n*at.lisereA,e.lineWidth=at.lisere,e.strokeStyle=l,e.stroke())}}}}function ig(e,t,n,o){const r=n.e*(1+ws.etire*n.u*n.u),s=n.e*(1-ws.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Uw.get(t);i===void 0&&(i=RE(e.measureText(t.ch),t.corps,-t.h/2,t.h),Uw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":VE(e,0,0,t.larg,t.couleur,1,fm.cueilli,t.bord??Ue.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const ag=8,Ow=new WeakMap,mh=new Map,Rz=512;function Bz(e){let t=Ow.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},Ow.set(e,t)),t}function Fz(e,t,n){const o=Math.max(0,Math.min(ag-1,Math.floor(n*ag)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=mh.get(s),r===void 0){const i=o/(ag-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,mh.size>=Rz&&mh.clear(),mh.set(s,r)}t.crans[o]=r}return r}function $z(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/Ue.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=$E(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const kt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],me=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Tt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function or(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Vi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const El=1-Jt.part,Nw=Math.min(Jt.passage,Jt.part/2),op={midi:El/2,crepuscule:El,minuit:El+Jt.part/2},gh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:op.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:op.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:kt(e.haut),bas:kt(e.bas),encre:kt(e.encre),soleil:kt(e.soleil)}));function SS(e){let t=0;for(;t<gh.length-2&&e>gh[t+1].h;)t++;const n=gh[t],o=gh[t+1],r=or((e-n.h)/(o.h-n.h));return{haut:me(n.haut,o.haut,r),bas:me(n.bas,o.bas,r),encre:me(n.encre,o.encre,r),soleil:me(n.soleil,o.soleil,r)}}function $d(e){return e<=El?0:Math.min(or((e-El)/Nw),or((1-e)/Nw))}const PS=kt("#EEF1F5"),TS=kt("#1E2947"),Iz=me(PS,TS,Jt.haut),_z=me(PS,TS,Jt.horizon),DS=kt("#141A33");function eu(e,t,n,o=0){const r=Oz(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Ky(r.haut,qz,Ft.fonceHaut*o,Ft.encreCiel),bas:Ky(r.bas,Uz,Ft.fonceBas*o,Ft.encreCiel),contraste:r.contraste*(1+.15*o)}}const qz=kt("#0F1426"),Uz=kt("#232B45"),Qw=kt(H);function Ky(e,t,n,o){if(jw(Qw,me(e,t,n))>=o)return me(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;jw(Qw,me(e,t,a))>=o?r=a:s=a}return me(e,t,r)}function RS(e){return Ky(e,DS,Ft.nuee,Ft.encreMin)}function BS(e,t){return t<=0||e.nuit<=0?e:{...e,haut:me(e.haut,RS(e.haut),b$(t))}}function Oz(e,t,n){const o=SS(e),{trou:r}=t;let s=me(o.haut,kt("#F2D6CC"),n*gs.force),i=me(o.bas,kt("#F7E4DC"),n*gs.force*.8),a=me(o.encre,kt("#5C1A10"),n*gs.encre);s=me(s,kt("#D9D7CF"),r*.9),i=me(i,kt("#E6E4DD"),r*.7),a=me(a,kt("#0B0B07"),r);const c=$d(e),l=Bt.contraste*(1+.6*r)*(1-yM(t))*(1+(Jt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=me(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Iz),bas:f(o.bas,i,_z),encre:f(o.encre,a,DS),soleil:o.soleil,contraste:l,hautJour:s}}function rp(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function jw(e,t){const n=rp(e),o=rp(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const Nz=SS(op.midi).haut;function Zy(e,t){const n=(rp(e.haut)+.05)/(rp(Nz)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Jt.suit*(1-Gw(o)/Gw(t))}function Gw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const FS=.28,Qz=.163;function $S(e){return 1-Jt.teinte*Math.min(1,Math.max(0,e))}function Qr(){const e=pd(),t=BS(eu(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=Zy(t,FS)/$S(t.nuit);return kt(We).map(o=>Math.min(255,Math.round(o*n)))}function jz(e,t){const n=((e+t)/Jt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Po=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function Gz(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function yM(e){const{paliDefi:t,paliDedale:n}=Bt;return e.defi*(t+(n-t)*(e.dedale??0))}const bM=667,Id=375,IS=16,Ea=Math.ceil(Math.max(IS,he.trait.long)*he.rouge.couchee*1.3)+4,_S=4,zz=Math.max(IS,he.trait.long*1.5)+4;function Vz(e){return 1+he.profondeur*(e-.5)}const Jz=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),eb=10,sp=31,go=(()=>{const e=Vi(sp),t=Vi(sp+2);return Array.from({length:Jz},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:Vz(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function Wz(){const e=go.length,t=Vi(sp+1),n=Vi(sp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:qS(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function qS(e){return he.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:Bt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Vi(Bt.graine+1),allure:Bt.allureCalme,largeur:bM,hauteur:Id,pouvoirs:{bleu:0,rouge:0},pluie:Wz(),couloirs:ZU(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function tb(e=Date.now()){const t=e/1e3/Bt.duree;nb=ob!==void 0?ob:Hz()?op.minuit:null,Q.heure=nb??t%1,Q.jours=Math.floor(t)%Jt.lunaison}let nb=null,ob;function Nce(e,t=Date.now()){ob=e,tb(t)}function Hz(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function US(e){const{monte:t,tient:n,retombe:o}=gs;return e<0?0:e<t?or(e/t):e<t+n?1:1-or((e-t-n)/o)}function Yz(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||q4()?1:0,dedale:q4()?1:0}}function Xz(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function Kz(e,t){const n=Q.hauteur,o=Po[e],r=vM(n)[e].pts,s=VS(t+Q.defile*o.vit,MM(e,n))/(n/Id);return r[Math.min(r.length-1,Math.round(s/2))].y}function Zz(){const e=Q,t=Vi(Bt.graine+2+u.defisGagnes),n=Mn.plan,o=[.7,1,1.4][n],r=e.largeur*Mn.depuis,s=Math.ceil((Mn.oiseaux-1)/2)*12*o,i=Array.from({length:Mn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:Kz(n+1,r-m*Mn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(bM*(1-Mn.depuis)+40+s),l=Math.round(Mn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*Mn.cime,duree:l,oiseaux:i}}function eV(e,t,n){const o=n-t.rang*Mn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=or(r*3),c=Mn.serre+(1-Mn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(Mn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:or(o/14)*or((e.duree-o)/10)}}function tV(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=Mn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!_v()?Zz():e.fete&&++e.fete.age>Mn.etale+e.fete.duree&&(e.fete=null)}function nV(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Bt.allureCalme}function oV(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function OS(e,t){return{lx:e+2*Ea,ly:t+_S+zz}}function NS(){const e=Math.min(2,Q.largeur*Q.hauteur/(bM*Id));return Math.min(go.length,Math.round(he.gouttes*e*(1+p$())))}function rV(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function rb(e,t){return or((e-t*he.tour)/(1-he.tour))}function sV(){const e=Q.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+Ea+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function QS(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function jS(e){const t=he.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function iV(e,t){let o=0;for(let r=0;r<48;r++)o+=jS(e+(r+.5)/48*t);return o/48}function cg(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function GS(){return Math.min(go.length,Math.ceil(NS()*(1+he.rideaux.part))+eb)}function aV(e){const t=Q,n=t.pluie,o=1/(he.fondu*60),r=oV();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=rV(t.image),i=.55+.45*$C(),a=(uv()-te.penteMin)/(te.penteMax-te.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=OS(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(sV(),n.prochainCoup=qS(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Ea)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=NS(),p=iV(-Ea,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=GS();for(let b=0;b<y;b++){const M=go[b],x=rb(t.pouvoirs.bleu,M.tour),A=rb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,k=n.x[b]*l-Ea,E=n.coups.length?QS(k):0,C=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),S=s+he.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),P=1.2+M.v,R=w*C+A*i*P,F=w*(T-S*C)-A*i*c*P,$=w*(1+he.profondeur*(1.2*M.z-.6))+A,I=F+(x*he.bleu.remonte-$*he.emport)*e,B=n.x[b]+I/l,U=n.y[b]+R/f;n.x[b]=B-Math.floor(B),n.y[b]=U-Math.floor(U),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=R>.01?F/R:0;const O=he.rideaux.part*(jS(n.x[b]*l-Ea)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+eb/2-b)/eb))}}function cV(){const e=Q;e.image++;const t=1/(Bt.passage*60),n=Yz();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=gs.monte+gs.tient+gs.retombe&&(e.coupAge=-1)),e.allure+=(nV()-e.allure)*Bt.lissage;const o=e.allure*(1-Bt.freinDefi*e.etats.defi);e.defile+=o,e.heure=nb??e.heure+1/(Bt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Jt.lunaison);const r=_v();h$($d(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<Bt.vols/3600&&!r&&Xz();for(const s of e.vols)s.x-=.35+o*Po[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),tV(),aV(o),nO(e.couloirs)}let Yr=null;function xM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function zw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let yh=null;function vM(e){if(yh&&yh.H===e)return yh.plans;const t=Vi(Bt.graine),n=Po.map((o,r)=>{const s=Gz(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return yh={H:e,plans:n},n}const lV=14,uV=e=>(30+150*(1-Bt.brume))*(e/375),fV=()=>.06+.3*(1-Bt.brume);function dV(e){return 1+Bt.flou*e.flouMul*.5}function hV(e,t,n){const o=dV(e),r=xM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])zw(i,a,h,0,n),i.fill();const c=lV,l=uV(n),f=fV(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])zw(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function pV(e,t){if(Yr&&Yr.W===e&&Yr.H===t)return Yr;const n=xM(e,t);if(!n)return null;let o=Yr&&Yr.H===t?Yr.masques:null;if(!o){const r=vM(t);o=[];for(let s=0;s<Po.length;s++){const i=hV(Po[s],r[s],t);if(!i)return null;o.push(i)}}return Yr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Yr}let bh=null;function zS(e){if(bh&&bh.H===e)return bh.m;const t=e/Id,n=vM(e),o={vit:Po.map(r=>r.vit),periode:Po.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return bh={H:e,m:o},o}function MM(e,t){return Po[e].periode*(t/Id)}const VS=(e,t)=>(e%t+t)%t;function Sl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=MM(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-VS(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Tt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let lg=null;const ug=new WeakMap;function JS(e){if(!ug.has(e)){if(!lg){const t=xM(160,160);if(!t)return null;const n=Vi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);lg=t[0]}ug.set(e,e.createPattern(lg,"repeat"))}return ug.get(e)??null}const mV=kt(Ni),gV=kt(Cu);function WS(e,t,n,o){const r=Q.pluie,s=GS(),{lx:i,ly:a}=OS(t,n),c=w=>r.x[w]*i-Ea,l=w=>r.y[w]*a-_S,f=(w,k,E=1)=>{const C=c(w),S=l(w);e.moveTo(C,S),e.lineTo(C-r.couche[w]*k*E,S-k)},d=YU(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,go[w].l*go[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=_L();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-rb(y,go[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:k,epaisseur:E}=cg(w);e.lineWidth=E,e.strokeStyle=Tt(o,k),e.beginPath();for(let C=0;C<s;C++){const S=go[C];S.plan===w&&b(C)===1&&g(C)&&!m(C)&&f(C,S.l*S.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Tt(o,k*(1-d.k)),e.beginPath();for(let C=0;C<s;C++){const S=go[C];S.plan===w&&b(C)===1&&g(C)&&m(C)&&f(C,S.l*S.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const k=b(w);if(k<=0||k>=1||!g(w))continue;const E=go[w],{encre:C,epaisseur:S}=cg(E.plan),T=m(w)?1-(d?.k??0):1;T<=0||(e.lineWidth=S,e.strokeStyle=Tt(o,C*k*T),e.beginPath(),f(w,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=me(o,mV,he.pigment),x=me(o,gV,he.pigment),A=he.bleu.point;e.strokeStyle=Tt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,go[w].l);e.stroke(),e.fillStyle=Tt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const k=c(w),E=l(w);e.moveTo(k+A,E),e.arc(k,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const k=r.bleu[w],E=r.rouge[w],C=b(w);if(C<=0||k===0&&E===0||(k===1||E===1)&&C===1)continue;const S=go[w],T=cg(S.plan),P=1-k-E,R=me(me(o,M,k),x,k<1?E/(1-k):0),F=C*(P*T.encre+k*he.bleu.encre+E*he.rouge.encre),$=S.l*(P*S.kz+E);$>.3&&(e.strokeStyle=Tt(R,F),e.lineWidth=P*T.epaisseur+k*.7+E*.9,e.beginPath(),f(w,$),e.stroke()),k>0&&(e.fillStyle=Tt(R,F),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*k),0,7),e.fill())}}function yV(e,t,n,o){const r=t.k;e.strokeStyle=Tt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function bV(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=eV(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Tt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function HS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/El));return{sx:e*.72,sy:t*(.42-.22*o+.3*$d(n)),mx:e*.2,my:t*.2}}function xV(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function vV(){return!!u.dlLab||_v()||u.gcOuverture>=0}function MV(){const e=Z()?0:US(Q.coupAge),t=eu(Q.heure,Q.etats,e,pd());return[...t.bas,...t.encre,255*yM(Q.etats),...qO(u,Cz())]}function wV(e){return e<.7?or(e/.7):or((1-e)/.3)}function YS(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Pl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=YS(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Tt(r,.55*Bt.brume*wV(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function AV(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),WS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function CV(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=YS(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Pl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function kV(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=Po[n],d=Q.defile*f.vit,h=me(r,s,Math.min(1,i*f.prof));if(a){const A=v_(n,o);if(A<=0)return;Sl(e,t,n,d,h,0,A),Pl(e,f,c,l,r,A);return}const p=zS(l),m=l/Dy,g=x_(n,o,c,l,SO(p,n)*m);if(!g)return;if(g.sec){Sl(e,t,n,d,h),Pl(e,f,c,l,r);return}const y=ve.monts,b=me(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=me(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:MM(n,l),crete:A=>EO(p,n,A/m)*m,perle:M,grain:null};Sl(e,t,n,d,b,0,1,A=>KO(A,c,l,{...x,grain:JS(A)},g)),Pl(e,f,c,l,r,g.brume)}function XS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Tt(g)),A.addColorStop(1,Tt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=$d(c.heure),{sx:k,sy:E,mx:C,my:S}=HS(n,o,c.heure);if(w<.99&&(e.fillStyle=Tt(me(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Jt.lueur>0){const P=Jt.lueurPortee*p,R=e.createRadialGradient(C,S,6*p,C,S,P);for(let F=0;F<=8;F++)R.addColorStop(F/8,Tt(Tf,.55*Jt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=R,e.fillRect(C-P,S-P,P*2,P*2)}const T=me(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Tt(me(T,Tf,m)),xV(e,C,S,16*p,jz(c.jours,c.heure)),e.fill(),oy(e,n,o,l,p,1),Sl(e,t,1,c.defile*.04,me(y,b,Math.min(1,x*.35)),o*.7),L$(e,n,o,l,RS(g),a,c.defile,c.image),jC(e,l,p,0,y,c.defile,f),A}const fg=8;function LV(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=$d(a.heure),{sx:y,sy:b,mx:M,my:x}=HS(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,k=me(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),C=me(me(f,d,Math.min(1,p*1.7)*(1-r*.7)),Tf,c),S=Jt.lueurPortee*m;return{peindre:T=>XS(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,P)=>{const R=(Math.min(fg-1,Math.floor(Math.max(0,P/n)*fg))+.5)/fg;let F=me(l,f,R);A>0&&Math.hypot(T-y,P-b)<A&&(F=me(F,k,E));const $=Math.hypot(T-M,P-x);return c>.01&&Jt.lueur>0&&$<S&&(F=me(F,Tf,.55*Jt.lueur*c*Math.pow(1-$/S,2))),$<16*m&&(F=C),F},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function EV(e,t,n){if(t<1||n<1)return;const o=pV(t,n);if(!o)return;const r=Q,s=Z(),{trou:i}=r.etats,a=yM(r.etats),c=a/Bt.paliDedale,l=s?0:US(r.coupAge),f=pd(),d=eu(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=yN(n,r.defile,()=>zS(n),s),M=hz()?bz(t,n,()=>LV(o,t,n,l?eu(r.heure,r.etats,0,f):d,c,i,f),s):null,x=QO(e,t,n,r.origine,Lz(M?.pouls??0,s));if(x?.couvre){e.save(),GO(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Ft.defi*r.etats.defi),k=g$(w,A),E=M?.peint?wz(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):XS(e,o,t,n,d,{lueurs:k,attenue:w},{ef:c,et:i},f),C=u.gcPhase==="retour"?yr():null;for(let P=0;P<Po.length;P++){const R=Po[P];if(C!==null)kV(e,o,P,C,m,g,y,s);else if(!b)Sl(e,o,P,r.defile*R.vit,me(m,g,Math.min(1,y*R.prof))),Pl(e,R,t,n,m);else if(!b.parti[P]){const $=me(m,g,Math.min(1,y*R.prof)),{dec:I,opacite:B}=b,U=qw();Sl(e,o,P,I[P],$,0,B[P],null,U),U?CV(e,o,R,m,B[P],U):Pl(e,R,t,n,m,B[P])}const F=me(m,g,Math.min(1,y*(R.prof+.25)));for(const $ of r.vols)$.plan===P&&yV(e,$,n,F);r.fete&&r.fete.plan===P&&bV(e,r.fete,me(m,g,Math.min(1,y*(R.prof+.25)*Mn.encre))),P===0?(oy(e,t,n,k,A,.35),jC(e,k,A,1,m,r.defile,w)):P===1&&oy(e,t,n,k,A,.12)}const S=y/(1-a)*kn.encre;if(lO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Po.map(P=>Tt(me(m,g,Math.min(1,S*P.prof)))),image:r.image}),!s){const P=me(me(m,g,Math.min(1,y*1.8)),F1,.5*y$(k)),R=b?qw():null;R?_L()<1&&AV(e,o,P,R):WS(e,t,n,P);const F=me(m,g,Math.min(1,y/(1-a)*1.8));uO(e,r.couloirs,r.origine.x,r.origine.y,$=>Tt(F,$))}const T=JS(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){Sz(e,s),Ez(e,x.sphere,s);const P=Nv(u,s);fN(e,t,n,x.sphere,P),HO(e,x,t,n,Tt(g)),dN(e,t,n,x.sphere,P)}if(sz(e,t,n,s),i>.01){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}if(l*gs.bords>.005){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(150,30,20,0)"),P.addColorStop(1,`rgba(150,30,20,${(.18*l*gs.bords).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}C!==null&&x&&ZO(e,t,n,C,p,m,Tf,s,P=>WO(P,x,t,n)),e.restore()}const Tf=kt(We),De={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Du(){return FF(u.smokeTimer,u.agite,u.penche)}function SV(e){const t=Math.abs(e),{min:n}=De.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function PV(e){const[t,n]=NF(e);return[t+De.recul,n*(1-De.recul/4)]}function TV(e){const t=Du(),[n,o]=e==="queue"?PV(t.queue):QF[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function Vw(e,t,n,o,r){const[s,i]=TV(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function DV(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),Vw("queue",o.queue,De.vie,De.eventail,n);const r=SV(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=De.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(De.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);Vw(r.de,o.filPointe,i,a,n)}function tu(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function wM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function KS(e){const t=De.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function ZS(e){return 1-wM((tu(e)-KS(e))/De.bascule.fondu)}function e9(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function RV(e){return wM(e9(e))}function BV(){const e=De.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=KS(n);if(tu(n)<o)continue;n.defait=!0;const r=n.large??De.eventail,s=e.chance*(r/De.eventail)*(n.dePointe?De.pointe.bouffees:1);if(Math.random()>=s)continue;const i=AM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:De.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/De.eventail)*Math.max(e.col,t9(n))-i),a:bm*(n.life/n.maxLife)*e.densite,fondu:De.bascule.fondu*n.maxLife,avance:(tu(n)-o)/De.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function FV(e){return Math.min(1,(e.debut??De.bascule.debut)+(e.avance??0)*De.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function $V(e){return Q.pluie.coups.length?QS(e+(Q.largeur-u.width)/2):0}function IV(){if(Z())return;const e=De.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?FV(n):tu(n),e.depart),r=$V(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+De.coup.agite*r)*i*o,n.x-=De.coup.etire*r*o,n.bulle){const a=wM(e9(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function AM(e){const t=e.large??De.eventail,n=e.dePointe?De.pointe.trait:De.trait;return(n+(t-n)*Math.pow(tu(e),De.courbe))*t9(e)*(1-De.bascule.amincit*(1-ZS(e)))}function _V(e,t){const n=De.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function t9(e){const t=De.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(tu(e),t.depart)*(2*r-1)}function qV(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=AM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let $t=Dt;function n9(e,t){const n=$t;$t=e;const o=t();return $t=n,o}function Mr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=iv(e),s=av(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=$t;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,$t=h/n;const p=t();return u.birdX=f,u.birdY=d,$t=h,p}function o9(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return T1(u.birdX,u.birdY,$t,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return T1(u.birdX,u.birdY,$t,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<($t+n)*($t+n)}function r9(){const{birdX:e,birdY:t}=u,n=$t*.7;return[[e,t],[e-$t,t],[e+$t,t],[e,t-$t],[e,t+$t],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function CM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??be,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of r9())if(Zg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Zg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function UV(e){const t=kC(e);for(const[n,o]of r9())if(Zg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function kM(e){return dd(e,u.height).some(([t,n,o,r])=>T1(u.birdX,u.birdY,$t,t,n,o-t,r-n))}function Jw(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<($t+t)*($t+t)}function OV(e,t){return T1(u.birdX,u.birdY,$t,e.x-t,(e.y??0)-t,t*2,t*2)}function s9(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??be;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+$e()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+$e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function NV(){Ki("ramassable");const e=u.width+22;u.relic={x:e,y:s9(e,13),s:13,bob:0,rot:0}}function QV(){Ki("ramassable");const e=u.width+22;u.braise={x:e,y:s9(e,11),s:11,bob:0,rot:0}}const sb={taille:15,pousse:2.4};function jV(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<sb.taille}function GV(e){if(!Mr(e,()=>o9(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Dt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Es(e),e.vx0=r*sb.pousse,e.vy0=s*sb.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function zV(){if(u.svPhase==="none"){rv(u)||(u.svTimer--,u.svTimer<=0&&VV());return}u.svT++,u.svPhase==="salve"&&u.svT>=wn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=wn.repit&&(u.svPhase="none",u.svT=0,ud(u,"sv"))}function VV(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,yc(),km()}function JV(){return u.svPhase==="repit"}function WV(e){return Math.max(wn.intervalleMin,Math.round(e/wn.cadence))}function HV(){return Math.max(wn.mecheMin,ok(ro(wn.pres,wn.loin)))}function YV(e){const t=e<wn.carrees,n=t?e/wn.carrees:(e-wn.carrees)/(1-wn.carrees),o=n<wn.gigognes?"gigogne":n<wn.gigognes+wn.muettes?"muette":"simple";return{carree:t,variante:o}}function XV(e,t,n,o,r=wn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function KV(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const Ww={meche:HV,hauteur:(e,t)=>XV(e,KV(),t,u.height-t)};function ZV(){Ki("decor");const{carree:e,variante:t}=YV($e());e?Uh(t,Ww):qh(t,Ww)}function eJ(){u.bouOn=!1,u.bouT=0,u.bouPh=0,n$()}function tJ(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=te.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function i9(){Ev()&&tJ()}function ib(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function nJ(e){return n9(te.r,()=>Mr(e,()=>e.t==="gate"?CM(e):kM(e)))}function a9(e){const t=e.w??be,n=z(u.birdX,e.x,e.x+t),o=e.t==="couloir"?dd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function LM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:pB})}function oJ(e){const[t,n]=a9(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},lv(Math.atan2(n-u.birdY,t-u.birdX),.75),ff(t,n,Math.sign(t-u.birdX)||1,0,.35)}function rJ(e,t){const n=e.w??be,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(Uk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function c9(e,t){const[n,o]=a9(e),r=t.length;e.t==="couloir"?vy(e,t):rJ(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(te.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),P5(a.x,a.y??0),P5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;ff(n,o,s,0,1),lv(Math.atan2(o-u.birdY,n-u.birdX),1),fv(n,o,te.trophMur),LM(te.ptsMur,n,o)}function sJ(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Es(e),e.tnTouche=1,e.vx0=t*te.push,e.vy0=n*te.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*te.r,s=u.birdY+n*te.r,i=!e.bouCompte&&e.bouLife===void 0;lv(Math.atan2(n,t),i?.6:.25),ff(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,fv(r,s,te.trophObjet),LM(te.ptsObjet,r,s))}function iJ(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ls(t)||Nr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&nJ(t)&&oJ(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=te.r+ib(t);r>=s||sJ(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function aJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function cJ(){const e=ZF().length,t=Math.min(te.popRMax,te.popR0+te.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ls(o)||Nr(o)||!aJ(o))continue;if(o.t==="couloir"||o.t==="gate"){n9(t,()=>Mr(o,()=>o.t==="gate"?CM(o):kM(o)))&&c9(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+ib(o))continue;if(i<t*te.popDetruit){o.dead=!0,ff(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(fv(o.x,o.y??0,te.trophObjet),LM(te.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Es(o),o.tnTouche=1;const a=1-i/(t+ib(o));o.vx0=r/i*te.push*(.8+.9*a),o.vy0=s/i*te.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,te.popRepit),dv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;ff(u.birdX+Math.cos(r)*te.r,u.birdY+Math.sin(r)*te.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/te.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function lJ(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,dv(.4)):(u.bouPh+=te.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/te.dur),iJ(),u.bouT<=0&&(u.bouOn=!1,cJ())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=te.fisDur&&c9(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));t$()}function uJ(){u.slowWave=Vt.dur,u.slowGraine=Math.random()}function nu(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function ip(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Vt,a=u.height,c=nu(e/i)*nu((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function l9(e){const{veines:t,veineL:n}=Vt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function u9(){return Vt.dur-u.slowWave}const fJ=new Set(["mote","dislo","bcercle","betoile","batt"]);function f9(e,t,n,o){return nu((u.width-e)/n)*nu(t/o)}function dJ(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||fJ.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Is(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??be),a=f9(o.x,i,Vt.ecluseAmont,Vt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??be,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=Hw(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Fa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:Hw(r,i,c)})}return{ecluses:t,cailloux:n}}function Hw(e,t,n){const o=n+Vt.caillouPad;return f9(e,t,o*Vt.caillouAmont,o*Vt.caillouAval)}function ab(e,t,n,o,r){return e<t?nu(1-(t-e)/o):e>n?nu(1-(e-n)/r):1}function cb(e,t,n){const o=Vt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*ab(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*ab(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:EM(t,r,n)}}function hJ(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Vt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function EM(e,t,n){const o=Vt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-ab(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function d9(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Vt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function pJ(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Vt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function mJ(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Vt,r=pJ(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=u9();let p=f;for(let b=0;b<3;b++)p=f-ip(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+ip(p,l,h),y=cb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:d9(l9(p),m,h)*EM(l,f+y.y-g,e)})}}function gJ(e,t){const{caillouPousse:n,caillouPousseR:o}=Vt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function yJ(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Vt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=u9();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=l9(g.ligne),b=cb(g.ligne+ip(g.ligne,g.hx,m),g.hx,t),M=hJ(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const k=A>u.width;k&&(A-=u.width,w-=u.width);const C=cb(g.ligne+ip(g.ligne,A,m),A,t).y-g.hy,S=k?C:Math.max(-2,Math.min(Vt.glisse,C));g.y+=S,g.x=w,g.hx=A,g.hy+=S,g.lum=d9(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,P=g.y-u.birdY,R=T*T+P*P;if(e&&R<d&&R>.01){const F=Math.sqrt(R),$=(1-F/r)*s;g.vx+=T/F*$,g.vy+=P/F*$}e&&gJ(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=EM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function bJ(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=dJ();e&&(mJ(t),u.slowWave--),yJ(e,t)}const h9=Math.PI/180;function Xo(e,t=0,n=1){return e<t?t:e>n?n:e}function Yw(e){const t=Xo(e);return t*t*(3-2*t)}function Hm(e=Ze.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=en(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return Xo(1-(o-n)/Math.max(1,r-n))*t.fade}function xJ(e){return Ze.loin*Math.pow(Ze.pres/Ze.loin,Xo(e))}function p9(){if(u.apercu)return 0;if(u.tnPhase==="warn")return Ze.pressent*Math.min(1,u.tnWarn/Fh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(Ze.pressent+(1-Ze.pressent)*Hm())}function m9(e=!1){return e?p9():u.peur.effroi}function vJ(e,t,n=!1){const o=m9(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+en()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return g9(e,t,a/l,c/l,o)}function g9(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const U0=["Non","!"],ap=.3,y9=5,b9=3.5,x9=Jx,Sr=3,Xw=56,Kw=20;function lb(e,t,n,o){return e*(t+n+o*ap)+Math.max(0,e-1)*2*o*ap}function MJ(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*ap,i:1}),s+=t+n+3*o*ap;return r}function v9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function Zw(e){if(Math.cos(e)<-.9)return!1;const t=x9+v9(e,Xw,Kw)+Ze.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Sr+Xw/2,s=Sr+Kw/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function wJ(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ze.eventail*h9;let c=a;if(!Zw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&Zw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function AJ(e=Math.random){const{peur:t}=u;t.effroi+=(p9()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Hm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/xJ(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ze.maxi&&wJ(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ze.duree)}}function CJ(e,t,n,o){const r=Xo(e.age/Ze.duree),s=1+Ze.grossit*e.p,i=Ze.corps*s,a=t*s+2*y9,c=i+2*b9,l=1-Math.pow(1-r,3),f=Yw(e.age/5),d=x9+v9(e.a,a,c)*f+Ze.elan*e.loin*l;return{x:Xo(e.x+Math.cos(e.a)*d,Sr+a/2,n-Sr-a/2),y:Xo(e.y+Math.sin(e.a)*d,Sr+c/2,o-Sr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ze.rebond*Math.sin(Math.PI*Xo(e.age/11))),rot:e.penche*Ze.penche*h9*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-Yw((r-.6)/.4))}}function kJ(e){return e<=0?0:e<.34?1:e<.67?2:3}function M9(e,t,n,o){const r=Ze.corps+2*b9,s=t-18-r<Sr,i=e+12+n>o-Sr;return{x:Xo(i?e-12-n/2:e+12+n/2,Sr+n/2,o-Sr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const LJ=y9;function EJ(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=Xo(r-c-5,0,7);if(l<1.5)return null;const f=a?Xo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Xo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Df(e,t=0,n=1){return e<t?t:e>n?n:e}function dg(e){const t=Df(e);return t*t*(3-2*t)}function SJ(){return u.injecting||u.dlLock?0:Hm(Qt.portee)}function PJ(e){return Qt.videLoin*Math.pow(Qt.videPres/Qt.videLoin,Df(e))}function TJ(e){return Qt.cadLoin*Math.pow(Qt.cadPres/Qt.cadLoin,Df(e))}function DJ(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(en()*1.5,r-Jx),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function RJ(){return Math.floor(Qt.plafond*u.avale.entree)}function BJ(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=SJ();o>0&&n.entree===0&&(n.entree=u.souffle);const r=RJ(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/PJ(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Qt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/TJ(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Qt.maxi&&(n.charge=Math.max(0,n.charge-1),DJ(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Qt.chute)}function FJ(e){const t=Df(e.age/Qt.chute),n=en()*mn.dessin*.7,o=Qt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Qt.tours*2*Math.PI*Math.pow(r,1.2),a=dg(e.age/5)*(1+.3*Math.sin(Math.PI*Df(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=Jx+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Qt.corps*(1+Qt.grossit*e.q),echelle:a*(1-.85*dg((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-dg((t-.82)/.18)}}function w9(e){return`−${e}`}function $J(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Qt.corps,o),texte:w9(t.perdu)}}function SM(e,t=0,n=1){return e<t?t:e>n?n:e}function A9(){return en()*mn.dessin*1.3}function IJ(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=A9()+Kn.plein,o=Math.max(n+1,Kn.portee*en());return Math.pow(SM(1-(t-n)/(o-n)),Kn.monte)*e.fade}function _J(e){const t=u.happe;t.age++;const n=IJ(),o=n>t.e,r=o?Kn.tension:Kn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Kn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=SM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const qJ=-3;function UJ(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-qJ,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Kn.partie)*Math.min(1,y/8);let M=o*Kn.longueur*b;if(M>0){const w=Math.max(0,r-s-Kn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*Kn.pince*f*b*(.4+.6*SM(M/10));return A-=Kn.courbe*M*M/28,a||(A+=Kn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function OJ(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return UJ({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:A9(),age:o.age,reduit:t})}const NJ=9;function QJ(){u.serieAge=0,nq()}function jJ(){u.smoke.push({x:u.birdX-NJ,y:u.birdY,vx:-1.6,vy:0,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,porte:!0})}function GJ(){const e=u.serieAge;e<0||(e%F2.ecart===0&&jJ(),u.serieAge=e+1>(F2.bouffees-1)*F2.ecart?-1:e+1)}function zJ(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function VJ(e){const t=(e%dn.cadence+dn.cadence)%dn.cadence/dn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function JJ(e){return 1+dn.ampleur*VJ(e)}const eA=8;function WJ(e){const t=[];for(const n of[0,dn.anneau*dn.second]){const o=(e-n)/dn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:eA+(dn.rayon-eA)*r,encre:dn.encre*(1-zJ(o)),trait:dn.trait*(1-.6*o)})}return t}const HJ=Math.ceil(dn.anneau*(1+dn.second));function C9(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const tA=8;function YJ(e){const t=e/to.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:tA+(to.rayon-tA)*n,encre:to.encre*(1-C9(t)),trait:to.trait*(1-.6*t)}}function XJ(e){return e<0||e>=to.rentre?null:C9(e/to.rentre)}function KJ(e){return e>=to.yeuxApres&&e<to.yeuxApres+to.yeux}const ZJ=Math.max(to.anneau,HJ,to.rentre,to.yeuxApres+to.yeux);function hg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function k9(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=A1;if(e<t){const g=hg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*hg(h),a:f*(h<d?1:1-hg((h-d)/(1-d)))}}function eW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function tW(){if(eW())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Jc=[];function nW(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function L9(){const e=u.coeursPerdus;for(;Jc.length>e.length;)Jc.shift()?.remove();for(;Jc.length<e.length;)Jc.push(nW());e.forEach((t,n)=>{const o=k9(t.age),r=Jc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function oW(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>A1.elan&&(t.glisse+=A1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>k9(t.age)!==null)}(Jc.length||u.coeursPerdus.length)&&L9()}function PM(){u.coeursPerdus=[],L9(),V$()}const rW=8;function E9(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>rW,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let k=Math.max(0,Math.floor(m-x));k<=Math.min(t-1,Math.ceil(m+x));k++){const E=w*t+k;(k-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),k=g-Math.floor(A/2);for(let E=Math.max(0,k);E<Math.min(n,k+A);E++)for(let C=Math.max(0,w);C<Math.min(t,w+x);C++){const S=E*t+C;c(S)&&(a[S]=y,b.push(S))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const C of h){const S=C%t,T=Math.floor(C/t);m+=S,g+=T,S<y&&(y=S),T<b&&(b=T),S>M&&(M=S),T>x&&(x=T)}const A=h.length||1,w=m/A+.5,k=g/A+.5;let E=0;for(const C of h){const S=Math.hypot(C%t+.5-w,Math.floor(C/t)+.5-k);S>E&&(E=S)}return{pixels:h,cx:w,cy:k,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function sW(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const iW=2;function S9(e,t=1024){const n=iW,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function aW(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function ub(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(aW(e,t,n,o,r)),i.putImageData(a,0,0),s}function P9(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Hh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function cW(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ye.lancer*(1-Math.exp(-r/Ye.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=Hh(1-o/Ye.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(Hh(o/.14),Hh((1-o)/.45))}}function T9(e){return e*Ye.ecart}function lW(e){return T9(Math.max(0,e-1))+Ye.effrite+Ye.vie[1]}const uW={cote:40,haut:220,bas:20};function pg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const cp=new Set;function fW(){for(const e of cp)e.boucle.stop(),e.cv.remove();cp.clear()}function dW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function D9(e,t,n){if(dW())return!1;const o=BE(e,uW);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=E9(a,i,o.ch,f,{forme:"rond",petite:Ye.petite*s,grande:Ye.grande*s},Math.random),h=P9(a,i,f,o);if(!h||!d.length)return!1;const p=S9(d),m=ub(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,P)=>{const R=T.cx/s,F=T.cy/s,$=sW(T.cy,o.lignes),I=o.lignes[$],B=I?(I.haut+I.bas)/2/s:F,U=(o.gauche+o.droite)/2/s,O=Math.atan2(F-B,R-U)+(Math.random()-.5)*.8,V=Ye.eclat[0]+Math.random()*(Ye.eclat[1]-Ye.eclat[0]),W=Math.max(1.2,2*T.rayon/s),X=Hh((W-Ye.petite)/Math.max(.5,Ye.grande-Ye.petite));g.push({b:{x:R,y:F,d:W,depart:T9($)+Math.random()*Ye.effrite,vie:Ye.vie[0]+Math.random()*(Ye.vie[1]-Ye.vie[0]),ex:Math.cos(O)*V,ey:Math.sin(O)*V,vitesse:Ye.montee*(.7+.6*X)*(.85+.3*Math.random()),balance:Ye.balance*(.5+.5*X)*(.7+.6*Math.random()),rythme:Ye.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[P]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=Cn(pg("--muted"),Ye.cerne.gris),M=Cn(pg("--bad"),Ye.cerne.faux),x=pg("--surface"),A=Cn(x,Ye.reflet),w=Cn(x,0),k=lW(o.lignes.length);let E=0;const C=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:P,place:R,faux:F}of g){const $=cW(T,E);if(!$)continue;const I=T.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const V=P.x1-P.x0+1,W=P.y1-P.y0+1,X=V/s*$.s,oe=W/s*$.s;r.drawImage(m,R.x,R.y,V,W,$.x+(P.x0/s-T.x)*$.s,$.y+(P.y0/s-T.y)*$.s,X,oe)}if(y(P)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const B=$.x-.36*I,U=$.y-.4*I,O=r.createRadialGradient(B,U,0,B,U,I*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc($.x,$.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},S={boucle:null,cv:o.cv};return S.boucle=ea({step(){E+=1e3/co;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<k?!0:(S.boucle.stop(),S.cv.remove(),cp.delete(S),!1)},draw:C}),FE(o,n),C(),cp.add(S),S.boucle.start(),!0}let Ae=null,R9=null,Ym=0,ci=0,Xm=!1,lp=1,fb=[],Yh=0;const B9=560,F9=320,hW=B9+F9,$9=1e3;function Rf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function pW(e,t){O9(),Ym=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();R9=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Ql(t),s.style.setProperty("--mult-l",`${yW(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),M1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;Rf(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function mW(){return Ae}function I9(e,t){Ae&&(Ae.classList.add("en-paire"),Rf(Ae,e,t))}function gW(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&I9(t.left+t.width/2,t.top)}function yW(e){return Math.max(Ql(Math.max(1,e)).length,...Gk.map(t=>Ql(t).length))}function bW(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,Rf(Ae,n.left+n.width/2,n.top)}function xW(){return R9}function vW(){Ae?.classList.add("withmult")}function _9(e){if(Xm){lp=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Ql(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Km()&&(n.offsetWidth,n.classList.add("saut"))}const q9=840;function Km(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function MW(e){TM(),Ae&&(Xm=!0,fb=[setTimeout(()=>DM(e,!0),M1.descente+M1.lecture)])}function TM(){for(const e of fb)clearTimeout(e);fb=[],Xm=!1,lp=1}function wW(e){U9(e),TM();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(DM(e),!0)}function DM(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Yh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Yh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Xm=!1;const f=lp;lp=1,f>1&&_9(f)};if(Km()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Ae!==n||r!==Yh)return;const f=Math.min(1,(performance.now()-c)/q9),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function AW(){Ae?.classList.add("acquis")}function U9(e){Ym=Math.max(0,Math.floor(e))}const CW=620;function kW(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=_8(Ym,e),r=parseInt(n.textContent??"",10)||0;if(ci&&cancelAnimationFrame(ci),ci=0,Km()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),nA(n,{nombre:5,retard:80,teinte:"faux"}),nA(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/CW),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),ci=a<1?requestAnimationFrame(i):0};ci=requestAnimationFrame(i)}function LW(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const zn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function nA(e,t={}){if(Km())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??zn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=zn.min+Math.pow(Math.random(),1.6)*(zn.max-zn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=zn.eclatMin+Math.random()*(zn.eclatMax-zn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(zn.monteeMin+Math.random()*(zn.monteeMax-zn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*zn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*zn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+zn.etalement+50)}}function EW(){if(!Ae)return;const e=Ae;Ae=null,D9(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},$9)}function O9(){ci&&cancelAnimationFrame(ci),ci=0,TM(),Yh++,Ym=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function SW(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Rf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Rf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},F9)},B9)}const ft={setMult:_9,start:pW,toEl:bW,origine:xW,showMult:vW,porterFerveur:MW,valider:wW,fondre:DM,miser:U9,entamer:kW,acquire:AW,setValue:LW,bloc:mW,placer:I9,suivre:gW,evaporate:EW,kill:O9,home:SW};function N9(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function oA(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const Q9=e=>Math.min(5,Math.max(1,e));function j9(e){return id(Math.round(Q9(e.p)))}function G9(e){return e.mode==="ressort"?e.cible:j9(e)}function PW(e,t,n){e.v=t,e.cible=id(Math.round(Q9(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function TW(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Zm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const rA=4;function DW(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/rA;for(let i=0;i<rA;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Zm(e,e.cible),!1):!0}function RW(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const BW=1/60;let Ge=N9(),db=null,O0=!1,Bf=!1,hb=1,e2=0,pb=[],z9=()=>{},al=null,mg=0,sA=0,Bc=1,Js=[],Pr=0;function RM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const BM=()=>e2*it.repere,N0=()=>it.ecart;function FW(e){ae(e),pb=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),pb.push({el:n,u:t})}}function $W(){const e=D("tiLuCorps");e&&!RM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(it.vibre)}catch{}}function V9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=$0(e)),n&&(n.textContent=Ql(mf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${$0(e)}, mise ${Ql(mf(e))}`)}function Ff(){const e=BM();for(const n of pb){const o=RW(n.u,Ge.p,it.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/it.fondu),i=e-o.y*N0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=j9(Ge);t!==hb&&(hb=t,V9(t),$W(),z9(t))}function Xh(){db??=ea({step:()=>DW(Ge,BW,it.raideur,it.amorti),draw:Ff}),db.start()}function mb(e){if(PW(Ge,e,it.elan),RM()){Zm(Ge,Ge.cible),Ff();return}Xh()}function IW(e,t){const n=e-t.getBoundingClientRect().top,o=it.rayon,r=Math.max(-1,Math.min(1,(BM()-n)/(o*N0())));return id(Math.round(Math.min(5,Math.max(1,Ge.p+o*Math.asin(r)))))}function _W(e){e.addEventListener("pointerdown",n=>{if(!(!O0||Bf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}al=n.pointerId,Ge.mode="tire",Ge.v=0,Bc=Ge.p,mg=sA=n.clientY,Js=[{t:n.timeStamp,y:n.clientY}],Xh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==al||Ge.mode!=="tire")return;const o=n.clientY-mg;for(mg=n.clientY,Bc+=o*it.sensibilite/N0(),Ge.p=oA(Bc,it.elastique),Js.push({t:n.timeStamp,y:n.clientY});Js.length>2&&n.timeStamp-(Js[0]?.t??0)>100;)Js.shift()});const t=n=>{if(n.pointerId!==al||(al=null,Ge.mode!=="tire"))return;if(Math.abs(n.clientY-sA)<4){TW(Ge,IW(n.clientY,e)),RM()?(Zm(Ge,Ge.cible),Ff()):Xh();return}const o=Js[0],r=Js[Js.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),mb(s*it.sensibilite/N0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{O0&&(e2=e.clientHeight,J9(),Ff())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!O0||Bf)return;Ge.mode!=="tire"&&(Bc=Ge.p),Ge.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Bc-=o*it.molette/N0(),Ge.p=oA(Bc,it.elastique),Xh(),Pr&&clearTimeout(Pr),Pr=setTimeout(()=>{Pr=0,mb(0)},130)},{passive:!1})}let iA=!1;function J9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${it.largeur}px`),t("--repere",`${BM()}px`),t("--lu-echelle",String(it.badge)),t("--cran-echelle",String(it.cranEchelle)),t("--cran-ms",`${it.cranMs}ms`),t("--jouer-d",`${it.bouton}px`),t("--jouer-y",`${e2*it.boutonHaut}px`),t("--jouer-bord",`${it.boutonBord}px`)}function qW(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(iA||(iA=!0,_W(t)),z9=e,e2=t.clientHeight,J9(),FW(n),Ge=N9(1),hb=1,Bf=!1,O0=!0,V9(1),Ff(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function UW(){Pr&&(clearTimeout(Pr),Pr=0),Ge.mode==="tire"&&mb(0),Bf=!0,al=null;const e=G9(Ge);return D("tiRoulette")?.classList.add("valide"),e}function OW(){return G9(Ge)}function NW(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function W9(){O0=!1,Bf=!1,al=null,Pr&&clearTimeout(Pr),Pr=0,db?.stop(),Zm(Ge,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=oo.vitrail,_e=MB,Ji=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Oo=(e,[t,n])=>Ji((e-t)/(n-t)),rr=e=>{const t=Ji(e);return t*t*(3-2*t)},up=e=>{const t=Ji(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},gb=e=>1-(1-Ji(e))**3;function gg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function QW(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ji(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Sa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function jW(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const aA=(1+Math.sqrt(5))/2,GW=(()=>{const e=[];for(const t of[-1,1])for(const n of[-aA,aA])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Di=e=>GW[e],FM=(()=>{const e=(r,s)=>{const i=Di(r),a=Di(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function H9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Wc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],zo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],as=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],fp=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Y9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Q0=e=>as(e,1/(Math.hypot(...e)||1));function cA(e,t,n,o){const r=Wc(e,t),s=Math.cos(o),i=Math.sin(o);return zo(t,zo(zo(as(r,s),as(Y9(n,r),i)),as(n,fp(n,r)*(1-s))))}function yb(e,t){const[n,o,r]=FM[e],s=[Di(n),Di(o),Di(r)].map(c=>H9(c,t.a)),i=Q0(zo(zo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function zW(e,t,n,o,r,s){const i=_e.petale,[a,c,l]=FM[e],[f,d,h]=[Di(a),Di(c),Di(l)].map(O=>H9(O,t.a)),p=(O,V)=>{const W=as(zo(O,V),.5);return as(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,V,W)=>{const X=Q0(Y9(Wc(V,O),Wc(W,O)));return fp(X,zo(zo(O,V),W))<0?as(X,-1):X},x=Math.floor(Sa(e+.5)*3)%3,[A,w,k]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=Q0(Wc(w,A)),C=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Sa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Sa(e+.8)));let S=i.angle*o+C;Math.hypot(...cA(k,A,E,.1))<Math.hypot(...k)&&(S=-S);const T=O=>{const V=Wc(O,A),W=Wc(V,as(E,fp(V,E)));return cA(zo(O,as(W,i.pointe*s+i.effile*o)),A,E,S)},[P,R,F,$,I,B]=[f,d,h,m,g,y].map(T),U=(O,V,W)=>({pts:[b(O),b(V),b(W)],n:M(O,V,W)});return{faces:[U(P,$,B),U($,R,I),U(B,I,F),U($,I,B)],bord:[P,$,R,I,F,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:Q0(zo(zo(f,d),h))}}function X9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function lA(e){return 1-(1-rr(Oo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function Ru(e,t){const n=lA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*up(Oo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*lA(r)}}function uA(e,t){if(t<0||t>=fe.casse)return null;const n=Ru(e,t);return{x:n.cx,y:n.cy,r:n.r}}function fA(e,t){const n=Ru(e,t);return[n.cx,n.cy]}const t2=e=>e-fe.pose[0];function bb(e){const t=t2(e);if(t<=0)return 0;const n=e-(fe.casse-2*_e.souffle.periode);return rr(t/_e.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/_e.souffle.periode))}function VW(e,t){const n=t2(t),o=n<=0?0:rr(n/_e.murmure.entree);let r=0,s=0,i=0;for(const a of _e.murmure.vagues){const c=a.tour*n+a.ph,l=Q0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=fp(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=_e.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function JW(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function WW(e,t){const n=w1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function HW(e,t){const n=fe.escortes,[o,r]=e.p0,s=WW(n,t),i={...Ru(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=yb(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return FM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function K9(e,t,n,o){const r=t2(o),s=rr((o-t.arrivee)/12),i=.42+.58*up(Oo(o,fe.ferme)),a=gb((o-t.arrivee)/_e.nait),c=(_e.petale.min+(1-_e.petale.min)*bb(o))*s,l=zW(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=VW(l.n,o),m=1+(_e.souffle.ampl*bb(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*_e.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*_e.retrait*i*a+p*s*n.r*n.sy];if(e){const y=rr(r/_e.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Sa(A))+6.28*Sa(A+.3))+.4*Math.sin(r*(.11+.05*Sa(A+.7))+6.28*Sa(A+.9)),k=Math.max(0,w-_e.chaos.seuil)/(1-_e.chaos.seuil)*y*_e.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let C=E[0]-f[0],S=E[1]-f[1];(M===3||Math.hypot(C,S)<.5)&&(C=f[0]-n.cx,S=f[1]-n.cy);const T=Math.hypot(C,S)||1,P=C/T*k,R=S/T*k;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const $=g(F);return[$[0]+P,$[1]+R]}),col:t.col,a:Ji(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function YW(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=Ru(t,n);for(const s of e.escortes)n>=s.arrivee&&K9(o,s,r,n);return o}function XW(e,t,n){const o=fe.casse-1,r=Ru(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=K9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function KW(e){const t=_e.feuille;e.t++;const n=rr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=_e.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function Z9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function ZW(e,t){const n=_e.rond;e.touche&&(e.x-=e.vent*rr(e.t/45));const o=Z9(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],k=o[(A+1)%r];o.push([(w[0]+k[0])/2,(w[1]+k[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function eH(e,t,n,o){const r=t2(n);if(n>=fe.casse||r<=10)return;const s=_e.miette,i=n-(fe.casse-2*_e.souffle.periode);let a=r%s.cadence===0?1:0;if(i%_e.souffle.periode===_e.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Ru(t,n),l=1+_e.souffle.ampl*bb(n),f=e.escortes.filter(d=>n>=d.arrivee&&yb(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=yb(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function tH(e,t,n,o,r){Number.isFinite(o)&&eH(e,n,o,r),o===fe.casse&&e.escortes.length&&XW(e,n,r);for(const i of e.feuilles)KW(i),e.rond&&ZW(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=_e.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function nH(e,t){const n=[];for(const o of e.feuilles){const r=Z9(o).flat(),s=QW(o.teinte,o.col,rr(o.t/20));n.push({pts:r,col:s,a:Ji((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:jW(o.x,o.y,o.s,o.rot),col:o.col,a:Ji((t.hauteur-6-o.y)/40)});return n}function oH(e,t,n,o){const r=X9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=fA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Oo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Oo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=up(Oo(t,fe.elan));s.th=n.th+gg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let k=w;if(t>=fe.touche[0]){const E=gb(Oo(t+1,fe.touche));k=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*rr(Oo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=fA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+_e.pese/2*f*f],p=b=>r.thTouche+gg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+_e.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-b/14);let E=c+k*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const C=up(Oo(t,fe.raccord));E+=(c-E)*C;const S=a+A*(1-C);m.cx=i[0]+S*Math.sin(E),m.cy=i[1]+S*Math.cos(E);const T=Math.PI/2-E;m.th=T+gg(T,p(f))*.65**b;const P=A*(1-C)/x;m.sx=1+.1*Math.max(0,P)-.05*Math.max(0,-P),m.sy=1-.06*Math.max(0,P)+.04*Math.max(0,-P)}const g={...o.q};if(t<fe.lance[1]){const b=gb(Oo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=rr(Oo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-rr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const $f=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ut=(e,t,n)=>e+(t-e)*n,bt=e=>{const t=$f(e);return t*t*(3-2*t)},St=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),cl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(bt(e/n),bt((t-e)/n)),dA=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,rH=e=>Math.min(dA((e%197+197)%197),dA((e%431+431)%431-14)),n2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function eP(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function tP(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function hA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Yu=3,Xu=20,dp=3.5,sH=oo.debut,iH=oo.arrivee,Ds=oo.vitrail.debut,If=Ds+oo.vitrail.duree,aH=128,nP=e=>e>=If?e-(If-aH):e,$M=e=>e>=Ds&&e<If;function o2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function jo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:dp,ext:1,extTours:1,ondule:0,ph:0,...t}}function Zs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function _f(e,t){if($M(t))return oH(e,t-Ds,_f(e,Ds-1),_f(e,If));const n=nP(t),o=o2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=St(f,0,10);return Zs(o,s,d,ut(24,i,bt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=jo(s,{tours:2.5,R:2.6-.5*St(f,0,12)}),o.peur=.3*(1-bt(f/30)),o.reg=n2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=cl(f,20,6);return Zs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-bt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=jo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=bt(f/14);return Zs(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=jo(s,{tours:ut(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*bt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=bt((f-9)/5);return o.q={...jo([ut(h[0],s[0],p),ut(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Zs(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=jo(s,{tours:1.5,extTours:bt(f/6),R:2.4}),o.peur=ut(.9,.2,bt(f/22)),o.reg=[0,-1],o.oG=1-.95*St(f,26,33),o.oD=1-.95*St(f,29,36),o}if(n<266+Yu*Xu){const f=n-266,d=Math.floor(f/Xu),h=f%Xu/Xu,p=d%2?1:-1,m=c-4,g=(m-i)/Yu,y=(dp-1.5)/Yu,b=bt(h/.6),M=m-g*(d+b);Zs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=St(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=jo(s,{tours:1.5+y*(d+b),R:ut(2.4,2.1,(d+b)/Yu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Yu*Xu);return Zs(o,s,0,i),o.sx=1+.04*St(l,0,6)-.05*St(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*St(l,1,14),o.q=jo(s),o.reg=[0,0],o}function cH(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=hA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:sH,v:0,pose:o2(),fumee:[],rnd:o,vitrail:JW(),chemin:null,rndVerre:hA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=ll(r),r}function lH(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<oo.suitGeste?e.geste:e.geo.centre}function uH(e){let t=0;for(const n of e.inclins)t+=n.a*cl(e.v-n.v0,n.d,10);return t}function oP(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function fH(e){const t=o2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=rH(n),t.reg=e.regard,e.reduit)return Zs(t,r,0,o.tige),t.q=jo(r,{tours:dp}),t.rieur=e.content||e.reactions.some(g=>dH(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=uH(e),c=o.tige,l=2.1,f=dp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=St(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=bt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-bt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=St(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*$f(y/2)),c+=2*St(y,0,8),t.peur=Math.max(t.peur,.75*$f(y/2)*(1-bt((y-4)/18))),l-=.3*St(y,2,22);const b=cl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,ut(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*cl(M,50,8),t.douteY=2*bt(M/12))}else if(g.type==="penche"&&y<80){const b=cl(y,76,16);a+=.22*b;const M=St(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=St(y,34,42)+St(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*cl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=St(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(St(y,34,52)+St(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=bt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=ut(l,1.8,m),f+=.8*m,t.sx=ut(t.sx,.965,m),t.sy=ut(t.sy,1.02,m),t.oG=ut(t.oG,.72,m),t.oD=ut(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<oP(g.type))&&(t.rieur=1),Zs(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=jo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function dH(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function hH(e){const t=o2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=bt(n/8);return t.cx=ut(r.cx,i[0],a),t.cy=ut(r.cy,i[1],a),t.th=ut(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=jo(s)),t.reg=n2(o[0]-t.cx,o[1]-t.cy),t}if(n<oo.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=bt((n-8)/48),f=eP(i,a,c,o,l),d=tP(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ut(ut(Math.PI/2,h,bt((n-8)/10)),0,bt((l-.75)/.25));const p=St(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-bt((n-10)/16);return s&&m>0&&(t.q=jo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function ll(e){if(e.mode==="arrivee"){const t=_f(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?hH(e):fH(e)}function Ri(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const xb=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ua(e,t=.3){return(e.rnd()-.5)*2*t}function Kh(e,t,n,o){Ri(e,[t.cx+Ua(e,3),t.cy+12],n+Ua(e),o+Ua(e),{vie:20,r0:2.2,a:.32})}function pA(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Ri(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function pH(e,t){if(e.t<Ds&&e.t%3===0){const o=xb(t);Ri(e,[o[0],o[1]+Ua(e,1.5)],-.5,0)}if($M(e.t))return;const n=nP(e.t);n===150&&Ri(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Kh(e,t,0,1.3),(n===328||n===332||n===336)&&Ri(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function mH(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Kh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?pA(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Kh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Kh(e,t,.2,1),o===76&&pA(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Ri(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function gH(e,t){const n=e.retourU;if(n>=9&&n<13&&Ri(e,xb(t),-1.3*Math.cos(t.th)+Ua(e),-1.3*Math.sin(t.th)+Ua(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=xb(t);Ri(e,[o[0],o[1]+Ua(e,1.5)],-.6,0)}}function mA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Ds:1/0;if(t===0&&!e.vitrail.choisi){const n=_f(e.geo,Ds-1),o=_f(e.geo,If);e.chemin=X9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=HW(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||tH(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function yH(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<oP(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=lH(e),o=e.pose,r=n==="joueur"?[0,0]:n2(n[0]-o.cx,n[1]-o.cy);e.regard=[ut(e.regard[0],r[0],.3),ut(e.regard[1],r[1],.3)]}function bH(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Ds;if(t<oo.vitrail.ferme[1])return null;const n=uA(e.chemin,t);if(!n)return null;const o=uA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function xH(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&mA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=iH?(e.mode="vie",e.regard=[0,0],e.pose=ll(e)):(e.pose=ll(e),pH(e,e.pose)),mA(e)):e.mode==="vie"?(yH(e),e.pose=ll(e),mH(e,e.pose)):(e.retourU++,e.retourU>=oo.retour&&(e.mode="fini"),e.pose=ll(e),e.mode==="retour"&&gH(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,rP(e)):e.attente--))}function rP(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=ll(e)}function vH(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function sP(e,t){e.geste=t,e.gesteDepuis=e.v}function MH(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-oo.retour-1;o<0?rP(e):e.attente=o}function wH(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=We,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=We,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=We,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function AH(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,xm(e,t.queue),e.fill(),wH(e,t),e.restore()}function CH(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=eP(i,l,f,a,x),w=tP(i,l,f,a,Math.min(.999,Math.max(.001,x))),k=n2(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+k[0]*E,y:A[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=$f(1-(c-13)/60,.55,1),y=M=>d[M].helice?ut(1.3,2.4,$f((m-1-M)/10)):ut(3,2.4,M/h)*ut(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],k=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Qr().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function kH(e,t){e.fillStyle=tt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function LH(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function yg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=kv(t.col),e.fill(),e.globalAlpha=1}}function EH(e,t){const n=t.pose;kH(e,t);const o=t.mode==="arrivee"&&$M(t.t)&&t.chemin?YW(t.vitrail,t.chemin,t.t-Ds):null;if(o)for(const r of o.dos)yg(e,r);if(CH(e,n,t.geo.K0[1]),AH(e,n),LH(e,n),o)for(const r of o.devant)yg(e,r,V8.devant);for(const r of nH(t.vitrail,t.geo))yg(e,r)}const bi=16,SH=30,iP=e=>Math.max(bi,Math.min(SH,Math.floor(e)));let nn=null,Et=null,xi=null,vb=null,Mb=[0,0];function PH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _d(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function aP(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function TH(){const e=_d();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function cP(e,t){const n=_d();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function lP(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?cP(t.left+t.width/2,t.top+t.height/2):null}function hp(e){if(!nn||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=cP(e.clientX,e.clientY);t&&sP(nn,t)}function uP(){if(!nn)return;const e=lP(document.activeElement);e&&sP(nn,e)}function DH(e){nn&&vH(nn,e.signal,lP(e.cible))}function RH(e){if(!Et||!xi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=iP(e.top),o=Math.round(e.width+2*bi),r=Math.round(e.height+bi+n),s=`${e.left-bi}px`,i=`${e.top-n}px`;Et.style.left!==s&&(Et.style.left=s),Et.style.top!==i&&(Et.style.top=i),(Et.width!==Math.round(o*t)||Et.height!==Math.round(r*t))&&(Et.width=Math.round(o*t),Et.height=Math.round(r*t),Et.style.width=`${o}px`,Et.style.height=`${r}px`),xi.setTransform(t,0,0,t,t*bi,t*n)}function BH(){const e=nn;if(!e)return;const t=_d();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Bu();return}if(xi&&Et){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};RH(n);const o=iP(n.top);xi.clearRect(-bi,-o,n.width+2*bi,n.height+bi+o),EH(xi,e),Cv(xi)}}function FH(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=_d(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const fP=ea({step(){nn&&(nn.vitrail.rond=nn.vitrail.feuilles.length?FH():null,xH(nn))},draw:BH});function $H(){const e=nn?bH(nn):null;return e?{...e,x:e.x-Mb[0],y:e.y-Mb[1]}:null}function IH(e,t){Bu();const[n,o]=aP();Mb=[n,o];const{w:r,h:s}=TH(),i=Lu()?oo.coinTel:oo.coin,a=_d()?.r.top??125;nn=cH({F:[e+n,t+o],K0:[i,.75],tige:oo.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:PH()}),u.spectateur=!0,Et=document.createElement("canvas"),Et.className="zspectateur",Et.setAttribute("aria-hidden","true"),document.body.appendChild(Et),xi=Et.getContext("2d"),vb=K.ecouter(DH),document.addEventListener("pointerdown",hp,{capture:!0,passive:!0}),document.addEventListener("pointermove",hp,{capture:!0,passive:!0}),document.addEventListener("keydown",uP,{capture:!0}),fP.start()}function _H(e,t,n){if(!nn)return;if(!(n>0)){Bu();return}const[o,r]=aP();MH(nn,[e+o,t+r],n/1e3*60)}function Bu(){fP.stop(),vb?.(),vb=null,document.removeEventListener("pointerdown",hp,{capture:!0}),document.removeEventListener("pointermove",hp,{capture:!0}),document.removeEventListener("keydown",uP,{capture:!0}),Et?.remove(),Et=null,xi=null,nn=null,u.spectateur=!1}const fn=vB;function gA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const bg=e=>Math.abs(e)<.001?0:e;function xg(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=bg(t.bx*fn.amorti),t.by=bg(t.by*fn.amorti),t.bs=bg(t.bs*fn.amorti))}function qH(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=fn.amorti,n.by*=fn.amorti,n.bs*=fn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function UH(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*fn.biais*Math.abs(m)*i,f+=h*g*fn.biais*Math.abs(m)*i,[l,f]}function OH(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<fn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+fn.epaisseur+o.s*.5;if(a>=c+fn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=UH(d,h,l,f,a,c),g=gA(o);g.bx+=p*fn.prise,g.by+=m*fn.prise,g.bs+=z((p*-f+m*l)*fn.prise*fn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(fn.sortieMax,c-a);if(r!==null){const m=gA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const qf=e=>{const t=z(e,0,1);return t*t*(3-2*t)},wb=e=>1-(1-z(e,0,1))**3;function NH(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const dP=2.5*bn.depassement;function QH(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(bn.etalement*z(o,0,1))}function jH(e){const t=bn.elan*bn.trajet/(3+dP),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function GH(e,t,n){const o=e.arc;if(!o)return;const r=z(t/bn.trajet,0,1),s=NH(r,dP),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*wb(r);const l=o.r0+(e.spin??.08)*bn.trajet*.6*wb(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*qf((r-.6)/.4)}function hP(e){return 1-qf(e/bn.trajet)}function Ab(e){const t=(e+3)/bn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:bn.tache*wb(t),pigment:bn.pigment*.32*(1-qf(t*.9-.1)),eclat:1-qf(t*1.5)}}const pP=e=>e+bn.diffusion;function zH(e,t){const n=bn.diffusion*.35;return qf((e-(t-n))/n)}function VH(e){const t=e/bn.bondPas;return t<=0||t>=1?1:1+bn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Dn=[],xa=null,j0=null;function JH(){const e=new URLSearchParams(location.search).get("defi");return Il.find(t=>t===e)??null}function Qce(e){j0=e}function mP(){Dn=[],xa=null,j0=JH()}function WH(){Ki("sac"),Dn=Kt(Il);const e=Dn[Dn.length-1];if(Dn.length>1&&e===xa){const t=$e()*(Dn.length-1)|0;Dn[Dn.length-1]=Dn[t],Dn[t]=e}}function HH(){return Dn.length||WH(),j0?(xa=j0,j0=null,Dn=Dn.filter(e=>e!==xa),xa):(xa=Dn.pop(),xa)}const Cb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let po=null,In=null,Yn=null,Jn=null,Jo=null,an=null;const gP=1.2,yP=1.4;let pp=2.4,kb=0,bP=0,Lb=!1,xP={x:0,y:0};function YH(){In=null}function XH(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Zh(e,t){return`${J8} ${e}px ${t}`}function Eb(e){try{e.letterSpacing=W8}catch{}}function KH(e,t,n,o){try{const r=XH(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,fB));Eb(i),i.font=Zh(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*dB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=Zh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Eb(i),i.font=Zh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function vP(){return w1[Math.random()*w1.length|0]}function ZH(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,xP={x:e.x,y:e.y},u.shards=[])}function eY(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of dd(o,e))t.push([r,a,c,o.w??be]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??be]),t.push([r,s+i/2,s+a,o.w??be])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:vP()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function tY(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??vP()})}}function nY(){if(!po)return;const e=z(u.shards.length,170,460),t=KH(u.injName,po.w,po.h,e);if(!t||!t.points.length){u.shards=[];return}pp=Math.max(1.6,t.step*.68),In={cx:po.cx,cy:po.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Yn=document.createElement("canvas"),Yn.width=Math.round(t.pw*gP*n),Yn.height=Math.round(t.ph*yP*n),Jn=Yn.getContext("2d"),Jo=document.createElement("canvas"),Jo.width=Yn.width,Jo.height=Yn.height,an=Jo.getContext("2d")}catch{Yn=null,Jn=null,Jo=null,an=null}tY(u.shards,t.points.length,u.width,u.height,xP);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=po.cx+m[0],p.ty=po.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=QH(m[0],c,Math.random()),p.pose=p.depart+bn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-po.cy,d.x-po.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}kb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Lb=kP(),bP=pP(kb)+(Lb?0:bn.bondPas)}const vg=new Map;function yA(e,t){const n=`${e}${t?"+":""}`;if(vg.has(n))return vg.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return vg.set(n,o),o}function MP(e,t,n,o){Eb(e),e.font=Zh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function oY(e){if(In){if(u.injPhase==="mot"){rY(e,In);return}u.injPhase==="tirage"&&(e.save(),MP(e,In,In.cx,In.cy),e.restore())}}function rY(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Ab(n-h.pose);if(p.pigment<=.005)continue;const m=yA(h.cf??H,!1);if(!m)continue;const g=pp*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=yA("#000000",!0);if(!an||!Jo||!Jn||!Yn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*gP,i=t.ph*yP,a=t.cx-s/2,c=t.cy-i/2,l=pP(kb);Jn.setTransform(1,0,0,1,0,0),Jn.clearRect(0,0,Yn.width,Yn.height),Jn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=pp*Ab(n-h.pose).rayon;p<=0||Jn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=zH(n,l);f>0&&(Jn.globalAlpha=f,Jn.fillStyle="#000",Jn.fillRect(0,0,s,i),Jn.globalAlpha=1),an.setTransform(1,0,0,1,0,0),an.globalCompositeOperation="source-over",an.clearRect(0,0,Jo.width,Jo.height),an.setTransform(r,0,0,r,0,0);const d=Lb?1:VH(n-l);an.translate(s/2,i/2),an.scale(d,d),MP(an,t,0,0),an.globalCompositeOperation="destination-in",an.setTransform(1,0,0,1,0,0),an.drawImage(Yn,0,0),an.globalCompositeOperation="source-over",e.drawImage(Jo,a,c,s,i)}function wP(){D("tiScoreSlot")?.classList.remove("on"),W9(),u.tapArm=!1}function sY(){D("tawInject")?.classList.add("on")}function iY(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function aY(){wP();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}po={cx:r,cy:s,w:n,h:o}}let Oa=0,Tl=0,Uf=!1;const cY=M1.attente;function AP(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function lY(e,t,n){return Math.floor(AP(e,t)*mf(n))}function CP(){Oa&&clearTimeout(Oa),Tl&&clearTimeout(Tl),Oa=0,Tl=0}function kP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function LP(){Oa&&clearTimeout(Oa),Oa=0,!(Uf||!u.injecting)&&(Uf=!0,D("tiScoreSlot")?.classList.add("on"),bc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),mf(OW())))}function uY(e){Uf&&ft.setMult(mf(e))}function fY(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(qW(uY),CP(),Uf=!1,u.tapArm=!0,Oa=setTimeout(LP,cY))}function bA(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function dY(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function xA(e){const t=$H();t&&OH(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?hP(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function hY(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/lB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=cB&&(u.relic=null,eY(),IH(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)bA(n,.994,e,t),xg(n);if(xA(null),u.injT>=uB){aY();const n=HH();u.chosenKey=n,u.injName=Cb[n].toUpperCase(),nY(),wP(),sY(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){dY(o,n),xg(o);continue}const r=o.depart??0;if(n<r){bA(o,.95,e,t),xg(o);continue}o.arc||jH(o),GH(o,n-r,pp),qH(o,hP(n-r)),o.a=Ab(n-(o.pose??0)).eclat}xA(n),n>=bP&&(u.shards=[],Yn=null,Jn=null,Jo=null,an=null,po=null,fY())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<z8),u.injPhase!=="tirage"}function pY(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=UW();LP(),u.mise=lY(u.souffle,u.mult,e);const t=ft.valider(u.mise),n=u.chosenKey,o=()=>{if(Tl=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Tl=setTimeout(o,400);return}bc.onLaunch(n,e)}},r=kP()?0:it.lancer+(t?q9:0);return r>0?Tl=setTimeout(o,r):o(),!0}function EP(){CP(),W9(),Uf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,po=null,In=null,Yn=null,Jn=null,Jo=null,an=null}function mY(){const e=D("tawCanvas");if(!In||!e)return null;try{const t=e.getBoundingClientRect();return{txt:In.txt,fs:In.fs,fam:In.fam,weight:J8,track:W8,x:t.left+In.cx,y:t.top+In.cy}}catch{return null}}const Xe={active:!1,dx:0,dy:0,cote:0},Of=Math.PI/180;function SP(e,t){const n=e*Of,o=t*Of;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function PP(e,t){const n=t*Of,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function TP(e){return{pitch:Math.atan2(e.y,e.z)/Of,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Of}}function Sb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Pb(e){const t=(Math.abs(e)-Aa.mort)/Aa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Aa.courbe)}function gY(e,t){let n=Pb(Sb(e.roll,t.roll)),o=Pb(Sb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function DP(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function RP(){return(Math.round(DP())%360+360)%360}const ou=new Map;let vA=null,va=[],MA=0;function BP(){ou.clear(),va=[],Xe.dx=0,Xe.dy=0,Xe.cote=0}function yY(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function e1(e){D("taw")?.classList.toggle("prise",e)}function bY(e,t,n=performance.now()){if(e===null||t===null)return;const o=RP(),r=TP(PP(SP(e,t),o));o!==vA&&(vA=o,va=[],Xe.dx=0,Xe.dy=0,Xe.cote=0,e1(!1));let s=ou.get(o);if(!s){if(va.length||(MA=n,e1(!0)),va.push(r),n-MA<Aa.prise){wA();return}s=yY(va),ou.set(o,s),va=[],e1(!1)}const i=gY(r,s);Xe.dx+=(i.dx-Xe.dx)*Aa.lissage,Xe.dy+=(i.dy-Xe.dy)*Aa.lissage,Xe.cote+=(Pb(Sb(r.roll,s.roll))-Xe.cote)*Aa.lissage,Math.abs(Xe.dx)<.02&&(Xe.dx=0),Math.abs(Xe.dy)<.02&&(Xe.dy=0),Math.abs(Xe.cote)<.02&&(Xe.cote=0),wA()}function wA(){Xe.active||(Xe.active=!0,D("taw")?.classList.add("tilt"))}let AA=!1,CA=!1,aa=null;const mp=new Set;function kA(){CA||(CA=!0,window.addEventListener("deviceorientation",xY))}function xY(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(mp.size){const n=TP(PP(SP(e.beta,e.gamma),DP()));for(const o of mp)o(n,t)}bY(e.beta,e.gamma,t)}function gp(){if(aa)return aa;if(typeof matchMedia!="function"||!matchMedia(fd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(kA(),aa=Promise.resolve(!0),aa):(aa=t.call(e).then(n=>(n==="granted"&&kA(),n==="granted")).catch(()=>(aa=null,!1)),aa)}function FP(e){return mp.add(e),()=>mp.delete(e)}function vY(e){ou.clear(),ou.set(RP(),{...e}),va=[],e1(!1)}function $P(){return ou.size>0}function MY(){if(AA||(AA=!0,!matchMedia(fd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){gp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||gp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Bn={u:!1,d:!1,l:!1,r:!1},Fn={active:!1,dx:0,dy:0};function wY(){let e=0,t=0,n=0;const o=Bn.l||Bn.r||Bn.u||Bn.d;return Fn.active?(e=Fn.dx,t=Fn.dy,n=e):o||!Xe.active?(Bn.l&&(e-=1),Bn.r&&(e+=1),Bn.u&&(t-=1),Bn.d&&(t+=1),n=e):(e=Xe.dx,t=Xe.dy,n=Xe.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function r2(){Bn.u=!1,Bn.d=!1,Bn.l=!1,Bn.r=!1,Fn.active=!1,Fn.dx=0,Fn.dy=0}function LA(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let EA=!1;function AY(e){EA||(EA=!0,mr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return i9(),t.preventDefault(),!0;const n=LA(t);return n?(Bn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=LA(t);n&&(Bn[n]=!1)}),jx(r2),MY(),kY(),CY(e),LY(e))}function CY(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function kY(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Fn.dx=0,Fn.dy=0):(Fn.dx=l/d,Fn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Fn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Fn.active=!1,Fn.dx=0,Fn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function LY(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():i9()})}function Fc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:GC()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(tW(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,bd(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:Vx})),u.lives<=0?(bc.onDeath(),!0):!1)}function EY(){const e=Math.floor(u.souffle);u.souffle=0,c0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:Vx}),u.mult>1&&(u.mult=1,bd(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,bc.onDeath()}function SY(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*PF(uf())*wC(u.width)*T_(),u.targetGap=z(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function PY(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Nl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function TY(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Nl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<pn+s?(a=2*(pn+s)-a,r<0&&(r=-r)):a>t-pn-s&&(a=2*(t-pn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ls(l)||Nr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??be;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,k=a-d[1],E=d[3]-a,C=Math.min(A,w,k,E);C===A?(b=-1,M=0,i=d[0]-s):C===w?(b=1,M=0,i=d[2]+s):C===k?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&sk(e)}const ei={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function DY(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ei.ecart+0,y:u.birdY+t*ei.ecart+o,vx:e*ei.elan,vy:t*ei.elan,life:ei.vie,maxLife:ei.vie,r0:2,a:.26,glycine:n})}function SA(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=wY();UU(e,t,n);const r=!u.apercu&&!u.dlLock&&(!Ca()||xy())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=ki*(u.injecting?.45:1)*Math.min(1,n),k=x<0?EF(u.currentSpeed*u.slowMul):1,E=u.birdX,C=u.birdY;u.birdX=z(u.birdX+x*w*k,Te,u.width-Te),u.birdY=z(u.birdY+A*w,pn+Te,u.height-pn-Te),s=(u.birdX-E)/(ki*k),i=(u.birdY-C)/ki}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=$F(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=_F();r&&u.smokeTimer%ei.tous===0&&s<-.35&&DY(1,0,c),IV(),BV();for(const x of u.smoke)x.vx===void 0?x.x-=De.derive:(x.x+=x.vx-(x.derive??ei.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),DV(r,i,c),bJ(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/Wx),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Ul("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/bB)),!u.injecting&&!u.dlLock&&!Ul("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/xB)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?T0.relique:u.slowActive?T0.ralenti:1;if(u.frein=RF(u.frein,l),u.slowMul=u.frein*u.bouVit,SY(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(q_(),U_(EY))return!1;zV(),OG(),ZG(o)}Lm(),Yk();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=z((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(YR-1)*x*u.tn.fade}const d=f*u.bouVit*kF(u.width,u.height)*(u.apercu?sB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),Q_();const h=u.progress+LF(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*rB),g=!u.injecting&&!ov(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!xw());g&&!P1(u)&&jk.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=aB&&(NV(),u.relicTimer=G8)),y&&u.mult<Vg&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(QV(),u.braiseTimer=tB)),u.spawnTimer<=0&&(!u.injecting&&dI()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!JV()&&!Ca()&&!xw()&&(u.svPhase==="salve"?ZV():mI()),u.spawnTimer=u.svPhase==="salve"?WV(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)PY(x);else if(x.bouncy)TY(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Nl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Nl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(rI(),N_(),O_(),lJ(),P_()&&Oj(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!Ca()){for(const x of u.obs)if(!(x.dead||x.inerte||Ls(x)||Nr(x))){if(x.t==="gate"){if(Mr(x,()=>CM(x))&&Fc())return!1;const A=x.cy??0,w=x.gap??0,k=x.w??be;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+k/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+k/2,y:A,t:`+${E}`,life:42,col:Ja}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+k/2,y:A-22,t:"+50",life:60,col:Ja}),QJ()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Mr(x,()=>UV(x))&&Fc())return!1}else if(x.t==="couloir"){if(Mr(x,()=>kM(x))&&Fc())return!1;!x.passe&&x.x+(x.w??be)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Mr(x,()=>Jw(x,7))&&Fc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];ty(x).map((k,E)=>[(A[E]??4)*Math.cos(k),(A[E]??4)*Math.sin(k)]).forEach((k,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:V5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...R1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Mr(x,()=>OV(x,8))&&Fc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];ty(x).map((k,E)=>[(A[E]??8.5)*Math.cos(k),(A[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:V5(x.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...R1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Mr(x,()=>Jw(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?sv:vo);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&tq())}}else if(jV(x))GV(x);else if(Mr(x,()=>o9(x))&&Fc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),oW(),z$(),u.cueillette&&++u.cueillette.age>=ZJ&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!Ca()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(lM()&&fG(b,x)||b.noir)dG(b)&&(u.braise=null);else if(uy(b))b.trem=(b.trem??0)+1,b.rot+=Rr.vrille*b.trem/Math.max(1,Rr.tremble),b.trem>=Rr.tremble&&Ok();else{const A=u.birdX-b.x,w=u.birdY-b.y,k=Dt+b.s*.7;A*A+w*w<k*k&&(u.braise=null,u.mult=Math.min(Vg,u.mult+1),bd(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Oi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(uy(M))M.trem=(M.trem??0)+1,M.trem>=Vr.tremble&&Nk();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Dt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!qs()&&!P1(u)&&bc.onRelicCaptured()}return bI(),cq(),uG(),GJ(),AJ(),BJ(Z()),_J(Z()),Cq(),sU(),hY()}let PA=null,Ma=null,TA=!1;function DA(e,t){t!==TA&&(TA=t,e?.classList.toggle("plie",t))}function RY(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==PA&&(PA=e,Ma=e.getContext("2d")),!Ma)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return Ma.setTransform(s,0,0,s,0,0),Ma.clearRect(0,0,o.width,o.height),Ma.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function ti(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function IM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function RA(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Tb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[RA(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(RA(e,t,o)),r}function wr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function BY(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=IM(e);return Tb(e,r,0,r[r.length-1]*t)}function BA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function FA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:wr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function FY(e,t,n,o,r,s,i){const a=Math.min(o+Je,t.boite.x1+r),c=Ad(e),l=[];for(let k=s;k<a;k+=3)l.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&l.push(k+r);l.push(a),l.sort((k,E)=>k-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const k of l){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...FA(h,r,d),...BA(h,r,a).slice(1)),g.push(...FA(p,r,d),...BA(p,r,a).slice(1));break}k>f-d||(m.push([k,Md(e,n,E)]),g.push([k,wd(e,n,E)]))}const M=e.xPente-c+r,x=k=>k>=Dm?k:0,A=x(z(M-s,0,i)),w=x(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function $Y(e,t,n,o,r,s,i){const a=l=>uL(t,l[0]-r,l[1]),c=t.grille?void 0:l=>xU(t,l[0]-r,l[1]);return aU(IY(FY(e,t,n,o,r,s,i)),Dm,!0,void 0,a,c)}function IY(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...wr(i,[0,-1],[1,0],o),...s(t,e.nH),...wr(a,[1,0],[0,1],r),...wr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...wr(c,[-1,0],[0,-1],o),wr(i,[0,-1],[1,0],o)[0]]}function _Y(e,t,n){const o=-Je,r=e+Je,s=-Je,i=t+Je,a=Math.max(0,n-Je),c=[[o,t/2],...wr([o,s],[0,-1],[1,0],a),...wr([r,s],[1,0],[0,1],a),[r,t/2]],l=IM(c),f=l[l.length-1];return c.push(...wr([r,i],[0,1],[-1,0],a),...wr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Je-a+Math.PI*a/2}}function qY(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=_Y(t,n,o),c=IM(s),l=c[c.length-1],f=(1-r)*a,d=[Tb(s,c,f,i-f),Tb(s,c,i+f,l-f)];for(const h of d)ti(e,h)}function UY(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),DA(t,!1);return}e.style.display="block";const r=RY(e,t);if(!r||!Ma)return;DA(t,!0);const s=Ma,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Cd(),h=o.ploie,p=Math.max(0,r.rayon-Je);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);ti(s,$Y(n,o,a,i,u.dlS,g,p));const y=m?1:kd(n);for(const b of o.murs){const M=gL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,ti(s,BY(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of V1(o,d,f))ti(s,m);for(const m of o.murs)ti(s,oc(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)ti(s,aL(g));const m=ie.sortie;$A(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...V1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[oc(g.base,g.graine,d,f,h,10),g.graine])];if(l-ie.effondre<OY)for(const[g,y]of m)ti(s,IP(g,y));u.lives>0&&l>=Cr.recadre&&$A(s,i,a,r.rayon,(l-Cr.recadre)/(Cr.recadreFin-Cr.recadre));return}}const OY=120;function $A(e,t,n,o,r){const s=fr(r/.45),i=fr((r-.4)/.45),a=Math.max(0,o-Je);if(i<=0&&s>0){const c=(t/2+Je-a)*s;for(const l of[-Je,n+Je])ti(e,[[t/2-c,l],[t/2+c,l]])}i>0&&qY(e,t,n,o,i)}function IP(e,t){const n=Math.max(0,u.dlT-ie.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function NY(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){GY(e,t);return}let[o,r]=nc(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:z(kd(m)*1.5,0,1)}else n==="porte"?i=fr((u.dlT/ie.porte-.35)/.65):n==="effondre"&&([o,r]=IP([[o,r]],.5)[0]);if(s<=.01)return;const a=Ia(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:We,p=h===H?We:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=We,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const QY=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function jY(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=tt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function GY(e,t){const n=u.dlT,o=ie.sortie,r=Z(),s=pL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*fr(n/30):.7;jY(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...zY(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ia(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ia(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Ia(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=tt;for(const d of QY){const h=f+2+d.v*(1-(1-z(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=tt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function zY(e){const[t,n]=nc(e,e.sortie);return{x:t,y:n}}const VY=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function JY(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=tt;const i=a=>r[a];for(const[a,c,l]of VY){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Db=Cr,Rb=hi,Pn=(e,t)=>e[t];function WY(e,t){return Li.large*(1-t*(1-z((1-e)/.2,.35,1)))}const xh=new Float32Array(Uo),vh=new Float32Array(Uo);function HY(e,t,n){const o=t.t;if(o>=Rb.retraitFin)return;const r=Pn(t.qx,0),s=Pn(t.qy,0),i=Pn(t.qx,Uo-1),a=Pn(t.qy,Uo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Db.accroche?1:vt((o-Rb.lache)/8);for(let p=0;p<Uo;p++){const m=p/(Uo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);xh[p]=Pn(t.qx,p)+l*g,vh[p]=Pn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Uo-1,p+1),b=Pn(xh,y)-Pn(xh,g),M=Pn(vh,y)-Pn(vh,g),x=Math.hypot(b,M)||1,A=m*WY(p/(Uo-1),d)/2;return[Pn(xh,p)-M/x*A,Pn(vh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Uo;p++)e.lineTo(...h(p,1));for(let p=Uo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function YY(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function _P(e,t,n,o){if(t.t<Db.accroche||t.t>=Rb.mue+Db.efface)return;e.save(),e.globalAlpha*=1-R$(t.t);const r=Pn(t.qx,0)-t.vuX,s=Pn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])YY(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Li.large,o);e.restore()}function XY(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,HY(e,t,n),_P(e,t,!1,n),e.restore())}function KY(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,_P(e,t,!0,n),e.restore())}function ZY(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let l=o/2;l<r.height;l+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(l)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,l-r.height/2]);return c}const Mh=new Map;function qP(e){const t=`${e.police}|${e.texte}`;let n=Mh.get(t);return n||(n=HL(ZY(e.texte,e.police,e.corps,Math.max(2,e.corps*gr.pas))),Mh.size>8&&Mh.clear(),Mh.set(t,n)),n}const IA=(e,t)=>(e%t+t)%t,$c=8;function UP(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=gr,a=qP(t);if(!a.length)return;const c=Array.from({length:$c},()=>new Path2D),l=Array.from({length:$c},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=LN(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=EN(d,h),A=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40+x.dx,w=y+(M-y)*h+x.dy,k=h>0?o.x+IA(A+r.dx*h-o.x,o.w):A,E=h>0?o.y+IA(w+r.dy*h-o.y,o.h):w,C=.85+.15*Math.sin(n*5+d.phase),S=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+C*p)*m,P=Math.min($c-1,Math.floor(T*$c));if(!(P<=0)&&(l[P].moveTo(k+S,E),l[P].arc(k,E,S,0,Math.PI*2),p>.05)){const R=i.eclat.halo*p;c[P].moveTo(k+R,E),c[P].arc(k,E,R,0,Math.PI*2)}}const f=Fe.etoiles[0];for(let d=1;d<$c;d++){const h=(d+.5)/$c;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(l[d])}}let h0=null,p0=null;function eX(e,t,n){const o=xf(e,t);return{x:(Z()?0:-n*q*_.derive)+o.x,y:o.y}}function tX(e,t,n,o,r){if(Z())return;const s=jv(),i=t.age*q,a=Math.round(s.lu/q),c=eX(t,n,t.age);(t.age<a||p0?.tube!==t)&&(p0={tube:t,...c}),!(i<s.lu)&&(h0?.tube!==t&&(h0={tube:t,texte:r()}),h0.texte&&UP(e,h0.texte,i-s.lu,o,{dx:c.x-p0.x,dy:c.y-p0.y}))}function nX(){h0=null,p0=null}let t1=null;function oX(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=Yv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*As.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*As.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:HL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function rX(e,t){const n=Math.round(t.h*As.corps),o=`${e}|${n}`;return t1?.cle!==o&&(t1={cle:o,texte:oX(e,n)}),t1.texte}let yp=[],Vn=null;function sX(){return yp}const _A=(e,t)=>(e%t+t)%t,Ku=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ic=8;function iX(e,t,n,o,r,s){if(yp=[],!n){Vn=null;return}const i=gr,a=As,c=Z(),l=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=xf(t,r),h={x:(c?0:-t.age*q*_.derive)+d.x,y:d.y};l<f||!Vn?Vn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Vn.tube!==t?Object.assign(Vn,{tube:t,x:h.x,y:h.y}):(Vn.dx+=h.x-Vn.x,Vn.dy+=h.y-Vn.y,Vn.x=h.x,Vn.y=h.y);const{dx:p,dy:m}=Vn,g=rX(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=Yv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=jn(r),k=M.map((P,R)=>QQ(n,R,o,c)),E=Array.from({length:Ic},()=>new Path2D),C=Array.from({length:Ic},()=>new Path2D);g.etoiles.forEach((P,R)=>{const F=k[g.ligne[R]];if(F<=0)return;const $=c?F:Ku((F-P.allume*.75)/.25);let I=0;if(l>=f){const se=i.disperse*(1-i.ecart);I=c?1:Ku((l-f-P.depart*i.disperse*i.ecart)/se)}if($<=.01)return;const B=1-I,U=eg(x+P.tx,A+P.ty,x,y,w.cx,w.cy,a.fuite),O=s.x+P.u*s.w,V=s.y+P.v*s.h,W=U.x+(O-U.x)*I+Math.sin(I*Math.PI)*(P.v-.5)*40,X=U.y+(V-U.y)*I,oe=I>0?s.x+_A(W+p*I-s.x,s.w):W,le=I>0?s.y+_A(X+m*I-s.y,s.h):X,G=.85+.15*Math.sin(l*5+P.phase),N=i.etoile.r*(.6+.8*P.taille)*I+i.eclat.r*U.s*B,Y=(i.etoile.force*I+G*B)*$,ee=Math.min(Ic-1,Math.floor(Y*Ic));if(!(ee<=0)&&(C[ee].moveTo(oe+N,le),C[ee].arc(oe,le,N,0,Math.PI*2),B>.05)){const se=i.eclat.halo*U.s*B;E[ee].moveTo(oe+se,le),E[ee].arc(oe,le,se,0,Math.PI*2)}});const S=cX(n),T=S&&l>=f?lX(Fe.etoiles[0],lw(S,n.precedent),Ku((l-f)/a.teinte)):Fe.etoiles[0];for(let P=1;P<Ic;P++){const R=(P+.5)/Ic;e.fillStyle=`rgba(${T},${(R*i.eclat.force).toFixed(3)})`,e.fill(E[P]),e.fillStyle=`rgba(${T},${R.toFixed(3)})`,e.fill(C[P])}l>=f+i.disperse||M.forEach((P,R)=>{if(!P.reponse)return;const F=k[R];if(F<=0)return;const $=g.lignes[R],I=eg(x+$.g-a.ecart*b,A+$.y,x,y,w.cx,w.cy,a.fuite),B=eg(x+$.d,A+$.y,x,y,w.cx,w.cy,a.fuite),U=P.reponse===S;let O=F,V=1;if(l>=f){const se=(l-f)/i.disperse;U?(V=1+1.2*Math.sin(Math.min(1,se*2)*Math.PI*.5),O*=1-Ku((se-.4)/.6)):O*=1-Ku(se*3)}const W=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+R),X=Math.max(2.5,a.etoile.r*b*I.s)*W*V,oe=Math.max(8,a.etoile.halo*b*I.s)*W*V,le=lw(P.reponse,n.precedent);O>.01&&aX(e,I.x,I.y,X,oe,le,O);const G=b*a.interligne*Math.min(I.s,B.s),N=a.cible,Y=Math.min(I.x-oe,B.x)-N,ee=Math.max(B.x,I.x+oe)+N;yp.push({reponse:P.reponse,texte:P.texte,x:I.x,y:I.y,r:X,boite:{x:Y,y:(I.y+B.y)/2-G/2,w:ee-Y,h:G},ouverte:F>=1&&!n.mode})})}function aX(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=As.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${Fe.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function cX(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function lX(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function uX(){t1=null,yp=[],Vn=null}const OP=Math.PI*2,{trait:Bi,juste:qA,faux:UA}=ne.couleurs;function OA(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=Om(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],h);w>0?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*ne.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=ne.filsPas){const k=d[w];if(k.z-h<.4)continue;const[E,C]=p(k,h),[S,T]=p(k,k.z);e.moveTo(E,C),e.lineTo(S,T)}e.globalAlpha=g*ne.fils*c,e.lineWidth=ne.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[k,E]=p(d[w],d[w].z);w>0?e.lineTo(k,E):e.moveTo(k,E)}e.globalAlpha=g*ne.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,NP(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,OP),e.fillStyle=o,e.fill(),e.globalAlpha=g}function NP(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,OP),e.fillStyle=Fe.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function fX(e,t,n){const o=e.pts[t],r=o[o.length-1];return Om(e,t,n)(r,r.z)}function Nf(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}function Bb(e,t,n=!1){const{pl:o,dy:r}=t,s=i=>{e.translate(o.cx,o.cy),e.rotate(i),e.translate(-o.cx,-o.cy)};if(n){o.angle&&s(-o.angle),r&&e.translate(0,-r);return}r&&e.translate(0,r),o.angle&&s(o.angle)}const wh=1e5;function dX(e,t){Bb(e,t),Nf(e,t.pl.boite,ne.carte.rayon*t.pl.s),e.rect(-wh,-wh,2*wh,2*wh),Bb(e,t,!0),e.clip("evenodd")}function bp(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=ne.carte,c=e.globalAlpha,l=t.pts.map((f,d)=>{const h=na(t,d,n);if(h.alpha<=0||h.boite.x+h.boite.w<n.x-h.boite.h)return null;const p=i?i(d):{part:1,alpha:1,marques:1};if(p.alpha<=0)return null;const m=s?s(d,h):0;if(m>=1)return null;let g=0;if(!r&&p.alpha<1){const y=La(n);g=-(1-p.alpha)*(h.cy-(y.y+y.h/2))}return{pl:h,e:p,l:m,dy:g}});for(let f=t.pts.length-1;f>=0;f--){const d=l[f];if(!d)continue;const{pl:h,e:p,l:m}=d,g=eQ(t,f),y=m>0?Math.pow(1-m,1.6):1,b=m>0?(1-m)*(1-m):1,M=m>0?1+(ve.page.bavure-1)*m:1,x=c*o*p.alpha*h.alpha;e.save();for(let C=0;C<f;C++){const S=l[C];S&&dX(e,S)}Bb(e,d),Nf(e,h.boite,a.rayon*h.s);const A=g.tenu,w=g.faux?hX(ZN(t,r)):Bi,k=A&&t.verdict>=0?g.faux?w:qA:null;e.strokeStyle=k??Bi,e.globalAlpha=x*b*(A?a.bordPris:a.bord)*(p.bord??1),e.lineWidth=A?1.6:1,p.bord!==0&&e.stroke(),h.trace>0&&(e.save(),e.clip(),e.globalAlpha=x*g.alpha*h.trace,OA(e,t,f,w,2.2,p.part,h,y,b,M,!0),f===t.iVrai&&rE(t)&&(e.globalAlpha=x*h.trace,OA(e,t,f,qA,3,XN(t,r),h,y,b,M,!1)),e.restore());const E=x*b*h.trace*(p.marques??1);if(E>0){const C=g.faux&&A&&t.verdict>=0?w:Bi;gX(e,eE(h),A,C,E),pX(e,f+1,h,C,E),h.trace>0&&(e.save(),Nf(e,h.boite,a.rayon*h.s),e.clip(),mX(e,t,f,h,C,E*h.trace),e.restore())}e.restore()}e.globalAlpha=c}function hX(e){if(e<=0)return Bi;if(e>=1)return UA;const t=parseInt(Bi.slice(1),16),n=parseInt(UA.slice(1),16);let o="#";for(const r of[16,8,0]){const s=Math.round((t>>r&255)+((n>>r&255)-(t>>r&255))*e);o+=s.toString(16).padStart(2,"0")}return o.toUpperCase()}function pX(e,t,n,o,r){const s=ne.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function mX(e,t,n,o,r,s){const i=ne.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(NA).width,l=UN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(NA,l.x,l.y)}const NA="Départ";function gX(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:ne.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,Nf(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const Zu=8;function Mg(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*q,a=iQ(t,n,o,i,r);if(!a.length)return;const c=Wv(t.sortie),l=c<0?1:1-lE(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=lQ(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}_M(e,f)}function _M(e,t){const n=Array.from({length:Zu},()=>[]);for(const r of t){const s=Math.min(Zu-1,Math.floor(r.alpha*Zu));s<=0||r.r<=0||n[s].push(r.x,r.y,r.r)}const o=Fe.etoiles[0];for(let r=1;r<Zu;r++){const s=n[r];if(s.length){e.fillStyle=`rgba(${o},${((r+.5)/Zu).toFixed(3)})`,e.beginPath();for(let i=0;i+2<s.length;i+=3)e.moveTo(s[i]+s[i+2],s[i+1]),e.arc(s[i],s[i+1],s[i+2],0,Math.PI*2);e.fill()}}}const Fb=2.2*1.6;function yX(e,t,n,o,r,s=!1){const i=uQ(t,s),a=Wv(t.sortie,s);if(i<0||a>=dQ)return;const c=ne.carte,l=na(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),Nf(e,l.boite,f);const h=lE(a)*l.alpha;h>0&&(e.globalAlpha=d*h*c.bord,e.strokeStyle=Bi,e.lineWidth=1,e.stroke());const p=Im(t,jn(o)),m=cE(i,p,{x:l.ax,y:l.ay},Fb);m.point>0&&(e.globalAlpha=d*m.point*l.alpha,e.strokeStyle=Bi,NP(e,l.ax,l.ay,Fb)),m.balle>0&&(e.globalAlpha=d*m.balle,_m(e,m.x,m.y,m.r,{balle:t.balle,w:tv(t),contact:dm(t.roulis),lisere:We,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=d}function bX(e,t,n,o,r=!1){const s=fQ(Wv(t.sortie,r));if(s<=0)return;const i=na(n,0,o);QP(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,Fe.etoiles[0])}function QP(e,t,n,o,r,s){const i=Gt.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let Pa=null;function jP(e,t,n,o,r=!1,s=()=>[]){r||t.verdict<0||(Pa?.ch!==t&&(Pa={ch:t,texte:o(),tete:xX(e,s())}),!(!Pa.texte||!Ns(t))&&UP(e,Pa.texte,t.verdict*q,n))}function xX(e,t){return t.map((n,o)=>({plaque:n,points:SN(n.texte,qP(n.texte)),lettres:vX(e,n.texte),reglage:o===0?pe.question:pe.valider,slot:31+2*o}))}function vX(e,t){if(typeof e.measureText!="function")return[];e.save(),e.font=t.police;const n=SQ(t.texte,t.x,o=>e.measureText(o).width);return e.restore(),n.every(o=>o.x1>=o.x0)&&n.some(o=>o.x1>o.x0)?n:[]}function MX(e){return Pa?.ch===e?Pa.tete:[]}function wX(){Pa=null}let Ah=null;function GP(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;return(Ah?.ch!==e||Ah.cle!==n)&&(Ah={ch:e,cle:n,s:{trace:CQ(e,t),tete:MX(e)}}),Ah.s}function zP(e,t,n,o){e.beginPath();for(let r=0;r<=24;r++){const s=t(n+(o-n)*r/24);r?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)}}function AX(e,t,n,o){const r=xQ(o);bp(e,t,n,r.carte,!1,null,l=>l===t.ici?{part:r.trace,alpha:1,marques:r.marques,bord:0}:l>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0});const s=Pu(hE(t,n)).point,i=EQ(),a=i.length,c=e.globalAlpha;e.strokeStyle=Bi,e.lineWidth=1.6,e.lineCap="round",i.forEach((l,f)=>{const d=$y(l,o);d<=.01||(e.globalAlpha=c*ne.carte.bordPris*d,zP(e,s,Iy+f/a,Iy+(f+1)/a),e.stroke())}),e.globalAlpha=c,!(o>=Hv)&&_M(e,GP(t,n).trace.map(l=>bE(kQ(l),o,l.x,l.y)))}function CX(e,t,n){const o=e.globalAlpha;for(const r of t){const s=yE(r),i=r.plaque,a=i.texte,c=gE(r);if(e.font=a.police,e.textAlign="center",e.textBaseline="middle",e.fillStyle=i.couleur,s.texte.forEach((d,h)=>{const p=$y(d,n);if(p<=.01)return;const m=Math.max(c[h].x0,a.x-1e4),g=Math.min(c[h].x1,a.x+1e4);e.save(),e.beginPath(),e.rect(m,a.y-2*a.corps,g-m,4*a.corps),e.clip(),e.globalAlpha=o*p,e.fillText(a.texte,a.x,a.y),e.restore()}),i.trait<=0)continue;const l=Pu(i.cadre).point,f=s.cadre.length;e.strokeStyle=i.bord,e.lineWidth=i.trait,e.lineCap="butt",s.cadre.forEach((d,h)=>{const p=$y(d,n);p<=.01||(e.globalAlpha=o*p,zP(e,l,h/f,(h+1)/f),e.stroke())})}e.globalAlpha=o}function kX(e,t,n,o,r,s,i,a){const c=hE(n,s),l=$m(t.avance,t),f=GP(n,s);CX(e,f.tete,o);const d=BQ(t,r,i,c,f,a),h=[];for(const x of d){if(x.de==="trace"&&o<Hv)continue;const A=FQ(t,r,l,x.cible);if(!A)continue;const w=bE(x,o,A.x,A.y);"rond"in x.cible&&(w.alpha*=.4+.6*Math.min(1,A.force*2)),h.push(w)}_M(e,h);const{x:p,y:m}=c.depart,g=wQ(o);g>0&&QP(e,p,m,g,e.globalAlpha,Fe.etoiles[0]);const y=vQ(o);if(y<=0||y>=1)return;const b=Im(t,jn(r)),M=MQ(y,b,c.depart,Fb);_m(e,M.x,M.y,M.r,{balle:t.balle,w:tv(t),contact:dm(t.roulis),lisere:We,liseA:Math.min(1,M.r/b.r)})}const LX=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},EX=8,SX=350,PX=.0015;function Ws(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function TX(e){const t=Ws("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ws("div","tc-tete"),o=Ws("div","tc-textes"),r=Ws("p","tc-question",zN),s=Ws("p","tc-verdict");s.setAttribute("role","status");const i=Ws("p","tc-aide");o.append(r,s,i);const a=Ws("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Ws("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&tE(l)}),a.addEventListener("click",()=>{l&&oE(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Ns(g),k=A?g.verdict*q:-1,E=Z(),C=A?E?Math.max(0,1-k/gr.disperse):w?0:1:1;m(r,C);const S=ne.question,T=A?E?k>=S.verdictDe?1:0:LX((k-S.verdictDe)/S.verdictEn):0,P=JN(g);d(s,P,()=>{s.textContent=P}),m(s,T);const R=A?x:"";d(i,R,()=>{i.textContent=R}),m(i,T);const F=nE(g),$=A&&!w&&!E;d(a,`${A},${F},${M},${$}`,()=>{h(a,M&&!A||$),a.disabled=!F});const I=A?g.choisi===g.ici:g.coche===g.ici,B=g.bascule<0&&g.glisse===0,U=eE(na(g,g.ici,y)),O=B?`${U.x-y.x},${U.y-y.y},${U.w}`:"part";d(c,`${I},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String(I)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,B),B&&Object.assign(c.style,{left:`${U.x-y.x}px`,top:`${U.y-y.y}px`,width:`${U.w}px`,height:`${U.h}px`})})},mesurerQuestion(g){return Qv(r,g)},mesurerPlaques(g){return[ow(r,g),ow(a,g)].filter(y=>y!==null)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function DX(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=La(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),iw(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,k]=l(y),E=r.z0*A.d/Math.max(r.d0,1);X1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-k-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>EX&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){X1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){iw(g,M/La(y).ecart);return}jN(g,(s.dernierY-m.clientY)/(La(y).h*ne.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const k=Math.max(1,performance.now()-g.t)/1e3;NN(y,(m.clientX-g.x)/La(b).ecart/k);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!ON(y,b,x,A))return;const w=performance.now();w-i<SX?(GN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),QN(g,Math.exp(-m.deltaY*PX)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const VP=.05;function xp(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of rS){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+VP;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function JP(e,t,n,o,r=VP,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=sS[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-yi/2)*o-r,c+(d.v-yi/2)*o-r,yi*o+2*r,yi*o+2*r)}}e.clip()}function RX(e,t,n,o,r){if(t.echelle<=.01)return;const s=Vm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>_a){e.beginPath();for(const c of sS[n])c.h<=r||e.rect(t.x+(c.u-yi/2)*s-.1,t.y+(c.v-yi/2)*s-.1,yi*s+.2,yi*s+.2);e.clip()}e.fillStyle=We,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function WP(e,t,n,o,r,s,i,a=!1){const c=Zj(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=at.lisereA,e.lineWidth=at.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let n1=null;function BX(e,t,n){const o=`${e.x}|${e.y}|${n}`;return n1?.cle!==o&&(n1={cle:o,ch:tG(e,t)}),n1.ch}Fd(()=>{n1=null});let hn=null,cs=null,ul=null,$b=null,G0=null;const Xr=(e,t)=>({x:0,y:0,w:e,h:t});function HP(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const YP=()=>HP().y;function XP(e,t){const{x:n,y:o}=HP();return{x:n,y:0,w:e,h:t+o}}const ps=(e,t)=>{const n=YP();return{x:0,y:-n,w:e,h:t+n}};function KP(){const e=u.gcTube,t=!!e&&!!e.arret&&!!xS()&&!Z(),n=Pd(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:Go(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:yQ(n,e,u.gcEssais?.avance??0)};const o={rogne:Go(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<Wj&&!Z()?{...o,balle:FX}:o}function FX(e,t,n,o,r){const s=u.gcT,i=o/Ss;WP(e,s,t,n,i,u.height,We);const a=Qy(s);if(!(a>=Cf)){if(a<=_a){r();return}e.save(),xp(e,a,t,n,i),r(),e.restore()}}let Tn=null;function $X(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Tn||Tn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Tn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Tn.l!==t||Tn.h!==n||Tn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Tn.l=t,Tn.h=n,Tn.dpr=o);const{ctx:r}=Tn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function ZP(){Tn&&(Tn.canvas.width=0,Tn.canvas.height=0,Tn=null)}function IX(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(Yx(n.sortie,r).verre>0||s||n.sortie*q<rC)||o==="retour"&&s&&!!u.gcChoix&&!_X();if(!n||!i){ZP();return}const a=$X();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){qX(a,e,t);return}if(o==="retour"){const p=qM(yr()),m=Go();a.save(),a.beginPath(),a.rect(m.x,p,m.w,m.y+m.h-p),a.clip(),Mg(a,n,Xr(e,t),m,aw(ps(e,t))),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*$Q(u.gcEssais,u.gcT,r),u.gcQuestion&&iX(a,n,u.gcQuestion,u.gcT,Xr(e,t),Go()),Ry(a,n,Xr(e,t),KP());const l=Pd(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&kX(a,n,f,l,Xr(e,t),ps(e,t),Go(),u.gcEssais?.avance??0);const d=aw(ps(e,t));r||Mg(a,n,Xr(e,t),Go(),d,"ciel");const h=xS();h&&yX(a,n,h,Xr(e,t),ps(e,t),r),r||Mg(a,n,Xr(e,t),Go(),d,"cadre"),!u.gcQuestion&&AE(u.gcEssais)&&tX(a,n,Xr(e,t),Go(),()=>{const p=D("tawCanvas");return cs&&p?cs.mesurerAnnonce(p):null}),a.globalAlpha=c}Fd(ZP);function _X(){const e=Go();return qM(yr())>=e.y+e.h}function qX(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Xr(t,n),i=e.globalAlpha;if(Z()){const P=ur(r).entree;if(P<=0)return;e.globalAlpha=i*P,Ry(e,o,s,KP()),e.globalAlpha=i;return}const a=Dk(r);if(a<UX)return;const c=Vl(r,!1),l=Vl(Math.max(_s,r-aN),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=jn(s),d=c.r/OL(),h=Go(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(P,R)=>[f.cx+(P-c.x)/d,f.cy+(R-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Ry(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+OX),zephyr:!1,lueur:kE(r)}),e.restore();const k=h.x-l.x,E=h.x+h.w-l.x,C=h.y-l.y,S=h.y+h.h-l.y;Math.max(Math.hypot(k,C),Math.hypot(E,C),Math.hypot(k,S),Math.hypot(E,S))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const UX=.01,OX=.05;function qM(e){const t=D("lavisFond")?.clientHeight||u.height;return _1(e,t).y-Q.origine.y}function NX(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=yr();if(Z()){bp(e,o,ps(t,n),by(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=ps(t,n),l=o4(r,a+c.y+ne.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),jP(e,o,c,e7),e.globalAlpha=f}bp(e,o,c,1,!1,(f,d)=>o4(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function QX(e,t){const n=u.gcChoix;if(!n)return null;const o=na(n,n.iVrai,ps(e,t)),[r,s]=fX(n,n.iVrai,o);return{x:r,y:s}}let ua={masque:"",stick:"",bandeau:""};function jX(e,t,n){if(u.gcPhase!=="retour")return;const o=yr(),r=Z(),s=u.gcChoix,i=D("tawCanvas");if(hn&&s&&i){const l=qM(o),f=ve.page.masque,d=r?by(o)<=0:l-f>=n,h=YP();hn.poser(s,XP(t,n),d?0:r?Math.round(by(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==ua.masque&&(ua.masque=p,hn.racine.style.maskImage=p,hn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==ua.bandeau&&(ua.bandeau=a,Hk((l,f)=>k_(l,f,o,r)));const c=(r?o>=$k.main?1:0:L_(o)).toFixed(2);if(c!==ua.stick){ua.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function GX(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=ps(t,n),s=u.gcChoix,i=Z();if(JX(),VX(AE(u.gcEssais)?!u.gcQuestion&&!s?TN(o.age,i):0:null,IQ(u.gcEssais,u.gcT,i)),!s){hn?.cacher();const l=Pd(u.gcEssais,u.gcT,i),f=u.gcEssais?.cartes;return l>=0&&f&&AX(e,f,r,l),!0}const a=BN(o,i);jP(e,s,r,e7,i,zX),bp(e,s,r,1,i,null,l=>$N(o,l,i)),bX(e,o,s,r,i);const c=D("tawCanvas");return c&&WX(c).poser(s,XP(t,n),a,o1()),!0}function e7(){const e=D("tawCanvas");return hn&&e?hn.mesurerQuestion(e):null}function zX(){const e=D("tawCanvas");return hn&&e?hn.mesurerPlaques(e):[]}function VX(e,t){if(!(!cs&&(e??0)<=0&&t.alpha<=0)){if(!cs){const n=D("tawStage");if(!n)return;cs=DN(n)}cs.annonce(e),cs.etiquette(t.texte,t.alpha,t)}}function JX(){const e=u.gcQuestion,t=sX(),n=D("tawCanvas");if(!e||!n||!t.length&&!ul)return;if(!ul){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),ul={racine:l,boutons:new Map,ecrit:""}}const o=ul,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",Yv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),fM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function WX(e){return hn||(hn=TX(D("tawStage")??e.parentElement??document.body),$b=DX(e,()=>({ch:u.gcChoix,b:ps(u.width,u.height),ouvert:o1()})),G0=t=>{const n=u.gcChoix;if(!(!n||!o1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")WN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||HN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",G0,!0),hn.racine.addEventListener("click",t=>{o1()||(t.preventDefault(),t.stopPropagation())},!0),hn)}function o1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&IN(u.gcTube)}function HX(){hn?.retirer(),hn=null,ul?.racine.remove(),ul=null,cs?.retirer(),cs=null,nX(),wX(),uX(),$b?.(),$b=null,G0&&window.removeEventListener("keydown",G0,!0),G0=null}function YX(){HX(),ua={masque:"",stick:"",bandeau:""}}Fd(YX);let v,r1=null;function Io(e){return r1??e}function XX(e){v=e}let QA=!1,jA=!1;function KX(e,t){if(e===QA&&t===jA)return;QA=e,jA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function vp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function ZX(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;vp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;vp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function t7(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function n7(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);t7(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function o7(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);t7(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Ib(e,t){v.fillStyle=e;for(let n=0;n<4;n++)n7(t,n);v.fillStyle=Rd(e,.35);for(let n=0;n<4;n++)o7(t,n)}function eK(e,t,n){v.fillStyle=e,n7(t,n),v.fillStyle=Rd(e,.35),o7(t,n)}function r7(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function tK(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function _b(e,t){if(e.muet)return;const n=ty(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*Dl;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*tK(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Ch(e){return e==="mote"?Wa:Oi}function nK(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-um/2)}function s7(e,t,n,o,r,s=fm.lavis){VE(v,e,t,n,o,r,s)}function i7(e){const{couleur:t,alpha:n}=Oh(e*Vr.terniT,ku);return{couleur:t,alpha:n,queue:Rd(t,Li.encre),alphaQueue:n*Li.opacite}}function oK(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=i7(e.terni);XY(v,e,t,n)}function rK(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=i7(e.terni);KY(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,s7(0,0,e.largeur,t,e.a*n),v.restore())}function qb(e){const t=e.y??0;if(e.t==="bomb"){const o=Td(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Dd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function sK(e){const t=e.gc,n=sM(e),o=u.gcT,r=e.x-t.x0,s=Ti(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Ja:Io(tt):Io(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&GA(a.poly,r,s);v.fill();for(let a=i?Na:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||a7(zj(l))!==a||(c||v.beginPath(),GA(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Na,v.fill())}v.globalAlpha=n,Dl=n*tS(e),(e.t==="bomb"||e.t==="bombsq")&&Dl>0&&_b(e,qb(e)),Dl=1,v.globalAlpha=1}const Na=8;function a7(e){return Math.max(0,Math.min(Na,Math.round(e*Na)))}function GA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Dl=1,m0=1;function Ub(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Ja:Io(tt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??be;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Ib(An(Ch("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Oh(e.terni,An(Oi),Rr),o=n?n.couleur:An(Ch("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Oh(e.terni,An(Oi),Rr),o=n?n.couleur:An(Ch("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?eK(o,s,e.branche):Ib(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:An(Ch("mote")),alpha:1}:Oh(e.terni,An(Wa)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=um,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Io(tt);const n=kC(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Io(H);for(const{cote:n,rect:o}of Is(e,u.height)){const[r,s,i,a]=o,c=jE(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Io(H),v.strokeStyle=Io(H),v.lineWidth=2;const n=Td(e);v.beginPath(),v.arc(e.x,t,n,0,7),tp(e)?v.stroke():v.fill(),_b(e,qb(e));return}if(e.t==="bombsq"){v.fillStyle=Io(H),v.strokeStyle=Io(H),v.lineWidth=2;const n=Dd(e);vp(e.x-n,t-n,n*2,n*2,3),tp(e)?v.stroke():v.fill(),_b(e,qb(e));return}if(e.t==="heart"){const n=e.rare?Wa:ku,o=e.rare&&!Z()?JJ(e.battu??0):1,r=(e.s??0)*rM*o;s7(e.x,t,r,n,1,fm.cueilli),e.rare&&(v.globalAlpha=.75*m0,v.strokeStyle=Rd(n,.35),v.lineWidth=.8,v.beginPath(),zE(v,e.x,t,r+dn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Io(H),v.strokeStyle=Io(H),v.lineWidth=2,ZX(e)}function iK(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function zA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*iK(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const VA=new WeakMap;function aK(e){const t=en()*mn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*mn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*ZR+Mv()*mn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(VA.get(e)??0)+1;VA.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,zA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,zA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function JA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=We,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function c7(e,t,n=1){JA(2,-5,e,t,n),JA(2,5,e,t,n)}function cK(){v.strokeStyle=We,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function WA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=wf(We,Ze.papier),vp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=EJ(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=We,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=UM(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(U0[0]).width,M=v.measureText(U0[1]).width,x=-lb(s,b,M,r)/2;for(const A of MJ(s,b,M,r))v.fillText(U0[A.i],x+A.x,.5);v.restore()}function UM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function lK(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?kJ(Hm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=UM(Ze.corps);const o=v.measureText(U0[0]).width,r=v.measureText(U0[1]).width;if(t){const s=lb(n,o,r,Ze.corps)+2*LJ,i=M9(u.birdX,u.birdY,s,u.width);WA(i.x,i.y,s,i.h,Ze.corps,n,0,1,1,i.tx,i.ty)}else{const s=lb(1,o,r,Ze.corps);for(const i of e){const a=CJ(i,s,u.width,u.height);WA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function HA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=UM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=We,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function uK(){if(!u.apercu){if(Z()){const e=$J(M9(u.birdX,u.birdY,0,u.width).h);e&&HA(e.texte,e.x,e.y,Qt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=FJ(e);HA(w9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function fK(){const e=u.cueillette;if(!e||Z())return;const t=XJ(e.age);t!==null&&Ub({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Wa:ku,o=YJ(e.age);for(const r of e.rare?WJ(e.age):o?[o]:[])v.strokeStyle=wf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const _c=[2,80,87],s1=[40,171,186],dK=[74,145,159],Qf=()=>Em(dK),Ob=[1,99,111],YA=[24,102,113],l7=[15,109,122],hK=[171,211,235],pK=[3,79,88],Ln=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,mK=18;function gn(e,t){const n=1/(Os()||1),o=Math.min(255,(_c[0]+(s1[0]-_c[0])*e)*n),r=Math.min(255,(_c[1]+(s1[1]-_c[1])*e)*n),s=Math.min(255,(_c[2]+(s1[2]-_c[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function OM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function vi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?HF(l,r,s):[0,0],h=e*(1+t*(.5+.5*OM(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function Mp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Mi(e,t=!0){const n=e.length,o=Mp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=Mp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function XA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=z((.5+.5*OM(l-n*1.7,t*1.4))*o,0,1),d=Mp(e,a===0?i-1:a-1,a),h=Mp(e,a,c),p=e[a];v.strokeStyle=gn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let wg=null;function gK(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function yK(){if(u.bouOn){const e=u.bouPh,t=te.r,n=te.dur-u.bouT-(Z()?0:te.ondeImplo),o=z(n/mK,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=te.endWin){const x=u.bouT/te.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Ln(Qf(),0)),h.addColorStop(.66,Ln(Qf(),(.06*r).toFixed(3))),h.addColorStop(.88,Ln(Ob,(.18*r).toFixed(3))),h.addColorStop(1,Ln(Ob,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=vi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=gn(.06,.2*r),Mi(y),Mi(vi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=vi(t*p,.3+a,e*.85+.6,m,g,f),M=vi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=gn(.22,.42*r),Mi(b),Mi(M,!1),v.fill("evenodd"),XA(b,e*.85,m,i,r,1.1),XA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*OM(A,e*.7+x*.13),k=(.86+.04*Math.sin(e*.9+x))*t,E=k+(.1+.12*w)*t,C=.16*Math.sin(e*.6+x*1.7),S=z(w*i,0,1);v.strokeStyle=gn(S,(.1+.3*S)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*k,Math.sin(A)*k);const T=A+C,P=(k+E)/2;v.quadraticCurveTo(Math.cos(T)*P,Math.sin(T)*P,Math.cos(A+C*.4)*E,Math.sin(A+C*.4)*E),v.stroke()}wg??=gK();for(const x of wg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=z((A-.76)/.4,0,1)*i;v.fillStyle=gn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else wg=null;LK(),SK(),PK(),DK()}function bK(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Ln(Qf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Ln(YA,0)),r.addColorStop(1,Ln(YA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const xK={bleue:Ni,rouge:Cu};function vK(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=wf(An(xK[e.cote]),Number((lt.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function MK(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,te.r*.8,u.birdX,u.birdY,te.chaleurR);return e.addColorStop(0,Ln(s1,.95)),e.addColorStop(.25,Ln(Qf(),.8)),e.addColorStop(.6,Ln(Ob,.35)),e.addColorStop(1,Ln(l7,0)),e}function wK(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function AK(e){const t=te.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??be;return Math.abs(z(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function CK(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function kK(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/te.fisDur,0,1),o=e.w??be,r=CK(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Is(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=gn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function LK(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=te.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<te.ondeImplo){const a=u.bouOnde/te.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Mi(vi(f,.08,s*.9,s*.3)),v.strokeStyle=gn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Ln(hK,(.85*d).toFixed(3))),h.addColorStop(.5,Ln(Qf(),(.45*d).toFixed(3))),h.addColorStop(1,Ln(l7,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-te.ondeImplo)/te.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;Mi(vi(l,.1,s*.9,s*.3)),v.fillStyle=gn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=gn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Mi(vi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=gn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function EK(e,t){if(e===0){r7(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function SK(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),EK(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=gn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function PK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=gn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=tt):(v.globalAlpha=1,v.fillStyle=gn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function TK(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Ln(pK,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function DK(){if(u.bouPop<0)return;const e=u.bouPop/BC,t=1-(1-e)*(1-e)*(1-e),n=te.r+(u.bouPopR*1.05-te.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=gn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Mi(vi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=gn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function RK(){const{braise:e}=u;if(!e)return;v.save();const t=An(Oi);v.fillStyle=t;const n=e.noir?[]:gv(e,Rr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?ck(e.trem,Rr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=uS(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{fS(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Ib(t,e.s),v.restore()}function BK(){const{relic:e}=u;if(!e)return;v.save();const t=An(Wa);if(!u.injecting){v.fillStyle=t;for(const r of gv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?ck(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=nK(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=um,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function FK(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=An(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=An(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function $K(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function IK(){if(u.shards.length){v.save();for(const e of u.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of $K(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?kv(e.col):H,v.fill(),v.restore()}}v.restore()}}function _K(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/z8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function qK(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let Ag=!1;function UK(){v.globalAlpha=1;for(const e of qV(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>PC(i.glycine??0,i.life/i.maxLife*ZS(i)*TC(bm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function OK(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=VI(u.gcT);if(t<=.01)return;const n=Ol(Qr(),ks()),o=Qe.lisere.largeur;for(let r=Na;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ls(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?a7(sM(a)):Na)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&tp(a))!==s)){for(const l of Cj(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Qe.lisere.force*t*r/Na,v.lineWidth=s?oM+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function u7(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(NK()||jK()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!Ag){Ag=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),u7(e),v.restore(),Ag=!1;return}const n=SU();if(u.dlBoule>0||n>0){XK(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/Q8:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),r7(0,0,k),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Du();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?f7(u.gcT,i):0,c=u.gcPhase==="montee"?NM(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Ue.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>_a||d;g&&(v.save(),xp(v,a,0,0,1,h));const y=OJ(s.rot,i);y?(v.beginPath(),jF(s.queue).forEach((x,A)=>{const[w,k]=y(x);A?v.lineTo(w,k):v.moveTo(w,k)}),v.closePath()):xm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?kk(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=$v,v.strokeStyle=Ol(Qr(),ks()),v.stroke(),v.globalAlpha=x,v.strokeStyle=H,v.lineWidth=1.5}g&&v.restore();const M=c>_a||p;if(M){v.save();const x=u.gcPhase==="montee"?pf(u.gcT):0;JP(v,c,aM(x),Vm(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&KJ(u.cueillette.age),A=u.gcPhase==="montee",w=A?pf(u.gcT):m9(i);if(x)cK();else if(w>.01){const k=A?d7(Vl(u.gcT,i),u.birdX,u.birdY,1,w):vJ(...np(u.lookX,u.lookY),i),E=y?(C,S)=>{const[T,P]=y([C,S],Kn.yeux);return[T-C,P-S]}:void 0;hd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:Ze.yeux),k,E)}else{const[k,E]=np(u.lookX,u.lookY);c7(k,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function f7(e,t){return e<gc?Qy(Math.max(0,e-Ue.relais),t):Qy(e,t)}function NM(e,t){return e<gc?vw(Math.max(0,e-Ue.relais),t):vw(e,t)}function NK(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=Ov(e),o=Xv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Cg(o,0,o.alpha*(1-o.roule)),o.roule>0&&Cg(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Ol(Qr(),ks());WP(v,r,o.x,o.y,o.echelle,u.height,s);const i=cM(r)>.01;return Cg(o,o.roule,o.alpha,f7(r,!1),i),i&&QK(o,t,n),!0}function QK(e,t,n){const o=u.gcT,r=pf(o),s=Du(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=aM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=BX(t,n,cN()),p=rG(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=NM(o,!1);m>=Cf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>RX(v,g,y,r,m)),v.restore())}function jK(){if(u.gcPhase!=="retour")return!1;const e=yr(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=Z()?C_(e,t,n):A_(e,QX(u.width,u.height)??t,t,n);return o&&GK(o),!0}function GK(e){const t=Du();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),xm(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,mv(v,e.roule,Ss,t.queue)}v.fillStyle=H,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ve.reserve.filLarg)/n,v.strokeStyle=H,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Qr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=np(u.lookX,u.lookY);c7(r,s,t.ouv)}else hd(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function Cg(e,t,n,o=0,r=!1){if(o>=Cf)return;const s=Du(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>_a;a&&(v.save(),xp(v,o)),v.fillStyle=H,mv(v,t,Ss,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=$v/e.echelle,v.strokeStyle=Ol(Qr(),ks()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:ur(u.gcT).entree,l=pf(u.gcT),f=e.croise?0:NM(u.gcT,!1);c<1&&!r&&f<Cf&&(v.globalAlpha=n*(1-c),f>_a&&(v.save(),JP(v,f,aM(l),Vm(l))),hd(v,Math.max(s.ouv,Math.min(1,l*3)),l,d7({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>_a&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&xp(v,o,e.x,e.y,e.echelle),_m(v,e.x,e.y,Ss*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Ol(Qr(),ks()),liseA:e.lisere}),v.restore())}function d7(e,t,n,o,r){const[s,i]=np(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return g9(s,i,a/l*o,c/l*o,r)}function kh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const zK=[-2.05,-1.35,-.7,-.05,.6,1.25],VK=[-1.75,-.85,.25],JK=10,WK=8,HK=60;function YK(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,zK.forEach((s,i)=>{if((Math.floor(o/WK)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,VK.forEach((s,i)=>{const a=HK,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=We,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function XK(e,t){const n=ie.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=S$(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(kh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(kh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/JK),b=kh(y)*Math.PI*2,M=.55+.45*kh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),k=d*(1-.18*A);if(P$(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,k),v.rotate(l),v.fillStyle=H,mv(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),hd(v,1-o,h,x),v.restore()}v.restore(),YK(m,g,h),a>0&&JY(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function s2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),IX(e,t),GX(v,e,t)){x4();return}NX(v,e,t),bK(e,t),TK(),vK(),lK();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),OK();const o=MK();for(const r of u.obs){if(r.dead||Ls(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){sK(r);continue}r.gc&&(m0=sM(r),Dl=m0*tS(r),v.globalAlpha=m0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=iv(r),c=av(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}Ub(r);const i=r.bouChaud??0;if(i>0||o&&wK(r)&&AK(r)){const a=v.globalAlpha;i>0?(r1=gn(i,1),v.globalAlpha=a*i):(r1=o,v.globalAlpha=a*u.bouFond),Ub(r),r1=null,v.globalAlpha=a}r.bouFis&&kK(r),s&&v.restore(),r.gc&&(m0=1,Dl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=z(r.life/nt.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&aK(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=An(Ni),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),KX(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),FK(),RK(),BK(),oY(v),IK(),_K(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||hB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",UK();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Ja:r.pouvoir===void 0?OF(i):An(aS(r.pouvoir));const a=r.bulle?RV(r):1,c=r.life/r.maxLife*a*TC(r.a??bm,i);if(r.bulle){const l=_V(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,PC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}qK(u.slowMotes,An(Ni)),NY(v),oK(),fK(),uK(),hN(v,e,t),u7(n),rK(),yK(),x4(),iz(v,e,t),cz(),UY(),Cv(v,ks()),lz(v),jX(v,e,t)}const KA=24,ZA=8;function KK(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Te+KA,c=n-Te-KA;for(let l=t*.2;l<=t*.4;l+=ZA)for(let f=a;f<=c;f+=ZA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,ZK(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function ZK(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Is({...e,x:t},r))a=Math.min(a,eZ(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Te,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/ki*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Te}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Te}function eZ(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Te}let ca=null,e6=null;function h7(){if(ca)return ca;const e=L("tawCanvas");return ca=Qx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=z(u.birdX,Te,t-Te),u.birdY=z(u.birdY,pn+Te,n-pn-Te)}),XX(ca.ctx),u.width=ca.width,u.height=ca.height,ca}const p7=WR(()=>m7());function tZ(){const e=O8(),t=e?performance.now():0;s2(),e?.("vol",performance.now()-t)}function Ro(){return e6??=ea({step:p7.pas,draw:tZ}),e6}const t6=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function m7(){if(!u.apercu)return SA();const e=t6.map(n=>u[n]),t=SA();return t6.forEach((n,o)=>{u[n]=e[o]}),t}const nZ=40;function oZ(e){zM({garderTenue:!0},!0),i2(),u.apercu=!0,e&&rZ(e(u.width,u.height)),Ro().start()}function rZ({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+nZ)/t),s2()}function sZ(e){if(!u.apercu)return;const t=KK(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function iZ({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,w7(),(Ci.actif||jM!==null)&&(ud(u,null),mP()),(!e||!$P())&&BP(),GM(),Lm())}function QM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function g7(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Ro().stop(),r2(),D("tawPauseOverlay")?.classList.add("on"),QM(!0))}function y7(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),QM(!1),Ro().start())}function Nb(){u.injecting||u.apercu||(u.phase==="play"?g7():u.phase==="paused"&&y7())}function jce(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Ro().stop(),r2(),!0)}function Gce(){u.phase==="paused"&&(u.phase="play",Ro().start())}function zce(){return u.phase!=="paused"||(u.phase="play",m7(),s2(),u.phase!=="play")?!1:u.injecting?(Ro().start(),!1):(u.phase="paused",!0)}function Vce(e){p7.regler(e)}let jM=null;function Jce(e){jM=e}function aZ(){u.apercu||Lv()&&(u.slowActive=!0,u.slowTimer=Wx,uJ())}let i1=0;const cZ=["left","top","width","height"];function b7(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function x7(e){for(const t of cZ)e.style.removeProperty(t)}function wp(){i1&&window.clearTimeout(i1),i1=0;const e=L("tawStage");e.classList.remove("part","revient"),x7(e)}function lZ(){wp();const e=L("tawStage"),t=()=>{wp(),e.classList.remove("show"),i2()};if(!b7(e))return t();e.classList.add("part");const n=Nx(e);if(!(n>1))return t();i1=window.setTimeout(t,n)}let a1=0;function z0(){a1&&window.clearTimeout(a1),a1=0;const e=L("tawResult");e.classList.remove("part"),x7(e)}function uZ(){z0();const e=L("tawResult"),t=e.classList.contains("show")&&b7(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Nx(e);return n>1?(a1=window.setTimeout(z0,n),!0):(z0(),!1)}const v7="distance",M7="duree",n6={libre:"Vol terminé",jour:"Vol du jour"};function fZ(){u.phase="over",u.live=!1,Ro().stop(),PM(),Wm(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,Ci.actif){const n=Ci.finir(e);cr("#tawResult .g-over-title").textContent=n6.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Ci.resultat().meilleur}`)}else{const n=T2("zephyr",e);T2(v7,u.progress);const o=Math.floor(u.dureePas/co);T2(M7,o),wt.noterVol({duree:o,score:e,distance:u.progress}),cr("#tawResult .g-over-title").textContent=n6.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${P0("zephyr")}`)}lZ(),z0(),L("tawResult").classList.add("show")}function i2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function GM(){D("tawStick")?.classList.add("on")}function dZ(){Ro().stop(),Bu(),PM(),Wm(),Ox(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,r2(),wp(),z0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),i2()}function w7(){const e=Ci.commencer();Ox(e??jM),K.jour(e!==null),NR()}function hZ(){Ox(null)}function zM({garderTenue:e=!1}={},t=!1){const n=uZ();wp();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=h7();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Bu(),PM(),Wm(),t?hZ():w7(),SF(),eJ(),Y_(),EP(),mP(),u.phase="play",u.live=!0,(!e||!$P())&&BP(),$r("tawScore",0),$r("tawSouffle",0),bd(!1),ji(),Yk(),GM(),D("tawPauseOverlay")?.classList.remove("on"),QM(!1)}function A7(){Ro().start()}function C7(e={}){zM(e),A7()}function pZ(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function mZ(){YH(),s2()}function gZ(){Ro().stop(),u.phase="suspended"}function yZ(e,t=0,n=0,o=e){iY(),D("tiScoreSlot")?.classList.remove("on"),EP();const r=o?_8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,ji(),u.relicTimer=G8,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,ym(),_H(u.birdX,u.birdY,t);const i=Math.round(j8*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),GM(),Ro().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Ro().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,bd(!1)),!o){c0(0),$r("tawScore",Math.floor(u.score)),ji(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");c0(r),m&&ft.suivre(m);const g=t>0?Math.max(200,t-hW):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);$r("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(ft.setValue(w),c0(w),m&&ft.suivre(m),x<1){requestAnimationFrame(b);return}$r("tawScore",p),ft.setValue(0),c0(0),ft.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let o6=!1;function bZ(){if(o6)return;o6=!0,h7(),Qk({onDeath:fZ,onRelicCaptured:ZH,onStake:(t,n,o)=>{i2(),ft.start(t,n),requestAnimationFrame(()=>ft.toEl("tiScoreSlot")),n>1?ft.porterFerveur(AP(t,n)):ft.setMult(o)}}),AY({togglePause:Nb,activateSlow:aZ,fireTirage:pY}),L("tawAgainBtn").addEventListener("click",()=>C7());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Nb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),y7())}),jx(()=>{u.phase==="play"&&g7()}),Lm()}function xZ(e){u.gaugesHeld=e}const Wt={install:bZ,start:C7,preparer:zM,envol:A7,placeDeDepart:pZ,apercu:oZ,choisirDepart:sZ,finApercu:iZ,stop:dZ,suspend:gZ,togglePause:Nb,resumeFromInjection:yZ,arreterSpectateur:Bu,holdGauges:xZ,nameInfo:mY,hideName:mZ,features:jk};function qn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Qb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function vZ(e,t,n){return n?!!(qn(e)===n||t.some(o=>qn(o)===n)||n.length>=4&&(Qb(n,qn(e))<=2||t.some(o=>{const r=qn(o);return r.length>=4&&Qb(n,r)<=2}))):!1}function MZ(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function k7(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const wZ=5,AZ=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ra(e){return Math.max(1,Math.min(wZ,e|0))}function CZ(e,t){e&&(t!=null&&(e.textContent=String(t)),Va(e,"juice-pop"))}function kZ(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function VM(e){return e?.querySelector(":scope > .juice-combo")??null}function qd(e,t,n=!1){if(!e)return;let o=VM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ra(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Va(o,"bump"),n&&Va(o,"shake")}function L7(e,t){VM(e)?.classList.toggle("warn",t)}function Mc(e){const t=VM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function LZ(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function wc(e){const t=e.combo??0,n=ra(t);if(e.scoreEl&&e.scoreValue!=null&&CZ(e.scoreEl,e.scoreValue),e.host&&qd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&kZ(o,r,s);const i=AZ.find(a=>a.at===t);i&&LZ(i.label)}let kg=null;function E7(){return kg??=Ux(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw kg=null,e}),kg}const EZ=`[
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
]`,SZ=`{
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
}`,PZ=`{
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
`,Ar=JSON.parse(EZ),TZ=JSON.parse(SZ),DZ=JSON.parse(PZ);function S7(e){return TZ[e]??null}function RZ(e){return DZ[e]??null}function g0(e){return e!==""&&e!=="—"}function BZ(e){return g0(e)?e.split(" et "):[]}const r6={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function FZ(e,t){return r6[e.kind]===r6[t.kind]}function s6(e,t){return qn(e.title)===t||e.accepted.some(n=>qn(n)===t)}function $Z(e,t,n){return vZ(e.title,e.accepted,t)?s6(e,t)?!0:!n.some(o=>o!==e&&s6(o,t)):!1}function Ac(e,t){L(e).addEventListener("click",()=>{K.active||t()})}const Ap=new Set;function P7(e){return Ap.add(e),()=>Ap.delete(e)}function Wce(e){for(const t of Ap)e?t.figer():t.rendre()}function Hce(){for(const e of[...Ap])e.ecouler()}function Ud({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return P7({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Lg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],IZ=["1","2","3","4","5","6","7","8","9","0"],_Z=["W","X","C","V","B","N","'","-"],JM="⌫",i6="123",qZ="ABC";function UZ(e,t){return t===JM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function qc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===JM&&n.setAttribute("aria-label","Effacer"),n}function Lh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function T7(e,t){const n=Lh(Lg[0].map(c=>qc(c))),o=qc(i6,"large");e.append(n,Lh(Lg[1].map(c=>qc(c))),Lh([..._Z.map(c=>qc(c)),qc(JM,"large")]),Lh([o,qc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?IZ:Lg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?qZ:i6};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=UZ(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(fd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const OZ="(orientation: landscape) and (max-height: 500px)",_r={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},D7=42,NZ=24,Rl=e=>Math.min(1,Math.max(0,e)),jb=e=>e*e*(3-2*e),R7=e=>1-(1-e)**3;function Ta(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function B7(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function F7(){return matchMedia(OZ).matches}function QZ(e,t,n,o=_r.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Rl((e-t*s)/r)}function jZ(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,D7-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function $7(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function I7(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function WM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function GZ(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function _7(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/_r.duree):Math.max(n,t-c/_r.retour)},i=ea({step(){return s(1e3/co),t!==n},draw:r}),a=c=>{n=c,B7()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){F7()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*_r.retour):0,pas(c){s(c),r()}}}function zZ(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Ta(e,s,1)*t,y:Ta(e,s,2)*n,rayon:n*.5+Ta(e,s,4)*n*.45,retard:Ta(e,s,3)*.32}))}function VZ(e,t){const{style:n}=e.el;if(t<=0){q7(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-jb(Rl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(_r.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),WM(n);return}n.filter=`blur(${(jb(Rl(t*1.7))*_r.flou).toFixed(2)}px)`,I7(n,$7(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*R7(Rl((t-o.retard)/.62))}))))}function q7(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),WM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function U7(e,t){let n=[];return _7({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=jZ(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:zZ(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>VZ(r,QZ(o,s,n.length)))},rendre(){for(const o of n)q7(o),o.eau.remove();n=[]}})}function JZ(e,t,n=NZ){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Ta(f,d,7)*.4)*a,p=r+(f+.3+Ta(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function WZ(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function HZ(e,t){let n=null,o=[];return _7({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=JZ(r,WZ(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,D7-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Ta(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-_r.ecart);n.style.opacity=(1-jb(Rl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(_r.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),I7(n.style,$7(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*R7(Rl((r-i.d*_r.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),WM(n.style),delete n.dataset.eau),n=null,o=[]}})}const Cp=new WeakMap;function O7(e){const t=Cp.get(e);t!==void 0&&clearTimeout(t),Cp.delete(e)}function N7(e){O7(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function a2(e,t=!1){O7(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!F7()||B7()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Cp.set(e,setTimeout(()=>{Cp.delete(e),e.classList.remove("part"),ae(e)},_r.listePart))}const YZ={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function XZ(e,t,n,o=Math.random){const r=YZ,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const Eh=2e4,Q7=45e3,a6=4e3,c6=.45,KZ=2400,ZZ=2600,eee=3800,tee=2e3,nee=2400,oee=[0,.2,.4,.55,.7];let c2=!1,fa=[],dr=null,V0=0,ms=0,io=!1,J0=0,ts=0,W0=3,kp=0,Ko=!1,Tr=0,Lp=!0,HM=0,Ke=!1,wi=[],Ep=0,ni=0,Gb=[],l2=[],jf=0,oi=[];const Sp=new Set,ic=U7(()=>L("stage"),()=>oi.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function ree(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function see(){const e=Ke?oee[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,HM/8);return{cap:c6-(c6-.2)*e,start:a6+(8e3-a6)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function iee(){if(Ke){const t=Ar.filter(n=>n.tier===K.level);return v1("pixele",t.length?t:Ar,n=>n.title)}fa.length||(fa=Kt(Ar.map((t,n)=>n)));let e=fa.pop();return dr&&Ar[e].title===dr.title&&fa.length&&(fa.unshift(e),e=fa.pop()),Ar[e]}function aee(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=XZ(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const cee=/[a-z0-9\u00c0-\u024f]/i;function j7(e){return cee.test(e)}function lee(e){const t=[...e].map(j7),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Kt(n.filter(i=>!o(i)));return r.concat(s)}function uee(e,t){return t>0&&e>=t?1:0}function fee(e){Gb=[...e].map(n=>({ch:n,letter:j7(n)})),l2=lee(e),jf=0;const t=L("amask");t.style.setProperty("--mask-n",String(Gb.length)),t.classList.remove("rate")}function zb(){const e=new Set(l2.slice(0,jf)),t=L("amask");ae(t),Gb.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function dee(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),Sp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);Sp.add(a)})}function G7(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function YM(){for(const e of Sp)clearInterval(e);Sp.clear()}function hee(e){const t=document.createElement("span");t.className="flag";const n=RZ(e);return n?(t.innerHTML=n,t):(E7().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function pee(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=S7(e.val)??"";else if(e.kind==="pays")t.append(...BZ(e.val).map(hee),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?k7(n):n}return t}function H0(){dr=iee();const e=dr;cancelAnimationFrame(ms),io=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",ac(),ic.oublier(),t.focus(),fee(e.title),zb();const n=MZ(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(g0),r=[];n.forEach((y,b)=>{const M=n.length>1?KZ*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:ZZ}),g0(e.year)&&r.push({kind:"year",val:e.year,at:eee}),g0(e.studio)&&r.push({kind:"studio",val:e.studio,at:tee}),S7(e.title)&&r.push({kind:"motif",val:e.title,at:nee}),g0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Eh-6e3,a=Kt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),YM();const c=L("stage");ae(c),oi=[{kind:"categorie",val:k7(e.kind),at:0},...a].map(y=>{const b=pee(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),aee(oi);const f=see(),d=Ke?0:Math.floor(l2.length*f.cap);let h=!1;V0=performance.now();let p=0,m=V0;const g=y=>{if(ni){m=y,ms=requestAnimationFrame(g);return}const b=y-V0,M=Math.min(1,b/Eh),x=ic.enCours();x||(p+=y-m),m=y;let A=0;Ke?A=z7(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(L7(w,io&&(Ke?A:M)>.82&&ts>=2),!x)if(b>=Eh-f.finalWin){if(!h){h=!0;for(const C of oi)C.shown=!0,C.gone=!1,C.el.classList.add("in"),C.kind==="year"&&G7(C.el,C.val)}}else for(const C of oi)!C.shown&&p>=C.at&&(C.shown=!0,C.el.classList.add("in"),C.hideAt=p+ree(C.kind)*f.flashMul,C.kind==="year"&&dee(C.el,C.val)),C.shown&&!C.gone&&p>=C.hideAt&&(C.gone=!0,C.el.classList.remove("in"));const k=p-f.start,E=Ke?uee(oi.filter(C=>C.shown).length,oi.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(Eh-f.start))));if(E>jf&&(jf=E,zb()),Ke?A>=1:M>=1){ru(!1);return}io&&(ms=requestAnimationFrame(g))};ms=requestAnimationFrame(g)}function z7(e){const t=Math.min(1,(e-Ep)/Q7);return L("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function V7(e){!ni&&z7(e)>=1||(ms=requestAnimationFrame(V7))}function l6(){if(Tr=0,Ke&&K.ecoule){Ko=!0,L("go").disabled=!0,Wb();return}H0()}function ru(e){if(!dr)return;const t=dr;io=!1,cancelAnimationFrame(ms);const n=e&&ic.enCours();ac(e);const o=e?0:ic.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(wt.reconnaitre("pixele",t.title),wt.mesurer("pixele",Math.round(performance.now()-V0)));const r=L("score").parentElement;L7(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ke,e||(L("go").textContent="Suivant"),YM();for(const a of n?[]:oi)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&G7(a.el,a.val);if(jf=l2.length,zb(),L("amask").classList.toggle("rate",!e),Ke||(L("timebar").style.width="0%"),e){ts++;const c=100*(Ke?1:ra(ts));J0+=c,HM++,ts>kp&&(kp=ts),wc({scoreEl:L("score"),scoreValue:J0,gain:c,host:r,combo:ts,perfect:!0}),L("result").className="result bad",ae(L("result")),Ke&&(wi.push(!0),Jb(),Ms(wi)&&(Ko=!0,L("go").disabled=!0,Wb())),Ko||(Tr=setTimeout(l6,o+Jl))}else ts=0,Mc(r),W0--,Us("aLives",W0,Ke?Ot:3),L("result").className="result bad",ae(L("result")),Ke?(wi.push(!1),Jb(),s=Ms(wi)||K.ecoule,s||(Tr=setTimeout(l6,o+Ps))):s=W0<=0;L("score").textContent=String(J0),L("streak").textContent=String(ts),Ke&&!Ko&&!s&&(ms=requestAnimationFrame(V7)),s&&(Ko=!0,L("go").disabled=!0,Tr=setTimeout(()=>{Tr=0,Wb()},o+Ps))}function Vb(e){if(!io||!dr)return;const t=qn(e);if(t){if($Z(dr,t,Ar)){ru(!0);return}ru(!1)}}let Fi=[],No=-1;function ac(e=!1){a2(L("sug")),Fi=[],No=-1,e||ic.fermer()}function J7(){const e=L("sug");ae(e),Fi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===No&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function mee(){const e=qn(L("answer").value),t=dr;if(!io||!t||e.length<1){ac();return}if(Fi=Ar.filter(n=>FZ(n,t)&&qn(n.title).includes(e)).slice(0,6),!Fi.length){ac();return}No=-1,J7(),N7(L("sug")),ic.ouvrir()}function u6(e){const t=Fi[e];t&&(L("answer").value=t.title,ac(!0),Vb(t.title))}function Jb(){const e=D("aRemain");if(!e)return;if(!Ke){e.style.display="none";return}const t=pc(wi);e.textContent=mc(t),e.style.display="",K.showDiamonds(t)}function Wb(){Ko=!0,io=!1,cancelAnimationFrame(ms),L("go").disabled=!0,L("answer").disabled=!0;const e=Ke&&!K.ecoule&&Au(wi);xc("aOver",e);const t=L("aOverSub");ae(t),Ke?(K.report(e),L("aOverScore").textContent=`${wi.filter(Boolean).length} / ${Zi}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${J0}`,t.style.display="",t.append(`Série max ${kp}`)),Ke||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function W7(){Tr&&clearTimeout(Tr),Tr=0}function H7(){W7(),Ke=K.active,wi=[],J0=0,ts=0,HM=0,W0=Ke?Ot:3,kp=0,Ko=!1,L("score").textContent="0",L("streak").textContent="0",qd(L("score").parentElement,0),Us("aLives",W0,Ke?Ot:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,fa=[],io=!1,L("result").textContent="",L("result").className="result",Jb()}function Hb(){c2=!0,H7(),Lp=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",Ep=performance.now(),H0()}function gee(){c2=!0,Lp=!0,H7(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function yee(){W7(),c2=!1,io=!1,cancelAnimationFrame(ms),YM(),ac(),a2(L("sug"),!0),ic.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let f6=!1;function bee(){if(f6)return;f6=!0;const e=L("answer");e.addEventListener("input",mee),T7(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&u6(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{Ko||Lp||Tr||(io?e.value.trim()?Vb(e.value):ru(!1):H0())}),L("aGoBtn").addEventListener("click",Hb),Ac("aOverAgain",Hb),mr(t=>{if(!c2)return!1;if(Tr)return t.key==="Enter";if(Ko)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(Lp)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),No+=t.key==="ArrowDown"?1:-1,No<0&&(No=Fi.length-1),No>=Fi.length&&(No=0),e.value=Fi[No].title,J7(),!0):t.key==="Escape"?(ac(),!0):t.key!=="Enter"?!1:n&&No>=0?(t.preventDefault(),u6(No),!0):io?(e.value.trim()?Vb(e.value):H0(),!0):(H0(),!0)},{section:"game",allowWhileTyping:!0})}function xee(){Ko||!io||!dr||ru(!1)}function vee(){Ko||!io||!dr||ru(!0)}P7({figer(){Ke&&!ni&&(ni=performance.now())},rendre(){if(!ni)return;const e=performance.now()-ni;ni=0,V0+=e,Ep+=e},ecouler(){if(!Ke)return;ni=0,Ep=performance.now()-Q7-1}});const Mee={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:gee,stop:yee,begin:Hb,passer:xee,reussir:vee},Od=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],wee=Od.length,XM=3,Y7=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Yb=Y7.length,Aee=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],d6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},Cee=4e4;let y0=0,Da=1,Pp=XM,wa=0,dt=!1,Ai=[],sr=2,li=2,Qa=[],Rs=[],Zo=0,ht="idle",X7=0;const Tp=new Set;function KM(e,t){const n=setTimeout(()=>{Tp.delete(n),e()},t);Tp.add(n)}function Fu(){for(const e of Tp)clearTimeout(e);Tp.clear()}const u2=Ud({fillId:"mtimeFill",duration:Cee,onExpire:()=>{!dt||ht==="over"||Zb(!1)}}),K7=e=>Y7[Math.min(e,Yb)-1];function kee(e){const t=K7(e)[2];return e<=Yb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Yb)))}const h6=e=>25*e;function Lee(e){const t=K.level,n=Aee[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function Eee(e){return ad([...Array(Od.length).keys()]).slice(0,e)}const Eg=e=>`var(${Od[e].jeton})`;function Xb(){const e=L("mhud");ae(e);const t=pc(Ai);if(dt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=mc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Us("mLives",Pp,dt?Ot:XM),dt&&K.showDiamonds(t)}function See(){const e=L("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${li},1fr)`,e.style.width=d6[li]??d6[4];for(let t=0;t<sr;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ht==="recall"&&(Zo=t,Wi())}),e.appendChild(n)}}function Wi(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ht==="observe"){t.style.backgroundColor=Eg(Qa[n]);return}if(ht==="reveal"){t.style.backgroundColor=Eg(Qa[n]),Rs[n]===Qa[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Rs[n];t.style.backgroundColor=r>=0?Eg(r):"transparent",ht==="recall"&&n===Zo&&t.classList.add("m-cur")})}function Pee(){const e=L("mswatches");ae(e),Od.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>tT(n)),e.appendChild(o)})}function Z7(e){for(const t of ao("#mswatches button"))t.disabled=e}function Kb(){Fu();const e=dt?Lee(Math.min(Ai.length,2)):K7(Da);sr=Math.min(e[0],wee),li=e[1],Qa=Eee(sr),Rs=new Array(sr).fill(-1),Zo=0,ht="idle",See(),Xb(),Wi(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner")),KM(eT,950)}function eT(){if(L("mstartBtn").classList.add("hidden"),ht="observe",X7=performance.now(),Wi(),ae(L("mbanner")),dt){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}KM(f2,kee(Da))}function p6(){ht==="observe"&&(L("mstartBtn").classList.add("hidden"),f2())}function f2(){ht="recall",Rs=new Array(sr).fill(-1),Zo=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,Z7(!1),ae(L("mbanner")),Wi()}function tT(e){ht==="recall"&&(Rs[Zo]=e,Zo=Math.min(sr-1,Zo+1),Wi())}function Dp(){if(ht!=="recall")return;ht="reveal",L("mvalidBtn").disabled=!0,Z7(!0);let e=0;for(let r=0;r<sr;r++)Rs[r]===Qa[r]&&e++;Wi();const t=e===sr;t&&wt.mesurer("memoire",Math.round(performance.now()-X7));const n=Qa.findIndex((r,s)=>Rs[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){y0++;const r=h6(Da)*e*(dt?1:ra(y0));wa+=r,L("mtotal").textContent=String(wa),wc({scoreEl:L("mtotal"),scoreValue:wa,gain:r,host:o,combo:y0,perfect:!0})}else y0=0,wa+=h6(Da)*e,L("mtotal").textContent=String(wa),Mc(o),Pp--,Xb();if(dt&&(Ai.push(t),Xb()),!t){const r=L("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${sr}`,r.append(s," cases")}dt&&Ms(Ai)&&u2.pause(),KM(()=>{if(dt){if(Ms(Ai)){Zb(Au(Ai));return}Da++,Kb();return}if(Pp<=0){Zb(!1);return}t&&Da++,Kb()},t?Jl:Ps)}function Zb(e){Fu(),u2.stop(),ht="over",dt||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner"))),xc("mresult",e),dt?(K.report(e),L("mgain").textContent=`${Ai.filter(Boolean).length} / ${Zi}`):L("mgain").textContent=`Total ${wa} points`,L("mroundName").textContent="",dt||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function nT(){Fu(),dt=K.active,Ai=[],Da=dt?5:1,Pp=dt?Ot:XM,wa=0,y0=0,qd(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",dt),L("mresult").classList.remove("show"),Pee(),L("mswatches").classList.remove("hidden"),Kb(),u2.start(dt)}function Tee(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function Dee(){Fu(),u2.stop(),ht="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ae(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function oT(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",nT()}let m6=!1;function Ree(){m6||(m6=!0,L("mstartBtn").addEventListener("click",()=>{dt?p6():eT()}),L("mvalidBtn").addEventListener("click",Dp),Ac("mnextBtn",nT),L("mGoBtn").addEventListener("click",oT),mr(e=>{if(dt&&ht==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),p6(),!0;if(ht!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(sr/li);let o=Math.floor(Zo/li),r=Zo%li;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(li-1,r+1));const s=o*li+r;return s<sr&&(Zo=s),Wi(),!0}if(t==="Enter")return e.preventDefault(),Dp(),!0;if(t==="Backspace")return e.preventDefault(),Rs[Zo]=-1,Wi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Od.length&&(e.preventDefault(),tT(n-1)),!0}return!1},{section:"memoire"}))}function Bee(){!dt||ht==="over"||ht==="reveal"||(Fu(),L("mstartBtn").classList.add("hidden"),ht!=="recall"&&f2(),Dp())}function Fee(){!dt||ht==="over"||ht==="reveal"||(Fu(),L("mstartBtn").classList.add("hidden"),ht!=="recall"&&f2(),Rs=[...Qa],Dp())}const $ee={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:Tee,stop:Dee,begin:oT,passer:Bee,reussir:Fee};let Sg=null;function rT(){return Sg??=Ux(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Sg=null,e}),Sg}function Iee(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const _ee=1.5,qee=1.04;function Uee(e){const[t,n,o,r]=e,s=ZM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function ZM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*_ee,Math.max(t,n)*qee)}const Oee=.1,Nee=.1,g6=new WeakMap;function sT(e){let t=g6.get(e);return t||(t=Qee(e.d),g6.set(e,t)),t}function Qee(e){const t=jee(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*Oee),r=y6(o.map(c=>c.boite)),s=Vee(r),i=ZM(r)*Nee,a=t.filter(c=>o.includes(c)||Jee(c.boite,s)||Wee(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:y6(a.map(c=>c.boite))}}function jee(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:zee(f),aire:Gee(f)})}return t}function Gee(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function zee(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function y6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function Vee(e){const[t,n,o,r]=e,s=ZM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function Jee(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function Wee(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const iT=["contour","drapeau","capitale"],aT=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),Hee=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function Yee(e){return iT.filter(t=>!(t==="capitale"&&aT.has(e.fr))&&!(t==="drapeau"&&Hee.has(e.fr)))}function Xee(){const e=new URLSearchParams(location.search).get("forme");return iT.find(t=>t===e)??null}function Kee(e,t=$e){const n=Yee(e),o=Xee();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function Zee(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return aT.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const b6=2,ete=4;function tte(e,t,n){const o=qn(e);if(!o)return null;const r=t.find(c=>qn(c.fr)===o);if(r)return r;if(o.length<ete)return null;const s=c=>Qb(o,qn(c.fr));if(n&&s(n)<=b6)return n;let i=null,a=b6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const e3=[1e3,750,500,300,150],nte=45e3,x6="http://www.w3.org/2000/svg";let b0=0,yn=null,bs=0,xn=!1,su=0,Y0=0,t3=[],v6=null,iu=3,Ra=0,To=!1,Be=!1,cc=[],jr=!1,cT=0,Ao=[],Rp=new Map,lT={},ex=0;const Bp=new Set;function Fp(e,t){const n=setTimeout(()=>{Bp.delete(n),e()},t);Bp.add(n)}function uT(){for(const e of Bp)clearTimeout(e);Bp.clear()}const n3=Ud({fillId:"ctimeFill",duration:nte,onExpire:()=>ote()});function ote(){!Be||To||!yn||(xn=!0,To=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Hi(),o3(yn.fr,!0,!0),Mc(cr("#carte .g-hud")),Fp(()=>{jr||h2()},Ps))}function tx(){return cr("#carte .g-hud")}function d2(){L("cHudTotal").textContent=String(su),L("ctotal").textContent=String(su),Us("cLives",iu,Be?Ot:3)}function fT(){const e=D("cRemain");if(!e)return;if(!Be){e.style.display="none",e.textContent="";return}const t=pc(cc);e.textContent=mc(t),e.style.display="block",K.showDiamonds(t)}function rte(e){return tte(e,Ao,yn)}function o3(e,t,n=!1){const o=L("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let ls=[],Qo=-1,dT=null;const Nd=HZ(()=>L("cshape").querySelector("svg"),()=>dT),Qd=U7(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Hi(e=!1){a2(L("csug")),ls=[],Qo=-1,!e&&(Nd.fermer(),Qd.fermer())}function hT(){const e=L("csug");ae(e),ls.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Qo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function ste(){const e=qn(L("canswer").value);if(!Be||xn||e.length<1){Hi();return}if(ls=Ao.filter(t=>qn(t.fr).includes(e)).slice(0,6),!ls.length){Hi();return}Qo=-1,hT(),N7(L("csug")),Nd.ouvrir(),Qd.ouvrir()}function e0(e){if(!Be||xn)return;const t=rte(e);t&&r3(t===yn)}function r3(e){Hi(e),xn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Ip(!0,e3[bs]):(iu--,d2(),Ip(!1,0))}function ite(){const e=Rp.get(K.level)??[];return v1("carte",e.length?e:Ao,t=>t.fr)}function pT(){const e=L("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=bs&&(r.className="on"),e.appendChild(r)}const t=L("chint");ae(t);const n=document.createElement("b");n.textContent=String(e3[bs]),t.append(n," pts en jeu")}function ate(e){const t=t3[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function M6(e){const t=L("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>hte(n,o)),t.appendChild(o)}}function cte(){if(!yn)return;const e=yn;if(Be){const o=Rp.get(e.tier)??[];let r=Kt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Kt(Ao.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}M6(Kt([e,...r]));return}const t=Ra<=6?4:Ra<=9?5:6;let n;if(Ra<=3)n=Kt((Rp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Kt(Ao.filter(r=>r!==e&&r.cont===e.cont));if(Ra>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Kt(Ao.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Kt(Ao.filter(o=>o!==e&&!n.includes(o))))),M6(Kt([e,...n.slice(0,t-1)]))}function lte(e){const t=sT(e),[n,o,r,s]=t.vb;dT=t.vb;let i;if(Be)i=Uee(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ae(a);const c=document.createElementNS(x6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(x6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function ute(e){const t=L("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(lT[e.fr]??"")}`,t.appendChild(n)}function fte(e){const t=L("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function dte(e,t){Nd.oublier(),Qd.oublier(),t==="drapeau"?ute(e):t==="capitale"?fte(e):lte(e)}function mT(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=Y0<t3.length?"":"hidden")}function $p(){if(xn=!1,bs=0,Y0=0,Ra++,Be)yn=ite();else do yn=kB(Ao);while(Ao.length>1&&yn.fr===v6);const e=yn;v6=e.fr;const t=Kee(e);if(t3=Zee(e,t),dte(e,t),cT=performance.now(),ae(L("cclues")),pT(),Be){o3(e.fr,!1),Hi(),ae(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,Fp(()=>{!jr&&Be&&!xn&&o.focus()},60)}else cte();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),mT(),L("cnextBtn").textContent="Suivant",d2()}function gT(){if(!(bs>=4)){for(bs++,pT();Y0<bs;)ate(Y0),Y0++;mT()}}function hte(e,t){if(!xn){if(e===yn){xn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Ip(!0,e3[bs]);return}t.classList.add("wrong"),t.disabled=!0,iu--,d2(),iu<=0||bs>=4?(xn=!0,Ip(!1,0)):gT()}}function Ip(e,t){if(!yn)return;const n=yn,o=e?0:Math.max(Nd.retourRestant(),Qd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(wt.reconnaitre("carte",n.fr),wt.mesurer("carte",Math.round(performance.now()-cT))),!Be&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Be&&o3(n.fr,!0,!e),!e&&!Be)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Be||(b0++,r=t*ra(b0)):b0=0,su+=r,d2(),e?wc({scoreEl:L("cHudTotal"),scoreValue:su,gain:r,host:tx(),combo:Be?0:b0,perfect:!0}):Mc(tx()),Be){cc.push(e),fT(),To=Ms(cc),Fp(()=>{jr||(To?h2():$p())},o+(e?Jl:Ps));return}if(e){Fp(()=>{jr||$p()},o+Jl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(bN);const s=L("cgain");ae(s),s.className="pts",iu<=0&&(To=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function h2(){n3.stop(),uT(),Be||L("cresult").classList.remove("show");const e=Be&&!K.ecoule&&Au(cc);xc("cOver",e),Be?(K.report(e),L("cOverScore").textContent=`${cc.filter(Boolean).length} / ${Zi}`,ae(L("cOverSub"))):(L("cOverScore").textContent=`Total ${su} points`,L("cOverSub").textContent=`${Ra} pays affrontés`),L("cOver").classList.add("show")}function nx(){Be=K.active,cc=[],jr=!1,iu=Be?Ot:3,su=0,Ra=0,To=!1,b0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Be),L("cTotalWrap").style.display=Be?"none":"",Hi();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ae(L("cmask")),fT(),qd(tx(),0),$p(),n3.start(Be)}function yT(){return Promise.all([rT(),E7()]).then(([e,t])=>{Ao.length||(Ao=e,Rp=Iee(e),lT=t)})}function bT(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",Ao.length){nx();return}const e=++ex;Be=K.active,cc=[],yn=null,To=!1,jr=!1,xn=!0,yT().then(()=>{e===ex&&!jr&&!To&&nx()},()=>{})}function pte(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function mte(){xn=!0,jr=!0,ex++,Hi(),a2(L("csug"),!0),Nd.oublier(),Qd.oublier(),n3.stop(),uT(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let w6=!1;function gte(){if(w6)return;w6=!0;const e=L("canswer");e.addEventListener("input",ste),T7(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Qo+=t.key==="ArrowDown"?1:-1,Qo<0&&(Qo=ls.length-1),Qo>=ls.length&&(Qo=0),e.value=ls[Qo].fr,hT();return}if(t.key==="Escape"){Hi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Be||jr||xn))){if(o&&Qo>=0){const r=ls[Qo];e.value=r.fr,e0(r.fr);return}e0(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=ls[Number(n.dataset.i)];o&&(e.value=o.fr,e0(o.fr))}),L("cgo").addEventListener("click",()=>{Be&&e0(e.value)}),L("cmoreBtn").addEventListener("click",()=>{xn||gT()}),L("cnextBtn").addEventListener("click",()=>{To?h2():$p()}),Ac("cOverAgain",nx),L("cGoBtn").addEventListener("click",bT),mr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Be||jr||xn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),e0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function yte(){if(!(!Be||To)){if(!yn){To=!0,h2();return}xn||r3(!1)}}function bte(){!Be||To||!yn||xn||r3(!0)}const xte={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:pte,stop:mte,begin:bT,passer:yte,reussir:bte},X0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],xT=e=>`var(${e.jeton})`,vT=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];vT.map(e=>e.tries);const MT=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],vte=75e3;let x0=0,_p=0,qp=0,qt=3,Yi=5,ja=6,ox=!1,Up=[],er=[],no=[],Qn=!1,au=0,p2=!1,_n=0,Op=3,Bs=!1,_t=!1,Ga=!1;const A6=e=>$e()*e|0,m2=Ud({fillId:"ktimeFill",duration:vte,onExpire:()=>{!_t||Bs||(Qn=!0,Ga=!1,Bs=!0,Mc(cr("#code .g-hud")),s3(),a3())}});function s3(){const e=D("kRemain");if(!e)return;if(!_t){e.style.display="none",e.textContent="";return}const t=pc(Bs?[Ga]:[],1);e.textContent=mc(t),e.style.display="",K.showDiamonds(t)}function rx(){L("kHudTotal").textContent=String(au),L("ktotal").textContent=String(au);const e=D("kHudTotalWrap"),t=D("kLives");if(_t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Us("kLives",Op,3)}function Mte(){if(ox)return Array.from({length:qt},()=>A6(Yi));const e=Array.from({length:Yi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=A6(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,qt)}function wte(e){let t=0;const n=new Array(X0.length).fill(0),o=new Array(X0.length).fill(0);for(let s=0;s<qt;s++)e[s]===Up[s]?t++:(n[Up[s]]++,o[e[s]]++);let r=0;for(let s=0;s<X0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Gf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=X0[e];n.style.backgroundColor=xT(o),n.setAttribute("aria-label",o.name)}return n}function Ate(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<qt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function Cte(){return qt<=3?38:qt===4?36:qt===5?34:30}function kte(){return qt<=4?10:9}function C6(e){for(let t=0;t<qt;t++){const n=no[t],o=n!=null?Gf(n):Gf(-1,"slot");t===_n&&o.classList.add("sel"),o.addEventListener("click",()=>{Qn||(_n=t,jd())}),e.appendChild(o)}}function jd(){const e=L("kboard");ae(e),_t?(e.style.setProperty("--kpeg",`${Cte()}px`),e.style.setProperty("--kgap",`${kte()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(ja)),t.style.setProperty("--k-long",String(qt)),t.style.setProperty("--k-couleurs",String(Yi));for(let o=0;o<ja;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<er.length){const a=er[o];r.classList.add("done");for(const c of a.g)i.appendChild(Gf(c));r.appendChild(i),r.appendChild(Ate(a.fb.ex,a.fb.co))}else if(o===er.length&&!Qn)r.classList.add("active"),C6(i),r.appendChild(i);else{for(let a=0;a<qt;a++)i.appendChild(Gf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ae(n),!Qn&&er.length<ja){const o=document.createElement("div");o.className="k-pegs",C6(o),n.appendChild(o)}L("kokBtn").disabled=Qn||no.includes(null)||no.length!==qt}function Lte(){const e=L("kpalette");ae(e);for(let t=0;t<Yi;t++){const n=X0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=xT(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>wT(t)),e.appendChild(o)}}function k6(){for(let e=0;e<qt;e++)if(no[e]==null)return e;return-1}function wT(e){if(Qn||e>=Yi||((_n<0||_n>=qt)&&(_n=k6()),_n<0))return;no[_n]=e;const t=k6();t>=0&&(_n=t),jd()}function L6(){if(!Qn){if(no[_n]!=null)no[_n]=null;else for(let e=_n-1;e>=0;e--)if(no[e]!=null){no[e]=null,_n=e;break}jd()}}function E6(){if(Qn||no.includes(null))return;const e=no.map(o=>o),t=wte(e);er.push({g:e,fb:t});const n=t.ex===qt;no=new Array(qt).fill(null),_n=0,(n||er.length>=ja)&&i3(n),jd()}function AT(){const e=_t?vT[Math.min(4,Math.max(0,K.level-1))]:MT[_p];qt=e.len,Yi=e.colors,ja=e.tries,ox=e.repeats,!_t&&qp>0&&(ja=Math.max(7,ja-qp)),Up=Mte(),er=[],no=new Array(qt).fill(null),_n=0,Qn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ae(t),!_t){const n=document.createElement("b");n.textContent=String(qt);const o=document.createElement("b");o.textContent=String(Yi),t.append(n," cases · ",o,ox?" couleurs · répétitions":" couleurs · sans répétition")}Lte(),jd(),m2.start(_t)}function i3(e){m2.stop(),Qn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Ot),e&&wt.mesurer("code",er.length),_t||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(er.length-1)*120):0;e?(x0++,t*=_t?1:ra(x0)):x0=0,au+=t,rx();const n=cr("#code .g-hud");if(e?wc({scoreEl:L("kHudTotal"),scoreValue:au,gain:t,host:n,combo:_t?0:x0,perfect:!0}):Mc(n),_t){Ga=e,Bs=!0,s3(),a3();return}L("kverdict").textContent=e?`résolu en ${er.length} essai${er.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ae(o);for(const s of Up)o.appendChild(Gf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(Op--,rx()),e&&(_p<MT.length-1?_p++:qp++),Op<=0&&(Bs=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function a3(){m2.stop(),_t||L("kresult").classList.remove("show"),xc("kOver",Ga),_t?(K.report(Ga),L("kOverScore").textContent=`${Ga?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${au} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function CT(){_t=K.active,Ga=!1,_p=0,qp=0,au=0,Op=3,Bs=!1,p2=!0,x0=0,L("kPlayArea").classList.toggle("kdefi",_t),L("kOver").classList.remove("show"),qd(cr("#code .g-hud"),0),s3(),rx(),AT()}function kT(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",CT(),L("kTotalWrap").style.display=_t?"none":""}function Ete(){p2=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function Ste(){p2=!1,Qn=!0,m2.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let S6=!1;function Pte(){S6||(S6=!0,L("keraseBtn").addEventListener("click",L6),L("kokBtn").addEventListener("click",E6),L("knextBtn").addEventListener("click",()=>{Bs?a3():AT()}),Ac("kOverAgain",CT),L("kGoBtn").addEventListener("click",kT),mr(e=>!p2||Qn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Yi?(wT(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),L6(),!0):e.key==="Enter"?(E6(),!0):!1,{section:"code"}))}function Tte(){!_t||Qn||Bs||i3(!1)}function Dte(){!_t||Qn||Bs||i3(!0)}const Rte={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:Ete,stop:Ste,begin:kT,passer:Tte,reussir:Dte},Bte=["+","−","×","÷"],Fte=3,Pg=["calcul","voles","symboles"],c3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],$te=c3.length;function g2(e){return c3[LT(e)-1]}function LT(e){return Math.min($te,Math.max(1,Math.floor(e)||1))}function Ite(e,t="calcul"){const n=g2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function _te(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const ET=Math.max(...c3.map(e=>String(_te(e)).length));function Hs(e,t){return qo(Math.min(e,t),Math.max(e,t))}function sx(e,t){const n=g2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Hs(o,n.addMax-o),s=Hs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Hs(Math.min(2*o,n.addMax),n.addMax),s=Hs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Hs(n.tableMin,n.tableMax),s=Hs(n.multMin,n.multMax);return qo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Hs(n.tableMin,n.tableMax),s=Hs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function ST(){let e=[];return()=>(e.length===0&&(e=Kt(Bte)),e.pop())}function qte(e){return`${e.a} ${e.op} ${e.b}`}const Ute=400,Ote=200;function PT(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Tg=e=>String(e).split("").map(Number);function Nte(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(PT(l,t,f)===d&&++o>1)return o}return o}function P6(e,t){const n=t.map((o,r)=>[e,r]);return Kt(n).slice(0,Math.max(1,t.length-1))}function T6(e,t){const n=[Tg(e.a),Tg(e.b),Tg(e.answer)],o=[P6(0,n[0]),P6(1,n[1])],r=Kt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),Nte(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function Qte(e,t){const n=g2(e).trous;for(let o=0;o<Ute;o++){const r=o<Ote?n:qo(1,n),s=T6(sx(e,t),r);if(s)return s}for(;;){const o=T6(sx(e,t),1);if(o)return o}}function jte(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const TT=["rond","triangle","carre","etoile"],D6=["+","−","×"],R6=999,Gte=400;function B6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=PT(n,o,t[e.symboles[r+1]])}),n}function zte(e,t,n){const o=Array.from({length:e},()=>qo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][qo(0,2)]];for(let b=1;b<e;b++){const M=qo(0,b-1),x=D6[qo(0,2)],A=qo(0,1)?[b,M]:[M,b],w=B6({symboles:A,ops:[x]},o);if(!(w>=1)||w>R6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[qo(0,f.length-1)],p=D6.filter(b=>!a(d,h,b)),m=p[qo(0,p.length-1)],g={symboles:qo(0,1)?[d,h]:[h,d],ops:[m]},y=B6(g,o);return!(y>=0)||y>R6?null:{valeurs:o,formes:Kt(TT).slice(0,e),indices:i,question:g,reponse:y}}function Vte(e){const t=g2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,TT.length);r>=2;r--)for(let s=0;s<Gte;s++){const i=zte(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const Jte={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function Wte(e){const t=o=>o.symboles.map((r,s)=>Jte[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function Hte(e,t,n){switch(e){case"calcul":{const o=sx(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=Qte(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=Vte(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function Yte(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function l3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function Xte(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Kte(e){switch(e.epreuve){case"calcul":return qte(e.calcul);case"voles":return jte(e.voles);case"symboles":return Wte(e.symboles)}}const Zte=" ";function qr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function zf(e,t,n=!1){const o=qr(e||Zte,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function DT(e,t,n){const o=n?zf(e.reponse,n,!0):zf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(RT)),o}const RT=ET,t0="http://www.w3.org/2000/svg";function BT(e){const t=document.createElementNS(t0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(t0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(t0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(t0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(t0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function FT(e){const t=qr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function ene(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=FT(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(zf(String(a),n));else{const f=t[l];r.append(zf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(qr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(qr(" = ","co-op"))}),r}function F6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(BT(e.formes[o]));const s=t.ops[r];s&&n.append(qr(s,"co-op"))}),n}function tne(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(F6(o,a),qr("=","co-op"),qr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(DT(e,t,n)),r.append(F6(o,o.question),qr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(BT(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function nne(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=FT(`${r.a}${r.b}`.length+6+RT);s.append(String(r.a),qr(` ${r.op} `,"co-op"),String(r.b),qr(" = ","co-op"),DT(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(ene(t.voles,n,o));return;case"symboles":e.appendChild(tne(t,n,o))}}function one(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(zf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const rne=120,$6=700,sne=75e3;let v0=0,Ht=!1,lc=1,y2=0,Vf=3,jt=!1,uc=[],ix=0,st=null,hr=!1,b2=null,ax=0,$T=ST(),Dr="",cx=0,u3=0;const Np=new Set;function x2(e,t){const n=setTimeout(()=>{Np.delete(n),e()},t);return Np.add(n),n}function Gd(){for(const e of Np)clearTimeout(e);Np.clear(),$i=null,M0=null}const v2=Ud({duration:sne,onExpire:()=>{Ht&&zd(!1)}});function Jf(){return L("co_frame")}function IT(){Jf().classList.remove("on")}function f3(){if(!st)return;const e=Jf();nne(e,st,Dr,b2),e.setAttribute("aria-label",Kte(st)),e.classList.add("on")}function _T(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function qT(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let $i=null,M0=null,UT=0,OT=0,d3=0;function NT(e,t=e){jt||(qT(e,!1,t>0?e/t:1),$i&&clearTimeout($i),UT=t,OT=Date.now()+e,$i=x2(()=>{Ht&&zd(!1)},e))}function ine(){$i&&(clearTimeout($i),d3=Math.max(0,OT-Date.now())),$i=null}const ane=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function cne(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ae(e);for(const t of ane){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>lx(t)),e.appendChild(n)}Qp("")}function Qp(e){Dr=e,one(L("co_entry"),Ht?st:null,e),st&&Jf().classList.contains("on")&&f3()}function lx(e){if(!(!Ht||hr||!st)){if(u3=performance.now(),e==="⏎"){l3(st,Dr)&&h3();return}if(e==="⌫")Qp(Dr.slice(0,-1));else if(Dr.length<Yte(st,ET))Qp(Dr+e);else return;lne()}}function lne(){if(M0&&clearTimeout(M0),M0=null,!st||!l3(st,Dr)){!$i&&!jt&&Ht&&!hr&&NT(Math.max(d3,1),UT);return}ine(),qT($6,!0),M0=x2(h3,$6)}function h3(){!Ht||hr||!st||zd(Xte(st,Dr))}function p3(e){L("co_ask").textContent=e}function une(){const e=D("co_remain");if(!e)return;if(!jt){e.style.display="none";return}const t=pc(uc);e.textContent=mc(t),e.style.display="",K.showDiamonds(t)}function m3(){Us("co_lives",Vf,jt?Ot:3),une()}function QT(){if(!Ht)return;Gd();const e=Pg[jt?Math.min(uc.length,Pg.length-1):ax%Pg.length];ax++;const t=Hte(e??"calcul",lc,$T);st=null,hr=!1,b2=null,IT(),p3(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),jt||_T(),x2(()=>fne(t),rne)}function fne(e){Ht&&(st=e,cx=performance.now(),u3=cx,d3=0,cne(),f3(),NT(Ite(lc,e.epreuve)))}function dne(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&st&&(t.textContent=`${Dr||"—"} → ${st.reponse}`)}function zd(e){if(!(!Ht||hr)){hr=!0,Gd(),_T(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&wt.mesurer("compte",Math.round(u3-cx)),st&&(b2=e?"juste":"faux",dne(e),f3());for(const t of ao("#co_keys .co-key"))t.style.pointerEvents="none";if(p3(""),e){v0++;const t=lc*(jt?1:ra(v0));y2+=t,jt||ix++,wc({gain:t,anchor:L("co_stage"),combo:v0,perfect:!0})}else v0=0,Vf--;jt&&uc.push(e),m3(),jt||(lc=LT(1+Math.floor(ix/Fte))),x2(()=>{if(!Ht)return;(jt?Ms(uc)||K.ecoule:Vf<=0)?hne():QT()},e?Jl:Ps)}}function hne(){Ht=!1,v2.stop(),Gd(),jt||L("co_zone").classList.remove("show");const e=jt&&!K.ecoule&&Au(uc);xc("co_result",e),jt?(K.report(e),L("co_finalScore").textContent=`${uc.filter(Boolean).length} / ${Zi}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${y2}`,L("co_finalLevel").textContent=`Niveau ${lc}`),L("co_result").classList.add("show")}function jT(){IT(),ae(Jf()),Jf().removeAttribute("aria-label"),p3(""),Qp(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ae(L("co_keys"))}function ux(){jt=K.active,uc=[],ix=0,lc=jt?K.level:1,y2=0,Vf=jt?Ot:3,Ht=!0,v0=0,st=null,hr=!1,b2=null,ax=0,$T=ST(),jT(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),m3(),v2.start(jt),QT()}function pne(){Ht=!1,v2.stop(),Gd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),jT(),lc=1,y2=0,Vf=3,m3()}function mne(){Ht=!1,v2.stop(),Gd(),L("co_result").classList.remove("show")}let I6=!1;function gne(){I6||(I6=!0,L("co_goBtn").addEventListener("click",ux),Ac("co_againBtn",ux),mr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Ht&&!hr&&st&&l3(st,Dr)?(e.preventDefault(),h3(),!0):!1:!Ht||hr||!st?!1:e.key==="Backspace"?(e.preventDefault(),lx("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),lx(e.key),!0):!1,{section:"compte"}))}function yne(){!Ht||hr||!st||zd(!1)}function bne(){!Ht||hr||!st||zd(!0)}const xne={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:pne,stop:mne,begin:ux,passer:yne,reussir:bne},vne=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Mne=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,wne=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Ane=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Cne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",kne=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Lne=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Ene=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Sne=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Pne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Tne=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,Dne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Rne=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,Bne=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Fne=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,$ne=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Ine="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",_ne=""+new URL("ori-rvMasorS.svg",import.meta.url).href,qne=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,Une=""+new URL("per-C3XGuirF.svg",import.meta.url).href,One=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Nne=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,Qne=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,jne=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Gne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",zne=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Vne=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Jne=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Wne=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Hne=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Yne=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Xne=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Kne=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Zne=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,eoe=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,toe=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,noe=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,ooe=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,roe=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,soe=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,ioe=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,aoe=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,coe=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,loe=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,uoe=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,foe=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,doe=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,hoe=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,poe=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,moe=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,goe=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,yoe=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,boe=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,xoe=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,voe=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Moe=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,woe=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Aoe=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Coe=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,koe=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Loe=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Eoe=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Soe=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Poe=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Toe=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,Doe=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Roe=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,Boe=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Foe=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,$oe=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Ioe=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,_oe=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,qoe=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,Uoe=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Ooe=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Noe=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Qoe=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,joe=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Goe=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,zoe=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Voe=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Joe=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Woe=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Hoe=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Yoe=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Xoe=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Koe=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Zoe=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,ere=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,tre=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,nre=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,ore=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,rre=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,sre=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,ire=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,are=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,cre=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,lre=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,ure=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,fre=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,dre=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,hre=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,pre=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,mre=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,gre=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,yre=Object.assign({"../assets/constellations/and.svg":vne,"../assets/constellations/aql.svg":Mne,"../assets/constellations/aur.svg":wne,"../assets/constellations/boo.svg":Ane,"../assets/constellations/cas.svg":Cne,"../assets/constellations/cep.svg":kne,"../assets/constellations/cma.svg":Lne,"../assets/constellations/crb.svg":Ene,"../assets/constellations/cru.svg":Sne,"../assets/constellations/crv.svg":Pne,"../assets/constellations/cyg.svg":Tne,"../assets/constellations/del.svg":Dne,"../assets/constellations/dra.svg":Rne,"../assets/constellations/gem.svg":Bne,"../assets/constellations/her.svg":Fne,"../assets/constellations/leo.svg":$ne,"../assets/constellations/lyr.svg":Ine,"../assets/constellations/ori.svg":_ne,"../assets/constellations/peg.svg":qne,"../assets/constellations/per.svg":Une,"../assets/constellations/sco.svg":One,"../assets/constellations/sgr.svg":Nne,"../assets/constellations/tau.svg":Qne,"../assets/constellations/uma.svg":jne,"../assets/constellations/umi.svg":Gne,"../assets/monuments/aboussimbel.webp":zne,"../assets/monuments/alhambra.webp":Vne,"../assets/monuments/angkor.webp":Jne,"../assets/monuments/arc.webp":Wne,"../assets/monuments/basile.webp":Hne,"../assets/monuments/bigben.webp":Yne,"../assets/monuments/borobudur.webp":Xne,"../assets/monuments/brandebourg.webp":Kne,"../assets/monuments/carcassonne.webp":Zne,"../assets/monuments/chambord.webp":eoe,"../assets/monuments/chichen.webp":toe,"../assets/monuments/citeinterdite.webp":noe,"../assets/monuments/colisee.webp":ooe,"../assets/monuments/djenne.webp":roe,"../assets/monuments/eiffel.webp":soe,"../assets/monuments/gizeh.webp":ioe,"../assets/monuments/goldengate.webp":aoe,"../assets/monuments/himeji.webp":coe,"../assets/monuments/liberte.webp":loe,"../assets/monuments/machupicchu.webp":uoe,"../assets/monuments/moais.webp":foe,"../assets/monuments/msm.webp":doe,"../assets/monuments/muraille.webp":hoe,"../assets/monuments/neuschwanstein.webp":poe,"../assets/monuments/notredame.webp":moe,"../assets/monuments/pantheon.webp":goe,"../assets/monuments/parthenon.webp":yoe,"../assets/monuments/persepolis.webp":boe,"../assets/monuments/petra.webp":xoe,"../assets/monuments/pise.webp":voe,"../assets/monuments/pontcharles.webp":Moe,"../assets/monuments/pontdugard.webp":woe,"../assets/monuments/potala.webp":Aoe,"../assets/monuments/sagrada.webp":Coe,"../assets/monuments/saintesophie.webp":koe,"../assets/monuments/shwedagon.webp":Loe,"../assets/monuments/stonehenge.webp":Eoe,"../assets/monuments/tajmahal.webp":Soe,"../assets/monuments/templeduciel.webp":Poe,"../assets/monuments/towerbridge.webp":Toe,"../assets/portraits/bach.webp":Doe,"../assets/portraits/balzac.webp":Roe,"../assets/portraits/baudelaire.webp":Boe,"../assets/portraits/beethoven.webp":Foe,"../assets/portraits/berlioz.webp":$oe,"../assets/portraits/bernhardt.webp":Ioe,"../assets/portraits/catherine2.webp":_oe,"../assets/portraits/chopin.webp":qoe,"../assets/portraits/curie.webp":Uoe,"../assets/portraits/darwin.webp":Ooe,"../assets/portraits/dumas.webp":Noe,"../assets/portraits/eiffel.webp":Qoe,"../assets/portraits/einstein.webp":joe,"../assets/portraits/elisabeth1.webp":Goe,"../assets/portraits/freud.webp":zoe,"../assets/portraits/galilee.webp":Voe,"../assets/portraits/hugo.webp":Joe,"../assets/portraits/lavoisier.webp":Woe,"../assets/portraits/lincoln.webp":Hoe,"../assets/portraits/liszt.webp":Yoe,"../assets/portraits/louis14.webp":Xoe,"../assets/portraits/lovelace.webp":Koe,"../assets/portraits/marie-antoinette.webp":Zoe,"../assets/portraits/marx.webp":ere,"../assets/portraits/mendeleiev.webp":tre,"../assets/portraits/mozart.webp":nre,"../assets/portraits/napoleon.webp":ore,"../assets/portraits/newton.webp":rre,"../assets/portraits/nightingale.webp":sre,"../assets/portraits/pasteur.webp":ire,"../assets/portraits/rembrandt.webp":are,"../assets/portraits/rousseau.webp":cre,"../assets/portraits/sand.webp":lre,"../assets/portraits/shakespeare.webp":ure,"../assets/portraits/sissi.webp":fre,"../assets/portraits/tesla.webp":dre,"../assets/portraits/tolstoi.webp":hre,"../assets/portraits/van-gogh.webp":pre,"../assets/portraits/verne.webp":mre,"../assets/portraits/voltaire.webp":gre}),bre={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},xre=(()=>{const e={};for(const[t,n]of Object.entries(yre)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function vre(e){const t=bre[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Mre(e){const t=vre(e);return t?xre[t]??null:null}function wre(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const GT=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Are(e,t,n=GT){const o=Cre(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return v1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return v1("pansophie",a.length?a:i,c=>c.id)}function Cre(){const e=new URLSearchParams(location.search).get("famille");return GT.find(t=>t.famille===e)?.famille??null}function kre(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor($e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Lre=3,Ere=5,Sre=45e3;let Gs=!1,Un=!1,cu=1,Vd=3,g3=0,w0=0,lu=[],fx=0,uu=null,fc=!1,dx=null,zT=0;const jp=new Set;function Pre(e,t){const n=setTimeout(()=>{jp.delete(n),e()},t);jp.add(n)}function Jd(){for(const e of jp)clearTimeout(e);jp.clear()}const $u=Ud({duration:Sre,onExpire:()=>{Gs&&!fc&&Wd(null)}});function Tre(){const e=L("pa_remain");if(!Un){e.style.display="none";return}const t=pc(lu);e.textContent=mc(t),e.style.display="",K.showDiamonds(t)}function y3(){Us("pa_lives",Vd,Un?Ot:3),Tre()}function b3(){return ao("#pa_props .pa-prop")}function VT(e){const t=e?Mre(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=wre(e.famille)}function JT(){if(!Gs)return;Jd();const e=Are(cu,dx);uu=e,dx=e.famille,fc=!1,L("pa_question").textContent=e.question,VT(e);const t=L("pa_props");ae(t),kre(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Wd(r)),t.append(r)}),zT=performance.now(),$u.resume()}function Wd(e){if(!Gs||fc||!uu)return;fc=!0,$u.pause();const t=uu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of b3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&wt.mesurer("pansophie",Math.round(performance.now()-zT)),n){w0++;const r=cu*(Un?1:ra(w0));g3+=r,Un||fx++,wc({gain:r,anchor:L("pa_lecture"),combo:w0,perfect:!0})}else w0=0,Vd--;Un&&lu.push(n),y3(),Un||(cu=Math.min(Ere,1+Math.floor(fx/Lre))),Pre(Dre,n?Jl:Ps)}function Dre(){if(!Gs||!fc)return;(Un?Ms(lu)||K.ecoule:Vd<=0)?Rre():JT()}function Rre(){Gs=!1,$u.stop(),Jd();const e=Un&&!K.ecoule&&Au(lu);xc("pa_result",e),Un?(K.report(e),L("pa_finalScore").textContent=`${lu.filter(Boolean).length} / ${Zi}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${g3}`,L("pa_finalLevel").textContent=`Niveau ${cu}`),L("pa_result").classList.add("show")}function WT(){L("pa_question").textContent="",ae(L("pa_props")),VT(null)}function hx(){Jd(),Un=K.active,cu=Un?K.level:1,Vd=Un?Ot:3,g3=0,w0=0,lu=[],fx=0,uu=null,fc=!1,dx=null,Gs=!0,WT(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),y3(),$u.start(Un),JT()}function Bre(){Gs=!1,$u.stop(),Jd(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),WT(),cu=1,Vd=3,Un=!1,y3()}function Fre(){Gs=!1,$u.stop(),Jd(),L("pa_result").classList.remove("show")}function $re(){Wd(null)}function Ire(){if(!uu)return;const e=b3().find(t=>t.textContent===uu?.bonne)??null;e&&Wd(e)}let _6=!1;function _re(){_6||(_6=!0,L("pa_goBtn").addEventListener("click",hx),Ac("pa_againBtn",hx),mr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!Gs||fc||!/^[1-4]$/.test(e.key))return!1;const t=b3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Wd(t),!0):!1},{section:"pansophie"}))}const qre={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:Bre,stop:Fre,begin:hx,passer:$re,reussir:Ire},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Ure=-Math.SQRT1_2,Ore=-Math.SQRT1_2,A0=Ce.vitesse*Ce.duree+1;function Nre(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<A0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const k=-x-Math.sqrt(w);k>1e-6&&k<g&&(g=k,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=A0){g=A0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(A0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*w+c*k;a-=2*E*w,c-=2*E*k,l.coups.push({s:f,ang:Math.atan2(k,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function HT(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Nre(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Qre(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function YT(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function XT(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function KT(e,t){const n=YT(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of XT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>A0)continue;const l=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function jre(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of KT(e,t)){for(let m=0;m<r;m++)c[m]=Qre(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*Ure+y.uy*Ore;if(x*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function Gre(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of KT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function zre(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Vre(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ce.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,k,E,C,S)=>{h[w]=k-t/2,p[w]=E-t/2,m[w]=C,g[w]=S},b=(w,k,E,C)=>y(w,k+s*Math.cos(C),E+s*Math.sin(C),-Math.cos(C),-Math.sin(C)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let k=w*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(w,s+k,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+k/s):E===2?y(w,o,s+k,-1,0):E===3?b(w,o-s,r-s,k/s):E===4?y(w,o-s-k,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+k/s):E===6?y(w,0,r-s-k,1,0):b(w,s,s,Math.PI+k/s)}const x=(w,k,E)=>w<s?-c*(s-w)/s:w>k-s?E+c*(w-(k-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const k=w.x+t/2,E=w.y+t/2,C=w.cote===0?x(k,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-k,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(C/l*f)%f+f)%f}}}const n0=1e3/240;function Jre(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/n0),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of XT(e))if(Number.isFinite(w.delai))for(let k=0;k<w.nb;k++){const E=w.amp0*Math.pow(Ce.decroit,k),C=w.delai+k*w.ecart;for(const S of e.rais)for(const T of S.bords){const P=C+T.s/Ce.vitesse;if(P>=Ce.duree)break;const R=Math.round(P/n0)*o,F=t.indice(T),$=E*YT(P)*Math.pow(a,T.b);for(let I=-l;I<=l;I++){const B=R+(F+I+o)%o;i[B]=i[B]+$*f[I+l]}}}const d=n0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let T=0;T<o;T++){const P=y[T],R=(y[(T+o-1)%o]-2*P+y[(T+1)%o])/(r*r);b[T]=(2*P-g[T]*(1-m)+d*d*(h*R-p*p*P))/(1+m)+i[(w-1)*o+T]*d}const k=Math.min(1,Math.max(0,(Ce.duree-w*n0)/n.fin)),E=k*k*(3-2*k),C=w%2===0;for(let T=0;T<o;T++){const P=b[T]*E;Math.abs(P)>A&&(A=Math.abs(P)),C&&(x[w/2*o+T]=P)}const S=g;g=y,y=b,b=S}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:n0*2,lignes:M,table:x}}function Wre(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let K0=0,c1=!1;function ZT(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function x3(){c1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function eD(){K0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(K0),K0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),x3()}function tD(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let Sh=null;function nD(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Sh?.cle===i)return Sh;const a=Vre(e,r,s);return Sh={cle:i,contour:a,ondulation:Jre(n??HT(e),a)},Sh}function Hre(){if(ZT())return;const e=tD();e&&nD(e.scene,e.cadre)}function Yre(){if(eD(),ZT())return!1;const e=tD();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=HT(e.scene),{contour:p,ondulation:m}=nD(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),c1=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const C=()=>{d.beginPath();for(let F=0;F<p.n;F++){const $=g[F],I=p.x[F]+p.nx[F]*$,B=p.y[F]+p.ny[F]*$;F===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},S=new Map,T=(F,$,I,B,U,O,V)=>{if(I<.004)return;const W=Math.min(1,Math.round(I*48)/48);if(W<=0)return;const X=`${F?1:0}|${$.toFixed(2)}|${W}`;let oe=S.get(X);oe||(oe={papier:F,w:$,a:W,pts:[]},S.set(X,oe)),oe.pts.push(B,U,O,V)},P=performance.now(),R=()=>{const F=performance.now()-P;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ce.duree){K0=0,n.classList.remove("sur-echo"),x3();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),c1&&(Wre(m,F,g),C(),d.clip()),S.clear(),jre(h,F,T),d.lineCap="butt",d.lineJoin="round";for(const X of S.values()){d.strokeStyle=X.papier?Cn(k,X.a):Cn(b,X.a),d.lineWidth=X.w,d.beginPath();const oe=X.pts;let le=NaN,G=NaN;for(let N=0;N<oe.length;N+=4)(oe[N]!==le||oe[N+1]!==G)&&d.moveTo(oe[N],oe[N+1]),le=oe[N+2],G=oe[N+3],d.lineTo(le,G);d.stroke()}d.restore(),c1&&(C(),d.strokeStyle=Cn(A,1),d.lineWidth=w,d.stroke());const $=n.getBoundingClientRect(),I=$.width/s.width||1,B=($.left+$.width/2-r.left)*c-l,U=($.top+$.height/2-r.top)*c-f,O=($.width-M*I)/2*c,V=Gre(h,F),W=Ce.contour;d.beginPath();for(let X=0;X<=W;X++){const oe=-Math.PI+2*Math.PI*X/W,le=O-zre(V,oe)*I;X===0?d.moveTo(B+le*Math.cos(oe),U+le*Math.sin(oe)):d.lineTo(B+le*Math.cos(oe),U+le*Math.sin(oe))}d.closePath(),d.strokeStyle=Cn(b,1),d.lineWidth=M*I*c,d.stroke(),K0=requestAnimationFrame(R)};return R(),!0}const Xre=[[2e3,3200],[3400,5e3],[5200,6800]],q6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Gp="A",Fs=0,Ur="idle";function Gr(e){Ur=e,L("pstage").dataset.phase=e}let U6=0,fu=3,xs=0,zt=!1,C0=1,da=0,l1=0,dc=[],px=[];const zp=new Set;function v3(e,t){const n=setTimeout(()=>{zp.delete(n),e()},t);zp.add(n)}let u1=null;function oD(e,t){M3(),u1=setInterval(e,t)}function M3(){u1!==null&&(clearInterval(u1),u1=null)}function zs(){for(const e of zp)clearTimeout(e);zp.clear(),M3()}function Kre(){if(zt){const e=q6[K.level-1]??q6[0],t=px[Math.min(px.length-1,xs)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return xs<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:xs<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Zre(){const e=D("pRemain");if(!e)return;if(!zt){e.style.display="none",e.textContent="";return}const t=pc(dc);e.textContent=mc(t),e.style.display="",K.showDiamonds(t)}function w3(){L("pHudRounds").textContent=String(xs);const e=D("pHudRoundsWrap");e&&(e.style.display=zt?"none":""),Us("pLives",fu,zt?Ot:3),Zre()}function rD(){Yre()||Va(L("pwave"),"go")}function ese(){Va(L("psquare"),"pulse")}function Bl(e){return(e/1e3).toFixed(2).replace(".",",")}function A3(){zs(),Gr("countdown");const e=Kre();Gp=e.blind?"B":"A",C0=e.mul,da=e.tol,Fs=e.lo+Math.floor($e()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=zt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),oD(()=>{t--,t>=1?(L("pnum").textContent=String(t),Hre()):(M3(),tse())},zt?1e3:760)}function tse(){Gr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Gp==="A"?Bl(0):"",rD();const e=Date.now();Gp==="A"&&oD(()=>{const t=Date.now()-e;t<Fs&&(L("pnum").textContent=Bl(t))},40),v3(nse,Fs)}function nse(){zs(),Gr("wait"),Gp==="A"&&(L("pnum").textContent=Bl(Fs)),ese(),v3(()=>{L("pnum").textContent="",Gr("ready")},600)}function O6(){if(Ur==="ready")Gr("running"),L("pnum").textContent="",rD(),U6=Date.now();else if(Ur==="running")Gr("result"),C3(Date.now()-U6);else return!1;return!0}function ose(e,t){const n=L("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function rse(e,t,n,o){const r=L("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Bl(Fs)} s · toi ${Bl(n)} s · écart ${i}${Bl(Math.abs(o))} s${a}`,r.append(s,c)}function C3(e){zs();const t=e-Fs,n=Math.abs(t)/Fs;let o,r="";if(da>0){const i=Math.abs(t);i<=da*.2?(o="Parfait",r="good"):i<=da*.4?(o="Excellent",r="good"):i<=da*.7?o="Bien":i<=da?o="Presque":o="Loin"}else n<=.04*C0?(o="Parfait",r="good"):n<=.08*C0?(o="Excellent",r="good"):n<=.15*C0?o="Bien":n<=.25*C0?o="Presque":o="Loin";xs++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&wt.mesurer("parfait",Math.abs(t)),s?(l1++,wc({scoreEl:L("pHudRounds"),scoreValue:xs,host:L("pHud"),combo:zt?0:l1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(l1=0,fu--,Mc(L("pHud"))),zt&&dc.push(s),w3(),zt){const i=da*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));ose(s,a)}else rse(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",zt){v3(()=>{Ms(dc)?sD():A3()},Ps);return}L("pnextBtn").textContent=fu<=0?"Voir le score":"Suivant"}function sD(){zs(),x3(),zt||L("presult").classList.remove("show");const e=zt&&Au(dc);xc("pOver",e),zt?(K.report(e),L("pOverScore").textContent=`${dc.filter(Boolean).length} / ${Zi}`):L("pOverScore").textContent=`${xs} instants saisis`,L("pOver").classList.add("show")}function sse(){zs(),Gr("idle"),fu=3,xs=0,dc=[],w3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function ise(){zs(),eD(),Gr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function mx(){zt=K.active,dc=[],fu=zt?Ot:3,xs=0,l1=0,px=Kt(Xre),L("parfait").classList.toggle("pdefi",zt),w3(),A3()}let N6=!1;function ase(){N6||(N6=!0,L("pgoBtn").addEventListener("click",mx),L("pnextBtn").addEventListener("click",()=>{fu<=0?sD():A3()}),Ac("pOverAgain",()=>{L("pOver").classList.remove("show"),mx()}),cr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||O6()&&e.preventDefault()}),mr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Ur!=="ready"&&Ur!=="running"?!1:(e.preventDefault(),O6(),!0),{section:"parfait",allowWhileTyping:!0}),jx(()=>{Ur!=="idle"&&zs()}))}function cse(){!zt||Ur==="idle"||Ur==="result"||(zs(),Gr("result"),C3(Fs*3))}function lse(){!zt||Ur==="idle"||Ur==="result"||(zs(),Gr("result"),C3(Fs))}const use={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:sse,stop:ise,begin:mx,passer:cse,reussir:lse},fse=.995,gx=e=>parseFloat(e)||0;function Vp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){Vp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&Vp(n,t))}return t}function dse(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+gx(t.borderTopWidth),{bas:o}=Vp(e,{haut:1/0,bas:n});return o>n?o-n+gx(t.paddingBottom):0}function hse(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?gx(getComputedStyle(n).paddingBottom):0)}function pse(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=Vp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function mse(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=hse(e),o=dse(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=fse)return;const s=Math.round(pse(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let Q6=!1;function gse(){if(Q6)return;Q6=!0;const e=ao(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=mse(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||GZ(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const $n={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},la=1/240,j6=.25,yse=12;class iD{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=$n.longueur*o/$n.segments;this.reprendre(Array.from({length:$n.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>j6&&(this.t=t-j6);this.t+la<=t;)this.t+=la,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=$n.segments,i=$n.longueur*n/s,a=Math.max(0,1-$n.air*la),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?$n.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*la*la,f.y+=h+$n.poids*n*la*la}for(let l=0;l<yse;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Ys=e=>Math.round(e*100)/100;function aD(e){if(e.length<2)return"";const t=e;let n=`M${Ys(t[0].x)} ${Ys(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Ys(t[r].x)} ${Ys(t[r].y)} ${Ys(s.x)} ${Ys(s.y)}`}const o=t[t.length-1];return`${n}L${Ys(o.x)} ${Ys(o.y)}`}function bse(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=$n.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(aD(t))),e.beginPath(),e.arc(r.x,r.y,$n.epais*$n.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const fl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},f1={tenu:0,souplesse:.5,suit:1.4},k0=[12,18.5],xse=12-2.6,yo={trait:1,tranche:.7,ecrit:.6},Jp=new WeakSet,yx=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Jp.add(n),n},Ph=([e,t])=>[24-e,t],k3=e=>{const t=[Ph(e[0]),Ph(e[1]),Ph(e[2]),Ph(e[3])];return Jp.has(e)&&Jp.add(t),t},vse=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],G6=[vse,yx([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],yx([12,20.8],[12,16.2])],z6=[yx([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Wp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],V6=[k3(Wp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Mse=[[12,20.8],[12,22.4]],wse=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],cD=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Ase=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},lD=e=>e*e*(3-2*e),J6=e=>Math.max(0,Math.min(1,e));function Dg(e,t){const n=[];for(const o of e){const r=Jp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(cD(o,s/r))}return t&&n.pop(),n}function uD(e){const t=J6(Math.abs(e-k0[0])/xse);return lD(J6((t-f1.tenu)/(1-f1.tenu)))**f1.souplesse}function fD([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-k0[0],s=t-k0[1],i=Math.cos(o),a=Math.sin(o);return[k0[0]+r*i-s*a,k0[1]+r*a+s*i]}const Rg=(e,t)=>fD(e,t*uD(e[0]));function Cse(){const e=Wp[0],t=e[3],n=Ase(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+fl.descente];return[r,[r[0],r[1]+fl.galbeCol],[t[0]+n[0]/o*fl.galbeEcrit,t[1]+n[1]/o*fl.galbeEcrit],t]}const dD=Cse(),kse=k3(dD);function W6(e,t){const n=t*uD(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(fD(cD(e,s),n*s**f1.suit))}return o}function hD(e,t){const n=(c,l,f=!1)=>({pts:Dg(c,f).map(d=>Rg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:Dg(c.map(k3),f).map(d=>Rg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:Dg([c],!1).map(f=>Rg(f,-t)),k:l,ferme:!1}),s=[n(G6,yo.trait,!0),o(G6,yo.trait,!0),...z6.map(c=>n([c],yo.tranche)),...z6.map(c=>o([c],yo.tranche)),...Wp.slice(1).map(c=>n([c],yo.ecrit)),...V6.slice(1).map(c=>r(c,yo.ecrit))],i=W6(dD,e),a=W6(kse,-t);return{pages:s,ecrits:[n([Wp[0]],yo.ecrit),r(V6[0],yo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function pD(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*lD(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const H6=e=>Math.round(e*1e3)/1e3;function us(e,t=!1){return"M"+e.map(n=>`${H6(n[0])} ${H6(n[1])}`).join("L")+(t?"Z":"")}const ns={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},Y6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],X6=1.5*24/ns.taille,K6=[12,22.4],Lse=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Ese=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Z6(e,t=!1){const n={dy:0,aile:0,reflets:Y6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/ns.soufflePeriode)*Ese(0,.8,e);n.dy=-3*o,n.aile=ns.pages*o;const r=e-ns.premierReflet;if(r>=0){const s=r%ns.periode;Y6.forEach((i,a)=>{const c=(s-a*ns.refletEcart)/ns.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Lse(c)*(i.a-i.de),long:ns.refletLong*i.l})})}return n}let bx=!1,e8=0,Th=!1;const Dh=new iD;let d1=null;function Sse(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/ns.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Pse(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let t8=0;function Pse(e,t){if(t===t8)return;t8=t;const n=hD(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",us(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",us(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",us(pD(i,X6,X6*yo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",us(n.gomme,!0))}function Tse(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:K6[0]+a.x*o,y:K6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",aD(r)),s?.setAttribute("stroke-width",String($n.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String($n.epais*$n.noeud*o))}function Dse(e){d1=e}function Rse(e,t){if(e&&!bx&&(e8=t,Th=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,d1&&!Th?Dh.reprendre(d1,{x:0,y:0},0):Dh.pendre({x:0,y:0},0),d1=null),bx=e,!e)return;const n=(t-e8)/1e3;Sse(Z6(n,Th)),Th||Dh.avancer(n,o=>({x:0,y:Z6(o).dy})),Tse(Dh.points())}function Bse(){bx=!1}const ir={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},mD="http://www.w3.org/2000/svg",Fse="retour",o0="RETOUR",hc=11,n8=1.3,$se=.2*11,Ise=[3.7,13,22.1,32.1,42.5,52.5],_se=56.2,gD=e=>e*e*(3-2*e),o8=e=>1-(1-e)**3,dl=e=>Math.max(0,Math.min(1,e)),xx=e=>e*Math.PI/180;function qse(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Use(){return Math.min(ir.largeur,ir.largeur*(1-Math.cos(xx(ir.ouverture))))}function r8(e,t){const n=ir,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=hc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Use(),vy:a+n.fuiteY*n.hauteur}}function Ose(e,t){const n=ir,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:hc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:hc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Nse(e,t,n,o){const r=ir;if(o<0)return{x:e.lettres[t],y:hc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=dl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-gD(dl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function L0(e){return{angle:ir.ouverture,lettres:e.lettres.map(t=>({x:t,y:hc,sx:1,sy:1,opacite:1,dedans:!1}))}}function yD(e){return Math.max(...e.map((t,n)=>n*ir.decalage+t.duree))}function Qse(e){const t=ir;return yD(e)+t.fermeture*1.9+t.tenue+t.reouverture}function jse(e,t,n){const o=ir,r=yD(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return L0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Nse(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:hc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-dl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*dl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=dl((n-a)/o.reouverture);return{angle:o.ouverture*o8(l),lettres:e.lettres.map(f=>({x:f,y:hc-o.revient*(1-o8(l)),sx:1,sy:1,opacite:gD(dl(l*1.4-.25)),dedans:!1}))}}function $o(e,t){const n=document.createElementNS(mD,e);return n.setAttribute("class",t),n}function Xs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Gse=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function zse(e){const t=ir;ae(e),e.setAttribute("aria-label",Fse);const n=document.createElementNS(mD,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=$o("clipPath",""),r="porteRetourCoupe";o.id=r;const s=$o("rect","");o.append(s);const i=$o("rect","porte-embrasure"),a=$o("g","porte-lettres"),c=$o("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...o0].map(S=>{const T=$o("text","porte-lettre");return T.textContent=S,T}),f=$o("path","porte-trait"),d=$o("path","porte-trait"),h=$o("circle","porte-poignee"),p=$o("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Ise,g=_se;function y(){const S=$o("text","porte-lettre porte-mesure");n.append(S);const T=R=>(S.textContent=R,S.getComputedTextLength?.()??0),P=T(o0);if(P>0){const R=Number.parseFloat(getComputedStyle(S).letterSpacing),F=Number.isFinite(R)?R:$se;g=P-F,m=[...o0].map(($,I)=>T(o0.slice(0,I))+(T(o0[I])-F)/2)}S.remove()}let b=r8(g,m),M=[],x=0;function A(){b=r8(g,m),M=b.lettres.map((P,R)=>Ose(b,R)),x=Qse(M);const S=t.perspective*t.largeur*Math.sin(xx(t.ouverture)),T=b.yB+S+t.trait;Xs(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*n8,height:T*n8})}function w(S){const{x0:T,xR:P,yT:R,yB:F}=b,$=xx(S.angle),I=P-t.largeur*Math.cos($),B=t.perspective*t.largeur*Math.sin($),U=Math.max(0,Math.min(I,P)-T);Xs(i,{x:T,y:R,width:U,height:t.hauteur}),Xs(s,{x:T-30,y:R-3,width:U+30,height:t.hauteur+6}),Xs(d,{d:`M${P} ${R}L${P} ${F}L${I} ${F+B}L${I} ${R-B}Z`}),Xs(f,{d:qse(T,P,I,R,F)});const O=Math.abs(P-I)/t.largeur,V=.2,W=I+(P-I)*V,X=R-B*(1-V),oe=X+(F+B*(1-V)-X)*t.poigneeY,le=O>=.2;Xs(h,{cx:W,cy:oe,r:t.poigneeEpais*.75,opacity:le?1:0}),Xs(p,{x1:W,y1:oe,x2:W+(Math.sign(P-I)||1)*t.poignee*O,y2:oe,"stroke-width":t.poigneeEpais,opacity:le?1:0}),l.forEach((G,N)=>{const Y=S.lettres[N],ee=Y.dedans?c:a;G.parentNode!==ee&&ee.append(G),Xs(G,{transform:`translate(${Y.x} ${Y.y}) scale(${Y.sx} ${Y.sy})`,opacity:Y.opacite})})}let k=0,E=!1;const C=ea({step(){k+=1},draw(){const S=k*1e3/co-t.premier,T=S<0?-1:S%t.periode,P=T<0||T>=x;P&&E||(E=P,w(P?L0(b):jse(b,M,T)))}});return A(),w(L0(b)),{demarrer(){y(),A(),w(L0(b)),k=0,E=!0,!Gse()&&!C.running&&C.start()},arreter(){C.stop(),w(L0(b))}}}const Hp="http://www.w3.org/2000/svg",Wf=" ",vs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Vse={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},E0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Ii=!1,Hf=null,du="pixele",ri=null,Ba="",L3=null,bD=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function r0(e,t,n){const o=document.createElementNS(Hp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const On=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Xi=(e,t,n)=>`${On(e)} ${e>1?n:t}`;function Yp(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Jse=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Wse(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const Hse=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Yse(){const e=ue("div","carnet-vol"),t={duree:P0(M7),score:P0("zephyr"),distance:P0(v7)},n=wt.dernierVol;for(const[o,r]of Jse){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Wse(a,s):o==="distance"?a.append(On(s),ue("small","","m")):a.textContent=On(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Hse(c):o==="distance"?`${On(c)} m`:On(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Wf}: ${p}`)),i.append(f)}e.append(i)}return e}function Xse(){const{n:e,nuls:t}=wt.vols;if(e===0)return null;const n=`sur${Wf}${On(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${On(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function xD(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ba&&(Ba="",Xp()),E3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function vD(){const e=new Map(Ar.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:wt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Kse(e){if(e==="pixele"){const t=vD().titres.length;return["films",t>0?Xi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=wt.reconnus("carte").length;return["pays",t>0?Xi(t,"pays","pays"):"pays"]}return null}const Zse=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function eie(){const e=ue("div","carnet-liste");for(const t of Il){const n=wt.niveaux(t),o=ue("div",t===du?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",Cb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===du));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${Cb[t]}, ${Xi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=Kse(t);a&&i.append(xD(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",Zse(l)));o.append(i,c),o.addEventListener("click",()=>oie(t)),e.append(o)}return e}function tie(e,t){const{haut:n,rayon:o,bord:r}=E0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*E0.pas],c=document.createElementNS(Hp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(r0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(r0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/E0.grains-.1}`}));else{const m=l.gagnes>0;c.append(r0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(r0("circle","carnet-coeur",{cx:d,cy:h,r:E0.coeur}))}const p=r0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function MD(){const e=D("carnetMontee");e&&(ae(e),e.append(tie(wt.niveaux(du),e.clientWidth||E0.largeur)))}const s0=e=>`moy. ${On(e/1e3,1)}${Wf}s`,nie={pixele:s0,memoire:s0,carte:s0,compte:s0,pansophie:s0,code:e=>`${On(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Wf}${On(e/1e3,2)}${Wf}s`};function wD(){const e=L("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of wt.niveaux(du)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",Xi(o.joues,"joué","joués")),ue("span","",Xi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",nie[du](o.moyenne)))),n.append(r)}e.append(t,n),MD()}function oie(e){du=e;for(const t of ao(".carnet-jeu",L(vs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}wD()}function rie(){const e=L(vs.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=Xse();n&&t.append(n),t.append(xD("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(Yse(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(eie(),s),e.append(o,r),wD()}function sie(){const e=L(vs.films);ae(e);const{titres:t,annees:n}=vD();if(t.length===0){Yp(e,"Aucun titre",` reconnu sur ${On(Ar.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Yp(e,Xi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${On(Ar.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function iie(e){const t=sT(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Hp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Hp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Xp(){const e=L(vs.pays);ae(e);const t=new Set(wt.reconnus("carte")),n=ri?ri.filter(i=>t.has(i.fr)).length:t.size,o=ri?` sur ${On(ri.length)}`:"",r=n>0?Yp(e,Xi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Yp(e,"Aucun pays",` reconnu${o}`);if(Ba&&t.has(Ba)&&r.append(` · ${Ba}`),!ri)return;const s=ue("div","carnet-pays carnet-corps");for(const i of ri){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(iie(i)),a.addEventListener("click",()=>{Ba=i.fr;const c=e.scrollTop;Xp(),e.scrollTop=c}),s.append(a)}e.append(s)}function aie(){const e=L(vs.jour);ae(e);const t=ue("div","carnet-jour"),n=Ci.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${On(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${Xi(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Kp(),Ci.armer(),bD()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function E3(e,t=!0){const n=vs[e??"stats"],o=vs[Hf??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(vs)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Hf=e,L("carnetTitre").textContent=Vse[e??"stats"]}}function s8(){const e=Hf;e&&(E3(null),L(vs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function cie(){return Ii}function S3(e){Rse(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function lie(){const e=D("carnet");Ii||!e||(Ii=!0,Ba="",rie(),sie(),Xp(),aie(),ri||rT().then(t=>{ri=t,Ii&&Xp()},()=>{}),E3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),L3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Kp(e=!1){if(!Ii)return;Ii=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),L3?.arreter(),Bse(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function uie(e){bD=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&lie()}),L3=zse(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{Hf?s8():Kp(!0)}),window.addEventListener("resize",()=>{Ii&&MD()}),mr(n=>!Ii||n.key!=="Escape"?!1:(Hf?s8():Kp(!0),!0),{section:"home",priority:1})}const Rh={fenetre:450,appui:120,lent:400};function i8(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class fie{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Rh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Rh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Rh.fenetre&&r.t<=t-Rh.appui);return o.length?i8(o):n.length?i8(n):null}}const h1=3e3,AD=1.2,vx=60,Ks=20,os=.75,Yf=42*os,CD=23*os;function die(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const hie=(()=>{const e=die(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<h1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Yf/os;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*os});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*os});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*os});else{const c=(25+e()*33)*os,l=(9+e()*9)*os;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function pie(e,t){return((e.x-t)%h1+h1)%h1-vx}function kD(e,t){const n=[];for(const o of hie){const r=pie(o,e);r<-vx||r>t+vx||n.push({...o,x:r})}return n}function a8(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function c8(e,t,n,o){for(const r of kD(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+CD;e.fillStyle=tt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Yf,i+c*a),e.lineTo(s+Yf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")a8(e,s-r.s/2,i-r.s/2,r.s,r.s,4*os);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&a8(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Uc=.5;class mie{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ks)*Uc),l=Math.ceil((n+2*Ks)*Uc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Uc,0,0,Uc,Ks*Uc,Ks*Uc),a.globalAlpha=1,a.clearRect(-Ks,-Ks,t+2*Ks,n+2*Ks),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),c8(a,n,t,o)):c8(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ne=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},hu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,pu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},gie=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function LD(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const Co={descente:56,remontee:38,pose:40},Hd=(()=>{let e=0;const t={};for(const n of Object.keys(Co))t[n]=e,e+=Co[n];return t.fin=e,t})(),yie=Hd.fin,l8=440,u8=22,bie=.82;function ED(e,t){const n=Hd,o=-t*bie;if(e<n.remontee){const r=e/Co.descente;return l8+(o-l8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/Co.remontee;return o+(u8-o)*pu(r)}if(e<n.fin){const r=(e-n.pose)/Co.pose;return u8*(1-pu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function xie(e,t){const n=LD(),o=Hd;if(n.saut=ED(e,t),e<o.remontee){const r=e/Co.descente,s=Ne((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/Co.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ne(r),n.sy=.96+.04*Ne(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/Co.pose,s=1-Ne(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function vie(e,t){const n=Hd,o=[],r=ED(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ne(e/Co.descente*1.6):1-Ne((e-n.remontee)/Co.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(Co.remontee+Co.pose);o.push([0,1/(1+Math.max(0,r)/70),Ne((s-.4)/.6)])}return o}const Oc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Mie(e){const t=(e%400+400)%400;let n=0;for(;n+1<Oc.length&&Oc[n+1][0]<=t;)n++;const o=Oc[(n+Oc.length-1)%Oc.length][1],[r,s]=Oc[n],i=Ne((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function f8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Mx=170,SD=300,p1=34;function wie(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(f8(e%197),f8(e%431-14)),peur:0,regard:Mie(e),rieur:!1};if(t&&e>=Mx){const r=(e-Mx)%SD;if(r<10){const s=Ne(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<p1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<p1+10){const s=Math.sin(Math.PI*(r-p1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Rn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},P3=Math.PI/2;function Aie(e){return-P3*gie((e-Rn.rotation)/Rn.rotationDuree)}const Cie=!1;function PD(e,t){return 0}function kie(e){const t=(n,o)=>({k:hu(n/Rn.flecheTrace),alpha:1-Ne((n-o)/14)});if(e>=Rn.fleche&&e<Rn.flecheFin+14)return t(e-Rn.fleche,Rn.flecheFin-Rn.fleche);if(e>=Rn.rappel){const n=(e-Rn.rappel)%Rn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function TD(e){return e===270||e===-90?1:-1}const ha={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function DD(e,t=Math.random){const n=()=>({tours:Math.min(ha.toursMax,Math.floor(t()*(ha.toursMax+1)))+.25,duree:Math.round(ha.dureeMin+t()*(ha.dureeMax-ha.dureeMin))});return{oiseau:{...n(),tours:ha.oiseau},lettres:Array.from({length:e},n)}}function Lie(e){return 1-(1-Math.max(0,Math.min(1,e)))**ha.freinage}function RD(e,t,n=.25){return t*n*4*P3*(1-Lie(e))}const BD={ecart:5};function Eie(e){return Math.max(0,...e.lettres.map((t,n)=>n*BD.ecart+t.duree))}function Sie(e,t,n,o){return RD((t-e*BD.ecart)/o.duree,n,o.tours)}const wx=34;function Pie(e,t,n){return(e+t*P3)*(1-pu(n/wx))}const Tie=34;function Die(e,t,n){if(!(n||!(t>=0&&t<Tie))){if(t<7){const o=hu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Zp=60;function Rie(e){return e===null||e<=0?1:1-2*Ne((e-10)/35)}function T3(e,t){return t.h>0?e.h/t.h:1}function Bie(e,t,n,o){const r=T3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of kD(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Yf):d.x;f.push({t:"gate",x:i(p),w:Yf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+CD)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function Fie(e,t){return AD/T3(e,t)}function $ie(e,t,n){const o=T3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Iie(e){return pu(e/Zp)}function _ie(e){return Ne((e-Zp*.4)/(Zp*.6))}const Rt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function FD(){const e=Rt.touche-Rt.entre,t=Rt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Rt.entre,plane:Rt.entre+e*.38,freine:Rt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const $D=(22.4-12)/24,fo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Bg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Bh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function d8(e){const t=Rt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Rt.ecart+n:e.oiseau.gauche-Rt.ecart-n,a={x:e.cible.x+8*Rt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function qie(e){return[[e.entre,Rt.battements],[e.plane-.06,Rt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Uie(e){return[[e.entre,Rt.ailes],[e.plane-.06,Rt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Rt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Oie(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Nc=1/240;class Nie{constructor(t){this.scene=t}horaire=FD();signature="";phases=[];parcours=[];longueurs=[];ficelle=new iD;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+$D*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=qie(n),r=Math.ceil((n.fin-n.entre)/Nc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Nc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*fo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Nc,a+=2*Math.PI*Bg(o,g)*Nc}const l=i[Math.round((n.touche-n.entre)/Nc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=d8(this.scene),d=[0];let h=Bh(f,0);for(let m=1;m<=400;m++){const g=Bh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Nc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=d8(o),i=Rt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Bh(r,c);const d=Bh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=Bg(Uie(n),t);t>n.freine+.08&&t<n.touche&&(p=Rt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Bg(Oie(n),t)+p*Math.sin(h);const g=i*26*fo(n.touche-.02,n.touche+.06,t)*(1-fo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*fo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-fo(n.freine-.1,n.freine+.1,t)),b+=-13*fo(n.freine-.06,n.freine+.2,t)*(1-fo(n.touche-.1,n.touche,t));const w=fo(n.plane-.05,n.plane+.15,t)*(1-fo(n.freine-.15,n.freine,t))*fo(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;l+=Rt.balance*Math.sin(k)*w,b+=7*Math.cos(k)*w,y+=5*Math.cos(k)*w,m-=5*Math.cos(k)*w}else{const A=(C,S)=>t>=C?S*Math.exp(-(t-C)/.08)*Math.cos((t-C)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const k=(C,S,T)=>t>=C?S*Math.exp(-(t-C)/.28)*Math.sin((t-C)*T):0;if(b=k(n.touche,-11*i,13)+k(n.reTouche,Rt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const C=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*C*C*(3-2*C),f=o.cible.y-9*i*4*C*(1-C)}else l=o.cible.x,f=o.cible.y;const E=fo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=fo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let h8=null;function Qie(){return typeof Path2D>"u"?null:(h8??=wse.map(e=>new Path2D(e)),h8)}let Qc=null;function jie(e){return Qc??=document.createElement("canvas"),(Qc.width!==e.width||Qc.height!==e.height)&&(Qc.width=e.width,Qc.height=e.height),Qc.getContext("2d")}function Gie(e,t,n,o,r){const s=Qie();if(!s||t.fini)return;const i=jie(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+$D*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=hD(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(us(A.pts,A.ferme)));i.lineWidth=c*yo.tranche,i.stroke(new Path2D(us(Mse))),i.globalCompositeOperation="destination-out";const x=new Path2D(us(M.gomme,!0));i.lineWidth=c+2*fl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*yo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(us(A.pts)));for(const A of M.bords)e.fill(new Path2D(us(pD(A,c,c*yo.ecrit),!0)));e.translate(0,fl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const xo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},zie='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Vie=44,ID=30,_D=34,qD=9;(xo.texte.length-1)*qD+ID+_D;function Jie(e,t){return`${e.poids} ${t}px ${zie}`}function UD(e,t,n){e.font=Jie(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function p8(e,t,n,o,r){const s=UD(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function m8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=UD(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*qD,p=Math.max(0,Math.min(1,h/Vie)),m=Math.max(0,Math.min(1,(h-ID)/_D)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const fs=3,Xf=20,g8=Xf+Hd.remontee,mu=Xf+yie,Fg=FD().fin*60,OD=mu-30,Wie=12,Hie=72,ND=60,Yie=40,Xie=90,je={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let _i=null,zr=null,Ax=null,QD=0,ce=0,we="repos",Re=!1,em=0;const Ut=1/0;let gu=Ut,yu=Ut,pr=Ut,Z0=-1,tm=0,jD=Math.random,za=DD([...xo.texte].length,jD),Kf=0,nm=0,$g=null,ar=Ut,M2=Ut,Yd=Ut,Xd=Ut,om=Ut,w2=!1,rm=null,Xn=null,qi=null,ko=null,Wo={x:0,y:0},Zf=!1,ed=!1,Zn=null,ef=!1,Lo=!1,D3=Ut,A2=0,m1=1,Cx=0,tf=null,td=!1,Ui=null,nd=!1;function $s(){return typeof matchMedia=="function"&&matchMedia(fd).matches}function Kie(){if(!Lo)return null;if(Ui)return Ui.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Zie=56;function En(){const e=zr?.width??0,t=zr?.height??0,n=t>e,o=t/2,r=Kie();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Zie:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function GD(e){return e.h/2-11*fs-(e.port?56:22)}function zD(e){const t=D("accueilCarnet")?.querySelector("svg");if(!zr||!t)return null;const n=zr.ctx,o=xo.taille*e.titreEch,r=p8(n,e.cx,xo,o,0),s=p8(n,e.cx,xo,o,[...xo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*fs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function y8(e,t){if(!Re&&e<Xf)return null;let n=t.cx,o=t.cy,r=fs,s;Re?s=LD():e<mu?s=xie(e-Xf,GD(t)):s=wie(e-mu,we==="repos"),n+=s.dx,Re||Die(s,e-gu,$s());let i=0;if(e>=yu&&e<pr){const h=e-yu;i=PD();const p=(h-Rn.rotation)/Rn.rotationDuree;!Re&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-pr;if(a>=0&&!Re&&Cie){i=Pie(tm,Z0,a);const h=Math.abs(tm+Z0*(Math.PI/2));if(h>.1&&a<wx){const p=a/wx;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ne(p*1.4)))}}else if(a>=0&&!Re&&a<za.oiseau.duree){const h=a/za.oiseau.duree;i=RD(h,Z0,za.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ne((h-.75)/.25))}we==="calibre"&&e>=ar&&(n+=Wo.x,o+=Wo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Wo.x,Wo.y)/12)));const c=e-Yd;!Re&&c>=0&&c<ND&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-Xd;if(f>=0&&Xn)if(f<je.elan){const h=Ne(f/je.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-je.elan)/(je.pose-je.elan)),p=pu(h);n=Xn.de.x+(Xn.vers.x-Xn.de.x)*p,o=Xn.de.y+(Xn.vers.y-Xn.de.y)*p,r=fs+(1-fs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ne(h*2)}let d=o+s.dy*(r/fs)-s.saut*(r/fs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function eae(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,xm(e,t.o.queue),e.fill(),t.o.rieur?GF(e):hd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function tae(e,t,n){if(t.ombre<=0)return;const o=ce-Xf;if(!Re&&o>=0&&ce<mu){for(const[i,a,c]of vie(o,GD(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/fs),3.6*s*(t.s/fs),0,0,7),e.fill(),e.restore()}function nae(){const e=[],t=Math.min(gu,ce);for(let n=mu+Mx+p1;n<t;n+=SD)e.push([n,.45]);return $s()||e.push([gu+24,.35]),e}function oae(e,t){const n=t.base+11*t.s+3;for(const[o,r]of nae()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=tt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*hu(i)*(.6+l*.3)),n-2-6*hu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function rae(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function sae(e,t){if(ce<yu)return;const n=(1-Kf)*(1-Math.min(1,Math.max(0,ce-pr)/10));if(n<=0)return;const o=ce-yu,r=Re?-Math.PI/2:Aie(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=Re?1:Math.min(1,o/Rn.trace);if(e.setLineDash([a*640,9999]),rae(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Re?1:Ne((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=pr)return;const c=Re?{k:1,alpha:1}:kie(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ne((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function iae(e,t){if(we==="calibre"&&ce>=ar){const r=ce-ar;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*hu(a),0,7),e.stroke(),e.restore()}return}const o=ce-Yd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ne(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*hu(r),0,7),e.stroke(),e.restore()}}function aae(e,t){const n=Xn?.cadre;if(!n)return;const o=Ne(t/.5),r=Ne((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let hl=0,b8=-1;function VD(e){Math.abs(e-b8)<.004||(b8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function x8(e,t,n){hl=1-(1-hl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function R3(){if(!zr)return;const e=zr.ctx,t=En();e.clearRect(0,0,t.w,t.h),hl=0;const n=ce-Xd;let o=n>=0?1-Ne((n-je.voile[0])/(je.voile[1]-je.voile[0])):1;if(Lo){o=Math.min(o,1-Ne((ce-M2)/Xie));const i=1-Ne((ce-D3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,hl=1-(1-hl)*(1-i*o),e.fillStyle=We,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&x8(e,t,o),Ax?.cacher()}else{const i=Re?1:Ne(ce/50);td=t.port&&$s(),Ax?.dessiner(t.w,t.h,A2,i*.85,o,td?"couche":"droit"),o>0&&x8(e,t,o)}n>=0&&!Lo&&aae(e,(n-je.cadre[0])/(je.cadre[1]-je.cadre[0]));const r=Zn&&n<0?Zn.etat(ce/60):null;if(Re||ce>=g8){const i=xo.taille*t.titreEch;if(n<je.titre[0]||!Xn?.titre)n<je.titre[0]&&m8(e,t.cx,t.titreY,xo,i,Re?1/0:ce-g8,ef?0:1,cae());else{const a=pu((n-je.titre[0])/(je.titre[1]-je.titre[0])),c=Xn.titre,l={...xo,esp:xo.esp+(c.esp-xo.esp)*a};m8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,ef?0:1-Ne((a-.7)/.3))}}const s=y8(ce,t);if(s&&Zf===!1){if(tae(e,s,t),n<0&&oae(e,s),sae(e,t),iae(e,t),n>=je.elan&&n<je.pose+12){e.save(),e.fillStyle=tt;for(let i=1;i<=5;i++){const a=y8(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ne((n-je.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}eae(e,s)}r&&Zn&&!r.fini&&!ef&&(bse(e,Zn.ficelle.points(),Zn.scene.taille/48,H),Gie(e,r,Zn.scene.taille,1.5,H)),VD(hl)}function cae(){const e=ce-pr;if(!(Re||!(e>=0)||e>Eie(za)))return t=>Sie(t,e,Z0,za.lettres[t])}let kx="";function JD(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ce>=ar?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Re&&ce-ar<Yie);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===kx)return;kx=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function lae(){if(En().port&&$s()){WD();return}HD()}function WD(){we="tourne",yu=ce,M2=Ut,pr=Ut,Kf=nm=0,$g=null,tf=null,ko?.(),ko=w2?FP(e=>{if(we!=="tourne")return;$g??=e.roll,tf=e.roll-$g;const t=Math.abs(tf);nm=Math.max(0,Math.min(1,(t-12)/30))}):null}function HD(){if(!w2||nd){Sx(M8());return}we="calibre",ar=ce+M8(),M2=ar,qi=new fie,om=Ut,ko?.(),ko=FP((e,t)=>{we!=="calibre"||!qi||ce<ar||(qi.ajouter(e,t),om=ce)})}function YD(e){if(!_i||!zr||we==="depart"||we==="parti")return;const t=!Re&&$s()&&!e.port;if(t&&!Lo){const n=td;td=!1;const o=TD(nR());_i.ouvrirApercu(n?(r,s)=>uae(e,o,r,s):void 0),Lo=!0,D3=n?-Ut:ce,D("taw")?.classList.add("apercu","entree-titre"),KD()}else!t&&Lo&&(C2(),D("taw")?.classList.remove("apercu","entree-titre"),_i.fermerApercu(),Lo=!1)}function v8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function uae(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=v8("#tawCanvas",s,i),l=v8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Ui={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:Bie(A2,a,f,t),allure:Fie(a,f)}}const B3=()=>document.querySelector("#taw .g-cadre"),XD=()=>document.querySelector("#taw .g-bande");function KD(){if(!Ui)return;const e=ce-Ui.t,t=B3(),n=XD();if(e>=Zp||!t){C2();return}const{canevas:o,ecran:r,origine:s}=Ui,i=Iie(e),a=$ie(i,r,o),c=_ie(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function C2(){Ui=null,D("taw")?.classList.remove("liaison");const e=B3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=XD();t&&(t.style.opacity="")}function fae(e){const t=B3();if(!Ui||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function dae(){const e=Math.max(0,ce-Cx);if(Cx=ce,Re)return;const t=we==="tourne"&&w2?Rie(tf):1;m1+=(t-m1)*.3,A2+=AD*m1*e}let Lx=!1;function ZD(e){const t=Lx&&!e.port;Lx=e.port,!(!t||!$s())&&(we==="repos"||we==="demande"||we==="tourne")&&eR()}function eR(){tm=we==="tourne"?PD():0,pr=ce,Z0=TD(nR()),za=DD([...xo.texte].length,jD)}function M8(){return pr===Ut?0:Math.max(0,pr+za.oiseau.duree+Wie-ce)}function tR(e){ef=$s()&&!e.port&&we!=="repos"&&we!=="demande"}function Ex(){dae(),ZD(En()),YD(En()),KD(),ed&&we==="repos"&&ce>=OD&&sm();const e=En();if(we==="demande")rm!==null&&(Re||$s()||ce-gu>=24)&&lae();else if(we==="tourne")Kf+=(nm-Kf)*.3,e.port||(pr===Ut&&eR(),ko?.(),ko=null,HD());else if(we==="calibre"&&qi){if(e.port&&$s()){WD();return}const t=qi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Wo={x:Wo.x+(n.x-Wo.x)*.3,y:Wo.y+(n.y-Wo.y)*.3},ce-ar>Hie&&om===Ut&&(ko?.(),ko=null,Sx())}else if(we==="note")ce-Yd>=(Re?20:ND)&&Sx();else if(we==="depart"){const t=ce-Xd,n=D("taw");Lo&&t>=je.voile[0]&&n?.classList.remove("apercu"),t>=je.titreReel&&n?.classList.remove("entree-titre"),t>=je.bande&&n?.classList.remove("entree-bande"),t>=je.pose&&!Zf&&(Zf=!0,Lo?Wt.finApercu({garderTenue:nd}):Wt.envol()),t>=je.cadre[1]&&n?.classList.remove("entree-cadre"),t>=je.fin&&oR()}}function nR(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function hae(){if(we!=="calibre"||!qi||ce<ar)return;const e=qi.reference(performance.now());e&&vY(e),nd=!0,ko?.(),ko=null,we="note",Yd=ce,Wo={x:0,y:0}}function Sx(e=0){if(!_i)return;if(we="depart",Xd=ce+e,Lo){Wt.choisirDepart(je.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Xn=fae(w8);return}if(Re){_i.ouvrirVol(nd),Wt.envol(),Zf=!0,oR();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),_i.ouvrirVol(nd),Xn=w8()}function w8(){const e=En(),t=Wt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function oR(){we="parti",VD(0),C2(),Lo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(em),ko?.(),ko=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),_i?.fermerAccueil()}function rR(e){if(we==="parti"||(ce=Re?ce+1:(e-QD)/1e3*60,Ex(),we==="parti"))return;if(tR(En()),Zn&&ce<Fg&&(Zn.scene=zD(En())??Zn.scene),Zn?.avancerFicelle(ce/60),Zn&&ce>=Fg){const n=Zn.relaisFicelle();n&&Dse(n)}R3(),JD(En());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),S3(we==="repos"&&!ed&&(Re||ce>=Math.max(mu,Fg))),em=requestAnimationFrame(rR)}function sm(){if(!(we!=="repos"||cie())){if(S3(!1),!Re&&ce<OD){ed=!0,gp();return}ed=!1,gu=ce,we="demande",rm=null,gp().then(e=>{w2=e,rm=e,Re&&Ex()}),Re&&Ex()}}function pae(){if(!zr)return;zr.measure(),Lx=En().port,cancelAnimationFrame(em),Re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,QD=performance.now(),ce=0,we="repos",gu=yu=pr=ar=M2=Yd=Xd=Ut,Kf=nm=0,tm=0,ef=!1,om=Ut,rm=null,Xn=null,qi=null,Zf=!1,ed=!1,Lo=!1,D3=Ut,C2(),A2=0,m1=1,Cx=0,tf=null,td=!1,D("taw")?.classList.remove("apercu"),Wo={x:0,y:0},kx="",D("accueilMot")?.classList.remove("on"),Ci.quitter(),Kp();const e=Re?null:zD(En());Zn=e?new Nie(e):null,S3(Re),R3(),em=requestAnimationFrame(rR)}function mae(e){_i=e,Ax=new mie(L("accueilFond")),zr=Qx(L("accueilCanvas"),()=>{we!=="parti"&&(YD(En()),tR(En()),ZD(En()),R3(),JD(En()))}),L("home").addEventListener("click",sm),L("home").addEventListener("pointerdown",hae),mr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(sm(),!0),{section:"home"})}const gae=new Set(["parfait"]),yae=8e3;let bu=null,nf=0,ho=null;function sR(){return bu?D(bu.section):null}function iR(){return!!sR()?.querySelector(".g-over.show")}function bae(){ho?.classList.remove("on")}function xae(){if(nf=0,!bu||iR())return;const e=sR()?.querySelector(".g-cadre");e&&(ho||(ho=document.createElement("button"),ho.type="button",ho.className="link g-passe",ho.textContent="Je passe",ho.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),vae()})),ho.parentElement!==e&&e.appendChild(ho),ho.offsetWidth,ho.classList.add("on"))}function vae(){const e=bu;!e||iR()||e.passer()}function Mae(e){F3(),!gae.has(e.key)&&(bu=e,nf=setTimeout(xae,yae))}function F3(){nf&&clearTimeout(nf),nf=0,bae(),ho?.remove(),bu=null}const im=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function wae(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=gt.vie[0]+(gt.vie[1]-gt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=gt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(gt.monte[0]+(gt.monte[1]-gt.monte[0])*a),M=gt.frein,x=gt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*gt.flotte*im(f*2),k=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const Aae=gt.effrite+gt.vie[1],Cae={cote:150,haut:140,bas:260};let g1=null;function Px(){g1?.boucle.stop(),g1?.cv.remove(),g1=null}function kae(){return w1.map(e=>kv(e,1))}function Lae(e,t){return gt.effrite*im(e+(t-.5)*.25)}function Eae(e,t){const n=im(e/(t*gt.vert));return{vire:n*n*(3-2*n),installe:im(e/gt.installe)}}const Sae=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Pae(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Tae(e){if(Px(),Pae())return!1;const t=BE(e,Cae);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=E9(s,r,t.ch,m,{forme:"papier",petite:gt.petit*o,grande:gt.grand*o,long:gt.long},Math.random),y=P9(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=S9(g),x=kae(),A=g.map((T,P)=>{const R=T.cx/o,F=T.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),I=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:R,y:F,ox:h,oy:p,h:$},m:T,place:M.places[P]??{x:0,y:0},depart:Lae(Math.hypot(R-h,(F-p)*2)/b,Math.random()),teinte:I,papier:T.pixels.length>=o*o,parti:!1}}),w=ub(s,r,g,M),k=ub(s,r,g,M,T=>Sae(A[T]?.teinte??"#16160F"));if(!w||!k)return!1;let E=0;const C=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of A){const P=wae(T.p,E-T.depart);if(!P)continue;const R=gt.vie[0]+(gt.vie[1]-gt.vie[0])*T.p.h[2],{vire:F,installe:$}=Eae(E-T.depart,R),I=T.m,B=I.x1-I.x0+1,U=I.y1-I.y0+1,O=B/o,V=U/o,W=I.x0/o-T.p.x,X=I.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(P.x,P.y),n.rotate(P.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(P.bascule)))*$),F<1&&(n.globalAlpha=P.alpha*(1-F),n.drawImage(w,T.place.x,T.place.y,B,U,W,X,O,V)),!(F<=0))if(T.papier){n.globalAlpha=P.alpha*F*(1-F),n.drawImage(k,T.place.x,T.place.y,B,U,W,X,O,V),n.globalAlpha=P.alpha*F,n.fillStyle=T.teinte;const oe=I.long?2:3,le=I.long?4.5:3,G=O+(oe-O)*F,N=V+(le-V)*F;n.fillRect(-G/2,-N/2,G,N)}else n.globalAlpha=P.alpha*F,n.drawImage(k,T.place.x,T.place.y,B,U,W,X,O,V)}n.globalAlpha=1},S=ea({step(){E+=1e3/co;for(const T of A)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<Aae?!0:(Px(),!1)},draw:C});return FE(t,"zconfettis"),C(),g1={boucle:S,cv:t.cv},S.start(),!0}const Dae=420,A8=280,Rae=50,k2=380,$3=160,jc=560,aR=180,cR=$3+20+k2,Ig=cR+aR,si=$3+20+k2,Tx=Dae,Bae=380,_g=170,i0=1900,lR="rgba(22,22,15,0.08)",uR="var(--slow)",fR="var(--bouclier)",Cc=new Map,Dx=new Map;let Do=null,dR=null;function Fae(e,t){for(const n of e)Cc.set(n.key,n);dR=t}function Rx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function I3(){D("defiBanner")?.classList.remove("on")}let ui=null,xu=!1,of=null,ii=null,_3="0%",am="0%",Bx=0;function $ae(){xu&&L2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),of=e.parentElement,!of))return;ii=document.createElement("div"),ii.dataset.zspacer="1",ii.style.height=`${o.bottom-n.top}px`,ii.style.width="100%",ii.style.pointerEvents="none",of.insertBefore(ii,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=lR};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Bx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";_3=a(s),am=a(i),s&&(s.style.height="100%",s.style.background=uR),i&&(i.style.height="100%",i.style.background=fR,i.style.marginLeft="auto"),document.body.append(e,t),ui=e,xu=!0,Wt.holdGauges(!0)}function L2(){if(xu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",_3],["tawWipeFill",am]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??of;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ii?.remove()}D("zTimebar")?.remove(),Wt.holdGauges(!1),ui=null,xu=!1,of=null,ii=null}let xt=null,eo=null,S0=null,Fl=null;function Iae(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(E2(),xt=document.createElement("div"),xt.id="zHud",xt.style.left=`${o.left}px`,xt.style.top=`${o.top}px`,xt.style.width=`${o.width}px`,xt.style.height=`${o.height}px`,eo=t.cloneNode(!0),eo.removeAttribute("id"),eo.removeAttribute("aria-live"),eo.style.left=`${r.left+r.width/2-o.left}px`,S0=n.cloneNode(!0),S0.removeAttribute("id"),S0.style.left=`${s.left+s.width/2-o.left}px`,xt.append(eo,S0),document.body.appendChild(xt),document.body.classList.add("zhud"),Fl=e,e.style.visibility="hidden")}let q3=!1,rf=null;function _ae(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function od(){if(!q3||!xt||!eo)return;const e=parseFloat(xt.style.left)||0,t=parseFloat(xt.style.top)||0,n=e+(parseFloat(xt.style.width)||0)/2,o=eo.getBoundingClientRect().width,r=ft.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?_ae():0,a=s+i+o;eo.style.left=`${n+a/2-o/2-e}px`,r&&ft.placer(n-a/2+s/2,t)}function qae(){if(U3(),!(!xt||!eo)){if(q3=!0,typeof ResizeObserver=="function"){rf=new ResizeObserver(()=>od()),rf.observe(eo);const e=ft.bloc();e&&rf.observe(e)}od()}}function U3(){rf?.disconnect(),rf=null,q3=!1}function Uae(){const e=Fl,t=xt;Hae(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${_g}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${_g}ms ease`,t.style.opacity="0"),Fl=null,window.setTimeout(()=>{E2(),e&&(e.style.transition="",e.style.opacity="")},_g)}function E2(){U3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Fl&&(Fl.style.visibility=""),Fl=null,xt=null,eo=null,S0=null}function O3(){return Do?Cc.get(Do)??null:null}function N3(){const e=O3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Fx(e){if(!ui||!Do||N3())return;const t=O3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(ui.style.transition="top .30s cubic-bezier(.42,0,.18,1)",ui.offsetWidth):ui.style.transition="none",ui.style.top=`${r.top}px`)}function $x(e){if(!xt||!Do||N3())return;const t=O3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(xt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",xt.offsetWidth):xt.style.transition="none",xt.style.top=`${o.top}px`,od())}function C8(){Fx(!1),$x(!1)}function k8(e){return e.filter(t=>t==="plein").length}function L8(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Oae(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Nae(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Qae={diamonds(e){if(!eo)return;const t=eo;if(t.classList.contains("dia")){const n=k8(Oae(t));L8(t,e),k8(e)>n&&Nae(t),od();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),L8(t,e),t.style.opacity="1",od()},170)},entame(e){ft.entamer(e)},time(e){const t=ui?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&ft.acquire(),ice()}};function jae(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Gae(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function zae(){const e=Wt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Wt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${jc}ms ${s}`,`top ${jc}ms ${s}`,`font-size ${jc}ms ${s}`,`letter-spacing ${jc}ms ${s}`,`text-indent ${jc}ms ${s}`,`font-weight ${jc}ms ${s}`].join(", "),r.style.left=`${Gae(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Vae(){const e=D("tawLives");e&&ao(".heart",e).forEach((t,n)=>{const o=90+n*Rae;t.style.transition=[`transform ${A8}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${A8}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Jae(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=$3+20+k2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Wae(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Bx>0?Bx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${si}ms ease`,f.style.backgroundColor=lR;n.style.transition=`background-color ${si}ms ease, width ${si}ms ${r}`,n.style.backgroundColor=uR,n.style.width=_3,o.style.transition=[`background-color ${si*.6}ms ease`,`width ${si}ms ${r}`,`margin-left ${si}ms ${r}`].join(", "),o.style.backgroundColor=fR,o.style.width=am,o.style.marginLeft=`calc(100% - ${am})`}function Hae(){const e=D("tawLives");if(e)for(const t of ao(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Yae(){const e=D("tawLives");if(e)for(const t of ao(".heart",e))t.style.transition=[`transform ${Tx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Tx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Xae(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${k2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Kae(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${si}ms ease`,t.style.opacity="1")}}function vu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of ao(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(xu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of ao(".zmorph-title"))o.remove()}let Ix=null;function hR(e="taw"){rd();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Ix=o}function rd(){Ix?.remove(),Ix=null}let _x=null;function Zae(e,t,n){if(Q3(),!e||!t||!(t.width>0))return;const o=ece(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),_x=o,n?Tae(o):D9(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${Bae}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function ece(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of ao("[id]",t))n.removeAttribute("id");for(const n of ao("button",t))n.remove();return t.className="zover",H_(t),t}function Q3(){_x?.remove(),_x=null}function tce(){L2(),E2(),rd(),Q3(),vu(),document.body.classList.remove("zdefi")}let pl=null;const nce="(orientation: landscape) and (max-height: 500px)";function oce(e){const t=Cc.get(e);if(!t)return;if(j3(),xt){qae();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;pl=document.createElement("div"),pl.className="zscore-slot",n.insertAdjacentElement("afterend",pl);const o=pl,r=ft.origine();window.matchMedia(nce).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ft.toEl(o))}function j3(){U3(),pl?.remove(),pl=null}function rce(e){if(Dx.has(e.key))return;const t=D(e.againButtonId);Dx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function pR(e){const t=Cc.get(e),n=Dx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function sce(e,t=1){const n=Cc.get(e),o=dR;if(!n||!o)return;Do=n.key,rce(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),z3()},r.style.display="none"),Ki("defi"),K.begin(n.key,t),wt.ramasser(n.key,t),K.setPresenter(Qae),document.body.classList.add("zdefi"),I3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),Mae(n);const l=D(n.section);l&&!Rx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),oce(n.key),requestAnimationFrame(()=>{Fx(!0),$x(!0)}),setTimeout(()=>{Fx(!1),$x(!1)},430)};if(Rx()){i();return}sd(!0),setTimeout(()=>sd(!1),Ig+480),$ae(),hR(),NW(),jae();const a=zae();Vae(),n.key==="parfait"?Xae():Jae();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Iae(),s&&(s.style.transition=`opacity ${aR}ms ease`,s.style.opacity="0")},cR),setTimeout(rd,Ig+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(vu,320)):setTimeout(vu,120)},Ig)}let sf=0;function G3(){sf&&window.clearTimeout(sf),sf=0}function ice(){G3(),sf=window.setTimeout(()=>{sf=0,z3()},V_)}function sd(e){document.body.classList.toggle("zbascule",e)}let cm=!1,qx=[];function ace(){for(const e of qx)clearTimeout(e);qx=[],cm=!1}function z3(){if(G3(),!Do||cm)return;const e=Do,t=Cc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;F3(),t?.stop(),pR(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(wt.clore(i&&r===0),K.setPresenter(null),I3(),Rx()||!xu){rd(),E8(e,i,0,r,s),L2(),E2(),vu();return}cm=!0,sd(!0),hR(t?.section),Zae(n,o,i),E8(e,i,i0,r,s),vu(),Uae(),qx=[window.setTimeout(()=>{e==="parfait"?Kae():Wae()},i0-si),window.setTimeout(Yae,i0-Tx),window.setTimeout(()=>cce(),i0),window.setTimeout(rd,i0+380)]}function E8(e,t,n,o=0,r=t){const s=Cc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-$9):0;a>0?window.setTimeout(()=>ft.evaporate(),a):ft.evaporate()}j3(),Do=null,Wt.resumeFromInjection(t,n,o,r)}function cce(){cm=!1,sd(!1),L2(),Q3(),vu()}function lce(){ace(),fW(),Px(),Wt.arreterSpectateur(),G3(),sd(!1),F3(),tce(),ft.kill(),j3(),Do&&(pR(Do),Do=null),K.end(),wt.clore(!1),K.setPresenter(null),I3()}let S8=!1;function uce(){S8||(S8=!0,rj(),window.addEventListener("resize",C8),window.addEventListener("scroll",C8,{passive:!0}),mr(e=>e.key!=="Enter"||!Do||!N3()?!1:(e.preventDefault(),e.stopPropagation(),z3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const S2=[Mee,$ee,xte,Rte,xne,use,qre],V3=["home","taw",...S2.map(e=>e.section)],mR={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function fce(){for(const e of V3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function P2(){dce();for(const e of S2)e.stop();K.injecting?Wt.suspend():(Wt.stop(),ft.kill())}function gR(e){fce(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=mR[e]??"Déclic"}function y1(){lce(),P2(),gR("home"),pae()}let af=0;function dce(){af&&window.clearTimeout(af),af=0,cr("main").classList.remove("cede")}function hce(){if(af)return;const e=cr("main");if(K.injecting||document.body.classList.contains("zbascule"))return y1();e.classList.remove("monte"),e.classList.add("cede");const t=Nx(e);if(!(t>1))return y1();af=window.setTimeout(()=>{y1(),e.classList.add("monte")},t)}function pce(e){P2();for(const t of V3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Wt.preparer({garderTenue:e})}function mce(e){P2();for(const t of V3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Wt.apercu(e)}function gce(){Wt.stop(),L("taw").classList.remove("show")}function yce(){L("home").style.display="none",document.title=mR.taw??"Déclic"}function bce(e){const t=S2.find(n=>n.key===e);t&&(P2(),gR(t.section),t.begin())}function xce(){mae({ouvrirVol:pce,ouvrirApercu:mce,fermerApercu:gce,fermerAccueil:yce}),Fae(S2,bce);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",hce);const e=cr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let rs=null,qg=null;function vce(e){if(!vV()||pN())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function Mce(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function wce(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const yR=30,Ace=3;let P8=yR,T8="",D8=null;function Cce(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Ace)}function kce(e){if(++P8<yR)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...MV(),n,t.width,t.height];if(!Cce(D8,o)||m$())return;P8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=wce(t.height,n,i);r=Mce(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(D8=o,r!==T8&&(T8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function Ug(){if(rs){vce(rs.ctx.canvas);const e=O8(),t=e?performance.now():0;EV(rs.ctx,rs.width,rs.height),e?.("lavis",performance.now()-t),mN(),kce(rs.ctx)}sq()}function Lce(){if(qg)return;const e=L("lavisFond");rs=Qx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,Ug()}),Q.largeur=rs.width,Q.hauteur=rs.height,tb(),document.addEventListener("visibilitychange",()=>{document.hidden||tb()}),qg=ea({step:cV,draw:Ug}),qg.start(),Ug()}const Ece=8,Sce=90;function Pce(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Ece&&n<=Sce?n:0}function Tce(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function R8(e=Tce()){document.documentElement.classList.toggle("ampute",Pce(e)>0)}let B8=!1;function Dce(){B8||(B8=!0,R8(),window.addEventListener("resize",()=>R8()))}function Rce(){wR(),Wt.install(),bee(),Ree(),gte(),Pte(),gne(),_re(),ase(),Qk({onLaunch:sce}),Wt.features.relics=!0,uce(),gse(),Lce(),Dce(),xce(),uie(sm),y1(),document.documentElement.classList.add("pret"),yT().catch(()=>{})}Rce();Ux(()=>import("./essai-DD44DVKl.js"),[],import.meta.url).then(e=>e.installEssai());export{J5 as A,Y5 as B,Qe as C,NV as D,wI as E,QV as F,Il as G,op as H,Bce as I,ov as J,Fc as K,ji as L,bc as M,Cb as N,rv as O,C7 as P,Fce as Q,zce as R,co as S,Qce as T,Uce as U,vo as V,_ce as a,qce as b,xI as c,$1 as d,K as e,jce as f,Wce as g,Gce as h,Nce as i,ae as j,ez as k,Oce as l,$ce as m,MI as n,dk as o,Ice as p,S2 as q,Vce as r,Jce as s,nc as t,sm as u,D as v,u as w,QG as x,Hce as y,z3 as z};
