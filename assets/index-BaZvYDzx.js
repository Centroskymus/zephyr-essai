(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const XT="modulepreload",KT=function(e,t){return new URL(e,t).href},r3={},tx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=KT(f,o),f in r3)return;r3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":XT,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Gu=[];function ZT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function eD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function rr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&eD(i.target)?!1:e(i),priority:n};return Gu.push(s),Gu.sort((i,a)=>a.priority-i.priority),()=>{const i=Gu.indexOf(s);i>=0&&Gu.splice(i,1)}}let s3=!1;function tD(){s3||(s3=!0,document.addEventListener("keydown",e=>{for(const t of Gu)if(!(t.section!==null&&!ZT(t.section))&&t.handler(e)===!0)return},!0))}function zo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ip(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let vl=null,Yh=null;const j0=new Map;function nx(e){vl=e,j0.clear(),Yh=e===null?null:zo(Ip(`${e}:depart`))}function i3(){return vl!==null}function Ii(e){if(vl===null)return;const t=j0.get(e)??0;j0.set(e,t+1),Yh=zo(Ip(`${vl}:${e}:${t}`))}function Xh(e){if(vl===null)return Math.random;const t=j0.get(e)??0;return j0.set(e,t+1),zo(Ip(`${vl}:${e}:${t}`))}function $e(){return Yh?Yh():Math.random()}const N6="zephyr:",Q6=new Map;function ou(e){try{return localStorage.getItem(N6+e)}catch{return Q6.get(e)??null}}function ru(e,t){try{localStorage.setItem(N6+e,t)}catch{Q6.set(e,t)}}function f0(e){const t=ou(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Xm(e,t){const n=Math.max(0,Math.floor(t));return n<=f0(e)?!1:(ru(`best:${e}`,String(n)),!0)}function j6(e){const t=ou(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function nD(){return j6("reussis")}function oD(e){ru("reussis",JSON.stringify(e))}function rD(){return ou("reussis")!==null}function sD(){return j6("bandes")}function iD(e){const t=ou(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function aD(e,t){ru(`vus:${e}`,JSON.stringify(t))}function cD(){const e=ou("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function lD(e){ru("carnet",JSON.stringify(e))}function uD(){const e=ou("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function a3(e){ru("jour",JSON.stringify(e))}function fD(e){ru("modeTube",e)}const Ml=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Qf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const dD=.2,It=3;function G6(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const qi=It;function Ya(e,t=qi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Xa(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function is(e){return e.length>=qi}function su(e){return is(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Mu=null;const rg=new Set;function Km(e,t=null){if(de.active)for(const n of rg)n({signal:e,cible:t})}const Fc=new Map;function c3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Ml.includes(n)||o-t<1||Fc.set(n,Qf(o-t))}rD()?c3(nD(),0):c3(sD(),1);function l3(){oD(Object.fromEntries(Fc))}let Zm=!1;const H={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Fc.get(e)??0},jour(e){Zm=e},get duJour(){return Zm},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<It},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&Mu?.verdict(e),Km(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(It,de.erreurs+Math.max(1,Math.floor(n))),Mu?.entame(de.erreurs)),Km(e,t)},ecouter(e){return rg.add(e),()=>rg.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!Zm&&de.level>(Fc.get(de.game)??0)&&(Fc.set(de.game,de.level),l3()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Fc.clear(),l3()},setPresenter(e){Mu=e},showDiamonds(e){de.active&&Mu?.diamonds(e)},showTime(e){if(!de.active)return;Mu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=dD;t!==de.chronoBas&&(de.chronoBas=t,Km(t?"chrono-bas":"chrono-repris"))}},z6=["pixele","carte"],hD=5,sg=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),ig=()=>Array.from({length:hD},sg),Ir=new Map,$c=new Map,Zi={pixele:[],carte:[]};let Xr=null,Xs={n:0,nuls:0},Gi=null;function Nn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function u3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function pD(e){if(!Array.isArray(e))return sg();const t=Nn(e[0]);if(t===0)return sg();const n=Nn(e[2]),o=n>0?u3(e[3]):0;return{joues:t,gagnes:Math.min(t,Nn(e[1])),n,somme:o,meilleur:n>0?Math.min(u3(e[4]),o/n):0}}function mD(){const e=cD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Ml.includes(i)||!Array.isArray(a))continue;const c=Nn(a[0]);c!==0&&Ir.set(i,{ramassees:c,gagnees:Math.min(c,Nn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Ml.includes(i)||!Array.isArray(a))continue;const c=ig().map((l,f)=>pD(a[f]));c.some(l=>l.joues>0)&&$c.set(i,c)}const o=e.vol;Array.isArray(o)&&(Xr={duree:Nn(o[0]),score:Nn(o[1]),distance:Nn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Nn(r[0]);Xs={n:i,nuls:Math.min(i,Nn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of z6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");Zi[i]=[...new Set(c)].slice(-600)}}mD();function lc(){lD({reliques:Object.fromEntries([...Ir].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...$c].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Xr?{vol:[Xr.duree,Xr.score,Xr.distance]}:{},...Xs.n>0?{vols:[Xs.n,Xs.nuls]}:{},reconnus:Zi})}const xt={ramasser(e,t=1){const n=Ir.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Ir.set(e,n);let o=null;if(!H.duJour){const r=$c.get(e)??ig();$c.set(e,r),o=r[Qf(t)-1]??null,o&&o.joues++}Gi={jeu:e,cumul:o},lc()},clore(e){const t=Gi;if(Gi=null,!t||!e)return;const n=Ir.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),lc()},mesurer(e,t){const n=Gi?.jeu===e?Gi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,lc())},reconnaitre(e,t){Gi?.jeu!==e||Zi[e].includes(t)||(Zi[e]=[...Zi[e],t].slice(-600),lc())},compte(e){return Ir.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return($c.get(e)??ig()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Ir.get(e)?.ramassees??0)>0},noterVol(e){Xr={duree:Nn(e.duree),score:Nn(e.score),distance:Nn(e.distance)},Xs.n++,Xr.score===0&&Xs.nuls++,lc()},get vols(){return{...Xs}},get dernierVol(){return Xr},get ramassees(){let e=0;for(const t of Ir.values())e+=t.ramassees;return e},reconnus(e){return Zi[e]},oublier(){Ir.clear(),$c.clear(),Xr=null,Xs={n:0,nuls:0};for(const e of z6)Zi[e]=[];Gi=null,lc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Xo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function eo(e,t=document){return Array.from(t.querySelectorAll(e))}function Ta(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function ox(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ie(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function f3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function gD(e){return Ip(`zephyr:${e}`)}function d3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function e2(e){const t=uD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:d3(t.meilleur),essais:d3(t.essais)}}let Fr=null;const li={get actif(){return Fr!==null},armer(e=new Date){Fr=f3(e)},quitter(){Fr=null},commencer(){if(Fr===null)return null;const e=e2(Fr);return a3({...e,essais:e.essais+1}),gD(Fr)},finir(e){if(Fr===null)return!1;const t=e2(Fr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(a3({...t,meilleur:n}),!0)},resultat(e=new Date){return e2(Fr??f3(e))}},yD=.5;function bD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*yD));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function xD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function Kh(e,t,n,o=$e){const r=iD(e),s=bD(t,n,i3()?h3(e):r,o);return i3()&&h3(e).push(n(s)),aD(e,xD(r,n(s))),s}const ag=new Map;function h3(e){let t=ag.get(e);return t||ag.set(e,t=[]),t}function vD(){ag.clear()}const MD=520,wD=460;function rx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||MD,d=e.clientHeight||wD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let V6=null;function die(e){V6=e}function J6(){return V6}const to=60,Ic=1e3/to,p3=5,AD=600,m3=.01,CD=1e-6;function kD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function LD(e){const t=kD(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Ic/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<m3*i)return Ic/i;const a=r/Ic,c=Math.round(a);return c>=2&&Math.abs(a-c)<m3*c?Ic*c:r}function _i(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=AD;)s-=r.shift();const h=LD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Ic+CD);g>p3?(g=p3,o=0):o=Math.max(0,o-g*Ic);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function ED(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const cg=new Set;let g3=!1;function y3(){for(const e of cg)e()}function sx(e){return cg.add(e),SD(),()=>cg.delete(e)}function SD(){g3||(g3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&y3()}),window.addEventListener("blur",y3))}const Te=7,St=4,ye=36,sn=0,ui=3,W6=.7,G0={largeur:655,hauteur:323,min:.85,max:1.5},aa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},ix={reaction:12,allure:.8},lg={garde:40},et={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Zh={attente:300,descente:800,lecture:700},rt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},H6=58,ax=460,an={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},b3={pas:30,devant:40},x3=.35,PD=1.6,TD=6,fh=70,DD=55,BD=1.4,Bd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},Y6=6,mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},se={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Jt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},zi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},ug=5,RD=1500,FD=2400,$D=1e3,ID=1300,qD=1.2,_D=.82,OD=1200,X6=1200,UD=60,ND=60,QD=8,jD=80,un={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},K6=26,e1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],Z6={devant:.55,teinte:.87},We={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},e8="500",GD=46,zD=.78,t8="0.022em",J="#16160F",Ue="#FBFBF9",n8="#0F6435",qp="#962F11",VD="#006467",Ai="#9468BF",Ci="#12649A",iu="#008A8E",Da="#44A766",Ba="#BB8D0C",_p=1.9,Br={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},br={...Br,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},au="#AF484D",fi={large:.9,encre:.25,opacite:.6},Op={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},v3=14.4,JD=240,WD=2700,fg={jusqua:25,ecart:.15,voisins:2},HD=25,rn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},ur={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},t1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Wn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Ks={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Pe={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},t2={bouffees:3,ecart:6},Xe={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},_t={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},cx=22,Gn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ze="#9A9A90",lx=360,d0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},YD=1800,XD=2700,Nt={dur:lx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ke={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},at={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Yn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},KD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},ZD={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Tt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},bn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Dt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},pn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},es={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},re={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},o8={a:360,garde:40},At={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},M3={debut:1.85,echelon:.8,fondu:.3},Me={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:M3,cadre:{debut:M3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},wl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},as={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},eB={irregulier:.45,lent:1.6},Ne={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},h0={bouchee:.35,pouls:.012,poulsMax:1.2},To={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},_e={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},qe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},kr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},dh={braise:.25,fil:3,grainMin:1.5,grainMax:6},st={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:kr.reforme*kr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},en={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},tB=42,vo={evenements:3,pentes:.4,douceur:11,droit:tB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},lo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ka={de:.2,allume:.8,premiere:.9,melange:1,tenue:1.2,disperse:1.6,ecart:.4,cote:.8,hauteur:.42,corps:.14,pas:.065,libre:.66,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},cs={corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},ux={fondu:.4,blanc:.6,etiquette:{vient:.25,tient:2.2,part:2.8}},ki={marche:1.6,gorge:.34,loge:.97,frein:1.4,contact:1.6,centre:1,ressort:{omega:38,zeta:.22},recul:.4,tenue:2.6,secousse:{px:3.5,amorti:.08},onde:{vitesse:9,largeur:.55,duree:1.4,amorti:1.8,verre:.45,lignes:.5},tourne:.22,fond:{voile:.2,choc:.35},eclats:26,vie:[.35,.85],lueur:{duree:.9,force:.8,ouvre:.55},respire:{apres:1.1,duree:1.4,force:.22}},ve={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,droit:14.5,relief:{long:9,angle:40}},ze={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function jf(e,t=$e){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Vt(e){return jf(e.slice())}function nB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[$e()*e.length|0]}function Do(e,t){return e+($e()*(t-e+1)|0)}function Xn(e,t){return e+$e()*(t-e)}const oB=Math.PI*2,r8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],n1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function s8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function i8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return s8();const o=n1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function a8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function rB(e){const t=n1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=n1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=r8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function c8(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Up(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=r8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function dg(e,t,n,o=0){a8(i8(t,n),e,e),o%60===0&&rB(e)}function sB(e,t,n){const o=new Float64Array(9);return a8(i8(t,-n),e,o),o}function w3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const n2=(()=>{const e=en.couture.forme,t=1-e,n=[];for(let o=0;o<en.points;o++){const r=o/en.points*oB;n.push(n1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function iB(e){return e<.25?0:e<.55?1:2}function aB(e,t){const n=[[],[],[]],o=n2.length;let r=w3(e,n2[o-1]);for(let s=0;s<o;s++){const i=w3(e,n2[s]);i[2]>0&&r[2]>0&&n[iB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const Co=ki,l8=1/60,hh=q.boule,fx=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function z0(e){return e+Co.marche}function u8(e){const t=hh*Co.loge;return z0(e)-Math.sqrt(hh*hh-t*t)}function hg(e,t){return t<=e?1:1+(Co.gorge-1)*fx((t-e)/Co.marche)}function cB(e,t){const n=Math.max(0,hg(e,t)-hh),o=u8(e);return n*(1-fx((t-(o-Co.centre))/Co.centre))}function f8(e,t,n){const o=u8(e),r=Math.max(.05,o-t),s=Math.max(.1,n),i=Math.min(Co.contact,s),a=(s*s-i*i)/(2*r),c=a>1e-6?(s-i)/a:r/s;return{pas:0,s0:t,v0:s,a,contact:c,vHit:i,siege:o}}function cu(e){return e.pas*l8-e.contact}function Np(e,t){if(t<e.contact)return{s:e.s0+e.v0*t-.5*e.a*t*t,v:e.v0-e.a*t,enfonce:0};const n=t-e.contact,{omega:o,zeta:r}=Co.ressort,s=o*Math.sqrt(1-r*r),i=Math.exp(-r*o*n),a=e.vHit/s*i*Math.sin(s*n),c=e.vHit*i*(Math.cos(s*n)-r*o/s*Math.sin(s*n));return{s:e.siege+a,v:c,enfonce:a}}function lB(e,t){return Co.recul*fx(t/Math.max(1e-6,e.contact))}function dx(e){const t=e.pas*l8,n=Np(e,t),o=lB(e,t),r=t>=e.contact?e.siege:n.s;return{avance:r-q.profondeur-o,profondeur:q.profondeur+o+(n.s-r)}}function uB(e,t,n){const o=cu(e),r=Co.onde;if(o<0||o>r.duree)return 0;const s=(n-(z0(t)-r.vitesse*o))/r.largeur;return Math.exp(-s*s)*Math.exp(-o*r.amorti)}function fB(e){const t=cu(e);if(t<0||t>.5)return{x:0,y:0};const n=Co.secousse.px*Math.exp(-t/Co.secousse.amorti);return{x:n*Math.sin(t*190)*.6,y:n*Math.sin(t*230+1)}}function dB(e){return 1-Math.max(-.04,Math.min(.07,e*2.2))}const A3=1,C3=5;function zn(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const hB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],pB=(e,t)=>(e%t+t)%t;function mB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[pB(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&hB.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,x=M=>f+(h-f)*M;for(let M=0;M<A3;M++){const b=(M+.25+.5*zn(e,c,g,M))/A3,w=.06+.05*zn(e,c,g,M+7),A=.12+.2*zn(e,c,g,M+3),k=y(b)+(c+.5-y(b))*A*2,E=x(b)+(.5-x(b))*A*2;s.push(y(b-w),x(b-w),k,E,y(b+w),x(b+w))}for(let M=0;M<C3;M++){const b=(M+zn(e,c,g+30,M))/C3,w=y(b),A=x(b),k=c+.5-w,E=.5-A,L=Math.hypot(k,E)||1,P=(zn(e,c,g+40,M)-.5)*1.1,T=Math.cos(P),S=Math.sin(P),R=(k*T-E*S)/L,B=(k*S+E*T)/L,$=.06+.12*zn(e,c,g+50,M);i.push(w,A,w+R*$,A+B*$);for(const I of[.4,.7]){const F=w+R*$*I,O=A+B*$*I;for(const U of[-.7,.7]){const W=Math.cos(U),V=Math.sin(U);i.push(F,O,F+(R*W-B*V)*$*.35,O+(R*V+B*W)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const hx=Math.PI/2,px=Math.PI/4,d8=e=>vo.douceur*Math.abs(e)/hx;function gB(e){return e.k==="g"?d8(e.a):e.a>0?lo.bosseLong:lo.plongeLong}function h8(e){return(e.a>0?lo.bosse+lo.fond:-8)*Math.PI/180}const Rd=12;function p8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ve.droit/vo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=d8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ve.relief,a=(t?i.long:gB(s))/Rd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:h8(s);for(let l=0;l<Rd;l++){const f=c*(Math.sin(Math.PI*(l+1)/Rd)-Math.sin(Math.PI*l/Rd));n.push({len:a,dth:0,dps:f/a})}}}return n}function yB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of p8(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function mx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return yB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function m8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const bB=()=>[px,hx];function g8(e){const t=bB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function y8(e){const t={k:"p",a:e()<lo.bosses?1:-1};return t.a=h8(t),t}const b8=e=>e()<vo.pentes?y8(e):g8(e);function xB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function k3(e,t,n){const o=t?.evenements??vo.evenements,r=i=>t&&i>0?t.droit:vo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(b8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=y8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=g8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!m8(mx(s,.5,!0)))return s}return xB(s),s}const pg=e=>e.k==="g"?`g${Math.round(e.a/px)}`:e.a>0?"m":"d";function L3(e){return e.v.map(pg).join(",")}const wu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),ph=(e,t)=>e[Math.floor(t()*e.length)];function o2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function E3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const S3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function vB(e,t,n){switch(e){case"miroir":{const o=wu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>pg(t.v[s])!==pg(t.v[s+1]));if(!o.length)return null;const r=ph(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(o2(t,Math.floor(n()*t.v.length)),t);case"plus":return E3(t,Math.floor(n()*(t.v.length+1)),b8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=wu(t,"g");if(!o.length)return null;const r=t.v[ph(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?px:hx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=wu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=wu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())o2(t,r);return t}case"deplacee":{const o=wu(t,"p");if(!o.length||t.v.length<2)return null;const r=ph(o,n),s=t.v[r];o2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return E3(t,i,s),t}}}const MB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function wB(e,t){const n=new Set([L3(e)]),o=[],r=jf([...S3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:ph(S3,t),a=vB(i,MB(e),t);if(!a)continue;const c=L3(a);n.has(c)||m8(mx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Fd=.05;function AB(e){const t=p8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Fd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Fd<=a+f;i++){const p=Math.max(0,i*Fd-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:Fd,longueur:n}}function x8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function mg(e,t){return x8(e.caps,e.ds,t)}function o1(e,t){return x8(e.pentes,e.ds,t)}const v8=Math.PI/180,r2=.05;function CB(e,t){return o1(e,t)-lo.fond*v8}function kB(e,t){const n=q.vitesse,o=lo.allureFond*n,r=lo.gravite*Math.sin(lo.fond*v8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=lo.plancher*n,a=lo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function LB(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/r2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+kB(a,CB(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*r2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:r2,pas:l}}function Qp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,r1=Math.PI*2,ts=(e,t)=>(e%t+t)%t,jp=(e,t,n)=>Math.max(t,Math.min(n,e));function EB(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function P3(e,t=!1,n=0,o=null){const r=o?k3(e,vo.retenir,o):k3(e),s=wB(r,e).map(h=>h.chemin),i=jf([r,...s],e),a=AB(r),c=q.entree+a.longueur,l=LB(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=Qp(l,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:s8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),bouchon:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(M8(d)),Gf(d),d}function ga(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function uc(e,t,n){const o=ga(e,t);return!!o&&o.trous[ts(Math.floor(n),q.cases)]===1}function M8(e){return ts(-Math.PI/2+e.roulis-e.tour,r1)/(r1/q.cases)}function w8(e){return(e.avance+q.profondeur)/q.longueur}function A8(e){return e.avance+q.profondeur-q.entree}function SB(e,t){const n=q.densite,o=BB(n),r=DB(n),s=$B(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=T3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:T3(e,l)*f});const d=TB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const PB=.7;function TB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function DB(e){return(.08+.22*e)*q.epars}function BB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function RB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||FB(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ts(i-t+r,o)-r,c=ts(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function T3(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ts(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function FB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function $B(e){return jp(Math.round(1.6-1.2*(e-.5)),0,3)}function IB(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-vo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Qp(e.allure,r-q.profondeur),i=EB(s);e.motifs.length||SB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=q.immobile-q.prevenance&&RB(e,l.c);const f=a.motif.type==="epars"?i*PB:i;if(e.sure+=jp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let x=0;x<n;x++)e.alea()<a.motif.p&&(o[x]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ts(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const x of e.ouvertes)e.heure-x.depuis>=q.immobile&&(o[x.c]=1);for(let x=g;x<=y;x++)o[ts(c+x,n)]=0;e.ouvertes=e.ouvertes.filter(x=>o[x.c]!==1);for(let x=g;x<=y;x++){const M=ts(c+x,n);e.ouvertes.some(b=>b.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function C8(e,t){const n=ga(e,t);n&&(n.givre=mB(t,n.trous,ga(e,t-1)?.trous??null,ga(e,t+1)?.trous??null))}function Gf(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(IB(e,e.suivante)),e.suivante++,C8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function qB(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),gx(t,e.avance)}function k8(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function gx(e,t){t>e.avance&&(e.avance=t,Gf(e))}function _B(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const fr=1-q.boule,OB=Math.round(kr.duree/_),UB=e=>{const t=jp(e,0,1);return t*t*(3-2*t)};function NB(e,t){const n=-Math.PI/2+t*_;e.elan={x:fr*Math.cos(n),y:fr*Math.sin(n),vx:t*fr*Math.sin(n),vy:-t*fr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function gg(e){const t=kr,n=UB((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-fr-e.y)*n}}function QB(e,t){const n=kr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<fr)return;const r=e.x/o,s=e.y/o;e.x=r*fr,e.y=s*fr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const jB=.03;function GB(e,t){const n=gg(t),o=Math.max(1,Math.round(_/kr.pas));for(let i=0;i<o;i++)QB(t,_/o);t.pas++;const r=gg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ts(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,r1)-Math.PI,s>fr-jB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=Up(e.vitesse,-i,e.roulis)}t.pas>=OB&&(e.elan=null,e.roulis=0)}function zB(e){if(e.bouchon&&e.fin!==void 0){const n=e.bouchon;return cu(n)>=0?0:cB(e.fin,Np(n,n.pas*_).s)}if(!e.elan)return fr;const t=gg(e.elan);return Math.hypot(t.x,t.y)}function VB(e){return e.elan?e.elan.w:Up(e.vitesse,e.vitesseTour,e.roulis)}function JB(e,t){t.pas++;const n=Np(t,t.pas*_);e.avance=Math.max(e.avance,dx(t).avance),Gf(e),e.vitesse=n.v;const o=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*o,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*o,e.peur-=e.peur*o,e.eclair>0&&e.eclair--,dg(e.balle,Up(n.v,e.vitesseTour,e.roulis),_,e.age),e.sortie>=0?e.sortie++:cu(t)>=ki.tenue&&(e.sortie=0)}function WB(e){if(e.sortie>=0)return;const t=e.fin-ki.frein,n=e.bouchon??f8(e.fin,Math.max(t,e.avance+q.profondeur),Qp(e.allure,t-q.profondeur));n.pas=Math.max(n.pas,Math.ceil((n.contact+ki.tenue)/_)-1),e.bouchon=n,e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,dx(n).avance),Gf(e)}const D3=Math.ceil(q.grace*q.vitesse*lo.plafond*_/q.longueur)+2;function HB(e,t){for(let n=t-1;n<=t+D3;n++)ga(e,n)?.trous.fill(0);for(let n=t-2;n<=t+D3+1;n++)C8(e,n)}function YB(e,t){const n=jp(t,-1,1);if(e.age++,e.bouchon){JB(e,e.bouchon);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?cs.arret:cs.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Qp(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,Gf(e),!e.elan&&e.avance+q.profondeur>=e.fin-ki.frein){e.bouchon=f8(e.fin,e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*r1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(dg(e.balle,r.w,_,e.age),GB(e,r)):(e.roulis+=(_B(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),dg(e.balle,Up(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=w8(e),c=Math.floor(a),l=a-c,f=M8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(uc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(HB(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!uc(e,c,d))return;const m=q.tolerance;h<m&&!uc(e,c,d-1)||h>1-m&&!uc(e,c,d+1)||l<m&&!uc(e,c-1,d)||l>1-m&&!uc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function yx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:s1(_e.fils.bleue),rouge:s1(_e.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function s1(e){return Math.round(e*re.montee/_)}const i1=s1(1)-1;function L8(e){return Math.min(i1,s1(e))}function XB(e){const t=_e.eclats,n=[];for(let o=0;o<t.n;o++)n.push(L8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function KB(e,t,n,o,r){const s=_e.bandeau,i=[],a=c=>{i.push({c,t:L8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function E8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const ZB=["tn","dl","sv"];function bx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function a1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-o8.garde*to}function xx(e){return bx(e)||a1(e)}function eR(e,t){const n=ZB.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function tR(e,t=!1){const[n,o]=t?[Bd.premierMin,Bd.premierMax]:[Bd.ecartMin,Bd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function zf(e,t,n=$e){Ii("evenement");const o=eR(t,n),r=tR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Vf="(hover: none) and (pointer: coarse)";let s2=null;function lu(){return s2===null&&(s2=typeof matchMedia=="function"&&matchMedia(Vf).matches),s2}function yg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(G0.max,Math.max(G0.min,n)):1}function S8(e){return lu()?W6*yg(e,G0.largeur):1}function nR(e,t){return lu()?W6*yg(e,G0.largeur)*yg(t,G0.hauteur):1}function oR(){return lu()?ID:$D}function rR(e){return lu()?1+2*e/ui:1}const ho=3,vx=4,u=P8();function P8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ho,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:OD,motesRejetees:[],ondes:[],braise:null,braiseTimer:RD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:o8.a*to,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:yx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return zf(e,null),e}function Gp(){u.birdX=u.width/3,u.birdY=u.height*.5}function sR(){const{width:e,height:t}=u;Object.assign(u,P8()),u.width=e,u.height=t,Gp(),u.currentSpeed=u.targetSpeed=2.4*S8(e)}function z(e,t,n){return e<t?t:e>n?n:e}function c1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function bg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function Mx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function wx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function T8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ya(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Ms(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,sn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-sn]}),s}function Jf(e,t){return Ms(e,t).map(n=>n.rect)}function D8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const B8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function V0(){return u.flightFrames/to}function R8(e){return u.flightFrames>=B8[e]*to}const l1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},hie=Math.max(...Object.values(B8),...l1.paliers.map(e=>e.a+l1.montee))*to;function iR(e){let t=1;for(const n of l1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/l1.montee);t+=(n.vitesse-t)*o}return t}const Eo=e=>e*Math.PI/180,xg=[[Eo(-60),0,Eo(60)],[0,Eo(120),Eo(240)],[Eo(90),Eo(180),Eo(270)],[0,Eo(75),Eo(165)],[0,Eo(100),Eo(195)]],aR=Math.PI*(3-Math.sqrt(5)),cR=7,B3=4;function u1(e){const t=u.fuseTurn++,n=xg[t%xg.length],o=t%cR*aR,r=R8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%B3===B3-1}}function vg(e){return e.dirs??xg[0]}function lR(e,t){const n=t-e;return Math.abs(n)<d0.seuil?t:e+n*(n<0?d0.entree:d0.sortie)}function R3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const uR=1.4;function fR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-uR*Math.max(-1,Math.min(1,n)),ouv:Math.min(R3(e%197),R3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function dR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const zp=.4;function F3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function hR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(ug-2));return Ks.premier+(Ks.plafond-Ks.premier)*t}function $3(e,t,n){const o=hR(n),r=o>=e?Ks.montee:Ks.retour;return(e+(o-e)*(r<=0?1:F3(t/r)))*(1-F3((t-Ks.tenue)/Ks.effacement))}function pR(){return u.mult!==u.traineeMult?(u.traineeDe=$3(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,$3(u.traineeDe,u.traineeAge,u.traineeMult)}const F8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),mR=F8(Ze),gR=F8(Ai);function yR(e){return e<=0?Ze:`rgb(${Ax(e).join(",")})`}function Ax(e){const t=Math.max(0,Math.min(1,e));return mR.map((n,o)=>Math.round(n+((gR[o]??n)-n)*t))}function $8(e,t){return`rgba(${Ax(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function I8(e,t){return e*(1+(Ks.encre/zp-1)*Math.max(0,Math.min(1,t)))}function bR(e=0){return[-11,.75*e]}const xR={haut:[-3,-10],bas:[-3,10]};function Vp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function vR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Wf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ue,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ue,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function MR(e){e.strokeStyle=Ue,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const q8=800,wR=1.3,AR=8,CR=46,_8=54,O8=36;function I3(e){const t=z(e,0,1);return t*t*(3-2*t)}function i2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function oe(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function kR(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ee.dur-u.bouT-ee.ondeImplo,t=I3(e/ee.vitIn),n=I3((u.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function Cx(e,t){u.bouChocs.push({an:e,t:0,f:z(t,0,1)}),u.bouChocs.length>AR&&u.bouChocs.shift()}function LR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=i2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=i2(e,i+l),h=i2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function p0(e,t,n,o,r,s,i){u.bouParts.length>=q8||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function J0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);p0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;p0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;p0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function q3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;p0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function ER(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);p0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function U8(){return ee.dur-u.bouT}function N8(){const e=U8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function kx(){const e=U8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*z(.5+.5*t,0,1)}function SR(){if(u.bouOnde>=0&&u.bouOnde<ee.ondeImplo)return;const e=N8(),t=z((u.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*wR*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=kx(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=q8)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function PR(){const e=u.currentSpeed*u.slowMul,t=kx();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function Lx(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:_8})}}function TR(){return u.bouTroph.filter(e=>!e.lache)}function Ex(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=_8}}function DR(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function BR(){const e=kR();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(ER(),SR()),PR(),DR();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<CR);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ee.ondeImplo+ee.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>O8&&(u.bouPop=-1)}function RR(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const FR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Al=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function di(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Sx=e=>Math.max(0,Math.min(1,e)),f1=(e,t)=>(e%t+t)%t,d1=[228,233,246],$R=[174,185,224],IR=[185,166,204],ls=375,qR=[.05,.15],Mg={retard:30,duree:300},Ra={alea:zo(Dt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function _R(e){return di((e-.3)/.6)}function Hf(){return Ra.presence*Dt.charge}function OR(e,t){return e<0?0:e<t.monte?di((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function mh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*OR(e.age-o.d,o));return n}function Jp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function _3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Jp(e)}function UR(e,t){const n=ls*.27,o=ls*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const x=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(x)*M,p+=Math.cos(x)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const b=e()<.5?-1:1,w=(l?25:45)+e()*(l?40:110);s(h,p,m+b*(.45+e()*.6),l+1,w,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function NR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ls*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=UR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Dt.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Jp(s)}function QR(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ls*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Jp(o)}function jR(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Dt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Jp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ls*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function GR(e,t,n,o=!1){const r=Ra;r.presence=_R(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Mg.retard+Mg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=oe(),c=i(),l=i(),f=i();if(!o&&c<Dt.lointains/3600*s){const d=QR(i,t,n);r.eclairs.push(a?_3(d):d)}if(!o&&r.calme>Dt.ecart&&l<Dt.eclairs/3600*s*s*1.6){const d=NR(i,t,f<Dt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(_3(d));else{r.eclairs.push(d);const h=Math.round(Dt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(jR(i,d,t))}}}function zR(){let e=0;for(const t of Ra.traits){const n=(t-Mg.retard)/60;n>0&&(e+=.6*di(n/.8)*(1-di((n-1.5)/3.5)))}return Dt.pluie*(.8*Ra.presence+Math.min(1,e))}function VR(){return Ra.eclairs.length>0}function JR(e,t){const n=[];if(e<=0)return n;for(const o of Ra.eclairs){const r=mh(o)*Dt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*di(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function WR(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Px=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function HR(e){return 1-Px.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const qc=3;function YR(e,t,n){const o=zo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ls/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Sx(d-p),y=m*m*(3-2*m),x=g*g*(3-2*g),M=f1(h,r),b=f1(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*x}}function a2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([YR(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Sx((l/i-.5)*2.4+.5)}}function XR(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ls*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=di(a)*Math.min(1,.45+.75*r),l=1-di((i-o)/120),f=di(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function KR(e){return{corps:a2(e.graine,e.periode,260,5),detail:a2(e.graine+7,e.periode,70,4),bord:a2(e.graine+13,e.periode,340,3)}}let $d=null,O3=!1;function ZR(){if($d||O3)return $d;const e=[];for(const t of Px){const n=Math.ceil(ls*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/qc),r=Math.ceil(n/qc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return O3=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=KR(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=XR(t,f,h*qc,d*qc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return $d=e,$d}let fc=null;function Q8(e,t){if(fc&&fc.W===e&&fc.H===t)return fc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/qc),a.height=Math.ceil(t/qc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(fc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},fc)}function j8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function G8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let U3=[];function eF(e,t,n){const o=Al(n),r=U3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),V8(i,t.width,t.height,n),U3[e]={cle:o,toile:s},s):null}let N3=null,Au=null,Id=0;const tF=.5/255;function wg(e,t,n,o,r,s){if(!o.length)return;const i=Q8(t,n);if(i){if(N3!==o){N3=o,Au=null,Id=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?IR:$R;Id=Math.min(1,Id+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),x=g*(h?.5:.8);Au=j8(Au,{x0:f-g,y0:y-x,x1:f+g,y1:y+x}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,Al(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Au&&Id*s>=tF&&G8(e,i.c,t,n,Au,s)}}function nF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),z8(e,t,n,o,r,s,i,a)}function z8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-f1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function V8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Al(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function oF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=ZR(),l=Q8(t,n);if(!c||!l)return;const f=n/ls,d=-(1-Ra.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:x,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=x*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+d*.6,k=y.r*f;h=j8(h,{x0:M-k,y0:A-k,x1:M+k,y1:A+k});const E=p.createRadialGradient(M,A,0,M,A,k);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,A-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Px.forEach((y,x)=>{const M=c[x],b=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=eF(x,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-f1(w,b);E<t;E+=b)e.drawImage(A,E,d,b,M.haut*f);e.restore()}if(!h)return;x>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,z8(g,t,n,M.sombre,b,M.haut*f,w,d),g.globalAlpha=1),nF(l.bx,t,n,M.clair,b,M.haut*f,w,d);const k=l.bx;k.globalCompositeOperation="source-in",k.drawImage(l.a,0,0),V8(k,l.b.width,l.b.height,d1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&G8(e,l.d,t,n,h)}function rF(e){const t=mh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*mh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*mh(e,n=>!!n.premier)+3*t),avance:e.age<0?Sx((e.age+5)/5):1}}const J8=[[9,.05],[4,.13],[1.5,.9]];function W8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of J8)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Al(r,0)),d.addColorStop(1,Al(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let x=g*m;x<=Math.min(h.length-1,(g+1)*m);x++){const[M,b]=h[x];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let Q3=new WeakMap;function j3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=J8[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),W8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function H8(e,t,n,o,r,s,i){const a=Math.min(1,Dt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=rF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?FR(d1,r,.25):d1;if(e.save(),e.translate(f.x-(s-f.defile0)*qR[o],0),e.scale(n,n),d.avance<1||!(l>0)){const x=m.y0+(m.y1-m.y0)*d.avance;W8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,x)}else{const x=l*n,M=`${Al(y)}|${x}|${g}`;let b=Q3.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:j3(m,m.brins.filter(A=>A.niveau===0),y,g,x),branches:j3(m,m.brins.filter(A=>A.niveau!==0),y,g,x)},Q3.set(f,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,k]of[[b.branches,p],[b.tronc,h]])!A||k<.01||(e.globalAlpha=k,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const h1={actif:!1};function Y8(){return h1.actif&&u.lives<=1}const Cu=.17,c2=.43,Bs=.83,m0=e=>Math.max(0,Math.min(1,e)),yt=e=>{const t=m0(e);return t*t*(3-2*t)},G3=e=>{const t=m0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function sF(e){const t=yt(e/Cu),n=m0((e-Cu)/(Bs-Cu)),o=.8*yt((e-Cu)/(c2-Cu))+.2*yt((e-Bs)/((1-Bs)*.7)),r=1-yt((e-Bs)/((1-Bs)*.6)),s=m0((e-c2)/(Bs-c2)),i=m0((e-Bs)/(1-Bs)),c=-.3*t*(1-G3(n*3))+3*Math.PI*G3(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Tx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,x)=>[r(m,y),r(g,x)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function iF(e,t,n,o,r,s){if(r<=0||r>=1||oe())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*yt(r);e.save(),e.strokeStyle=Ze,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=ur,Bo=26,zt=Bo,Kr=G.detache+G.elan,_c=G.hisse+G.coups*G.coup,Li=_c+G.pose,X8=Li+G.formation,Ko=X8+G.tient,K8=Ko+G.retrait,tl=K8,ea=tl+G.fane,Zs={mue:Li,mueFin:X8,lache:Ko,retraitFin:K8,vol:Ko+G.reprise,feuille:ea,fin:ea+G.feuille},aF=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),xe=(e,t)=>e[t];function cF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function Z8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-yt((n-.5)/.5),u:n}}const lF=e=>yt((e-Li)/G.efface);function uF(e){return e<Ko||e>=Zs.vol?0:-3*Math.sin(Math.PI*(e-Ko)/G.reprise)}function z3(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(zt),qy:new Float32Array(zt),qxAvant:new Float32Array(zt),qyAvant:new Float32Array(zt),nee:!1,chute:null,glisse:0}}function eC(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function fF(e,t,n,o){const{poids:r,bas0:s,haut:i}=eC(e.e,o),a=r/G.raideur,c=k=>{const E=aF[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=_c){const k=t>=tl?i+G.descend*yt((t-tl)/G.fane):i;return{x:n/3,y:k,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=k=>k>0&&k<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let x,M,b,w=0,A=0;if(f<.2)w=yt(f/.2),x=m+g*w,M=d.x,b=G.raideur*.85;else if(f<.74){const k=(f-.2)/.54;A=Math.sin(Math.PI*k),w=1-yt(k/.3);const E=yt(k);x=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=G.raideur*1.5}else x=y+(h.y+p(l+1)-y)*yt((f-.74)/.26),M=h.x,b=G.raideur*.8;return{x:M,y:x-r/b,k:b,ecrase:w,effort:A}}function dF(e,t,n,o){const{L:r,poids:s}=eC(e.e,n),i=t>=G.accroche&&t<Ko;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Li){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,x=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=x*m,f+=x*g,e.tension=x,e.bvx=(e.bvx-x*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(x*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function hF(e,t){return e<G.arret?t*yt((e-Kr)/(G.arret-Kr)):e<Ko?t-7:Math.max(.01,(t-7)*(1-yt((e-Ko)/G.retrait)))}function pF(e,t,n,o,r,s){if(t<G.accroche||t>=Ko)return null;if(t<Li){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*yt((t-Li)/G.formation)]}function mF(e,t,n,o,r,s){if(t<Kr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=hF(t,f)/(zt-1),h=pF(e,t,n,o,r,s);for(let p=1;p<zt;p++){const m=(xe(i,p)-xe(c,p))*.985,g=(xe(a,p)-xe(l,p))*.985;c[p]=xe(i,p),l[p]=xe(a,p),i[p]=xe(i,p)+m,a[p]=xe(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=zt-7;g<zt;g++){const y=(g-(zt-8))/7;i[g]=xe(i,g)+z((p-xe(i,g))*.05,-3,3)*y,a[g]=xe(a,g)+z((m-xe(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[zt-1]=h[0],a[zt-1]=h[1];else for(let p=1;p<zt-1;p++)i[p]=xe(i,p)+(xe(i,p-1)+xe(i,p+1)-2*xe(i,p))*.3,a[p]=xe(a,p)+(xe(a,p-1)+xe(a,p+1)-2*xe(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<zt-1;m++){const g=xe(i,m+1)-xe(i,m),y=xe(a,m+1)-xe(a,m),x=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===zt-1&&h?0:1,w=M+b;if(!w)continue;const A=(x-d)/x/w;i[m]=xe(i,m)+g*A*M,a[m]=xe(a,m)+y*A*M,i[m+1]=xe(i,m+1)-g*A*b,a[m+1]=xe(a,m+1)-y*A*b}if(!(t<Ko))for(let p=1;p<zt;p++){const m=xe(i,p)-xe(i,p-1),g=xe(a,p)-xe(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=xe(i,p-1)+m/y*d,a[p]=xe(a,p-1)+g/y*d)}}function V3(e,t,n){const o=z((t-Kr)/(G.arret-Kr),0,1),r=n-G.tenue*e.e;return cF([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function tC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=xe(e.qx,zt-1),e.by=xe(e.qy,zt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Kr){const g=yt((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=V3(e,o,n),[x,M]=V3(e,o-1,n);e.vx=g-x,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+G.gonfle);e.largeur=b+(G.largeur-b)*yt((o-Kr)/(G.arret-Kr))}else if(o<ea){const g=fF(e,o,t,n);r=g.ecrase,s=g.effort,dF(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=Z8(o-ea,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<Ko,l=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=yt((o-tl)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=tl&&o<ea&&(e.largeur=G.largeur*(1-.12*f));const d=z((o-G.hisse)/(_c-G.hisse),0,1)*G.coute;if(o<tl?e.terni=d:o<ea?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ea){const g=-Math.atan2(xe(e.qx,4)-xe(e.qx,0),Math.max(1,xe(e.qy,4)-xe(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=_c?yt((o-_c)/(Li-_c)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;mF(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Kr&&e.y>=G.largeur*.75&&(e.relais=o)}function gF(e,t,n){return e.t<Li?[e.vuX,e.vuY]:[t/3,n/2+uF(e.t)]}const pt=ur;function Ag(e,t,n){return Math.max(t,Math.min(n,e))}function Cg(e){const t=Ag(e,0,1);return t*t*(3-2*t)}function J3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const yF=pt.dessous-pt.detache-pt.elan;function l2(e,t,n,o){const r=Ag((e-pt.elan)/yF,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=J3(i,a,c,l,s),[h,p]=J3(i,a,c,l,Math.max(0,s-.03)),m=Ag(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*Cg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function bF(e,t,n,o){if(e<pt.elan){const m=Cg(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return l2(e,t,n,o);const s=l2(r,t,n,o),i=l2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,l=Math.min(e,c)-r,f=Cg(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=Z8(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function xF(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function vF(e,t){if(oe())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=z3(u.width-30,-20,pt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=z3(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Ec=null;function MF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function nC(e){return e.dernier?bF(e.age,e.cx,e.cy,e.porte):xF(e)}function oC(){const e=u.sauveur,t=e?nC(e):null;if(!e||!t){Ec?.remove(),Ec=null;return}Ec??=MF(),Ec.style.height=`${e.bas}px`;const n=Ec.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function wF(){const e=u.sauveur;e&&(e.age++,nC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||tC(t,u.width,u.height),t.t>Zs.feuille&&(t.glisse+=t1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=Zs.fin&&(u.porteur=null)),(Ec||u.sauveur)&&oC()}function AF(){u.sauveur=null,u.porteur=null,oC()}const W0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],W3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function CF(e){let t=W3[0]?.parts??{};for(const n of W3)e>=n.a&&(t=n.parts);return t}function kF(e,t){const n=W0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of W0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function H3(e,t){const n=W0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of W0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const u2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",Y3=e=>e==="porte"||e==="serie";function Wp(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function rC(e){return Math.max(0,e-St)/2}function LF(e,t){return Math.max(0,e)*ui*ix.allure+rC(t)}function EF(e,t){return Math.max(0,e-rC(t))/(ui*ix.allure)}function SF(e){return e==="haut"?"bas":"haut"}function kg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function PF(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<et.apres||n)return!1;u.dernierFendu=!0;const o=$e()<.5?"haut":"bas",r=t===1?Xn(et.distMin,et.distMax):Xn(et.foncerMin,et.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function TF(e,t){if(e.x-t.dist<=u.birdX+St+et.gardeFonce)return!1;const n=e.x-t.dist-et.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function DF(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-et.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=EF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*St-c*Wp())}return r}function X3(e,t){return t.sens===-1&&!TF(e,t)&&(t.sens=1,t.dist=Xn(et.distMin,et.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,DF(e,t)),t.dist>=et.reculMin)}function BF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-kg(t.t/et.recul))*t.dist}function K3(e){return e.x>u.birdX+St+et.garde}function Z3(){return!u.injecting&&u.tnPhase==="none"}function RF(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<et.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:et.eclatVie})}}function FF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=SF(t.cote),t.etat="fini",RF(e,t.cote)}function $F(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?et.declicFonce:et.declic;if(t.x+o/2>u.width*r)continue;Z3()&&K3(t)&&X3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<et.presage)continue;Z3()&&K3(t)&&X3(t,n)?FF(t,n,e):n.etat="fini"}else{const o=kg(n.t/et.recul);n.t=Math.min(et.recul,n.t+u.slowMul),t.x+=(kg(n.t/et.recul)-o)*n.dist*(n.sens??1),n.t>=et.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const Lg=["dot","square","diamond","bar"];function sC(e,t){const n=Lg[$e()*Lg.length|0];if(n==="bar"){const o=Xn(22,50),r=Xn(8,16);return $e()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function IF(e=!1){const t=8+Math.min(8,u.progress*.015)+$e()*12,n=22,o=sC(n+$e()*(u.height-2*n),t);OF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function qF(e,t){const{width:n,height:o}=u,r=Wp();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-St)continue;const y=BF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+St))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-St))/r:0,l=a-Math.max(ix.reaction,c),f=s?s.cy??o/2:u.birdY,d=LF(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function Eg(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function iC(e){return!e.dead&&!e.bouncy&&Lg.includes(e.t)}function _F(e,t,n){const o=lg.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function OF(e,t){const[n,o,r,s]=ya(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!_F(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-St,g+y/2+i+St])}const c=V0()<fg.jusqua?UF():[];if(!a.length&&!c.length)return;const l=u.height,f=fg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=Eg(d,t,l-t,[...a,...h])??Eg(d,t,l-t,a);p!==null&&(e.y=p)}function UF(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<fg.voisins;t--){const n=u.obs[t];!n||!iC(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function Sg(e,t){const[n,o]=qF(e,t),r=$e(),s=u.width,i=u.obs.filter(l=>{if(!iC(l))return!1;const[f,,d]=ya(l);return d>s-lg.garde&&f<s+ye+lg.garde}),a=i.map(l=>{const[,f,,d]=ya(l);return[f-e-St,d+e+St]}),c=Eg(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=ya(l);if(d<=c-e-St||f>=c+e+St)continue;const h=c-e-St-d,p=c+e+St-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function NF(e=null){const t=z(u.currentGap+($e()-.5)*20,60,180),o=Sg(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=PF(r,e);return u.obs.push(r),s}function QF(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=Xn(50,100),m=h/2+20,g=f===null?Sg(h/2,m+o):z(f+($e()<.5?-1:1)*Xn(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=JD,u.serieCD=WD;return}let r=130-Math.min(70,u.progress*.05)-$e()*55;r=z(r,40,130);const i=r/2+20,a=Sg(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const aC=2;function cC(){const e=z(lC(40),50,110),t=Math.max(40,e-60);return Xn(t,e)}function lC(e){return(u.width-(u.birdX+e))/Wp()-aC}function e5(e,t){return Math.max(1,Math.min(Xn(45,90),uC(e,t)))}function uC(e,t){const n=Wp()+Math.max(0,-t);return(e-(u.birdX+40))/n-aC}function fC(e){const t=Math.max(1,uC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function dC(e,t){const n=e+$e()*(u.height-2*e);return t?t.hauteur(n,e):n}function gh(e="simple",t){const{dirs:o}=u1("bomb");u.obs.push({t:"bomb",x:u.width,y:dC(22,t),life:0,fuse:t?t.meche():cC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function yh(e="simple",t){const{dirs:o}=u1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:dC(30,t),life:0,fuse:t?t.meche():cC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function t5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+$e()*(u.height-44),s:e?v3*rn.taille:v3,...e?{rare:!0,battu:0}:{}})}function jF(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const f2=.02,GF=.03*rn.part;function zF(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=V0()+HD),V0()<u.coeurApres}function VF(){Ii("decor");const e=$e(),t=zF();if(e<f2)return u.lives<ho&&!t?t5():u.lives===ho&&e<GF&&R8("coeurRare")?t5(!0):r5(o5(e/f2));r5(o5(hC(e,f2,1)))}function hC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const n5=3;function o5(e){const t=CF(V0()),n=H3(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return u2(n)&&u.mursDus.length<n5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=Y3(n)&&!r(n)?n:null,l}const s=l=>u2(l)&&u.couloirCD>0||Y3(l)&&u.porteCD>0||r(l);if(!s(n))return n;u2(n)?u.mursDus.length<n5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of W0)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=kF(n,t);return H3(hC(e,a,c),i)}function r5(e){switch(e){case"flottant":case"retour":return IF(e==="retour");case"porte":case"serie":return QF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=NF(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return gh("simple");case"gigogne":return gh("gigogne");case"muette":return gh("muette");case"carree":return yh("simple");case"carreeGigogne":return yh("gigogne");case"carreeMuette":return yh("muette")}}function JF(e){const{tn:t}=u;if(!t)return;Ii("afflux");const n=26,o=n+$e()*(u.height-2*n),r=sC(o,e*Xn(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=($e()<.5?-1:1)*Xn(.42,.84),c=Math.atan2(i,s)+a,l=Xn(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function Pg(e){return e.trem!==void 0}function Dx(e,t=Br){const n=Pg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function pC(e,t=Br){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function bh(e,t=Ba,n=Br){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ze.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function mC(e,t=Br,n=Ba){for(const o of Dx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const WF=Math.max(Br.terniT,br.terniT);function HF(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<WF&&t.terni++}const YF=[1,1.5,2];let Hp=1;function pie(){return Hp}function mie(e){YF.includes(e)&&(Hp=e)}function gC(e){return e*Hp}function XF(e){return e/Math.sqrt(Hp)}let yC=Ne.echos;function KF(){return yC}function gie(e){yC=e}const ZF={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Tg={...ZF};function bC(){return Tg}function yie(e){Tg={...Tg,...e}}function Fe(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const xC=4,nl=512,io=96,vC=1.5,s5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],e$=7,t$=9.4,MC=.9,wC=1.6,i5=Math.PI*2,Yp=eB;function n$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function o$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const r$=1+Yp.irregulier*(MC+wC),a5=new Map;function s$(e){let t=a5.get(e);if(t)return t;t=new Float32Array(nl*io);const n=s5.map(([s,i],a)=>({m:s,a:i,p:Fe(7,e,a,0)*i5,w:(Fe(7,e,a,1)-.5)*t$})),o=s5.reduce((s,[,i])=>s+i,0),r=Array.from({length:e$},(s,i)=>({th:Fe(7,e,10+i,0)*i5,l:.12+Fe(7,e,10+i,1)*.25,u0:Fe(7,e,10+i,2),ul:.25+Fe(7,e,10+i,3)*.4}));for(let s=0;s<nl;s++){const i=o$(s/nl*4);for(let a=0;a<io;a++){const c=a/(io-1)*vC;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*io+a]=1+Yp.irregulier*(MC*l/o+wC*f)}}return a5.set(e,t),t}function i$(e,t,n,o){const r=s$(e),s=n$(t,n)/4*nl,i=Math.min(io-1.001,Math.max(0,o/vC*(io-1))),a=Math.floor(s)%nl,c=(a+1)%nl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*io+l]+(r[c*io+l]-r[a*io+l])*f,p=r[a*io+l+1]+(r[c*io+l+1]-r[a*io+l+1])*f;return h+(p-h)*d}function a$(e,t,n,o){return Math.min(1,AC(e,t,n,o))**(1/Yp.lent)}function AC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(i$(o,e,t,r/n)*n)}function c$(e,t){return Math.min(1,Math.max(0,e)/(r$*t))**(1/Yp.lent)}const l$=32,H0=4,Je=Math.round(Ne.de/_),u$=Math.round(Ne.fin/_)-Je,ei=(()=>{const e=Ne.accelere,t=Math.max(_,e.fin-Je*_),n=u$*_,o=Math.LN2/e.doublement,r=c=>Ne.elan.part*-Math.expm1(-c/Ne.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*_);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function CC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ei.length-1;for(;o-n>1;){const i=n+o>>1;ei[i]<=t?n=i:o=i}const r=ei[n],s=ei[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function f$(e){const t=e-Je;if(t<=0)return 0;const n=ei.length-1;if(t>=n)return 1;const o=Math.floor(t);return ei[o]+(ei[o+1]-ei[o])*(t-o)}function kC(e){return Je+Math.round(CC(e))}function d$(e){return Je+Math.floor(CC(e)-1e-6)}function xr(){return kC(1)}const LC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function EC(e){return Ne.pas*e/375}function SC(e,t,n,o,r){const s=e>0&&e<n?(Fe(H0,e,t,0)-.5)*Ne.bouge*r:0,i=t>0&&t<o?(Fe(H0,e,t,1)-.5)*Ne.bouge*r:0;return[e*r+s,t*r+i]}function h$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const ku=new Map;function Bx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=ku.get(o);if(r!==void 0)return r;let s=h$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,AC(l-n.x,f-n.y,s,xC))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return ku.size>=4&&ku.delete(ku.keys().next().value),ku.set(o,s),s}function c5(e,t,n){const o=Math.min(1,e/Ne.elan.part),r=Ne.proche*e+(1-Ne.proche)*o*Fe(H0,t,n,2);return kC(r)}function Rx(e){return At.point.coeur*e/re.ecranRef}function l5(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,x=Math.hypot(g,y),M=x>a?(x-a)/x:0;return a$(g*M,y*M,i,xC)}function*PC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ne.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=l5(e,t,l,f,c,n,o,r);if(d>=Ne.morceaux){const h=c5(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,c5(l5(e,t,h,p,1,n,o,r),h,p),1)}}}function p$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Lu=new Map,m$=4;function g$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Lu.get(o);if(r)return r;const s=EC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Bx(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=SC(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);p$(PC({ny:a,sx:l,sy:f},i,n,c,Rx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Lu.size>=m$&&Lu.delete(Lu.keys().next().value),Lu.set(o,h),h}function y$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function b$(e,t,n,o,r,s=!1){const i=g$(n,o,r),a=y$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*x$(e,t,n,o,r,s=2e3){const i=EC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let P=0;P<=c;P++){const[T,S]=SC(L,P,a,c,i);f[L*(c+1)+P]=T,d[L*(c+1)+P]=S}}const p=Je,m=xr()-p,g=Bx(e,t,n),y=new Int32Array(l),x=new Uint8Array(l);yield*PC({ny:c,sx:f,sy:d},a,n,g,Rx(t),(L,P,T,S)=>{y[L*c+P]=T,x[L*c+P]=S},Math.max(1,Math.floor(s/(Ne.bloc*c))));const M=new Uint8Array(l),b=Math.min(1,r);let w=p;for(let L=0;L<l;L++){L&&L%s===0&&(yield);const P=Math.floor(L/c),T=L-P*c,S=P*(c+1)+T,R=(P+1)*(c+1)+T,B=(f[S]+f[R]+f[R+1]+f[S+1])/4;(d[S]+d[R]+d[R+1]+d[S+1])/4;const $=y[L];if(x[L]){const I=x[L]===1?b*Ne.envolFin:b;M[L]=Fe(H0,P,T,3)<I?1:0}T===c-1&&Math.abs(B-e/2)<l$+i&&(w=Math.max(w,$))}const A=new Int32Array(m+2);for(let L=0;L<l;L++)A[y[L]-p+1]++;for(let L=1;L<A.length;L++)A[L]+=A[L-1];const k=A.slice(0,m+1),E=new Uint32Array(l);for(let L=0;L<l;L++)E[k[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:x,ordre:E,debut:A,basFini:w}}function TC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function v$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function M$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Je+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function w$(e,t){const n=Math.floor(t/e.ny);return Math.floor(Fe(H0,n,t-n*e.ny,4)*4294967296)}function A$(e){if(e<Je)return 0;const t=Math.max(Ne.lisere.min/_,Ne.lisere.part*(xr()-Je));return LC((e-Je)/t)}function DC(e){return e<Je?0:LC((e-Je)/(Ne.zephyr/_))}function C$(e,t){return t>=e.basFini}function k$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;TC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const ol=(e,t,n)=>Math.max(t,Math.min(n,e)),Eu=(e,t,n)=>e+(t-e)*n,p1=e=>{const t=ol(e,0,1);return t*t*(3-2*t)},ws=Math.round(re.montee/_),BC=Math.round((re.montee+re.effondrement)/_);function L$(e){const t=1-re.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(re.accel*o)-1)/(Math.exp(re.accel)-1)}const u5=(()=>{const t=1-(1-(1-re.douceur))/2;return re.accel/(Math.expm1(re.accel)*t)})(),E$=Math.round(Ne.de/_)*_/re.montee,RC=1.3;function FC(e,t){const o=RC*(1-t)/((1-E$)*re.montee)*Fa/Math.max(1e-6,e);return ol((o-u5)/(1-u5),0,1)}function $C(e,t){return t*e+(1-t)*L$(e)}function S$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;$C(s,t)<e?n=s:o=s}return(n+o)/2}const Fa=re.effondrement+re.entree;function P$(){const e=re.seuil,t=re.ecranRef,n=Yf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/re.rMontee),r=Math.log(e.r*n/re.rMontee)/o,s=re.montee+Fa,i=FC(o,At.point.coeur/re.rMontee),a=Math.min(re.montee+S$(r,i)*Fa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const Lt=P$(),Lr=Math.round((re.montee+Fa)/_)+Lt.ajout;function vt(e){const t=e*_;if(t<=Lt.a)return e;const n=t-Lt.a;if(n>=Lt.horloge)return e-Lt.ajout;const o=Lt.duree/Lt.horloge,r=Math.PI*n/Lt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Lt.a+Lt.duree*i/Math.PI)/_}const dc={milieu:Lt.milieu,b:Lt.a+Lt.duree};function T$(e){const t=vt(e)*_-Lt.a;return t>0&&t<Lt.duree?Math.sin(Math.PI*t/Lt.duree)**2:0}const Za=Math.round((Lt.a+Lt.horloge/2)/_);function IC(e){const t=vt(e)*_;return 1-p1((t-(Lt.milieu-re.seuil.eteint))/re.seuil.eteint)}const Dg=Math.round(Ne.de/_);function qC(e){return p1((vt(e)*_-re.montee)/Fa)}function D$(e){const t=vt(e)*_;if(t<re.montee)return{phase:"montee",part:Math.max(0,t/re.montee)};const n=t-re.montee;if(n<re.effondrement)return{phase:"effondrement",part:n/re.effondrement};const o=n-re.effondrement;return o<re.entree?{phase:"entree",part:o/re.entree}:{phase:"tube",part:0}}function Zo(e){const t=vt(e)*_;return{montee:ol(t/re.montee,0,1),effondrement:ol((t-re.montee)/re.effondrement,0,1),entree:ol((t-re.montee-re.effondrement)/re.entree,0,1)}}function Yf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function B$(e,t,n){const o=Zo(e).montee,r=t.h/re.ecranRef,s=re.rMontee*r,i=Yf(t,n),a=Zo(Dg).montee;let c=e>=Dg?Eu(At.point.coeur*r,s,((o-a)/(1-a))**RC):0;const l=ol((vt(e)*_-re.montee)/Fa,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*$C(l,FC(g,At.point.coeur/re.rMontee)))}const f=p1(f$(e))**2,d=Eu(t.x+t.w*re.x,t.x+t.w/2,f),h=Eu(t.y+t.h*re.y,t.y+t.h/2,f),p=xr()*_,m=p1((vt(e)*_-p)/Math.max(_,re.montee+Fa-p));return{x:Eu(d,n.x,m),y:Eu(h,n.y,m),r:c}}const Bg=_e.cadre,R$=(e,t,n)=>Math.max(t,Math.min(n,e)),qd=(e,t,n)=>e+(t-e)*n,rl=Je,_C=Lr-Math.round(Bg.avance/_),OC=Lr-1,F$=1.5;function $$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=R$(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:qd(d,p,y/g),y0:qd(h,m,y/g),x1:qd(d,p,(y+1)/g),y1:qd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,x=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(x),y1:h+a*Math.sin(x),arc:{cx:d,cy:h,r:a,a0:y,a1:x}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function I$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function q$(e,t,n,o){return e.map((r,s)=>{const i=I$(r);return{...r,tb:Math.min(OC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Fe(5,s,0,1)<Math.min(1,Bg.envol*gC(Bg.densite))}})}function _$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(OC,Math.max(i.tb,n))}})}function O$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Oi=(e,t,n)=>Math.max(t,Math.min(n,e)),U$=(e,t,n)=>e+(t-e)*n,Ht=e=>{const t=Oi(e,0,1);return t*t*(3-2*t)};function N$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const Q$=N$(.2,.7,.3,1),hi=Me.monts,Un=Me.zephyr,Rg=hi.traversee+hi.descente,Fx=[0,1,2,3].map(e=>hi.debut+e*hi.ecart),Fg=Un.naissanceDebut,$g=Fg+Un.naissanceDuree,Ig=$g+Un.voyage,UC=Ig+Un.deroule,uu=UC+Un.plane,j$=Me.ciel.debut+Me.ciel.duree,dr=Math.max(Fx[3]+Rg+hi.sechage,Me.bandeau.debut+Me.bandeau.echelon+Me.bandeau.fondu,Me.cadre.debut+Me.cadre.fondu,uu+.3,j$+Me.page.lavage+Me.page.retardVrai),G$=Oi(Me.reserve.extinction,uu,dr-.3),NC={main:uu},z$=Math.round(dr*60);function m1(e,t){const n=Me.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Oi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Ht(i);return{y:r+(s-r)*a,e:a}}function V$(e,t){const n=Me.ciel;let o=n.debut,r=n.debut+n.duree;if(m1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;m1(i,t).y<e?o=i:r=i}return r}function $x(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const g1=Math.PI*2,J$=g1*$x(5,1,2,3),W$=g1*$x(5,4,5,6);function H$(e,t){return Me.ciel.ondulation*t*(1/3*Math.sin(g1*e/(60*t)+J$)+2/3*Math.sin(g1*e/(220*t)+W$))}function QC(e){return Ht((e-Me.ciel.debut)/Me.ciel.duree)}function jC(e){return 1-QC(e)}function Y$(e,t,n,o,r){const s=Fx[e];if(t<s)return null;const i=(t-s-Rg)/hi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Oi((t-s)/Rg,0,1),l=a*hi.traversee/hi.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Ht(i),seche:!0}}function X$(e,t){return Oi((t-Fx[e])/.5,0,1)}function K$(e,t,n,o){const r=V$(t,n)+(o?Me.page.retardVrai:0);return Oi((e-r)/Me.page.lavage,0,1)}function qg(e){return 1-Ht((e-.15)/.4)}const Z$=10.5;function eI(e){if(e>=dr)return null;const t=G$,n=1-Ht((e-t)/(.6*(dr-t))),o=1-Ht((e-(t+.3*(dr-t)))/(.7*(dr-t))),r=Me.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function tI(e,t,n,o,r=1){if(e<Fg)return null;const s=Un.naissanceRayon/Z$,i=eI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Un.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),x=Math.hypot(g,y)||1;return[g/x,y/x]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<$g){const p=Ht((e-Fg)/Un.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Ht(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Un.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Ig){const p=Ht((e-$g)/Un.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:U$(s,1,p),peur:Un.peur*(1-p),regard:f(g,y)}}if(e<UC){const p=(e-Ig)/Un.deroule,m=Ht(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Un.souffle*r*Math.sin(Math.PI*Oi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<uu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function nI(e,t,n){const o=Ht((e-.6)/.4);if(o<=0)return null;const r=1-Ht((e-(dr-.3))/.3),s=Me.reserve,i=e<uu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=dr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function oI(e,t,n,o=!1){const r=Me.bandeau;return o?n>=r.debut?1:0:Q$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function GC(e,t=!1){const n=Me.cadre;return t?e>=n.debut?1:0:Ht((e-n.debut)/n.fondu)}function rI(e){return Oi((e-uu)/Me.stick,0,1)}function sI(e){return e<Me.rampe?0:Ht((e-Me.rampe)/(dr-Me.rampe))}function iI(e){return 1-Ht((e-(dr-Me.pluie))/Me.pluie)}function Ui(e=u){return e.gcPhase!=="none"}function ca(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function aI(e=u){return e.gcPhase==="montee"&&e.gcT>=Dg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Er(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function As(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function _g(e=u){return e.gcPhase==="retour"&&As(e)>=NC.main}const d2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Y0(e){const t=Zo(e),n=qe.zephyr,o=Math.max(d2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,d2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*d2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function cI(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return sI(As(e));case"effondrement":return 1-Zo(e.gcT).effondrement;default:return 0}}function us(e=u){return e.gcPhase==="retour"?QC(As(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-qC(e.gcT)}function lI(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=rl+_e.relais;case"retour":return GC(As(e),t)<1;default:return!0}}function Cl(e,t=u){return ca(t)||Ui(t)&&t.gcPremier.coupe[e]}function uI(e,t=u){const n=t.gcPremier.depart[e];if(!Ui(t)||n<0)return null;const o=(t.gcT-n)*_/_e.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function kl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ue.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Xp(){return Math.min(u.width,u.height)}function Wt(){return Xp()*an.coeur/ax}function fI(){return Xp()*.174}function Ix(){return Xp()*an.portee/ax}function f5(){return Xp()*an.rupture/ax}function dI(){return u.currentSpeed*(an.vit/2.4)}function Ll(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=z((e-t.x)/fI(),0,1);return n+(1-n)*o}function fs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function hI(e,t,n){T8(e,t,n)}function zC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Og(e,t){const n=e.w??ye,o=Jf(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(zC(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ds(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function d5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Ll(e.x),y=(l-(e.pvy??l))/m;const x=7;g=Math.max(-x,Math.min(x,g)),y=Math.max(-x,Math.min(x,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),ds(b)}function pI(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(d5(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(d5(e,n,(c+l)/2,e.w??ye,l-c,-1))}function Kp(){const{braise:e}=u;e&&(br.tremble>0?e.trem=0:VC())}function VC(){const{braise:e}=u;if(!e)return;const t=br,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(ds({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(ds({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}mC(e,t,Ai),u.braise=null}function mI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ds({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function ec(){const{relic:e}=u;e&&(Br.tremble>0?e.trem=0:JC())}function JC(){const{relic:e}=u;if(!e)return;const t=Br,n=e.s*.6-_p/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(ds({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(ds({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}mC(e),u.relic=null}function gI(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!xx(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,ec(),Kp())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/fh),s=e+Wt()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=an.fond*r*u.slowMul;u.birdX=Math.min(e-Te,u.birdX+a/l*f),u.birdY=z(u.birdY+c/l*f,sn+Te,t-sn-Te);const d=Math.min(1,u.tnWarn/fh);u.tnScroll=1-(1-x3)*(1-(1-d)*(1-d)),u.tnWarn>=fh&&(u.tn={x:e+Wt()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=dI()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=z(o,-.5,an.chase)*u.slowMul,n.y=z(n.y,Wt(),t-Wt()),n.ring+=.05*u.slowMul,n.x<-Wt()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/DD)),u.tnScroll=1-(1-x3)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",zf(u,"tn"))}function yI(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Ix()),c=Math.max(0,an.force-an.fond),l=(an.fond+c*Math.pow(a,an.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=z(u.birdX,Te,n-Te),u.birdY=z(u.birdY,sn+Te,o-sn-Te),i<Wt()?u.invulnTimer>0||h1.actif?(u.birdX=z(u.birdX-r/i*(Wt()+6),Te,n-Te),u.birdY=z(u.birdY-s/i*(Wt()+6),sn+Te,o-sn-Te),!1):(e(),!0):!1}function h5(e,t,n){T8(e,t,n)}function bI(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Er(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ya(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Er(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of Jf(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],x=p[3]-a[1];let M,b,w,A;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=x,A=1):y<x?(w=y,A=-1):(w=x,A=1),M<=w?(h5(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&fC(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(h5(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=ya(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function xI(){const{tn:e}=u;if(!e)return;const t=Ix()*1.1,n=Wt(),o=[];for(const r of u.obs){if(r.dead||fs(r))continue;const s=e.x-Mx(r),i=e.y-wx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){p5(r)&&(Og(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*an.frag*.06*u.slowMul,(a<f5()||r.fat>=1||p5(r))&&(Og(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){mI(r,o),r.dead=!0;continue}}}else hI(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<f5()){pI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function p5(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+b3.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=b3.pas)}function vI(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(JF(Wt()),u.tnAffluxT=TD):u.tnAffluxT=0}const _d=()=>{},tc={onDeath:_d,onLaunch:_d,onRelicCaptured:_d,onStake:_d};function WC(e){Object.assign(tc,e)}const HC={relics:!1};function g0(e){return`Niveau ${e}`}const YC=[1,1.5,2,2.5,3];function X0(e){return YC[e-1]??1}function El(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const MI=120,XC=MI+350,wI=600,AI=1e3,CI=XC+wI+AI,Od=new WeakMap;function kI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function LI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Od.set(e,(Od.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=g0(t),o.append(r),o.setAttribute("aria-label",n?`${g0(t)} réussi`:g0(t)),!(e instanceof HTMLElement))return;const s=e,i=Od.get(s)??0,a=()=>Od.get(s)===i&&s.isConnected;kI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},XC)})}function EI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Cs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function nc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&LI(o,H.active?H.level:null,t)}let Ug=-1,y1=-1,K0=-1,Ng=null,Oc=ho;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let po=null;const $a=()=>D("taw")?.querySelector(".g-head h2")??null;function vr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){ie(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function SI(){Ug=-1,y1=-1,K0=-1,Ng=null,Oc=ho,_x()}function Zp(){const e=Math.floor(u.score);e!==Ug&&(Ug=e,vr("tawScore",e));const t=Math.floor(u.souffle);t!==y1&&(y1=t,vr("tawSouffle",t));const n=u.avale.rougit>0;n!==Ng&&(Ng=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==K0&&(K0=o,Ei())}function Ei(){const e=Math.max(0,u.lives);e>ho&&(Oc=vx),Cs("tawLives",e,Oc,Oc-ho),qx(),Oc>ho&&e<=ho&&BI()}function qx(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function KC(){const e=$a();if(!e)return[];if(po===null){po=e.textContent??"",e.setAttribute("aria-label",po),ie(e);for(const t of po){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Qg(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),qx();return;case"lettre":{Ee.lettres.add(e.rang),KC()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&vr(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,$a()?.classList.add("parti");return}}function ZC(){return[...po??$a()?.textContent??""].length}function PI(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function TI(){return Ee.coeurs}function Xf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Kf(e){if(e.sorte==="lettre"){const t=$a();if(!t||e.rang<0)return null;if(po!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function DI(e,t=!0){if(!Ee.coeurs.delete(e)||(K0=Math.max(0,u.lives),Ei(),!t))return;const n=Xf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function m5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function ek(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function _x(){if(!ek())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&qx(),po!==null){const n=$a();n&&(n.textContent=po,n.removeAttribute("aria-label")),po=null}for(const n of t){const o=D(n);o&&vr(n,o.textContent??"")}for(const n of Ee.cases)m5(D(n));Ee.cases.clear(),Ee.nom&&m5($a()),Ee.nom=!1}const h2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let p2=!1;function tk(e){if(e===null){if(!p2)return;p2=!1;for(const s of h2)D(s)?.style.removeProperty("opacity");const r=$a();r&&po!==null&&!ek()&&(r.textContent=po,r.removeAttribute("aria-label"),po=null);return}p2=!0;const t=KC(),n=t.length+h2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),h2.forEach((r,s)=>o(D(r),t.length+s))}function BI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Oc=ho,Ei()},{once:!0}))}function RI(){K0=Math.max(0,u.lives),Ei();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>ho?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function zu(e){y1=e,vr("tawSouffle",e)}function FI(){const e=D("tawSouffle");e&&(Ta(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Zf(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Ta(t,"bump"))}function nk(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||ca(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Cl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Cl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const $I=60;function II(){const e=Hf(),t=wE(Il(j.heure,{trou:0,defi:j.etats.defi},0,e),e);return{jour:gy(t,AE),gris:gy(t,Cj),nuit:t.nuit,teinte:CE(t.nuit)}}let Z0=1;function ks(){return Z0}function Ox(e,t=1){const n=e.canvas;Z0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Z0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let g5=-1;function qI(e=document.documentElement){const t=II(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*$I),r=t.nuit>0;if(o===g5&&r===e.classList.contains("nuit"))return;if(g5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Z0=1;return}const s=Il(j.heure,{trou:0,defi:j.etats.defi},0,Hf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Z0=Number((t.teinte*100).toFixed(1))/100}const b1=new Map;function Ux(e,t=ks()){const n=Math.min(1,Z6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=b1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,b1.set(o,r)),r}function em(e,t=ks()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function gn(e,t=ks()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=b1.get(n);return o||(o=`#${em([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,b1.set(n,o)),o}function Nx(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Cl("bleue")}function Qx(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Cl("rouge")}function x1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function Ud(e,t){return e+Math.random()*(t-e)}function _I(e){if(e<0||e>=at.duree)return 0;if(e<at.montee)return e/at.montee;const t=(e-at.montee)/(at.duree-at.montee);return 1-t*t*(3-2*t)}function OI(e){const t=Math.round(Ud(at.vieMin,at.vieMax)),n=Ud(at.elanMin,at.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:Ud(-.15,.15),vie:t,vieMax:t,r:Ud(at.rMin,at.rMax),cote:e}}function sl(e){if(e<0)return 0;const t=Math.min(1,e/at.course);return(1-Math.cos(Math.PI*t))/2}function y5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=at.course&&(r=-1,o=0)):o>=0&&(o++,n=_I(o),o>=at.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-at.tombe)),{presence:n,t:o,pret:t,c:r}}function b5(e,t){if(!(t<0||t>=at.emission))for(let n=0;n<at.debit;n++)u.nueeGrains.push(OI(e))}function UI(){const e=lu(),t=y5({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Nx()||x1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=y5({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Qx()||x1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,b5("bleue",u.nueeBleueT),b5("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=at.frein,s.vy=Math.max(-.35,Math.min(at.erranceMax,s.vy+(Math.random()-.5)*at.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const x5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],NI={bleue:x5(Ci),rouge:x5(iu)};function ta(e,t=1){const[n,o,r]=em(NI[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const jg=Ke.coudeTrait,Su=jg*.9;function m2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function v5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ia(e,t+(n-t)*i/s,o));return r}function QI(e,t,n){const o=jx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(m2(e,v5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ta(t.cote),jg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));m2(e,v5(t,t.sBas,i,o),ta(t.cote),jg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Uc(t,i,n),l=Uc(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Ia(t,t.sBas,o):[a.x,a.y],h=l?Ia(t,t.sHaut,o):[f.x,f.y];let p=ta(t.cote),m=Su;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ta(t.cote,1-.75*Math.min(1,g)),m=Su+(.5-Su)*Math.min(1,g)}else{const g=ck(t,i,n);g>0&&(p=ta(t.cote,1-.5*g),m=Su+(.6-Su)*g)}m2(e,[d,h],p,m)}}function jI(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)QI(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ta(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ta(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function it(e,t){return e+Math.random()*(t-e)}const tt={w:Ke.ref,bord:0,r:Ke.coudeR,cote:Ke.coudeCote,rb:Ke.coinBas,bas:Ke.basLong};function GI(e){Object.assign(tt,e)}function ed(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function ok(e=tt){const t=ed(e);return t.total>0?t.droit/t.total:1}function zI(e=tt){const t=ed(e);return t.total>0?(t.droit+t.arc)/t.total:1}function VI(e,t=tt){const n=ed(t),o=n.droit+n.arc+n.cote*Ke.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function ba(e,t,n=tt){const o=ed(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function JI(e,t){return ba(e,sl(t)).x/tt.w}function WI(e,t){return ba(e,sl(t)).y}function tm(e){u.filetGrains.length<Ke.max&&u.filetGrains.push(e)}function HI(e,t){const n=JI(e,t),o=WI(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ke.traineeDebit;s++){const i=Math.round(it(22,46));tm({cote:e,u:n,y:o+it(-1,1),vx:r*it(0,.35),vy:it(-.25,.45),vie:i,vieMax:i,r:it(.6,1.5)})}}function YI(e){const t=ba(e,1),n=t.x/tt.w,o=e==="bleue"?1:-1;for(let r=0;r<Ke.bris;r++){const s=Math.round(it(20,40));tm({cote:e,u:n,y:t.y,vx:o*it(.2,1.4),vy:it(-.8,1.4),vie:s,vieMax:s,r:it(.8,1.8)})}}function XI(e){if(ZI(e),Math.random()>Ke.fumee)return;const t=Math.round(it(50,95)),n=it(.01,.49);tm({cote:e,u:e==="bleue"?n:1-n,y:it(-1,1),vx:it(-.12,.12),vy:it(-.22,.22),vie:t,vieMax:t,r:it(.6,1.7)})}function KI(e,t){const n=tt.bord+t;return{u:(e==="bleue"?n:tt.w-n)/tt.w,y:tt.r+Math.random()*tt.cote}}function ZI(e){if(tt.cote<=0||Math.random()>Ke.fumeeCote)return;const t=Math.random()<.5,n=KI(e,t?-it(1,3):it(1,4)),o=Math.round(it(50,95)),r=e==="bleue"?1:-1;tm({cote:e,u:n.u,y:n.y,vx:r*(t?-it(.02,.1):it(.05,.3)),vy:it(-.15,.15),vie:o,vieMax:o,r:it(.6,1.7),pale:t?1:Ke.dedans})}function eq(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,sl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ke.coudeTombe),r.a===0&&(r.e=0))}function tq(e){if(u.injecting)return null;const t=uI(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function nq(){const e=oe();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(eq(n,o,r,tq(n)),e)continue;o>0&&HI(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&YI(n),r&&o<0&&XI(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ke.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const M5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),oq={bleue:M5(Ci),rouge:M5(iu)};function la(e,t){const[n,o,r]=em(oq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let w5=null,rk=0,Gr=null,v1=!1;function rq(){if(!Gr)return null;const e=Gr.y0-Gr.oy;return{yF:e,r:tt.r,haut:e+tt.r,bas:e+tt.r+tt.cote,xG:tt.bord-Gr.ox,xD:tt.w-tt.bord-Gr.ox}}let Nd=null;function sq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;rk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Gr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return GI({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ke.basLong,(t/2-m-f)/2))}),d}function iq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=sq(e,t,n);if(e!==w5&&(w5=e,Nd=e.getContext("2d"),v1=!1),!Nd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,v1=!1),Nd.setTransform(r,0,0,r,0,0),{c:Nd,w:t,h:n,y0:o}}function A5(e,t,n,o){const r=ba(t,sl(n)),s=r.x,i=o+r.y,a=sl(n),c=sl(Math.max(0,n-Ke.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const x=ba(t,c+(a-c)*y/l),M=ba(t,c+(a-c)*(y+1)/l),b=(y+1)/l;e.strokeStyle=la(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(x.x,o+x.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Sr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,la(t,1)),h.addColorStop(.45,la(t,.55)),h.addColorStop(1,la(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function M1(e){const t=u.coudes[e];return t.a>0&&t.e>ok()}function aq(){return!M1("bleue")&&!M1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function C5(e,t,n){const o=u.coudes[t],r=ok();if(!M1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=zI(),c=ed(tt),l=(c.droit+c.arc+c.cote*Ke.fonduDepuis)/c.total,f=(w,A,k)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/k)),L=[];for(let P=0;P<=E;P++){const T=ba(t,w+(A-w)*P/E);L.push({x:T.x,y:n+T.y})}return L},d=w=>{e.beginPath(),w.forEach((A,k)=>k===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=Sr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,l),x=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ke.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=la(t,s),e.lineWidth=Ke.coudeTrait,d(x.concat(M.slice(1))),e.stroke(),i<=l)return;const b=f(l,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=l+(i-l)*(w+.5)/(b.length-1),k=1-VI(A),E=[b[w],b[w+1]];e.strokeStyle=g(o.a*k),e.lineWidth=Ke.coudeGomme,d(E),e.stroke(),e.strokeStyle=la(t,s*k),e.lineWidth=Ke.coudeTrait,d(E),e.stroke()}}function k5(e,t){if(!e)return;const n=M1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(tt.bord+tt.r-rk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function L5(){const e=iq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");k5(s,"bleue"),k5(i,"rouge");const a=aq()||ca();if(!(a&&!v1)&&(t.clearRect(0,0,n,o),v1=!a,!a)){C5(t,"bleue",r),C5(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ke.grainAlpha*(c.pale??1);t.fillStyle=la(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&A5(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&A5(t,"rouge",u.nueeRougeC,r),Gr&&jI(t,Gr.ox,Gr.oy),Ox(t)}}function cq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Gg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let x=0;x<n;x++){const[M,b]=e[x],[w,A]=e[x+1],[k,E]=td(M,b,w,A,s,i),L=Math.hypot(k-s,E-i);L<c&&(c=L,a=x)}const[l,f]=e[a],[d,h]=e[a+1],p=([x,M])=>(x-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let x=1;x<n;x++){const[M,b]=e[x],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=x)}const y=(x,M)=>{const b=[x];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const k=e[w],E=b[b.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&b.push(k),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function nm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function zg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function ef(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function td(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function g2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),x=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let b=x;b<=M;b++)for(let w=g;w<=y;w++)c[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const lq=[];function sk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:lq}function y0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function uq(e,t,n){const o=e/2,r=t/2;let s=t*Jt.hauteur/2,i=s*Jt.rapport;i>e*Jt.largeur/2&&(i=e*Jt.largeur/2,s=i/Jt.rapport);const a=[];for(let p=2;p<=Jt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Jt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function fq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function dq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],x=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&x<=0)l.push(h),f.push(M);else if(p<=0){const b=p/(p-x);l.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(x<=0){const b=p/(p-x);l.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=x}return[l,f]}function E5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const S5=(e,t)=>(e+1048576)*2097152+(t+1048576);function hq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function pq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let x=0;x<c;x++){const M=y%2?.5:0;f.push([r+(x+.5+M+(n()-.5)*Jt.desordre)*t,i+(y+.5+(n()-.5)*Jt.desordre)*t])}const d=Jt.portee*t,h=()=>{let y=1/0,x=1/0,M=-1/0,b=-1/0;for(const[L,P]of f)y=Math.min(y,Math.floor(L/d)),x=Math.min(x,Math.floor(P/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(P/d));const w=M-y+1,A=b-x+1,k=Array.from({length:w*A},()=>[]);f.forEach(([L,P],T)=>{k[(Math.floor(P/d)-x)*w+Math.floor(L/d)-y].push(T)});const E=[];return f.map((L,P)=>{let T=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const R=Math.floor(L[0]/d),B=Math.floor(L[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let F=-1;F<=1;F++){const O=R+I-y,U=B+F-x;if(O<0||U<0||O>=w||U>=A)continue;const W=k[U*w+O];for(const V of W){const te=f[V];V!==P&&Math.abs(te[0]-L[0])<=d&&Math.abs(te[1]-L[1])<=d&&E.push(V)}}E.sort((I,F)=>I-F);let $=E5(T,L);for(const I of E){const F=f[I];if(T.length<3||Math.hypot(F[0]-L[0],F[1]-L[1])<1e-6)continue;const O=F[0]-L[0],U=F[1]-L[1];O*O+U*U>4*$*(1+1e-9)+1e-6||([T,S]=dq(T,S,L,F,I),$=E5(T,L))}return{x:L[0],y:L[1],poly:T,nb:S}})};let p=h();for(let y=0;y<Jt.detente;y++)f=p.map((x,M)=>x.poly.length>=3?hq(x.poly):f[M]),p=h();const m=new Map,g=([y,x])=>{const M=Math.round(y*100),b=Math.round(x*100);for(let A=-1;A<=1;A++)for(let k=-1;k<=1;k++){const E=m.get(S5(M+A,b+k));if(E&&Math.hypot(E[0]-y,E[1]-x)<.01)return E}const w=[y,x];return m.set(S5(M,b),w),w};for(const y of p){const x=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(x.length&&x[x.length-1]===A){M[M.length-1]=y.nb[w];return}x.push(A),M.push(y.nb[w])});x.length>1&&x[0]===x[x.length-1];)x.pop(),M.pop();y.poly=x,y.nb=M}return p}function mq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function ik(e,t){return Math.max(Jt.passage*e,2*t+1+2*Jt.ploieMin)}const ak=e=>e/2-1,Qd=3;function P5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function gq(e,t,n,o,r,s,i,a=Jt.voronoi){const c=uq(e,t,r),l=o==="voronoi"?pq(c,n*a,r):fq(c,e,t,n),f=l.map(Q=>Q.poly.length>=3&&c.dedans(Q.x,Q.y)),d=ik(o==="voronoi"?n*a:n,s),h=(Q,N)=>{const Y=l[Q],K=Y.nb[N];return K>=0&&!!f[K]&&mq(Y,N)>=d},p=(Q,N)=>{const Y=l[Q].nb[N];return Y<0||!f[Y]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((Q,N)=>{if(!f[N]||m[N]>=0)return;const Y=g.length;let K=0;m[N]=Y;for(const ae=[N];ae.length;K++){const Z=ae.pop();l[Z].nb.forEach((ne,fe)=>{h(Z,fe)&&m[ne]<0&&(m[ne]=Y,ae.push(ne))})}g.push(K)});const y=g.indexOf(Math.max(...g));let x=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],k=0;if(l.forEach((Q,N)=>{if(!f[N]||m[N]!==y)return;const Y=Q.poly.length,K=ae=>{const[Z,ne]=Q.poly[ae],[fe,je]=Q.poly[(ae+1)%Y];return p(N,ae)&&ne-je>=Math.abs(fe-Z)&&ne>je};for(let ae=0;ae<Y;ae++){if(!K(ae)||K((ae-1+Y)%Y))continue;let Z=ae;for(;K((Z+1)%Y)&&(Z+1)%Y!==ae;)Z=(Z+1)%Y;const ne=Q.poly[ae],fe=Q.poly[(Z+1)%Y],je=ne[1]-fe[1],me=ak(n);if(me<i+2||je<2*me+2||Math.abs(fe[0]-ne[0])>.6*je)continue;const Mn=Math.min(Math.max(Q.y,fe[1]+me+1),ne[1]-me-1),Ts=(ne[0]+fe[0])/2+Math.abs(Mn-t/2)*3;if(Ts>=w)continue;const Xt=ke=>[ne[0]+(fe[0]-ne[0])*(ne[1]-ke)/je,ke],qt=Xt(Mn-me),Mt=Xt(Mn+me),dn=Math.max(qt[0],Mt[0])+me+1;S(Q.poly,dn,qt[1],Mt[1])&&T(N,ae,Z,Math.min(qt[0],Mt[0])-.5,Mn-me-Qd,Mn+me+Qd)&&(w=Ts,x=N,M=ae,b=Z,A=[qt,Mt],k=dn)}}),x<0)return null;{const Q=l[x],N=Q.poly.length;if(b!==M){const Y=[];for(let Z=0;Z<N;Z++)(M<=b?Z>M&&Z<=b:Z>M||Z<=b)||Y.push(Z);const K=Y.map(Z=>Q.poly[Z]),ae=Y.map(Z=>Z===M?-1:Q.nb[Z]);M=Y.indexOf(M),Q.poly=K,Q.nb=ae}}const E=new Uint8Array(l.length);E[x]=1;for(const Q=[x];Q.length;){const N=Q.pop();l[N].nb.forEach((K,ae)=>{h(N,ae)&&!E[K]&&(E[K]=1,Q.push(K))})}l.forEach((Q,N)=>{E[N]||(f[N]=!1)});const L=new Int32Array(l.length).fill(-1),P=[];l.forEach((Q,N)=>{f[N]&&(L[N]=P.length,P.push({x:Q.x,y:Q.y,poly:Q.poly,nb:[]}))});function T(Q,N,Y,K,ae,Z){for(let ne=0;ne<l.length;ne++){if(!f[ne]||m[ne]!==y)continue;const fe=l[ne],je=fe.poly.length;for(let me=0;me<je;me++)if(!h(ne,me)&&!(ne===Q&&(N<=Y?me>=N&&me<=Y:me>=N||me<=Y))&&P5(fe.poly[me],fe.poly[(me+1)%je],K,ae,Z))return!1}return!0}function S(Q,N,Y,K){return[Y+s,(Y+K)/2,K-s].every(ae=>ef(Q,N,ae)&&bq(Q,N,ae)>=s)}const R=[];l.forEach((Q,N)=>{if(!f[N])return;const Y=L[N];P[Y].nb=Q.nb.map((K,ae)=>h(N,ae)?L[K]:(K>=0&&f[K]&&K>N&&R.push({base:[Q.poly[ae],Q.poly[(ae+1)%Q.poly.length]],cases:[Y,L[K]]}),-1))});const B=[],$=l[x],I=$.poly[M],F=$.poly[(M+1)%$.poly.length];l.forEach((Q,N)=>{f[N]&&Q.poly.forEach((Y,K)=>{!p(N,K)||N===x&&K===M||B.push({a:Y,b:Q.poly[(K+1)%Q.poly.length],i:L[N],pris:!1})})});const O=(Q,N)=>Math.abs(Q[0]-N[0])<.01&&Math.abs(Q[1]-N[1])<.01,U=[I,F];let W=F,V=[F[0]-I[0],F[1]-I[1]];for(let Q=0;Q<=B.length&&!O(W,I);Q++){let N=null,Y=1/0;for(const K of B){if(K.pris||!O(K.a,W))continue;const ae=[K.b[0]-K.a[0],K.b[1]-K.a[1]],Z=Math.atan2(V[0]*ae[1]-V[1]*ae[0],V[0]*ae[0]+V[1]*ae[1]);Z<Y&&(Y=Z,N=K)}if(!N)return null;N.pris=!0,U.push(N.b),W=N.b,V=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(W,I))return null;U[U.length-1]=I;for(const Q of B)Q.pris||R.push({base:[Q.a,Q.b],cases:[Q.i,Q.i]});const{haut:te,bas:X}=Gg(U,A),be=[te,X].map(Q=>{const[N,Y,K]=Q,ae=Math.hypot(Y[0]-N[0],Y[1]-N[1])<Jt.recolle,[Z,ne]=ae?[Y,K]:[N,Y];return ne&&ne[0]-Z[0]<-.5*Math.abs(ne[1]-Z[1])?null:Z});if(!be[0]||!be[1]||(A=[be[0],be[1]],!S($.poly,k,A[0][1],A[1][1])))return null;{const Q=Math.min(A[0][0],A[1][0])-.5,N=A[0][1]-Qd,Y=A[1][1]+Qd;for(let K=1;K<U.length;K++)if(P5(U[K-1],U[K],Q,N,Y))return null}return{cases:P,cote:n,entree:L[x],contour:xq(U,r),bouche:A,xEntree:k,fixes:R,grille:null,creusage:{suite:Jt.suite,porte:Jt.porte}}}function yq(e,t,n,o,r,s){const i=n,a=ak(n);if(a<r+2)return null;const c=ik(n,o),l=Math.min(t*zi.hauteur/2,e*zi.largeur/2),f=Math.max(2,Math.floor(l/i-zi.coeur)),d=F=>(zi.coeur+F-1)*i,h=[1,zi.premier];for(let F=2;F<=f;F++){const O=h[F-1],U=2*Math.PI*(d(F)+i/2)/O,W=2*d(F)*Math.sin(Math.PI/(2*O));h.push(U>zi.dedouble*i&&W>=c?O*2:O)}const p=[0];for(let F=1;F<=f;F++)p.push(p[F-1]+h[F-1]);const m=h[f],g=(F,O)=>{const U=h[F];return p[F]+(O%U+U)%U},y=F=>m/h[F],x=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=F=>w+(F%m+m)%m*b,k=(F,O)=>{const U=A(O);return[x+F*Math.cos(U),M+F*Math.sin(U)]},E=(F,O)=>[x+F*Math.cos(O),M+F*Math.sin(O)],L=(F,O,U)=>{const W=Math.max(2,Math.ceil((U-O)*b*F/4)),V=A(O),te=[k(F,O)];for(let X=1;X<W;X++)te.push(E(F,V+(U-O)*b*X/W));return te.push(k(F,U)),te},P=d(f+1),T=Math.asin(a/P),S=E(P,Math.PI-T),R=E(P,Math.PI+T),B=()=>{const F=Math.max(1,Math.ceil((b/2-T)*P/4)),O=A(0),U=A(1),W=[k(P,0)];for(let V=1;V<F;V++)W.push(E(P,O+(Math.PI-T-O)*V/F));W.push(S,R);for(let V=1;V<F;V++)W.push(E(P,Math.PI+T+(U-Math.PI-T)*V/F));return W.push(k(P,1)),W},$=[];{const F=d(1),O=y(1),U=Array.from({length:zi.premier},(W,V)=>L(F,V*O,(V+1)*O));$.push({x,y:M,poly:U.map(W=>W[0]),nb:U.map((W,V)=>g(1,V)),arcs:U,fin:U.flatMap(W=>W.slice(0,-1))})}for(let F=1;F<=f;F++){const O=h[F],U=y(F),W=d(F),V=d(F+1);for(let te=0;te<O;te++){const X=te*U,be=X+U,Q=[],N=[],Y=[];if(F===f){const fe=F===f&&te===0?B():L(V,X,be);Q.push(fe[0]),N.push(-1),Y.push(fe)}else{const fe=h[F+1]/O,je=y(F+1);for(let me=0;me<fe;me++){const Mn=L(V,X+me*je,X+(me+1)*je);Q.push(Mn[0]),N.push(g(F+1,te*fe+me)),Y.push(Mn)}}Q.push(k(V,be)),N.push(g(F,te+1)),Y.push(null),Q.push(k(W,be)),N.push(F===1?0:g(F-1,Math.floor(te*h[F-1]/O))),Y.push(L(W,X,be).reverse()),Q.push(k(W,X)),N.push(g(F,te-1)),Y.push(null);const K=[];Q.forEach((fe,je)=>{const me=Y[je];me?K.push(...me.slice(0,-1)):K.push(fe)});const ae=A(X)+U*b/2,[Z,ne]=E((W+V)/2,ae);$.push({x:Z,y:ne,poly:Q,nb:N,arcs:Y,fin:K})}}const I=[];for(let F=0;F<m;F++){const O=$[g(f,F)].arcs?.[0];I.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:I,bouche:[R,S],xEntree:Math.max(R[0],S[0])+a+1,fixes:[],grille:null}}function bq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=td(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function xq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function vq(){const e=rq();if(e)return e;const t=u.width,n=u.height,o=Ke.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ve,xD:t+Ve}}let w1=0;const Vg=(e,t,n)=>e+(t-e)*n,Mq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},bt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Sl=e=>e.cote==="bleue"?-1:1;function wq(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Aq(e){let t=Pl(e);const n=Vx(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Jx(t,n),o++;return Math.max(1,o)}function jx(e){if(e.cote==="bleue")return e.bord0+u.dlXG+Ve;const t=u.dlLab,n=u.width+Ve;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Ia(e,t,n){if(t<e.arc){const o=-Math.PI/2+Sl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Uc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Cq(e,t){return Mq(e.necrose,e.cede,t)}function ck(e,t,n){return t>=Le.jonction||n>=e.cede?0:Cq(e,n)*(1-t/Le.jonction*.6)}function kq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=u.dlFilD,l=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Le.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ia(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(bt(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function Lq(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=Aq(e),u.dlRetrait={bleue:!1,rouge:!1},w1=u.dlS,oe())return;const t=vq();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(kq(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function Eq(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function om(e){u.dlGrains.length<Le.grains&&u.dlGrains.push(e)}function T5(e,t,n){om({k:"fibre",cote:e.cote,x:t-Sl(e),y:n,vx:-Sl(e)*bt(15,65)/60,vy:bt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function lk(e,t,n,o,r){const s=Math.round(bt(30,42));om({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:bt(.6,1.3)})}function Jg(e,t,n,o){om({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(o?-30:-18,o?30:18)/60,vy:(bt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:bt(.45,1)})}function Sq(e,t,n,o){const r=Math.round(bt(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;om({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(-6,6)/60,vy:(bt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:bt(.5,1.1),tient:r,suit:o})}function Wg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)uk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Sl(e):-Sl(e);s.px=s.x-a*Le.fouet*i*n}}function uk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+bt(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function Pq(e,t,n){const o=u.height,r=u.dlS,s=jx(e),i=t.xPente-rd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Vg(nd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Vg(od(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&uk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,Wg(e,n))}function Tq(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(bt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(bt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+Vg(Le.defaitMin,Le.defaitMax,z(i,0,1))*bt(.85,1)}}function Dq(e,t){const n=u.dlS,o=u.dlXG,r=u.width+Ve,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-rd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[nd,od]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function Bq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function Rq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=w1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+Ve;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&ef(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Dq(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(Bq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,x=d.y+(h.y-d.y)*g;p?Sq(e,y+bt(-1.2,1.2),x+bt(-1.2,1.2),a):Jg(e,y,x,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=bt(10,50)/60;lk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function Fq(e,t,n){const o=e.pts.length-1,r=Sl(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(Uc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,k]=h.ph;g+=Le.tord*(Math.sin(7.3*l+w)+.7*Math.sin(12.9*l+A)),y+=Le.tordY*Math.sin(9.1*l+k)}const x=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*x,b=(h.y-h.py)*x;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*ck(e,h,t)),y=m.x-p.x,x=m.y-p.y,M=Math.hypot(y,x)||1e-6,b=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*b,m.y-=x*b):(p.x+=y*b/2,p.y+=x*b/2,m.x-=y*b/2,m.y-=x*b/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Uc(e,h,t)?[p.x,p.y]=Ia(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Uc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Uc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function $q(e,t,n){const o=jx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*wq(t/Math.max(1,Le.decolle*u.dlFilD)),e.sHaut>=e.long&&Wg(e,t)):n?Pq(e,n,t):Wg(e,t),e.lache<0)){const[s,i]=Ia(e,e.sHaut,o);if(e.sHaut>0&&T5(e,s,i),e.sBas<e.long){const[a,c]=Ia(e,e.sBas,o);T5(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&Tq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(Fq(e,t,o),e.cote==="rouge"&&n&&Rq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Le.jonction));lk(e,s.x,s.y,bt(-18,18)/60,bt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Jg(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Jg(e,c,l,!0)}}function Iq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function qq(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)$q(r,e,t);u.dlFils=u.dlFils.filter(r=>!Iq(r,e));const n=u.dlS-w1;w1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const rm=6,fk=Math.PI/6,D5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function xh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function B5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function R5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function dk(e,t,n,o,r){const s=B5(e,t,n),i=B5(e,t,o),a=R5(e,t,n),c=R5(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),x=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=x;b++){const w=b/x,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function Gx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const _q=Math.PI/9;function A1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Gx(e[a-n],e[a],e[a+n]),s>_q))break}return r}function F5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Gx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=xh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(A1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(A1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),x=Math.min(t,g,y);for(;f<e.length&&a[f]<m-x;)l.push(e[f++]);for(l.push(...dk(e,a,m-x,m+x,e[h]));f<e.length&&a[f]<=m+x;)f++});f<e.length;)l.push(e[f++]);return l}function $5(e,t,n=rm){const o=xh(e),r=xh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,A1(a,c,-1,l),A1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=xh(a),h=dk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,x)=>o[x]<s-f),g=t.filter((y,x)=>r[x]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const I5=()=>!1;function Oq(e,t=rm,n=!1,o=fk,r=I5,s=I5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!D5(c,a))&&i.push(a)}if(n){for(;i.length>2&&D5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,x]=i[(p+1)%i.length],M=Math.hypot(y-m,x-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return F5([d,...h,d],t,o,r,s)}return i.length<3?i:F5(i,t,o,r,s)}const Uq=.12,q5=.14;function _5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function hk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function Nq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Qq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=Nq(hk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-q5,Math.min(q5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*Uq}}}const Ve=.75,er=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function qa(){return se.boule+.75}function jq(e){return Math.max(0,(e-2*qa()-1)/2)}function Gq(e,t,n){let o=Math.max(5,Math.floor(t*se.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*se.largeur,r*se.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-se.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ve,xPente:Math.min(l-n,Math.max(n,e*se.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function O5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=y0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-se.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ve,xPente:Math.min(f-n.cote,Math.max(n.cote,e*se.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const zq=["rectangle","grille","voronoi","rond"];function Vq(e,t=$e){const n=zq.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*Jq(e,t,n,o,r){if(o==="rond"){const i=yq(e,t,n,qa(),Te,r);if(i)return{plan:O5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=gq(e,t,n,o,r,qa(),Te);if(a)return{plan:O5(e,t,a),forme:a};yield}const s=Gq(e,t,n);return{plan:s,forme:cq(s)}}let pk=null;function bie(e){pk=e}function nd(e,t,n){return n>=e.xBouche?null:mk(e,n,t/2-e.demi,e.milieu-e.g)}function od(e,t,n){return n>=e.xBouche?null:mk(e,n,t/2+e.demi,e.milieu+e.g)}function rd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function mk(e,t,n,o){const r=rd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const il=e=>1<<e;function zx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function U5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of zx(e,s))e.ouvert[s]&il(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function _a(e,t){const n=e.cases[t];return[n.x,n.y]}function Wq(e,t){return zx(e,t).filter(([,n])=>e.ouvert[t]&il(n)).length}function Hq(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),P=f[L],T=zx(e,P).filter(([B])=>!l[B]);if(!T.length){f.splice(L,1);continue}const[S,R]=T[Math.floor(t()*T.length)];c[P]=c[P]|il(R),c[S]=c[S]|il(s[S].nb.indexOf(P)),l[S]=1,f.push(S)}const d=U5({cases:s,ouvert:c},i),h=Array.from({length:a},(L,P)=>P).filter(L=>L!==i&&Wq({cases:s,ouvert:c},L)===1).sort((L,P)=>d[P]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=U5({cases:s,ouvert:c},p),g=zg(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,x,M,b]=y0(g),w={x0:y,y0:x,x1:M,y1:b},A=Gg(g,e.bouche);let k=e.cote;s.forEach((L,P)=>{L.poly.forEach((T,S)=>{if(!(c[P]&il(S)))return;const R=L.poly[(S+1)%L.poly.length];k=Math.min(k,Math.hypot(R[0]-T[0],R[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:jq(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:g2(s.map(L=>y0(L.fin??L.poly)),w,e.cote,0),seauxMurs:g2([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=Zq(E,e.fixes,t),E.joints=Yq(E.murs,g),e.grille||(E.contour=Kq(e.contour,E.joints),E.enroule=Gg(zg(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=g2(E.murs.map(L=>y0(L.base)),w,e.cote,2*qa()+E.ploie),E}function Yq(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=td(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function Xq(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function gk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function Kq(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function Zq(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=_a(e,e.entree),[d,h]=_a(e,e.sortie),p=[],m=(g,y,x)=>{const[M,b]=x[0],[w,A]=x[x.length-1],E=Math.hypot(M-l,b-f)<=Math.hypot(w-l,A-f)?x:[...x].reverse(),[L,P]=E[0],[T,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,P-h)<=Math.hypot(T-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((x,M)=>{if(x<=y||r[y]&il(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,x,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,x]}of t)m(y,x,[...g]);return p}function Oa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,x=(a+l)/2,M=Math.sin(.018*y+.011*x+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=P=>{const T=Math.pow(Math.sin(Math.PI*P),1.3),S=Math.sin(Math.PI*P+o*.03+t*6);return r*n*T*(.8*b+.2*S)},A=[];if(e.length===2){for(let P=0;P<=s;P++){const T=P/s,S=w(T);A.push([i+f*T+p*S,a+d*T+m*S])}return A}const k=[0];for(let P=1;P<e.length;P++){const[T,S]=e[P-1],[R,B]=e[P];k.push(k[P-1]+Math.hypot(R-T,B-S))}const E=k[k.length-1];let L=1;for(let P=0;P<=s;P++){const T=P/s,S=T*E;for(;L<e.length-1&&k[L]<S;)L++;const[R,B]=e[L-1],[$,I]=e[L],F=Math.hypot($-R,I-B)||1,O=P===s?1:(S-k[L-1])/F,U=w(T);A.push([R+($-R)*O-(I-B)/F*U,B+(I-B)*O+($-R)/F*U])}return A}function sd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(z((e-se.mouDebut)/(1-se.mouDebut),0,1),1.2)}function yk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const x=Math.hypot(i,a)||1;g=-a/x,y=i/x}return e.x=f+g*t,e.y=d+y*t,[g,y]}function N5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=yk(e,t,s,i,a,c);l&&o(l)}}function bk(e){return Math.ceil(nm(e)/4)}function e_(e,t,n,o,r){const s=qa(),i=e.ploie,a=sk(e.seauxMurs,t.x,t.y);for(const c of e.contour)N5(t,s,Oa(c.base,c.graine,n,o,i,bk(c.base)),r);for(const c of a){const l=e.murs[c];N5(t,s,Oa(l.base,l.graine,n,o,i),r)}t_(e,t,s)}function t_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=td(h,p,m,g,t.x,t.y),x=Math.hypot(t.x-y[0],t.y-y[1]);if(x<i){i=x,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=ef(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function n_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*se.elan)*(1-se.frottement),i.vy=(i.vy+o*se.elan)*(1-se.frottement);const a=Math.hypot(i.vx,i.vy);a>se.vMax&&(i.vx*=se.vMax/a,i.vy*=se.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,e_(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+se.rebond)*d*l,i.vy-=(1+se.rebond)*d*f)});return i}function xa(e){return e.cote*.42}function o_(e,t,n){const[o,r]=_a(e,e.sortie);return Math.hypot(t-o,n-r)<xa(e)}function C1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>Oa(l.base,l.graine,t,n,o,bk(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(gk(e,g[0],g[1])||Gx(p[p.length-2],g,m[1])<=fk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=$5(s[f],s[l]);continue}const[y,x]=$5(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(x,h.rebours)}return s}function xk(e,t,n){return zg(C1(e,t,n),e.contour.map(o=>o.rebours))}function vk(e,t,n){const o=se.sortie,r=xa(e);if(n<o.effaceFin){const[a,c]=_a(e,e.sortie),l=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*er((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function sm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return r_(h)}function r_(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function s_(e,t,n){return t+n>=e.xGoulot}function i_(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return er(Math.min(1,e/se.paniqueMonte))}return 0}function a_(e){return e.xEntree-qa()+.5}function Mk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=nd(e,t,f+m),y=od(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[l,p]}function Vx(e,t){const n=e/(se.arriveeMax-se.freinage/2);return Math.max(.5,t,n)}function Jx(e,t){const n=Math.max(.5,t),o=n*se.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function id(e){const t=1-u.dlS/Pl(e);return z((t-.45)/.5,0,1)}function wk(e,t){return er((e-.1-.6*t)/.3)}function c_(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,hn=null,ec(),Kp()}let hn=null;function l_(){const e=u.width,t=u.height;if(hn&&(hn.W!==e||hn.H!==t)&&(hn=null),!hn){const n=Xh("formeDedale"),o=pk??Vq(u.dlForme,n),r=Xh("dedale");hn={W:e,H:t,forme:o,rng:r,essais:Jq(e,t,Ak(se.cases),o,r),trace:null}}if(!hn.trace){const n=hn.essais.next();return n.done&&(hn.trace=n.value),!1}return!0}function Ak(e){return e[Math.min(u.dlCompte,e.length-1)]}function u_(){const e=l_(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<se.blanc||!e||!hn?.trace)return;const{plan:o,forme:r}=hn.trace;u.dlForme=hn.forme,u.dlPlan=o,u.dlLab=Hq(r,hn.rng),hn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Pl(o),u.dlXG=-Ve,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(Ak(se.chrono)*60),u.dlChrono=u.dlChronoMax,Lq(o)}function Pl(e){return u.width+Ve-e.xPente+rd(e)+10}function ad(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,Eq(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,zf(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=H6,u.invulnTimer=90)}function f_(e){(u.dlBoule>0||d_(u.dlS,Vx(Pl(e),u.currentSpeed))<=se.mue+se.roulade||s_(e,u.birdX-u.dlS,Te))&&Ck()}function d_(e,t){let n=0;for(;e>0&&n<1e4;)e=Jx(e,t),n++;return n}function Ck(){const e=u.dlBoule+1/se.mue;u.dlBoule=e>1-1e-9?1:e}function h_(){return Te+(qa()-Te)*u.dlBoule}function p_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:nd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:od(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function m_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*se.elan)*(1-se.frottement),c.vy=(c.vy+i*se.elan)*(1-se.frottement);const l=Math.hypot(c.vx,c.vy);l>se.vMax&&(c.vx*=se.vMax/l,c.vy*=se.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+se.rebond)*p*d,c.vy-=(1+se.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[x,M,b,w]of p_(e,t,n,o,c.x,a)){const A=yk(c,a,x,M,b,w);A&&f(A)}const[h,p]=Mk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function g_(e,t,n,o){const r=u.birdX,s=u.birdY;f_(e);const i=h_();if(u.dlBoule>0){const a=o>1?1/o:1,c=m_(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=sm(u.dlRot,c.x-r,c.y-s,se.boule);return}if(o>.001){const a=ui*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=Mk(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function y_(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!xx(u)&&(u.dlTimer--,u.dlTimer<=0&&c_());return}if(u.dlPeurT++,u.dlPhase==="calme"){u_();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){ad(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Jx(u.dlS,Vx(Pl(o),u.currentSpeed));const i=1-u.dlS/Pl(o);u.dlXG=-Ve+(a_(o)+Ve)*i,g_(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/se.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){Ck(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=n_(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,sd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=sm(u.dlRot,l.x-a,l.y-c,se.boule),o_(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*se.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=_a(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-er((s/se.porte-.05)/.4),s>=se.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,M_(r));return}if(u.dlPhase==="teleporte"){w_(r,s);return}b_(s)}function b_(e){const t=ur;if(e===t.detache&&(Y8()||(u.lives--,u.lives>0&&u.coups++),vF(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Wx(e),e>=t.finPartie&&(u.lives=0,Ei(),ad(!1),tc.onDeath());return}e>=t.detache&&!oe()&&u.porteur?x_(e):v_(e)}function x_(e){const t=ur,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)tC(n,o,r);if(e<t.accroche){Wx(e);return}const[s,i]=gF(n,o,r);e>t.accroche&&(u.dlRot=sm(u.dlRot,s-u.birdX,i-u.birdY,se.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+se.boule*3?0:1,e>=Zs.mue&&(u.dlBoule=Math.max(0,1-(e-Zs.mue)/t.formation)),e>=Zs.mueFin&&(u.lookX=0,u.lookY=-1),e>=Zs.vol&&ad(!0)}function v_(e){const t=ur.repli;if(e<t.remonte){Wx(e);return}u.dlEchelle=1,Gp(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&ad(!0)}function Wx(e){e<=se.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+se.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function M_(e){const t=sd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...C1(e,t,n).map((r,s)=>_5(r,e.contour[s].chute)),...e.murs.map(r=>_5(Oa(r.base,r.graine,t,n,o,10),r.graine))]}function w_(e,t){const n=se.sortie,o=vk(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ve+.5}:null;for(const a of u.dlDebris)Qq(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=xa(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=sm(u.dlRot,c-u.birdX,0,se.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&ad(!0)}const im=-1,kk=-2,Q5=new WeakMap;function Si(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function A_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const jd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function C_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=td(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function k_(e,t){const n=t[0],o=t[t.length-1],r=A_(t);for(const a of sk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(jd(l,n)&&jd(f,o)||jd(l,o)&&jd(f,n))return a}let s=kk,i=.05;return e.contour.forEach((a,c)=>{const l=C_(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function L_(e,t){const n=nm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Lk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Si(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Ek(e,t,n,o){const r=Lk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Sk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Pk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function j5(e,t,n){const o=Si(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const E_=.7;function G5(e,t,n){const o=Si(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>E_*Math.abs(i-r)}function cd(e){const t=Q5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(nm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let x=0;x<d;x++)h[x]=o[f]&1<<x?im:k_(e,Si(l,x));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([x,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=x*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=y0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,x=l.rebours?p-g:g-p;Math.abs(x)<=Math.abs(y)?y>0&&a.couches.push(d):x>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Ek(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:L_(Si(l,h[1].k),1.5),yc:h[1].y})}),Q5.set(e,a),a}function ld(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-se.effondre):0}function z5(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return id(e)>0;case"jeu":case"porte":return!0;case"effondre":return ld()===0;default:return!1}}function am(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return er(id(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-er(ld()/(bn.retombee*60));default:return 0}}function S_(){const e=u.dlLab,t=am();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=cd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||ef(l,f-n,d)||ef(l,f-n,d-h))}}const Gd=0,Hg=1,Vu=2,al=3,ir=bn.gouttes*2,P_=169,V5=1.2,T_=.035;function Tk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Dk=(()=>{const e=Tk(53);return Array.from({length:ir},()=>({l:4+e()*5,v:e()}))})();function D_(){return{lab:null,alea:Tk(4321),x:new Float32Array(ir),y:new Float32Array(ir),al:new Float32Array(ir),mode:new Uint8Array(ir).fill(al),dir:new Int8Array(ir),cible:new Float32Array(ir),ici:new Int16Array(ir),bord:new Int16Array(ir)}}function Bk(e){return Math.min(ir,Math.round(bn.gouttes*e.cases.length/P_))}function Rk(e,t,n,o){return Oa(e.base,e.graine,t,n,o,e.n)}function Fk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Rk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,x=Math.min(g-1,Math.floor(y)),M=h[x][1],b=h[x+1][1];return M+(b-M)*(y-x)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,x]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=x+(b-x)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:Sk(h,t)}function $k(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(j5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==im)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return j5(f,p,d)?{i:l,k:p,passe:!0}:null}function B_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(G5(e.cases[n],o,g))return null;let y={i:n,k:o},x=0;for(let M=0;M<s;M++){const b=$k(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if(G5(w,b.k,g))return null;b.passe&&x++;const A=t.bords[b.i]?.[b.k];if(A===im)return{d:x,ligne:Si(w,b.k)};if(A===kk)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=R_(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const J5=1.5;function R_(e,t){const[n,o]=Pk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-J5){a=d;continue}a=f===h?l:l+(d-l)*(i-J5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function W5(e){e.lab=null,e.mode.fill(al),e.al.fill(0)}function F_(e){const t=u.dlLab;if(!t){e.lab&&W5(e);return}e.lab!==t&&(W5(e),e.lab=t);const n=am(),o=ld()>0,r=cd(t),{cases:s}=t,i=Bk(t),a=sd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>Fk(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Dk[p].v*.8)*bn.chute;if(m===al){if(n<=0||o||e.alea()>T_)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),k=b+A+e.alea()*(w-2*A),E=Lk(s[M],k)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(L>=0?h(L,k,E.y):E.y)+2,e.mode[p]=Gd,e.al[p]=0;continue}const x=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?al:Gd;continue}if(m===Gd){const M=e.x[p];let b=e.y[p]+y;const w=Ek(s[x],M,e.y[p],f)?.[1];if(!w)e.mode[p]=Vu;else{const A=r.bords[x]?.[w.k];if(A>=0){const k=h(A,M,w.y)-V5;if(b>=k){b=k;const E=B_(t,r,x,w.k,e.alea);E?(e.mode[p]=Hg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=Vu}}else b>=w.y&&(A===im?e.ici[p]=s[x].nb[w.k]:e.mode[p]=Vu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Hg){const M=e.dir[p],b=e.x[p]+M*bn.glisse;let w=x,A=e.bord[p],k=!1;for(let E=0;E<32;E++){const[L,P]=Pk(Si(s[w],A));if(M<0?b>=L:b<P)break;const T=$k(t,r,w,A,M);if(!T){k=!0;break}w=T.i,A=T.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,k)e.mode[p]=Vu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,b,Sk(Si(s[w],A),b))-V5);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=Gd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=al)}}}function $_(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?id(e):1,s:t?u.dlS:0,tau:ld(),mol:sd(),q:u.dlJeuT,reduit:oe()}}const H5=14;function I_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*nm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function q_(e,t){const n=cd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:wk(t.f,a.rang);d>.001&&i.push(I_(a.base,d));continue}const c=Rk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=H5*(1-Math.exp(-l/H5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Ik=5;function __(e,t,n,o){const r=cd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:Fk(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+bn.respire*.35*Math.sin(n*.021+i*1.7),p=bn.brumeHaut*e.cote*h*(1-o/Ik),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function O_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[xk(e,t.mol,t.q)]}const An=16,y2=8,b2=4;let qr=null;function U_(e,t){if(!qr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;qr={c:n,x:o}}return(qr.c.width!==e||qr.c.height!==t)&&(qr.c.width=e,qr.c.height=t),qr.x}function Pu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function N_(e,t){const n=u.dlLab,o=u.dlPlan,r=am();if(!n||!o||r<=.001)return;const s=cd(n),i=$_(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?xk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:O_(n,i))Pu(e,[B],m,g),e.fill();e.globalAlpha=1;const x=c>0?er(c/(bn.retombee*60)):0,M=l?1:1+(bn.resserre-1)*(1-r),b=bn.portee*n.cote*(a?M:1)*(1+1.2*x),w=a?.35+.65*r:1-x,A=2/bn.flou,k=Math.ceil((h+2*An)*A),E=Math.ceil((p+2*An)*A),L=U_(k,E);if(!L||!qr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,k,E),L.setTransform(A,0,0,A,(An-f)*A,(An-d)*A);const P=s.droit||c>0?null:y??n.tour;P&&(L.save(),Pu(L,[P]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:T,debout:S}=q_(n,i);for(let B=0;B<y2;B++){const $=(B+1)*b/y2;L.globalAlpha=.04+.42*(1-B/y2),L.lineWidth=$,Pu(L,T,0,$/2),L.stroke()}for(let B=0;B<b2;B++){const $=(B+1)*b*.5/b2;L.globalAlpha=(.06+.5*(1-B/b2))*bn.debout,L.lineWidth=$,Pu(L,S,-$/2,0),L.stroke()}for(let B=0;B<Ik;B++)L.globalAlpha=bn.brume*.24*(a?r:1),Pu(L,__(n,i,t.image,B)),L.fill();P&&L.restore();const R=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,$)=>R.addColorStop($/Math.max(1,t.teintes.length-1),B)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=R,L.fillRect(f-An,d-An,h+2*An,p+2*An),e.globalAlpha=w,e.drawImage(qr.c,0,0,(h+2*An)*A,(p+2*An)*A,m+f-An+i.s,g+d-An,h+2*An,p+2*An),e.globalAlpha=1}function Q_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=ld()>0?1:am();if(a<=0)return;const c=Bk(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===al||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,x=Dk[p].l;e.moveTo(g,y),t.mode[p]===Hg?e.lineTo(g-t.dir[p]*x*.8,y):t.mode[p]===Vu?e.lineTo(g+.5,y):e.lineTo(g,y-x),h=!1}h||(e.strokeStyle=r(bn.encreGouttes*a*d/f),e.stroke())}}const x2=2026,j_=7e3,G_=2200,zd=1500,Y5=10,cl=.4,z_=2,V_=8e6;function J_(e,t,n){return n*cl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function W_(e,t,n){const o=e*2*t*(1+2*cl),r=Math.min(z_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(V_/o)):r}function*H_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*cl),i=W_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=zo(x2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=ze.fond,c.fillRect(0,0,r,s);const d=(x,M,b,w,A)=>{for(const k of[0,-s,s])if(!(k&&(M+k+b<=0||M+k-b>=s)))for(const E of[-r,0,r]){const L=c.createRadialGradient(x+E,M+k,0,x+E,M+k,b);L.addColorStop(0,`rgba(${w},${A})`),L.addColorStop(1,`rgba(${w},0)`),c.fillStyle=L,c.fillRect(x+E-b,M+k-b,2*b,2*b)}},h=x=>J_(x,r,n);for(let x=0;x<6;x++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?ze.nebuleuses[0]:ze.nebuleuses[1],.12);yield;for(let x=0;x<90;x++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?ze.lueurs[0]:ze.lueurs[1],.07),x%Y5===Y5-1&&(yield)}for(let x=0;x<j_;x++){const M=l()*r,b=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?ze.etoiles[0]:ze.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,b,l()<.94?.8:1.5,l()<.94?.8:1.5),x%zd===zd-1&&(yield)}for(let x=0;x<40;x++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,ze.poussiere,.5)}yield;for(let x=0;x<G_;x++){c.fillStyle=`rgba(${ze.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),x%zd===zd-1&&(yield)}const p=r*.3,m=n*cl+n*.22,g=n*.07;Y_(c,r,s,{x:p,y:m,r:g},zo(x2+1)),yield,X_(c,p,m,g,i,zo(x2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*cl,densite:i}:null}function Y_(e,t,n,o,r){const s=ze.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?ze.etoiles[0]:ze.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,x]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-x*h,m+y*h,c+x*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-x*h),e.lineTo(m+y*h,c+x*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function X_(e,t,n,o,r,s){const i=ze.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=ze.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=ze.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[w,A,k]of i.mers){const E=h.createRadialGradient(w*o,A*o,0,w*o,A*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((w-k)*o,(A-k)*o,2*k*o,2*k*o)}for(let w=0;w<i.crateres;w++){const A=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(A)*k*o,L=Math.sin(A)*k*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,L,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,L,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,L,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=w=>{const A=e.globalAlpha;e.globalAlpha=A*w,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=A};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const x=document.createElement("canvas");x.width=f,x.height=f;const M=x.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const b=10;M.fillStyle="#000",M.globalAlpha=1/b;for(let w=0;w<b;w++){const A=i.terminateur+i.flou*(w/(b-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),A>=0?M.ellipse(0,0,Math.max(.001,A*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-A*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(x,0,0),y(1)}const _r=ze.filantes;function K_(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/_r.periode),r=Math.max(0,_r.periode-_r.duree),s=o*_r.periode+Fe(8,o,0,0)*r,i=(e-s)/_r.duree;if(i<0||i>1)return null;const a=Fe(8,o,1,0)<.5?-1:1,c=.25+Fe(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=_r.course*t,h=a>0?t*(.08+Fe(8,o,3,0)*.55):t*(.37+Fe(8,o,3,0)*.55),p=n*(.06+Fe(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,x=_r.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*x,qy:y-f*x,eclat:Math.sin(Math.PI*i)}}function Z_(e,t,n,o,r,s){const i=K_(t,r,s);if(!i||i.eclat<=.01)return;const a=ze.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=_r.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=_r.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const Yg=375,eO=(e,t,n)=>e+(t-e)*n,tO=(e,t)=>(e%t+t)%t,k1=4;function qk(){return{debut:Je,fin:xr()}}const nO=Array.from({length:k1},qk);function Hx(e){return nO[e]??qk()}function oO(e,t){const{debut:n,fin:o}=Hx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function rO(e,t){return t>=Hx(e).fin}function _k(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function sO(e,t,n,o,r){return r.vit[e]*(n.d0+_k(o,t))/n.s0}function iO(e,t,n){const o=e.cretes[t],r=tO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return eO(o[s],o[s+1],r-s)}function aO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Ni(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Sc(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function cO(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:l}=t,f=e+q.profondeur,d=A8({avance:e}),h=mg(l,d),p=o1(l,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-q.entree,y=b=>vo.courbe*(mg(l,g(b))-h),x=b=>vo.courbe*(o1(l,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-x(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+x(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-x(b)*n}const a=t?z0(t.fin):1/0,c=[];for(let l=r;l>=o;l--){if(l*n>a)continue;const f=l*n-e,d=Math.max(q.proche,f),h=Math.min(q.loin,f+n,a-e);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/q.loin),1.2),m=l-o;c.push({k:l,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function Yx(e,t){const n=A8(e),o=-(mg(e.table,n)/(Math.PI/2)*t.w*vo.glisse),r=o1(e.table,n)/(Math.PI/4)*t.h*vo.leve*vo.glisse,s=cl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Ok(e){return e.sortie<0?0:Math.min(1,e.sortie*_/ve.blanc)}function Uk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=zB(e)+2.4*o*o,s=e.bouchon?dx(e.bouchon).profondeur:t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function lO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Se=(e,t)=>`rgba(${e.join(",")},${t})`,X5=4,K5=.03,Tu=3,uO=.012,Ju=(e,t)=>(e%t+t)%t,hs=10.5,Xx=.4,Nk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Kx=Nk(J),zr=Nk(Ue),fO=Kx.map((e,t)=>Math.round(e+(zr[t]-e)*.42)),dO=Kx.map((e,t)=>Math.round(e+(zr[t]-e)*.21));function Qk(e,t,n,o,r){const s=oe(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-en.ecrase,1+en.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(J);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Se(fO,.85*en.volume)),l.addColorStop(.45,Se(dO,.5*en.volume)),l.addColorStop(1,Se(Kx,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const x=y?sB(r.balle,r.w,_*en.flou*y):r.balle,M=en.couture.force*(y?.4:1)/(f>1?1.25:1);aB(x,o).forEach((b,w)=>{if(b.length){e.lineWidth=en.couture.large*o*[.55,.8,1][w],e.strokeStyle=Se(zr,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Se(q.sombre,0)),l.addColorStop(1,Se(q.sombre,.85*en.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Se(q.lumiere,.55*en.verre)),l.addColorStop(1,Se(q.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Se(zr,.35*en.reflet)),l.addColorStop(1,Se(zr,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Se(zr,.9*en.reflet)),l.addColorStop(1,Se(zr,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Xx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function hO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=c8(e.roulis),s=w8(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=en.cahots*t*Math.sin(Math.PI*i),c=en.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function pO(e,t,n){return new DOMMatrix().translateSelf(t.x+Ju(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function mO(e,t,n,o=Ue,r=Ok(t)){if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function gO(e,t,n,o,r){const s=z0(t.fin)-t.avance,i=o[0];if(!i||s>q.loin||s<q.proche||i.z1<s-1e-6)return;const a=ki,{cx:c,cy:l,f}=n,d=q.cases,h=Math.PI*2/d,[p,m]=Sc(i,s),g=Math.pow(Math.max(0,1-s/q.loin),1.2),y=t.bouchon?cu(t.bouchon):-1,x=y>0?Math.exp(-y*3):0,M=c+f*p/s,b=l-f*m/s,w=f*q.boule*a.loge/s,A=()=>{for(let L=0;L<d;L++){const P=L*h+t.tour,T=c+f*(a.gorge*Math.cos(P)+p)/s,S=l-f*(a.gorge*Math.sin(P)+m)/s;L?e.lineTo(T,S):e.moveTo(T,S)}e.closePath()},k=a.onde.verre*r(z0(t.fin));e.beginPath(),A(),e.moveTo(M+w,b),e.arc(M,b,w,0,Math.PI*2,!0),e.fillStyle=Se(q.verre,Math.min(.9,a.fond.voile+a.fond.choc*x+k)*g),e.fill("evenodd"),e.beginPath(),A(),e.lineWidth=1,e.strokeStyle=Se(q.clair,.45*g),e.stroke(),e.beginPath(),e.arc(M,b,w,0,Math.PI*2),e.fillStyle=Se(q.sombre,.75*g),e.fill();const E=e.createRadialGradient(M,b,w*.7,M,b,w*1.25);E.addColorStop(0,Se(q.lumiere,0)),E.addColorStop(.75,Se(q.lumiere,.35*g)),E.addColorStop(1,Se(q.lumiere,0)),e.beginPath(),e.arc(M,b,w*1.25,0,Math.PI*2),e.fillStyle=E,e.fill(),e.beginPath(),e.arc(M,b,w,0,Math.PI*2),e.strokeStyle=Se(q.lumiere,.7*g),e.stroke()}function yO(e,t,n,o,r,s){const i=ki,a=cu(t);if(a<=0)return;if(a<i.lueur.duree){const d=a/i.lueur.duree,h=Math.exp(-d*3.2)*i.lueur.force,p=r*(1.02+(s?0:i.lueur.ouvre*(1-Math.pow(1-d,3))));for(const[m,g]of[[.9,1.2],[.35,3],[.18,6],[.08,11]])e.beginPath(),e.arc(n,o,p,0,Math.PI*2),e.lineWidth=g,e.strokeStyle=Se(zr,h*m),e.stroke()}const c=a-i.respire.apres;if(c>0&&c<i.respire.duree&&(e.beginPath(),e.arc(n,o,r*1.04,0,Math.PI*2),e.lineWidth=2,e.strokeStyle=Se(zr,Math.sin(c/i.respire.duree*Math.PI)*i.respire.force),e.stroke()),s)return;const[l,f]=i.vie;for(let d=0;d<i.eclats;d++){const h=l+(f-l)*zn(d,0,31,0);if(a>h)continue;const p=a/h,m=zn(d,0,32,0)*Math.PI*2,g=r*(1.02+(.6+1.4*zn(d,0,33,0))*(1-Math.pow(1-p,2))*.9),y=.6+1.4*zn(d,0,34,0);e.save(),e.translate(n+Math.cos(m)*g,o+Math.sin(m)*g),e.rotate(m),e.fillStyle=Se(q.lumiere,.9*(1-p)),e.fillRect(-y*1.6,-y*.35,y*3.2,y*.7),e.restore()}}function Xg(e,t,n,o){const r=Ni(n),{cx:s,cy:i,f:a}=r,c=q.cases,l=q.longueur,f=Math.PI*2/c,d=o?.rogne??n,h=q.paroi,p=h.lignes;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const m=oe(),g=t.bouchon;if(g&&!m){const P=fB(g);e.translate(P.x,P.y)}const y=ki,x=P=>g&&!m?uB(g,t.fin,P):0,M=(P,T,S,R=1)=>s+a*(R*Math.cos(P)+S)/T,b=(P,T,S,R=1)=>i-a*(R*Math.sin(P)+S)/T,w=[],A=cO(t.avance,t);gO(e,t,r,A,x);for(const P of A){const{k:T,z0:S,z1:R,fondu:B}=P;if(o&&a/R>o.rayonMax)continue;const[$,I]=Sc(P,S),[F,O]=Sc(P,R),U=ga(t,T),W=ga(t,T-1),V=Z=>!!U&&U.trous[Ju(Z,c)]===1,te=Z=>!!W&&W.trous[Ju(Z,c)]===1,X=R+t.avance>t.fin,be=X?4:1;for(let Z=0;Z<be;Z++){const ne=S+(R-S)*Z/be,fe=S+(R-S)*(Z+1)/be,[je,me]=be>1?Sc(P,ne):[$,I],[Mn,Ts]=be>1?Sc(P,fe):[F,O],Xt=X?hg(t.fin,ne+t.avance):1,qt=X?hg(t.fin,fe+t.avance):1,Mt=wn=>{const Ds=wn*f+t.tour,cc=Ds+f;e.moveTo(M(Ds,ne,je,Xt),b(Ds,ne,me,Xt)),e.lineTo(M(cc,ne,je,Xt),b(cc,ne,me,Xt)),e.lineTo(M(cc,fe,Mn,qt),b(cc,fe,Ts,qt)),e.lineTo(M(Ds,fe,Mn,qt),b(Ds,fe,Ts,qt)),e.closePath()},dn=x((ne+fe)/2+t.avance),ke=X?Math.min(1,Math.abs(qt-Xt)/Math.max(1e-4,fe-ne)*1.4):0;e.beginPath();for(let wn=0;wn<c;wn++)V(wn)||Mt(wn);e.fillStyle=Se(q.verre,Math.min(.9,q.voile*h.voile+y.tourne*ke+y.onde.verre*dn)*B),e.fill();const Rr=Math.pow(Math.max(0,1-ne/q.loin),p.fuite)*B;if(Rr>.01){const wn=YT=>{e.beginPath();for(let Ym=0;Ym<p.n;Ym++){const vu=t.tour+(Ym+.5)*Math.PI*2/p.n+YT;V(Math.floor(Ju(vu-t.tour,Math.PI*2)/f))||(e.moveTo(M(vu,ne,je,Xt),b(vu,ne,me,Xt)),e.lineTo(M(vu,fe,Mn,qt),b(vu,fe,Ts,qt)))}},Ds=Math.max(p.fine,Math.min(p.epaisse,p.largeur/ne)),cc=1+y.onde.lignes*dn/p.force;wn(0),e.lineWidth=Ds,e.strokeStyle=Se(q.clair,Math.min(1,p.force*Rr*cc)),e.stroke(),wn(p.filet.ecart),e.lineWidth=Math.max(p.fine*.7,Ds*p.filet.largeur),e.strokeStyle=Se(q.clair,p.filet.force*Rr),e.stroke()}}if(X)continue;const Q=T*l-t.avance,N=(S+R)/2;if(U?.givre&&Q>q.proche&&N<q.givre){const Z=Math.min(1,(q.givre-N)/2)*B,ne=1/Q,fe=1/(Q+l),je=(P.xb-P.xa)/l,me=(P.yb-P.ya)/l,Mn=P.xa-je*P.za,Ts=P.ya-me*P.za,Xt=(ke,Rr)=>s+a*je+a*(Math.cos(ke*f+t.tour)+Mn)*(ne+(fe-ne)*Rr),qt=(ke,Rr)=>i-a*me-a*(Math.sin(ke*f+t.tour)+Ts)*(ne+(fe-ne)*Rr),{pointes:Mt,cristaux:dn}=U.givre;e.beginPath();for(let ke=0;ke+5<Mt.length;ke+=6)e.moveTo(Xt(Mt[ke],Mt[ke+1]),qt(Mt[ke],Mt[ke+1])),e.lineTo(Xt(Mt[ke+2],Mt[ke+3]),qt(Mt[ke+2],Mt[ke+3])),e.lineTo(Xt(Mt[ke+4],Mt[ke+5]),qt(Mt[ke+4],Mt[ke+5])),e.closePath();e.fillStyle=Se(q.pointe,.18*Z),e.fill(),e.lineWidth=.8,e.strokeStyle=Se(q.pointeTrait,.6*Z),e.stroke(),e.beginPath();for(let ke=0;ke+3<dn.length;ke+=4)e.moveTo(Xt(dn[ke],dn[ke+1]),qt(dn[ke],dn[ke+1])),e.lineTo(Xt(dn[ke+2],dn[ke+3]),qt(dn[ke+2],dn[ke+3]));if(e.strokeStyle=Se(q.cristal,.85*Z),e.stroke(),N>.5){const[ke,Rr]=Sc(P,N);for(let wn=0;wn<c;wn++)V(wn)&&w.push([T,wn,N,ke,Rr])}}const Y=Ju(T,h.joint)===0,K=Z=>{e.beginPath();for(let ne=0;ne<c;ne++){const fe=ne*f+t.tour;!Z&&V(ne)!==V(ne-1)&&(e.moveTo(M(fe,S,$),b(fe,S,I)),e.lineTo(M(fe,R,F),b(fe,R,O))),(Z?!(V(ne)&&te(ne)):V(ne)!==te(ne))&&(e.moveTo(M(fe,S,$),b(fe,S,I)),e.lineTo(M(fe+f,S,$),b(fe+f,S,I)))}},ae=Math.max(.3,Math.min(2.4,1.4/S));for(const Z of Y?[!1,!0]:[!1]){const ne=Z?h.jointForce:1;K(Z),e.lineWidth=(Z?ae*.6:ae)+1.4,e.strokeStyle=Se(q.clair,q.lisere*ne*B),e.stroke(),e.lineWidth=Z?ae*.6:ae,e.strokeStyle=Se(q.sombre,.95*ne*B),e.stroke()}}if(w.length&&!oe()){const P=t.age*_,T=Array.from({length:X5*Tu},()=>[]);let S=0,R=0;const B=(I,F,O,U)=>{const W=Math.max(q.proche,F);U.push(M(I,W,S,O),b(I,W,R,O))};for(const[I,F,O,U,W]of w){S=U,R=W;const V=(F+.5)*f+t.tour,te=Math.pow(Math.max(0,1-O/q.loin),1.2)*.45*q.brume;for(let X=0;X<q.filets;X++){const be=zn(I,F,20,X),Q=zn(I,F,21,X),N=zn(I,F,22,X),Y=(P*.42+X/q.filets+N)%1,K=.42*Math.sin(Math.PI*Y)*te*Math.min(1,O/3);if(K<uO)continue;const ae=Math.max(.8,Math.min(3.5,5/O))*(.6+Q),Z=[];for(const je of[Math.max(0,Y-.05),Y])if(je<.72){const me=yt(je/.72);B(V+(be-.5)*f*5*(1-me),O+(Q*1.6-.3)*l*5*(1-me),.97,Z)}else{const me=(je-.72)/.28;B(V+(N-.5)*f*.8*me,O+(N-.5)*l*me,1+me*.9,Z)}if(Math.hypot(Z[2]-Z[0],Z[3]-Z[1])<1)continue;const ne=Math.min(X5-1,Math.floor(K/K5)),fe=Math.min(Tu-1,Math.floor(ae/1.4));T[ne*Tu+fe].push(...Z)}}e.lineCap="round",e.strokeStyle=Se(q.brumeTeinte,1);const $=e.globalAlpha;T.forEach((I,F)=>{if(I.length){e.globalAlpha=$*(Math.floor(F/Tu)+.5)*K5,e.lineWidth=(F%Tu+.5)*1.4,e.beginPath();for(let O=0;O+3<I.length;O+=4)e.moveTo(I[O],I[O+1]),e.lineTo(I[O+2],I[O+3]);e.stroke()}}),e.globalAlpha=$,e.lineCap="butt"}const k=Uk(t,r),E=lO(t,oe()),L=e.globalAlpha;if(e.globalAlpha=L*E,E>0&&(o?.zephyr??!0)){const P=oe(),T=hO(t,k.r,P||t.chute>=0||!!g),S=k.x+T.x,R=k.y+T.y,B=g&&!P?dB(Np(g,g.pas*_).enfonce):1,$=k.r*B,I=()=>Qk(e,S,R,$,{balle:t.balle,w:t.sortie>=0?[0,0,0]:VB(t),contact:c8(t.roulis),lisere:t.eclair>0?qp:Ue});o?.balle?o.balle(e,S,R,$,I):I(),g&&yO(e,g,S,R,k.r,P)}e.globalAlpha=L,e.restore()}function jk(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function Z5(e,t){return t(zo(e.graine))}function Zx(e){return 1+e.chutes+e.refaits}function bO(e,t){const n=Zx(t);if(n<=1)return e;const o=jf(e.traces.map((r,s)=>s),zo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function ev(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function xO(e,t,n=!1){return!e||!e.apresUnFaux||n?0:Math.max(0,1-ev(e,t)/ux.blanc)}function tv(e,t,n,o=!1){return e?Math.max(Ok(e),xO(t,n,o)):0}function vO(e,t,n=!1){return!e||e.apresUnFaux||n?1:Math.min(1,ev(e,t)/ux.fondu)}function MO(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=ev(e,t),{vient:r,tient:s,part:i}=ux.etiquette,a=`Essai ${Zx(e)}`;if(o>=i)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=s?1:1-(o-s)/(i-s);return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const e4=e=>`${e} fois`;function wO(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${e4(e.chutes)} · Tube refait ${e4(e.refaits)}`}function AO(e){return`On recommence : essai ${Zx(e)+1}.`}const tf=Math.PI*2,Gk=(e,t,n)=>Math.max(t,Math.min(n,e)),Kg=e=>{const t=Gk(e,0,1);return t*t*(3-2*t)};function CO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function zk(e,t,n,o=!1){const r=Ni(n);return B$(o?Math.min(e,BC):e,t,{x:r.cx,y:r.cy})}function kO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Ni(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,l=c?Yx(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-Lr)*_*q.derive,d=o?-1:Math.max(0,e.gcT-Lr)*_;return{...a,couvre:!0,papier:tv(c,e.gcEssais??null,e.gcT,o),decal:{x:f+l.x,y:l.y},ciel:d}}case"retour":return a;default:{const c=Zo(e.gcT),l=zk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-Kg((l.r-.85*d)/(.25*d)))*IC(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/Yf(t,i),couvre:f>=1||l.r>0&&CO(l,t),fondu:f,anneau:Math.min(1,wl.anneau*h*(1+r)),largeur:At.point.contour*t.h/re.ecranRef,fil:wl.fil*(1-Kg(c.entree/.6))}}}}function Vk(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=wl.pluie;return Kg((e.gcT*_-t)/(n-t))}case"retour":return iI(Math.max(0,e.gcRetour)*_);default:return 1}}function nv(e=u){return e.gcPhase!=="none"}const Du=3;function LO(e=u,t=null){const n=o=>Math.round(Gk(o,0,1)*8)*Du;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Du]:rO(k1-1,e.gcT)?[3*Du]:[];case"tube":case"choix":return[Du,n(tv(e.gcTube,e.gcEssais??null,e.gcT,oe()))];case"retour":return[2*Du,n(jC(Math.max(0,e.gcRetour)*_))];default:return[]}}const Jk=[1024,512,256,128,64];let Mr=null,Wu=null,L1="",Tl=[],vh="",Pc=null;function ov(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(pO(e,{x:0,y:0},r)))}function*EO(e,t,n){const o=[];let r=null;for(const s of Jk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);ov(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,tf),a.fill(),r=i,o.unshift(i),yield}Wk(Tl),Tl=o}function Wk(e){for(const t of e)t.width=0}function SO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==L1&&(L1=r,vh="",Pc=null,Wu=H_(e,t.w,t.h,o)),Wu){const a=Wu.next();a.done&&(Mr=a.value,Wu=null);return}if(!Mr||!n.sphere)return;const s=Yf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==vh&&(vh=i,Pc=EO(Mr,n.fond,s)),Pc&&Pc.next().done&&(Pc=null)}function PO(){Mr=null,Wu=null,L1="",Wk(Tl),Tl=[],vh="",Pc=null}function TO(e,t,n,o,r=0){if(u.gcPhase==="none")return L1&&PO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=kO(u,s,i,oe(),r);return a&&SO(e,s,a),a}function Hk(e,t,n,o,r,s,i,a){Mr?(ov(Mr,n,o,t.fond,t.decal),e.fillStyle=Mr.motif):e.fillStyle=ze.fond,e.fillRect(r,s,i,a)}function DO(e,t,n){e.fillStyle=ze.fond,e.fillRect(0,0,t,n)}function BO(e,t,n,o){if(t.papier<1){const r=t.sphere;Hk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&Z_(e,t.ciel,0,0,n,o)}Yk(e,t,n,o)}function RO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Tl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Jk[0]&&!Tl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,tf),Mr&&!c?(ov(Mr,s,t.echelle,t.fond,t.decal),e.fillStyle=Mr.motif):e.fillStyle=ze.fond,e.fill()}if(t.anneau>.004&&FO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+wl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,tf),e.lineWidth=wl.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Hk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function FO(e,t,n,o){const[r,s,i]=wl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,tf),e.arc(t.x,t.y,t.r,0,tf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function Yk(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ue,e.fillRect(0,0,n,o),e.globalAlpha=r}const t4=Math.PI*2,Mh=(e,t,n)=>Math.max(t,Math.min(n,e)),n4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Tc=(e,t=1)=>`rgba(${Math.round(Mh(e[0],0,255))},${Math.round(Mh(e[1],0,255))},${Math.round(Mh(e[2],0,255))},${t})`,nn=4,v2=3;function $O(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=t4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+t4*$x(e,c,31,7))}),r*Me.monts.ondulation*o}function IO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-nn;f<=t+nn;f+=nn){const d=f+o.dec;c.push(o.crete(d)+$O(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-nn,n+20),c.forEach((h,p)=>e.lineTo(-nn+p*nn,h+f)),d&&(e.lineTo(t+nn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=Me.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<v2;h++){const p=1-(h+1)/v2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(v2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=Me.monts.perleLarg*s,d=Me.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=Tc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&Me.monts.granulation>0&&(e.globalAlpha=Me.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function qO(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=jC(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=Tc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const l=n/375,f=m1(o,n),d=Me.ciel,h=d.perle*l,p=d.traine*l;if(f.y-(h+p+d.ondulation*l)>=n)return;const m=A=>{const k=[];for(let E=-nn;E<=t+nn;E+=nn)k.push(f.y+H$(E,l)+A);return k},g=(A,k)=>{if(e.beginPath(),A.forEach((E,L)=>e.lineTo(-nn+L*nn,E)),k)for(let E=k.length-1;E>=0;E--)e.lineTo(-nn+E*nn,k[E]);else e.lineTo(t+nn,n+2),e.lineTo(-nn,n+2);e.closePath()},y=n4(r,s,Mh(f.y/n,0,1)),x=n4(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,Tc(x,0)),b.addColorStop(1,Tc(x,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=Tc(x),g(M,w),e.fill(),e.fillStyle=Tc(i),g(w,null),e.fill()}const o4=Math.PI*2,_O=(e,t,n)=>Math.max(t,Math.min(n,e)),hc=e=>{const t=_O(e,0,1);return t*t*(3-2*t)},Vd=re.montee+re.effondrement+re.entree;function OO(e,t=!1){const n=vt(e)*_,o=re.montee,r=Zo(e).montee,s=T$(e),i=n>=0&&n<Vd,a=1-hc((n-dc.b)/Math.max(.05,Vd-dc.b)),c=hc((n-o)/Math.max(.1,dc.milieu-o)),l=(.25*hc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-IC(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=Vd-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=re.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:dt.allonge*hc((n-(dc.milieu-y))/y)*(1-hc((n-dc.milieu)/Math.max(.1,Vd-dc.milieu))),angle:g?dt.tours*o4*hc(m):0,vit:g?dt.tours*o4*6*m*(1-m)/dt.tourDuree:0}}function UO(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function NO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function QO(){return{x:0,y:0,w:j.largeur,h:j.hauteur}}function jO(){return{x:j.origine.x,y:j.origine.y,w:u.width,h:u.height}}function fu(e=u.gcT,t=oe()){const n=j.origine,o=`${e}|${+t}|${j.largeur}|${j.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Bu.get(o);if(r)return r;const s=zk(e,QO(),jO(),t);return Bu.size>=GO&&Bu.delete(Bu.keys().next().value),Bu.set(o,s),s}const GO=8,Bu=new Map;function Dl(e=u.gcT,t=oe()){const n=fu(e,t);return{x:n.x-j.origine.x,y:n.y-j.origine.y,r:n.r}}const zO=2;function ll(){return{x:-j.origine.x,y:-j.origine.y,w:j.largeur,h:j.hauteur}}function Xk(){const e=Ni({x:0,y:0,w:u.width,h:u.height});return Yf(ll(),{x:e.cx,y:e.cy})}function rv(e=oe()){return{sphere:t=>Dl(t,e),rFin:Xk(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function VO(){const e=j.origine;return`${j.largeur}|${j.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const JO=Math.PI*2,pc=ze.fondRgb.join(","),WO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function sv(e=u,t=oe()){if(!WO(e))return null;const n=OO(e.gcT,t),o=bC(),r=Math.max(0,Math.min(1,(n.t-re.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const E1={copie:0,pose:0,appels:0};function cm(e,t,n){E1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),E1.appels++}const r4=new WeakMap;function Kk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=r4.get(t);n||(n=document.createElement("canvas"),r4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),E1.copie+=n.width*n.height,n):null}function Zk(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const eL=()=>(j.hauteur||375)/re.ecranRef;function tL(e,t,n,o,r,s,i){const a=eL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Kk(e);if(!c)return;const l=c.height/n,f=j.hauteur||n,d=s.ondule*a,h=UO(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Zk(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const x=g*l,M=Math.min(c.height-x,(y-g)*l+1);M<=0||(e.drawImage(c,0,x,c.width,M,h[m],g,t,M/l),cm(e.canvas,c.width,M))}e.restore()}const s4=new WeakMap;function nL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=s4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},s4.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),Zk(l,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),l.globalAlpha=.24*(1-1/(dt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=dt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),E1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),cm(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function i4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function HO(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=eL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${pc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${pc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${pc},0)`),e.fillStyle=a,i4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${pc},${i})`),c.addColorStop(.6,`rgba(${pc},${.6*i})`),c.addColorStop(1,`rgba(${pc},0)`),e.fillStyle=c,i4(e,t,n,o,a)}}function YO(e,t,n,o,r){!o||!r||o.r<=0||(tL(e,t,n,o,0,r,!1),nL(e,t,n,o,r))}function XO(e,t,n){const o=sv();if(!o||!bC().surLeVol)return;const r=fu();if(r.r<=0)return;const s=j.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,tL(e,t,n,i,s.y,o,!0),nL(e,t,n,i,o),e.restore()}let Hu=!1;function KO(){return Hu}function ZO(e=document.body){const t=sv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-JO*dt.tours)<1e-4){Hu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Hu=!1);return}const o=fu(),r=j.largeur,s=j.hauteur,i=NO(n,o.x,o.y,r,s);Hu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Hu=!0}let Zg=null,wh=null;function a4(){Zg=null,wh=null}const eU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function tU(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return wh&&a4(),null;const s=u.gcDefile;wh!==s&&(a4(),wh=s);const i=u.gcT,a=n();Zg??={d0:t-_k(s,i),s0:e/Yg};const c=Zg,l=e/Yg,f=Array.from({length:k1},(h,p)=>sO(p,i,c,s,a)*l),d=i>=Hx(k1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-eU(oO(p,i)):1)}}const nU="nom-juste",ps=1200,Bl=1e3,oL=Math.round(Ne.de*to),rL=Math.round(At.duree*to)-oL,Js=[0,1,2].map(e=>At.calme+e*(At.onde.fin+At.entre)-(e===2?At.point.monte:0));function sL(e){for(let t=0;t<Js.length-1;t++)if(e<Js[t]+At.onde.fin)return Js[t];return Js[Js.length-1]}function oU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-sL(t)}const c4=Math.atan(Math.PI)/Math.PI,rU=1/(Math.sin(Math.PI*c4)*Math.exp(-c4));function sU(e,t,n){const o=At.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Ah(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=At.onde.queue||t<=0)return 0;const o=e.creux*rU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function iU(e,t,n=At.onde.couture){const o=[],r=Math.max(0,e.R-At.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Ah(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),x=Ah(e,y);if(Math.max(l,x)-Math.min(c,x)>n&&f>a){d(f),a=f;const M=Ah(e,f);c=Math.min(M,x),l=Math.max(M,x)}else c=Math.min(c,x),l=Math.max(l,x);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const b0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Js[1]+At.onde.fin;function aU(e,t=At.point.coeurAcoup){const n=At.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*b0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*b0(e/n.monte):t+(1-t)*b0((e-n.monte)/n.retombe)}function cU(e,t,n=!1){const o=At.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<oL?rL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=b0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*b0(s/o.grandit),c=sL(s),l=c===Js[Js.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*aU(s-c,l)}}const lU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],uU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function iv(e){return e.etape==="meme"?uU:lU}function l4(e,t){const n=cs.couleurs;return e==="meme"&&t?n[t]:n[e]}function fU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function iL(e){return e!=="retenir"}function av(e){return e!=="esquiver"}const dU=1/60,hU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pU(e,t,n,o=!1){const r=cs,s=((n-e.debut)*dU-t*r.entre)/r.allume;return o?s>=0?1:0:hU(s)}const lm=(e,t,n)=>Math.max(t,Math.min(n,e)),na=(e,t,n)=>e+(t-e)*n,nf=e=>{const t=lm(e,0,1);return t*t*(3-2*t)},M2=Math.PI*2,mU=(e,t)=>(e%t+t)%t,Ua=ws+Math.round(qe.zephyr.spirale*re.effondrement/_);function aL(e){return 1-(1-lm((vt(e)-Ua)/(vt(Lr)-Ua),0,1))**2}function gU(e){const t=Zo(e).effondrement,n=qe.zephyr;return nf((t-n.rouleDe)/n.rouleEn)}function w2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function cL(e){const t=Ni(e);return{...Uk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function yU(e,t){const n=t.sphere(e),o=cL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/hs,s:n}}function bU(e,t,n){const o=qe.zephyr,r=cL(n.cadre).r/hs,s=nf((vt(e)-Ua)*_/o.retrecit),i=n.sphere(ws).r,a=i>0&&n.rFin>i&&t.r>0?lm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return na(na(1,o.fond,s),r,nf((a-.25)/.75))}function lL(e,t){const n=qe.zephyr,o=t.sphere(Ua),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=mU(Math.PI/2-i,M2)+M2*n.tours,l=xU,f=Math.min(n.prise,l),[d,h]=uL(f,l,l);let p=2*M2*kr.elan/kr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const xU=Math.max(.1,(vt(Lr)-vt(Ua))*_);function uL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function vU(e,t){const n=lm((vt(t)-vt(Ua))*_,0,e.duree),[o,r]=uL(Math.min(qe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function u4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function cv(e,t,n,o=!1){const r=Zo(e);if(e<ws||r.entree>=1)return null;const s=qe.zephyr,i=gU(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:DC(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=aL(e),c=n.sphere(e),l=nf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=lL(t,n),d=yU(e,n),h=na(s.plat,1,a),p=na(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+vU(f,e),g=Math.cos(m),y=Math.sin(m)*h,x=bU(e,c,n),M=nf(a/s.borneEn),b=s.marge*x+1,w=n.cadre,A=$=>na(Math.min(Math.max(0,$),b),b,M),k=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),P=w.y+w.h-A(w.y+w.h-t.y);let T=p;if(c.x>k&&c.x<E&&c.y>L&&c.y<P){const $=u4(c,g,y,k,E,L,P),I=n.sphere(Ua),F=Math.min(Math.max(0,t.x-w.x),b),O=Math.min(Math.max(0,w.x+w.w-t.x),b),U=Math.min(Math.max(0,t.y-w.y),b),W=Math.min(Math.max(0,w.y+w.h-t.y),b),V=u4(I,Math.cos(f.a0),Math.sin(f.a0),w.x+F,w.x+w.w-O,w.y+U,w.y+w.h-W),te=na(Math.max(1,f.d0/V),1,M);T=Math.max(0,w2(p,-1e9,$*te,s.borneDouce*M))}const S=w2(c.x+g*T,k,E,s.borneDouce*M),R=w2(c.y+y*T,L,P,s.borneDouce*M),B=na(1,s.regardTube,r.entree);return{x:S,y:R,echelle:x,roule:i,lisere:l,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const f4=new WeakMap,fL=()=>({beta:ve.vue,el:ve.regard}),ms=(e,t,n)=>Math.max(t,Math.min(n,e));function MU(e,t=!1){const n=e.traces.map(o=>mx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,vues:n.map(fL),zooms:n.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function wU(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*_-ve.parait)/ve.paraitEn;return t?n>=1?1:0:ms(n,0,1)}function AU(e){return e.sortie>=0&&e.sortie*_>=ve.parait+ve.paraitEn}function d4(e,t,n,o){return dL(o)(e,t,n)}function dL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function h4(e,t,n,o){let r=0,s=0,i=0;const a=fL();for(const l of t){const f=e.pts[l],d=e.sols[l],h=d4(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=d4(p,m,d,a),y=g[0]-h[0],x=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-x),s=Math.max(s,x)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function CU(e,t){const n=(t.h-ve.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+ve.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function lv(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-ve.haut-6,a=h4(e,[t],n.w-40,i-ve.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+ve.haut+2,boite:{x:n.x,y:n.y+ve.haut+ve.caseH,w:n.w,h:i-ve.caseH},ax:n.x+n.w/2,ay:n.y+ve.haut+ve.caseH+a.ay,e:a.e*o}}const r=CU(t,n);let s=f4.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,l)=>l),a=h4(e,i,r.w-16,r.h-ve.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+ve.caseH},f4.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+ve.caseH,w:r.w-4,h:r.h-ve.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function hL(e,t,n){const o=e.pts[t],r=e.sols[t],s=dL(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function p4(e,t,n,o){if(o<t.y+ve.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-ve.haut-6)/2;return ms(Math.floor((o-t.y-ve.haut)/r),0,1)*3+ms(Math.floor((n-t.x)/t.w*3),0,2)}function kU(e,t,n,o){if(e.grand>=0)return o<=t.y+ve.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-ve.haut-6)/2,s=ms(Math.floor((o-t.y-ve.haut)/r),0,1),i=t.y+ve.haut+s*r+2;return o>=i-8&&o<=i+24}const du=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function m4(e,t){du(e,t)&&(e.sel=t)}function uv(e,t){du(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function pL(e){return e.verdict<0&&e.coche>=0}function mL(e){return pL(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function hu(e){return e.choisi>=0&&e.choisi===e.iVrai}function LU(e,t,n,o){if(!du(e,t))return;const r=e.vues[t];r.beta=ms(r.beta+n*ve.tourParLargeur,-180,180),r.el=ms(r.el+o*ve.regardParHauteur,0,89)}function EU(e,t,n){du(e,t)&&(e.zooms[t]=ms(e.zooms[t]*n,ve.zoomMin,ve.zoomMax))}function SU(e,t,n){du(e,t)&&(e.zooms[t]=ms(n,ve.zoomMin,ve.zoomMax))}function gL(e,t){du(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function PU(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:ms(e.sel+t,0,n-1)}function TU(e){e.verdict>=0||(e.coche>=0?mL(e):e.sel>=0&&uv(e,e.sel))}function DU(e){e.verdict>=0&&e.verdict++}function BU(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/ve.encre)}function yL(e){return e.verdict>=0&&(!e.cache||hu(e))}function RU(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&yL(e)?1:.25,faux:t===e.choisi&&!hu(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const _o={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function FU(e,t,n){const o=e-t<_o.memoire,r=e-n<_o.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const $U=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Vr=[];let sr=null,g4=!1;function IU(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qU(){sr||(sr=document.createElement("canvas"),sr.className="etincelles",sr.setAttribute("aria-hidden","true"),document.body.appendChild(sr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(sr.width!==Math.round(t*e)||sr.height!==Math.round(n*e))&&(sr.width=Math.round(t*e),sr.height=Math.round(n*e));const o=sr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function _U(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function tn(e,t){return e+Math.random()*(t-e)}function yn(e,t){const[n,o,r]=bL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function bL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function OU(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=_o.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,yn(o,.85*r)),l.addColorStop(.35,yn(o,.35*r)),l.addColorStop(1,yn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=_o.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,yn(o,.45*r)),h.addColorStop(1,yn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,yn(o,.9*r)),p.addColorStop(1,yn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function UU(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+tn(-.4,.4),n+tn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function y4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function NU(e,t,n,o){const r=n?1:-1,s=Math.floor(_o.debit*o+Math.random());for(let i=0;i<s&&Vr.length<_o.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?tn(30,48):c==="gerbe"?tn(16,26):tn(_o.vieMin,_o.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Vr.push({x:e,y:t,vx:d?tn(-.4,.9)*r:tn(1.2,3.4)*r*f,vy:d?h*tn(1.1,2.3)*f:tn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&Vr.length<_o.max+8){const i=Math.round(tn(34,56));Vr.push({x:e,y:t-1,vx:tn(.15,.35)*r,vy:tn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function QU(e){e.lineCap="round";const t=[];for(let n=Vr.length-1;n>=0;n--){const o=Vr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=tn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Vr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=y4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(tn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+tn(-.5,.5),vy:o.vy*.5+tn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=y4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Vr.length<_o.max+12&&Vr.push(n);e.globalAlpha=1}function xL(e){requestAnimationFrame(xL);const t=qU();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of $U){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&_U(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>_o.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=FU(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;OU(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(UU(t,l,f,o.meche),NU(l,f,o.bout==="droite",o.meche))}QU(t)}function jU(){g4||IU()||typeof requestAnimationFrame!="function"||(g4=!0,requestAnimationFrame(xL))}function GU(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function vL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function fv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function zU(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function ML(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function VU(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:vL(r,i).trim(),boite:c,st:i})}return t}function um(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:vL(n,i),boite:s,st:i}}function wL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=VU(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),x=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!x||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:R,st:B}of n){M.font=fv(B),"letterSpacing"in M&&(M.letterSpacing=zU(B)),M.fillStyle=B.color;const $=M.measureText(S),I=parseFloat(B.fontSize)||16;M.fillText(S,R.left,ML($,I,R.top,R.height))}const b=M.getImageData(0,0,f,d).data,w=[],A=[];let k=1/0,E=-1/0,L=1/0,P=-1/0;for(let S=0;S<d;S++)for(let R=0;R<f;R++)(b[(S*f+R)*4+3]??0)<=8||(w.push(R),A.push(S),S<k&&(k=S),S>E&&(E=S),R<L&&(L=R),R>P&&(P=R));if(!w.length)return null;const T=GU(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:x,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:k,bas:E,gauche:L,droite:P,lignes:T}}function AL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Rl=_e.fil;function JU(e,t,n,o,r,s,i,a,c,l){const f=Rl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function WU(e){const t=Rl.effrite;return t.de+e/Math.max(1,Rl.points-1)*t.duree}function HU(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Rl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<WU(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function b4(e){return e.manges.every(Boolean)}function CL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Rl.minceEn));return e.larg*(1+(Rl.mince-1)*n)}const kL=Math.PI*2;function dv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Qi(e){return Math.abs(dv(e))}function oc(e){if(dv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function hv(e){return Math.max(qe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function pv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function YU(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),x=a(m,g);if(y>=0&&l.push(d,h),y>=0!=x>=0){const M=y/(y-x);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function LL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function mv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*kL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function S1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function XU(e){return XF(qe.pas)*e}function EL(e,t){return{parts:Math.max(qe.partsMin.rond,Math.round(kL*e/t)),anneaux:Math.max(qe.anneauxMin,Math.round(e/t))}}function KU(e,t,n,o){const{parts:r}=EL(n,o);return mv(e,t,n,Math.max(hv(n),3*r))}function SL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*qe.bougeX*a:0,m=h%s?(i()-.5)*qe.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function PL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function ZU(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const eN=1e-6;function tN(e,t){const n=t.length/2,o=dv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<eN)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,x=r[2*y],M=r[2*y+1],b=f(m,g),w=f(x,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(x-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const nN=1e-6,oN=64;function ey(e,t,n,o){const[r,s,i,a]=LL(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of SL(r,s,i,a,c,l,o)){const h=tN(d,e);h.length&&Qi(h)>nN&&f.push(h)}if(f.length>=n||c*l>=oN)return f;c++,l++}}function rN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function x4(e,t,n,o){if(ZU(e))return ey(e,t,n,o);const[r,s]=pv(e),i=Math.max(n,Math.round(rN(e)/t)),a=Math.max(qe.anneauxMin,Math.round(Math.sqrt(Qi(e)/Math.PI)/t));return PL(r,s,e,i,a,o)}function v4(e,t,n,o,r){const{parts:s,anneaux:i}=EL(n,o);return PL(e,t,KU(e,t,n,o),s,i,r)}function fm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function sN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||fm(e)&&!e.ar}function iN(e){return fm(e)&&!!e.ar||e.t==="heart"}const gv=2;function P1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function ud(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function fd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function aN(e,t,n,o){return cN(e,t,XU(n),o).map(oc)}function cN(e,t,n,o){const r=e.y??0,s=qe.partsMin;if(e.t==="dot"&&!e.ar)return v4(e.x,r,(e.s??0)*.5,n,o);if(fm(e)&&!e.ar)return x4(TL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Ms(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...SL(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...ey(f,n,s.forme,o),...ey(d,n,s.forme,o)]}case"bomb":return v4(e.x,r,ud(e),n,o);case"bombsq":{const i=fd(e),a=S1(e.x-i,r-i,2*i,2*i,3,qe.pointsCoin);return x4(a,n,s.carre,o)}default:return[]}}function TL(e){return oc(DL(e))}function DL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return mv(e.x,t,n*.5,hv(n*.5));case"square":return S1(e.x-n/2,t-n/2,n,n,4,qe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return S1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,qe.pointsCoin)}default:return[]}}function lN(e,t){const n=e.y??0;if(fm(e))return[DL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Ms(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=BL(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=ud(e);return[mv(e.x,n,o,hv(o))]}case"bombsq":{const o=fd(e);return[S1(e.x-o,n-o,2*o,2*o,3,qe.pointsCoin)]}default:return[]}}function BL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const M4=24,uN=22,ty=[12,21],RL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ty.join(" ")}${RL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function FL(e,t,n,o){const r=o/M4,s=a=>t+(a[0]-M4/2)*r,i=a=>n+(a[1]-uN/2)*r;e.moveTo(s(ty),i(ty));for(const[a,c,l]of RL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const yv=1.2;function of(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function dd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(J.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function $L(e,t,n,o,r,s,i=Op.lavis,a=fi.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,of(r,i.centre)),f.addColorStop(.75,of(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),FL(e,t,n,o),e.fill(),e.globalAlpha=l*s*fi.opacite,e.strokeStyle=dd(r,fi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const fN=(e,t,n)=>e+(t-e)*n,dN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Lo(e,t,n,o,r,s,i){const a=To.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?To.obstacle:1),c=(r()-.5)*2*To.ecart,l=To.loin*s*(.4+.6*r()),f=(r()-.5)*2*To.tourne,d=n*_/To.grandit,h=i===void 0?1:To.grain*fN(To.petit,1,dN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function IL(e){return!1}function qL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**To.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function hN(e,t){return 0}function w4(e,t){return 0}function no(e){return e/re.ecranRef}const ti=qe.obstacles;function pi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function pu(e,t){if(e.t==="couloir")return Ms(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function _L(e,t,n){return pu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function pN(e,t){let n=1/0;for(const[o,r,s,i]of pu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function A4(e,t,n){let o=n?1/0:-1/0;for(const r of pu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function mN(e,t,n){return pu(e,n).every(o=>o[2]<=t)}function Ls(){const e=Dl(Je,!1),t=j.origine,n=j.largeur||u.width,o=j.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Bx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function hd(e,t,n){return Na(e,t+e.ox,n+e.oy)}function Na(e,t,n){return b$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const ny=3;let Jd=null;function gN(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Jd&&Jd.cle===o)return Jd.t;const r=Math.max(1,Math.ceil(n/ny)),s=[];for(let a=0;a<=r;a++)s.push(hd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(qe.bordNoir*s.length)-1)];return Jd={cle:o,t:i},i}function C4(){return u.gcPhase!=="montee"||u.gcT<Je?!1:u.gcT>=gN(Ls())}function yN(e,t,n){const o=[];for(const[r,s,i,a]of pu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/ny)),p=Math.max(1,Math.ceil((d-l)/ny));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function bN(e,t){let n=1/0;for(const[r,s,i,a]of pu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=Ne.proche*c$(n-Rx(t.H),t.dmax);return d$(o)}function xN(e,t,n=u.gcT,o=!1,r=0){const s=bN(e,t);if(s>n+r)return s;const i=yN(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=hd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function Nc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:pi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??pi(e):pi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function OL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),oe()?Nc(e,"palit",o,o,n):sN(e)?Nc(e,"fendu",o,-1,n):iN(e)&&!(e.t==="heart"&&e.rare)?Nc(e,"entier",o,-1,n):Nc(e,"palit",o,o,n)}function UL(e){if((e.t==="bomb"||e.t==="bombsq")&&P1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function vN(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||UL(o),!o.gc)){if(!_L(o,e,t)){o.dead=!0;continue}o.gc=OL(o,n,!1)}}function MN(e,t,n){UL(e),t.x0=e.x,t.y0=pi(e);for(const o of aN(e,u.height,no(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function NL(){return 1-(1-ks())*us()}function oy(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function wN(e){return e.t==="gate"?(e.flash??0)>0?Da:Ze:J}function ry(e,t){const n=Dl(u.gcT,!1);return n.r>ti.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-ti.margeSphere}function QL(e,t,n,o,r,s,i=0){const a=u.height,c=jL(t,-o,-r),l=i?c:YU(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=pv(l),h=NL();return u.gcPremier.pieces.push({sorte:"eclat",p:Lo(f+j.origine.x,d+j.origine.y,n,{sorte:"obstacle"},s,no(a),Qi(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:_e.elan*o,encre:oy(wN(e),h),terne:oy(Ze,h),trait:i}),!0}function AN(e,t,n,o,r){const s=NL(),i=oy(au,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Lo(n+j.origine.x,o+j.origine.y,t,{sorte:"obstacle"},r,no(u.height)),rang:-1,larg:(e.s??0)*yv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:fi.large})}function CN(e){const[t,n,o,r]=LL(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function jL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function kN(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Ls();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Nc(c,"palit",t,t);else if(_L(c,n,o)&&mN(c,n,o))c.gc=OL(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-pi(c);if(l.px=c.x,l.py=pi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Er(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=xN(c,a,t,!m,m?qe.fleches/_:0);m?g-t<=qe.fleches/_&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(qe.fleches/_)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=A4(c,o,l.sorte==="entier"),p=s&&(pN(c,o)<ti.pres||f>0&&h<ti.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*_>=_e.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*_>=ti.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&MN(c,l,e);const m=c.x-l.x0,g=pi(c)-l.y0;let y=0;const x=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const w=jL(M.poly,m,g),[A,k]=pv(w);if(M.tb===1/0&&t>=l.tb&&(x||hd(a,A,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(ry(A,k))M.avale=t;else{const E=QL(c,w,t,f,d,e);M.cache=E?t+_e.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=ti.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!LN(c,l,t,f,d,e)&&f>0&&A4(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Er(c))&&(c.flash=(c.flash??0)-1)}function LN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*yv/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(ry(e.x,i)?t.avale=n:(AN(e,n,e.x-o,i-r,s),t.cache=n+_e.relais),!0)}const a=TL(e);return CN(a)?(ry(e.x,i)?t.avale=n:(QL(e,a,n,o,r,s,e.ar?gv:0),t.cache=n+_e.relais),!0):!1}function EN(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=Nc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function SN(){for(const e of u.obs)e.gc&&(Er(e)?e.dead=!0:delete e.gc)}function PN(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function bv(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/ti.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/_e.palit)):1}function TN(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/ti.avale))}function GL(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(qe.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const rf=(e,t,n)=>Math.max(t,Math.min(n,e)),Qc=(e,t,n)=>e+(t-e)*n,xv=e=>{const t=rf(e,0,1);return t*t*(3-2*t)},DN=Math.PI*2,Ch=6,va=.001,sf=.999,BN=Je,ul=vt(Za),zL=vt(Lr)+st.reforme/_,RN=Math.ceil(Lr+st.reforme/_);function sy(e,t=!1){return 0}function FN(e){const t=vt(e);return t<ul?t>=xr()?1:0:(1-rf((t-ul)/(zL-ul),0,1))**2}function k4(e,t=!1){return t?0:e>=Za?1:0}function VL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const JL=(()=>{const{x0:e,x1:t,y0:n,y1:o}=st.boite,r=st.pas,{queue:s,bec:i}=st.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=rf((d-s)/(i-s),0,1),m=rf(st.hasard*Fe(Ch,l,f,0)+(1-st.hasard)*p,.001,.999),g=VL(BN,Za,x=>FN(x)>=m),y=ul+(1-Math.sqrt(m))*(zL-ul);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=hs,tr:y,an:DN*Fe(Ch,l,f,1),loin:st.loin+st.plusLoin*Fe(Ch,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of JL){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function $N(e){return[]}const WL=[0,1].map(e=>{const t=st.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:st.oeilDe+st.oeilEn*Fe(Ch,100+e,o,r)});return n});function vv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const ni=2/st.oeil;function IN(e,t=0){const n=(m,g)=>m+(g-m)*e,o=hs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let x=1;x<=8;x++){const M=x/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function qN(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function _N(e,t=!1){return[]}function Mv(e){const t=Zo(e).effondrement;return xv((t-qe.zephyr.rouleDe-st.detacheApres)/st.detacheEn)}function ON(e){const t=st.rentre/_;return xv((vt(e)-(ul-t))/t)}const iy=VL(ws,Za,e=>Mv(e)>0);function UN(e,t){const n=Za-iy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=cv(iy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function NN(e,t){const n=rf(t-iy,0,e.long.length-1);return e.long[Math.floor(n)]}function QN(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Qc(e.xs[r],e.xs[s],i),y:Qc(e.ys[r],e.ys[s],i)}}const dm=e=>3.5*(1+.75*e);function jN(e,t,n,o){const r=Mv(e),s=ON(e);if(r<=.01||s>=sf)return null;const i=NN(o,e),a=hs*t.echelle,c=dm(t.peur)*t.echelle,l=st.chevauche,f=1-xv(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=QN(o,m),[y,x]=n[h];return{x:Qc(Qc(g.x,y,f),t.x,s),y:Qc(Qc(g.y,x,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function L4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const HL=2*Pe.aller+Pe.tenue,GN=Math.max(HL,Pe.retard+1);function zN(e){return e<0||e>=HL?0:e<Pe.aller?L4(e/Pe.aller):e<Pe.aller+Pe.tenue?1:1-L4((e-Pe.aller-Pe.tenue)/Pe.aller)}function VN(e){const t=Math.hypot(1,Pe.haut);return[e*Pe.portee/t,-.35*Pe.portee/t]}function T1(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=zN(s),[a,c]=VN(r);return[e+(a-e)*i,t+(c-t)*i]}function YL(e){return e<0?Ci:iu}const JN=9;function WN(e){u.smoke.push({x:u.birdX+e*JN,y:u.birdY-2,vx:e*Pe.elan,vy:-1.6*Pe.monte,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,pouvoir:e})}function E4(e,t){return e<0?-1:(e===Pe.retard&&WN(t),e+1>=GN?-1:e+1)}function HN(){if(u.apercu)return;const e=Nx()||x1(u.pretBleu,u.slowGauge,u.slowActive),t=Qx()||x1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:E4(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:E4(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function wv(){return u.gcPhase==="montee"&&u.gcT>=Je}const af=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),ay=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function XL(){return 1-(1-ks())*us()}function KL(e,t,n,o,r,s,i,a){const c=o/2,l=oc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Lo(t+j.origine.x,n+j.origine.y,r,{sorte:"vol"},a,no(u.height),Qi(l)),poly:l,v:0,encre:s,terne:i})}function S4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const P4=new Map;function ZL(e){const t=P4.get(e);if(t)return t;const n=dh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;S4(c,l,e,n*.75)&&r.push({x:c,y:l,encre:S4(c,l,e)})}const s={pas:n,c:r};return P4.set(e,s),s}function YN(e,t,n=u.gcT,o=Ls(),r=Math.random){const{pas:s,c:i}=ZL(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=oe(),f=af(Ai),d=ay(af(Ze),XL());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;hd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&KL(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function eE(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=_e.relais}function XN(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!eE(e,n,t))return!1;return!0}function KN(e){return e.porte?af(Da):e.pouvoir!==void 0?af(YL(e.pouvoir)):Ax(e.glycine??0)}function ZN(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%dh.fil!==0)return;const s=t.fil!==void 0?$v(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=KN(t),a=t.pouvoir!==void 0||!!t.porte;KL(e,t.x,t.y,Math.max(dh.grainMin,Math.min(dh.grainMax,s)),n,a?i:ay(i,o),ay(af(Ze),o),r)}let Ru=new Uint8Array(64);function eQ(e,t=u.gcT,n=Ls(),o=Math.random){const r=u.smoke;if(!r.length)return;Ru.length<r.length&&(Ru=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=hd(n,d.x,d.y)<=t?1:0;Ru[f]=h,s+=h}if(!s)return;const i=oe(),a=XL(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Ru[f]===1;if(h&&!i&&ZN(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Ru[d]!==1)}const tQ=h0.bouchee/_;function nQ(e=Math.random){u.gcPremier=yx(),u.gcPremier.heuresEclats=XB(e),u.gcPremier.bandeau=KB(ZC(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,vx,e),oQ(u.gcPremier)}function oQ(e){const t=Ls(),n=Es(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Na(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>i1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Kf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(um(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Xf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,Na(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>i1?1/0:l}}function tE(){u.gcPremier=yx()}function rQ(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?sQ(t,n,e):u.gcPhase==="effondrement"&&xQ(t,n,e),u.gcPhase==="montee"&&wQ(t),hQ(t,n),wv()&&eQ(t,n),MQ(t,n),pQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of HU(s,n))fQ(t,s,a,i,n,e)}t.fils.some(b4)&&(t.fils=t.fils.filter(s=>!b4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+tQ>=n&&(o[r++]=i)}o.length=r}function sQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=lQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Fl(e,s)||cy(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Fl(e,s)&&Kf(s)&&cy(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&T4(e,t,n,"tawFerveur")}else T4(e,t,n,"tawPauseBtn")}iQ(e,t,n),aQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&oE(e,t,o);for(const o of e.heuresEclats)o===t&&dQ(e,t,n)}function iQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=Kf(i),f=l?um(l.n,l.i)?.boite:null,d=Es();c=f&&f.width>0?Na(Ls(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Fl(e,i)&&cy(e,t,n,i)}}}function aQ(e,t,n){if(e.heuresCoeurs.size)for(const o of E8(Math.max(0,u.lives),Av(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Xf(o)?.getBoundingClientRect(),i=Es();r=s&&s.width>0?Na(Ls(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&nE(e,t,n,o)}}function T4(e,t,n,o){const r={sorte:"case",id:o};if(!Fl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of sE(r,Es())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Lo(i,a,t,{sorte:"bandeau"},n,no(u.height))})}}}function Es(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function cQ(){return fu(u.gcT,!1)}function Av(e){const t=new Set(TI());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function lQ(e,t,n){const o=E8(Math.max(0,u.lives),Av(e));return o.length?(nE(e,t,n,o[0]),!0):!1}function nE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Xf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Es();e.pieces.push({sorte:"coeur",p:Lo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,no(u.height)),rang:o,larg:s.width,couleur:iE(getComputedStyle(r).color)??au})}function cy(e,t,n,o){const r=Kf(o);e.aCacher.push({piece:o,des:t});const s=r?um(r.n,r.i):null;if(!s)return;const i=Es(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Lo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,no(u.height)),ch:s.ch,police:fv(s.st),couleur:cf(Pi(s.st.color)??Kn(J)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function oE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<_e.fil.vide)return;const f=Es(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(JU(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,cQ(),no(j.hauteur),n==="bleue"?Ci:iu,j.largeur>0?uQ(Ls()):void 0))}const uQ=e=>(t,n)=>Math.min(i1,Na(e,t,n));function fQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=CL(t,r)*_e.fil.effrite.grain/2,x=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Lo(a,c,r,{sorte:"cadre"},s,t.s,Qi(x)),poly:oc(x),v:0,encre:Pi(t.couleur)??Kn(t.couleur),terne:Kn(Ze)})}function D4(e,t){return Er(e)||!!e.gc&&t>=e.gc.tb}function dQ(e,t,n){const o=_e.eclats,r=ye/o.mur,s=o.bout*r,i=no(u.height),a=[],c=b=>b>o.marge&&b<u.width-o.marge;for(const b of u.obs)if(!(b.t!=="couloir"||b.dead||fs(b)||D4(b,t)))for(const w of Ms(b,u.height)){const[A,k,E,L]=w.rect;(c(A)||c(E))&&L-k>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of u.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||fs(b)||b.bouncy||b.libre||D4(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[b,w,A,k]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(A))?b:A)-m,h=w+s+n()*Math.max(1,k-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Ll(f.x)-(f.vx0??0))*u.slowMul;const b=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=ud(f);d=f.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=fd(f),A=Math.floor(n()*4),k=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:k),h=b+(A===2?-w:A===3?w:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=oc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,x=(g[1]+g[3]+g[5])/3,M=ks();e.pieces.push({sorte:"eclat",p:Lo(y+j.origine.x,x+j.origine.y,t,{sorte:"bordDeMur"},n,i,Qi(g)),poly:g.map((b,w)=>b-(w%2?x:y)),v:_e.elan*m,encre:fl(Kn(J),M),terne:fl(Kn(Ze),M)})}function hQ(e,t){const n=$N();if(wv()&&st.actif,!n.length||oe())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const L=cv(t,{x:u.birdX,y:u.birdY},rv(!1));if(!L)return;r=L.x,s=L.y,i=L.echelle,a=L.roule}const c=mu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=IN(a,c.queue),g=us(),y=1-(1-ks())*g,x=fl(Kn(J),y),M=fl(Kn(Ze),y),b=Pi(kl(Sr(),g))??Kn(J),w=cf(fl(b,y)),A=no(u.height),k=(L,P)=>{const T=L*h,S=P*p;return[r+T*f-S*d,s+T*d+S*f]},E=L=>{if(!qN(L.x,L.y,m))return;const[P,T]=k(L.x,L.y),S=P+j.origine.x,R=T+j.origine.y,B=L.s*i/2,$=oc([-B,-B,B,-B,B,B,-B,B]);let I=0;const F=()=>Fe(6,L.i,50,I++);e.pieces.push({sorte:"miette",p:Lo(S,R,t,{sorte:"zephyr"},F,A,Qi($)),poly:$,encre:x,terne:M,lisere:w})};for(const L of n)e.noirZephyr.has(L.i)||E(L)}function pQ(e,t,n){const o=rE(t);if(!(!o||oe()))for(const r of o.segs)r.vole&&r.tb===t&&gQ(e,t,n,r,o)}function rE(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<rl-1)return null;const n=u.gcCadre,o=j.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=mQ(n,e)}function mQ(e,t){const n=j.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:F$),c=e?.encre??(s&&Pi(s.borderTopColor))??Kn(J),l=fl(Kn(Ze),ks()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Es(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=$$(m,Math.max(0,p-a/2),_e.cadre.pas),y=Ls();d=q$(g,(x,M)=>Na(y,x,M),rl,_C),e&&(d=_$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function gQ(e,t,n,o,r){const s=oc(O$(o,r.largeur));e.pieces.push({sorte:"eclat",p:Lo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,no(u.height),Qi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function yQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Fl(e,t){return PI(t)||e.aCacher.some(n=>yQ(n.piece,t))}function B4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function R4(e,t,n){const o=um(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:fv(o.st),couleur:cf(Pi(o.st.color)??Kn(J)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function sE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Kf(e),o=n?R4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Xf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...B4(o,t),rang:e.rang,larg:o.width,couleur:iE(getComputedStyle(n).color)??au}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=R4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...B4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:cf(Pi(r.borderTopColor)??Kn(J)),barres:cf(Pi(r.color)??Kn(J))}]}default:return[]}}function bQ(e=Math.random){Zp();const t=u.gcPremier,n=Es(),o=[],r=d=>{if(Fl(t,d))return;const h=sE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=ZC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=qe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ws+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*re.effondrement/_),fait:!1}))}function xQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||oE(e,t,r.cote);continue}if(!Fl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Lo(i,a,t,{sorte:"bandeau"},n,no(u.height))})}}}}function vQ(){for(const e of u.gcPremier.restes)e.fait=!0}function MQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+_e.relais?!0:(Qg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function wQ(e){const t=Math.max(0,u.lives);for(const n of Av(e))n>=t&&AQ(e,n,!1)}function AQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):DI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Pi(e){return bL(e)}function iE(e){const t=Pi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Kn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function fl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function cf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const aE=["montee","effondrement","entree","tube","choix","retour"],Ma=e=>aE.indexOf(e),CQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function kQ(){if(!Ui()){if(u.gcOuverture>=0){++u.gcOuverture>=rL&&EQ();return}!u.gcGarde&&a1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&ec()),u.flightFrames>=u.gcA&&!bx(u)&&LQ()}}function LQ(){Ui()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&ec())}function EQ(){Ui()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=jk(Math.floor(Xh("tube")()*2**32)),u.gcTube=hm(),u.gcTube.avance=fE(ws),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,nQ(),ec())}function hm(){const e=u.gcEssais??(u.gcEssais=jk(Math.floor(Xh("tube")()*4294967296)));let n=Z5(e,o=>P3(o,h1.actif,kr.duree));if(lf()==="retenir"){const o=n.chemin;n=Z5({graine:(e.graine^1540483477)>>>0},r=>P3(r,h1.actif,kr.duree,o))}return iL(lf())||k8(n),n}function lf(){return u.gcQuestion?.mode??null}function cE(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=fU(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&fD(r.mode),n.attend=!1,r.mode==="retenir"){const s=hm();qB(n,s),s.attend=!1,u.gcTube=s}else iL(r.mode)||k8(n)}const SQ={effondrement:ws,entree:BC,tube:Lr};function PQ(e){u.gcPhase=e;const t=SQ[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{vN(),bQ(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&Kp(),u.relic&&u.relic.trem===void 0&&ec(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Ex(.4));break}case"entree":EN(),vQ();for(const n of CQ)Qg({sorte:"case",id:n});Qg({sorte:"nom"});break;case"tube":{tE(),PN();const n=u.gcTube??(u.gcTube=hm());if(gx(n,0),n.peur=qe.zephyr.peurTube,u.gcQuestion=null,!oe()){const o={x:u.birdX,y:u.birdY};NB(n,lL(o,rv(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&av(lf())&&(u.gcChoix=MU(bO(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Gp(),_x(),D("tawStick")?.classList.add("on");break}}function lE(e){D("taw")?.classList.toggle("cadre-casse",e)}function uE(){return D("taw")?.querySelector(".g-cadre")??null}let jc=-1;function TQ(e){const t=uE();if(e>=1){jc>=0&&t?.style.removeProperty("border-color"),jc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==jc&&(jc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function ly(){const e=oe();u.gcPhase==="retour"&&TQ(GC(As(),e)),lE(lI(u,e))}function DQ(){lE(!1),jc>=0&&uE()?.style.removeProperty("border-color"),jc=-1}function Gc(e){for(;Ma(u.gcPhase)<Ma(e);)PQ(aE[Ma(u.gcPhase)+1])}function BQ(){const e=u.gcChoix;return!e||e.verdict<0?!1:e.verdict*_>=ve.encre+ps/1e3}function F4(e){const t=u.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,u.gcChoix=null,u.gcPhase="tube",u.gcTube=hm(),D("tawStick")?.classList.add("on"))}function RQ(){pm();const e=Y6*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const FQ=ws;function fE(e){return(vt(e)+1-vt(Lr))*q.vitesse*_}function $Q(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>FQ||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function IQ(){const e=u.gcChoix;if(av(lf())&&(!e||!hu(e)))return;const t=ve.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function qQ(e){if(!Ui())return;u.gcT++,$Q(),Ma(u.gcPhase)<Ma("tube")&&(Gc(D$(u.gcT).phase),rQ(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(gx(u.gcTube,fE(u.gcT)),u.gcTube.peur=Y0(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=q.chute?F4(!1):(YB(t,e),t.sortie>=0&&Gc("choix"),!av(lf())&&t.sortie*_>=ve.blanc&&Gc("retour"),u.gcChoix&&DU(u.gcChoix),BQ()&&(hu(u.gcChoix)?Gc("retour"):F4(!0)))),u.gcPhase==="retour"){const n=_g();if(++u.gcRetour,!n&&_g()&&IQ(),u.gcRetour>=z$){RQ();return}}ly()}function xie(e){if(!(!Ui()||Ma(u.gcPhase)>=Ma(e))){if(e==="choix"){Gc("tube"),ly(),cE("deux",!1),WB(u.gcTube);return}Gc(e),rE(),ly()}}function pm(){SN(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,tE(),_x(),tk(null),D("tawStick")?.style.removeProperty("opacity"),DQ();for(const e of uy)e()}const uy=[];function pd(e){uy.includes(e)||uy.push(e)}const fy=Math.PI*2,kh=()=>(j.hauteur||re.ecranRef)/re.ecranRef;function dE(e){const t=fu(0,e);return{x:t.x,y:t.y}}function _Q(e,t){const n=j.largeur,o=j.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Cv(e){if(e)return null;const t=oU(u);if(t<0||!j.largeur||!j.hauteur)return null;const n=dE(e),o=_Q(n.x,n.y),r=sU(t,o,kh());return r?{o:r,x:n.x,y:n.y,anneaux:iU(r,o)}:null}function A2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const $4=new WeakMap;function OQ(e){let t=$4.get(e);return t||(t=document.createElement("canvas"),$4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function hE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,fy),o>0&&e.arc(t,n,o,0,fy,!0)}function I4(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,x=r+(n-r)*h,M=s+(o-s)*h;e.save(),hE(e,r,s,a,l),e.clip();for(const[b,w,A,k]of c){const E=Math.max(b,g),L=Math.max(w,y),P=Math.min(A,x),T=Math.min(k,M);if(P-E<.5||T-L<.5)continue;const S=r+(E-r)/h,R=s+(L-s)/h;e.drawImage(t,S*p,R*m,(P-E)/h*p,(T-L)/h*m,E,L,P-E,T-L),cm(e.canvas,(P-E)*p,(T-L)*m)}e.restore()}function pE(e,t,n,o,r,s,i){if(!s.length)return;const a=Kk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];I4(e,a,t,n,o,r,g,0,A2(o,r,g.a,g.b,t,n))}e.restore();return}const c=OQ(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=A2(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,x]of d)c.clearRect(m,g,y-m,x-g);c.globalCompositeOperation="lighter";for(const m of s)I4(c,a,t,n,o,r,m,m.a,A2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",hE(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,x]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(x-g)*p,m,g,y-m,x-g),cm(e.canvas,(y-m)*h,(x-g)*p);e.restore()}function UQ(e,t,n,o){const r=At.point,s=cU(u,kh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,fy);const i=Math.min(1,s.coeur/(r.coeur*kh()));e.lineWidth=2*r.contour*kh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function NQ(e,t,n,o=oe()){if(u.gcOuverture<0)return;const r=Cv(o);r&&pE(e,t,n,r.x,r.y,r.anneaux,!1)}function QQ(e,t,n){if(u.gcOuverture<0)return;const o=Cv(oe());if(!o)return;const r=j.origine;pE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const jQ="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",x0=new Map;function q4(){for(const e of x0.keys())e.style.removeProperty("translate");x0.clear()}function GQ(){const e=u.gcOuverture>=0?Cv(oe()):null,t=e?D("lavisFond"):null;if(!e||!t){x0.size&&q4();return}const n=t.getBoundingClientRect();for(const o of eo(jQ)){let r=x0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},x0.set(o,r),pd(q4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Ah(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function zQ(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=oe(),n=dE(t);UQ(e,n.x-j.origine.x,n.y-j.origine.y,t)}const VQ=60,JQ=5e3;let kv="",dy=null,Dc=null,hr=null,nt=null,Lv=null,uf=null,Ev="",$l=-1/0,hy=-1/0,wa=null,ff=!1,_4=0,O4=0,U4=!1;const mo=[],zc=[];function py(){nt&&(nt.width=0),nt=null,Lv=null,uf=null,Ev="",hr=null,Dc=null,kv="",dy=null,$l=-1/0,hy=-1/0,wa=null,mo.length=0,zc.length=0}const WQ=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function HQ(){return WQ()&&u.gcT>=Je-VQ?!0:(kv&&py(),!1)}const YQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function mE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function N4(e,t,n){nt||(nt=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);nt.width=Math.max(1,Math.ceil(e*o)),nt.height=Math.max(1,Math.ceil(t*o));const r=nt.getContext("2d");if(!r){nt=null;return}r.setTransform(o,0,0,o,0,0),Lv=n.peindre(r),uf=n.teinte,Ev=mE(uf(e/2,t/2)),hr&&k$(hr,n.astres),$l=Je-1,mo.length=0,zc.length=0}const Kt=new Float32Array(8),XQ={};function KQ(e,t){const n=hr,{i0:o,i1:r}=M$(n,$l,e);if($l=e,r<=o||!nt)return;const s=nt.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=no(t);for(let a=o;a<r;a++){const c=n.ordre[a];TC(n,c,Kt),s.moveTo(Kt[0],Kt[1]);for(let y=2;y<8;y+=2)s.lineTo(Kt[y],Kt[y+1]);if(s.closePath(),!n.envol[c])continue;v$(n,c,Kt);const l=(Kt[0]+Kt[2]+Kt[4]+Kt[6])/4,f=(Kt[1]+Kt[3]+Kt[5]+Kt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Kt[y]-l,h[y+1]=Kt[y+1]-f;for(let y=0;y<8;y+=2){const x=(y+2)%8;p+=h[y]*h[x+1]-h[x]*h[y+1]}const m=Lo(l,f,d,{sorte:"ciel"},zo(w$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||mo.push({p:m,poly:h,couleur:mE(uf?uf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function ZQ(e){let t=0;for(const r of mo)r.fin>e?mo[t++]=r:zc.push(r.p);mo.length=t;const n=h0.bouchee/_;let o=0;for(const r of zc)r.tb+r.T>e-n&&(zc[o++]=r);zc.length=o}function ej(e,t,n,o){U4||(pd(py),U4=!0);const r=u.gcT;if((dy!==u.gcDefile||e!==_4||t!==O4)&&(py(),dy=u.gcDefile,_4=e,O4=t,kv=`${e}x${t}`),!hr){if(Dc||(Dc=x$(e,t,fu(Je),XQ,gC(Ne.envol*Ne.densite),JQ)),r>=Je){for(let i=Dc.next();;i=Dc.next())if(i.done){hr=i.value;break}}else if(r!==hy){hy=r;const i=Dc.next();i.done&&(hr=i.value)}}return wa=r,ff=o,r<Je||!hr?{pouls:0,peint:!1}:r>xr()&&!mo.length?(nt&&(nt.width=0),nt=null,{pouls:w4(),peint:!0}):((!nt&&r<=xr()||nt&&r<$l)&&N4(e,t,n()),!o&&nt&&r>$l&&KQ(Math.min(r,xr()),t),ZQ(r),{pouls:w4(),peint:!0})}const tj=[...as.echos,[0,To.opacite]],nj={x:0,y:0,e:0,rot:0,u:0,vers:0},mc=new Map;function oj(e,t,n,o,r){const s=o.e*(1+as.etire*o.u*o.u)*n,i=o.e*(1-as.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,x=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(x,M):e.moveTo(x,M)}e.closePath()}function Q4(e,t,n,o){const r=wa;let s=0;for(const i of t){if(o&&(r-i.p.tb<as.echoDes*i.p.T||!IL(i.p)))continue;const a=qL(i.p,r-o*i.p.T,n.x,n.y,nj);a&&(s||e.beginPath(),oj(e,i.poly,1,a,0),s++)}return s>0}function j4(){return!ff&&nt?nt:null}function rj(e,t,n,o){const r=wa??u.gcT;if(DO(e,t,n),nt){const s=e.globalAlpha;ff&&(e.globalAlpha=s*(1-YQ((r-Je)/(xr()-Je)))),e.drawImage(nt,0,0,nt.width,nt.height,0,0,t,n),e.globalAlpha=s}return o&&!ff&&mo.length&&sj(e,o),Lv}function sj(e,t){for(const s of mc.values())s.length=0;for(const s of mo){let i=mc.get(s.couleur);i||(i=[],mc.set(s.couleur,i)),i.push(s)}for(const[s,i]of mc)i.length||mc.delete(s);const n=Ev||mo[mo.length>>1].couleur,o=e.globalAlpha,r=KF();for(const[s,i]of tj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){Q4(e,mo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of mc)Q4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function ij(){return!hr||wa===null?null:ff?wa>=xr():C$(hr,wa)}const aj={x:0,y:0,e:0,rot:0,u:0,vers:0},df=[...as.echos,[0,To.opacite]],G4=new WeakMap;function cj(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(h0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=hN(s.p))}return Math.min(h0.poulsMax,e+o*h0.pouls)}function lj(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)yj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/_e.palit;i<=0||(e.globalAlpha=i,C2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){fj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Ht((r-s.p.tb)*_/_e.efface);if(i<=0)continue;e.globalAlpha=i,C2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}IL(s.p);for(let i=0;i<df.length;i++){const[a,c]=df[i];if(a)continue;const l=qL(s.p,r-a*s.p.T,t.x,t.y,aj);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){dj(i,a>0,s,l,f);continue}e.globalAlpha=c,C2(e,s,l,f)}}hj(e)}e.restore()}function uj(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<rl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Ht((o-rl)/(_C-rl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Sv=df.map(()=>[new Map,new Map,new Map]),gE=new WeakMap;function fj(){for(const e of Sv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function dj(e,t,n,o,r){const s=mj(n),i=gj(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Sv[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&gE.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+as.etire*o.u*o.u),d=o.e*(1-as.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let x=0;x<y.length;x+=2){const M=(y[x]*h-y[x+1]*p)*f,b=(y[x]*p+y[x+1]*h)*d;l.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function hj(e){for(let t=0;t<df.length;t++){const n=df[t][1],o=Sv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=gv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?gE.get(s):void 0;l&&(e.globalAlpha=n*st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=l,e.stroke())}}}}function C2(e,t,n,o){const r=n.e*(1+as.etire*n.u*n.u),s=n.e*(1-as.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=G4.get(t);i===void 0&&(i=ML(e.measureText(t.ch),t.corps,-t.h/2,t.h),G4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":$L(e,0,0,t.larg,t.couleur,1,Op.cueilli,t.bord??_e.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const k2=8,z4=new WeakMap,Wd=new Map,pj=512;function mj(e){let t=z4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},z4.set(e,t)),t}function gj(e,t,n){const o=Math.max(0,Math.min(k2-1,Math.floor(n*k2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Wd.get(s),r===void 0){const i=o/(k2-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Wd.size>=pj&&Wd.clear(),Wd.set(s,r)}t.crans[o]=r}return r}function yj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/_e.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=CL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const wt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Et=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Vo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ti(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const dl=1-Qt.part,V4=Math.min(Qt.passage,Qt.part/2),D1={midi:dl/2,crepuscule:dl,minuit:dl+Qt.part/2},Hd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:D1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:D1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:wt(e.haut),bas:wt(e.bas),encre:wt(e.encre),soleil:wt(e.soleil)}));function yE(e){let t=0;for(;t<Hd.length-2&&e>Hd[t+1].h;)t++;const n=Hd[t],o=Hd[t+1],r=Vo((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function md(e){return e<=dl?0:Math.min(Vo((e-dl)/V4),Vo((1-e)/V4))}const bE=wt("#EEF1F5"),xE=wt("#1E2947"),bj=pe(bE,xE,Qt.haut),xj=pe(bE,xE,Qt.horizon),vE=wt("#141A33");function Il(e,t,n,o=0){const r=wj(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:my(r.haut,vj,Dt.fonceHaut*o,Dt.encreCiel),bas:my(r.bas,Mj,Dt.fonceBas*o,Dt.encreCiel),contraste:r.contraste*(1+.15*o)}}const vj=wt("#0F1426"),Mj=wt("#232B45"),J4=wt(J);function my(e,t,n,o){if(W4(J4,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;W4(J4,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function ME(e){return my(e,vE,Dt.nuee,Dt.encreMin)}function wE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,ME(e.haut),HR(t))}}function wj(e,t,n){const o=yE(e),{trou:r}=t;let s=pe(o.haut,wt("#F2D6CC"),n*es.force),i=pe(o.bas,wt("#F7E4DC"),n*es.force*.8),a=pe(o.encre,wt("#5C1A10"),n*es.encre);s=pe(s,wt("#D9D7CF"),r*.9),i=pe(i,wt("#E6E4DD"),r*.7),a=pe(a,wt("#0B0B07"),r);const c=md(e),l=Tt.contraste*(1+.6*r)*(1-Pv(t))*(1+(Qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,bj),bas:f(o.bas,i,xj),encre:f(o.encre,a,vE),soleil:o.soleil,contraste:l,hautJour:s}}function B1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function W4(e,t){const n=B1(e),o=B1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const Aj=yE(D1.midi).haut;function gy(e,t){const n=(B1(e.haut)+.05)/(B1(Aj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Qt.suit*(1-H4(o)/H4(t))}function H4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const AE=.28,Cj=.163;function CE(e){return 1-Qt.teinte*Math.min(1,Math.max(0,e))}function Sr(){const e=Hf(),t=wE(Il(j.heure,{trou:0,defi:j.etats.defi},0,e),e),n=gy(t,AE)/CE(t.nuit);return wt(Ue).map(o=>Math.min(255,Math.round(o*n)))}function kj(e,t){const n=((e+t)/Qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const Mo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function Lj(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function Pv(e){const{paliDefi:t,paliDedale:n}=Tt;return e.defi*(t+(n-t)*(e.dedale??0))}const Tv=667,gd=375,kE=16,ua=Math.ceil(Math.max(kE,he.trait.long)*he.rouge.couchee*1.3)+4,LE=4,Ej=Math.max(kE,he.trait.long*1.5)+4;function Sj(e){return 1+he.profondeur*(e-.5)}const Pj=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),yy=10,R1=31,ao=(()=>{const e=Ti(R1),t=Ti(R1+2);return Array.from({length:Pj},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:Sj(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function Tj(){const e=ao.length,t=Ti(R1+1),n=Ti(R1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:EE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function EE(e){return he.coups.tous*60*(.5+e())}const j={defile:0,image:0,heure:Tt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ti(Tt.graine+1),allure:Tt.allureCalme,largeur:Tv,hauteur:gd,pouvoirs:{bleu:0,rouge:0},pluie:Tj(),couloirs:D_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function by(e=Date.now()){const t=e/1e3/Tt.duree;xy=vy!==void 0?vy:Dj()?D1.minuit:null,j.heure=xy??t%1,j.jours=Math.floor(t)%Qt.lunaison}let xy=null,vy;function vie(e,t=Date.now()){vy=e,by(t)}function Dj(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function SE(e){const{monte:t,tient:n,retombe:o}=es;return e<0?0:e<t?Vo(e/t):e<t+n?1:1-Vo((e-t-n)/o)}function Bj(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:H.active||H.injecting||u.injecting||z5()?1:0,dedale:z5()?1:0}}function Rj(){const e=j.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});j.vols.push({x:j.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function Fj(e,t){const n=j.hauteur,o=Mo[e],r=Bv(n)[e].pts,s=$E(t+j.defile*o.vit,Rv(e,n))/(n/gd);return r[Math.min(r.length-1,Math.round(s/2))].y}function $j(){const e=j,t=Ti(Tt.graine+2+u.defisGagnes),n=pn.plan,o=[.7,1,1.4][n],r=e.largeur*pn.depuis,s=Math.ceil((pn.oiseaux-1)/2)*12*o,i=Array.from({length:pn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:Fj(n+1,r-m*pn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Tv*(1-pn.depuis)+40+s),l=Math.round(pn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*pn.cime,duree:l,oiseaux:i}}function Ij(e,t,n){const o=n-t.rang*pn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Vo(r*3),c=pn.serre+(1-pn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(pn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:Vo(o/14)*Vo((e.duree-o)/10)}}function qj(){const e=j;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!oe()&&(e.feteAttente=pn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!nv()?$j():e.fete&&++e.fete.age>pn.etale+e.fete.duree&&(e.fete=null)}function _j(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Tt.allureCalme}function Oj(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function PE(e,t){return{lx:e+2*ua,ly:t+LE+Ej}}function TE(){const e=Math.min(2,j.largeur*j.hauteur/(Tv*gd));return Math.min(ao.length,Math.round(he.gouttes*e*(1+zR())))}function Uj(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function My(e,t){return Vo((e-t*he.tour)/(1-he.tour))}function Nj(){const e=j.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:j.largeur+ua+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function DE(e){let t=0;for(const n of j.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function BE(e){const t=he.rideaux.largeur,n=(e+j.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+j.image*7e-4)}function Qj(e,t){let o=0;for(let r=0;r<48;r++)o+=BE(e+(r+.5)/48*t);return o/48}function L2(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function RE(){return Math.min(ao.length,Math.ceil(TE()*(1+he.rideaux.part))+yy)}function jj(e){const t=j,n=t.pluie,o=1/(he.fondu*60),r=Oj();for(const x of["bleu","rouge"])t.pouvoirs[x]+=Math.max(-o,Math.min(o,r[x]-t.pouvoirs[x]));const s=Uj(t.image),i=.55+.45*N8(),a=(kx()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=PE(t.largeur,t.hauteur),d=oe();!d&&--n.prochainCoup<=0&&(Nj(),n.prochainCoup=EE(n.alea));for(const x of n.coups)x.x-=x.v;n.coups.length&&(n.coups=n.coups.filter(x=>x.x+2.5*x.w>-ua)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=TE(),p=Qj(-ua,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=RE();for(let x=0;x<y;x++){const M=ao[x],b=My(t.pouvoirs.bleu,M.tour),w=My(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,k=n.x[x]*l-ua,E=n.coups.length?DE(k):0,L=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+he.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,R=A*L+w*i*S,B=A*(T-P*L)-w*i*c*S,$=A*(1+he.profondeur*(1.2*M.z-.6))+w,I=B+(b*he.bleu.remonte-$*he.emport)*e,F=n.x[x]+I/l,O=n.y[x]+R/f;n.x[x]=F-Math.floor(F),n.y[x]=O-Math.floor(O),n.bleu[x]=b,n.rouge[x]=w,n.couche[x]=R>.01?B/R:0;const U=he.rideaux.part*(BE(n.x[x]*l-ua)-p);n.vis[x]=Math.max(0,Math.min(1,(h*(1+U)+yy/2-x)/yy))}}function Gj(){const e=j;e.image++;const t=1/(Tt.passage*60),n=Bj();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=es.monte+es.tient+es.retombe&&(e.coupAge=-1)),e.allure+=(_j()-e.allure)*Tt.lissage;const o=e.allure*(1-Tt.freinDefi*e.etats.defi);e.defile+=o,e.heure=xy??e.heure+1/(Tt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Qt.lunaison);const r=nv();GR(md(e.heure),e.largeur,e.defile,r),!oe()&&e.alea()<Tt.vols/3600&&!r&&Rj();for(const s of e.vols)s.x-=.35+o*Mo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),qj(),jj(o),F_(e.couloirs)}let $r=null;function Dv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function Y4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Yd=null;function Bv(e){if(Yd&&Yd.H===e)return Yd.plans;const t=Ti(Tt.graine),n=Mo.map((o,r)=>{const s=Lj(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Yd={H:e,plans:n},n}const zj=14,Vj=e=>(30+150*(1-Tt.brume))*(e/375),Jj=()=>.06+.3*(1-Tt.brume);function Wj(e){return 1+Tt.flou*e.flouMul*.5}function Hj(e,t,n){const o=Wj(e),r=Dv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])Y4(i,a,h,0,n),i.fill();const c=zj,l=Vj(n),f=Jj(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])Y4(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const x=i.createLinearGradient(p,0,p+m,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,`rgba(0,0,0,${g})`),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function Yj(e,t){if($r&&$r.W===e&&$r.H===t)return $r;const n=Dv(e,t);if(!n)return null;let o=$r&&$r.H===t?$r.masques:null;if(!o){const r=Bv(t);o=[];for(let s=0;s<Mo.length;s++){const i=Hj(Mo[s],r[s],t);if(!i)return null;o.push(i)}}return $r={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},$r}let Xd=null;function FE(e){if(Xd&&Xd.H===e)return Xd.m;const t=e/gd,n=Bv(e),o={vit:Mo.map(r=>r.vit),periode:Mo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Xd={H:e,m:o},o}function Rv(e,t){return Mo[e].periode*(t/gd)}const $E=(e,t)=>(e%t+t)%t;function hl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=Rv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-$E(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Et(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let E2=null;const S2=new WeakMap;function IE(e){if(!S2.has(e)){if(!E2){const t=Dv(160,160);if(!t)return null;const n=Ti(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);E2=t[0]}S2.set(e,e.createPattern(E2,"repeat"))}return S2.get(e)??null}const Xj=wt(Ci),Kj=wt(iu);function qE(e,t,n,o){const r=j.pluie,s=RE(),{lx:i,ly:a}=PE(t,n),c=A=>r.x[A]*i-ua,l=A=>r.y[A]*a-LE,f=(A,k,E=1)=>{const L=c(A),P=l(A);e.moveTo(L,P),e.lineTo(L-r.couche[A]*k*E,P-k)},d=S_(),{x:h,y:p}=j.origine,m=A=>!!d?.dedans(c(A)-h,l(A)-p,ao[A].l*ao[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=Vk();if(y>=1)return;const x=y>0?A=>r.vis[A]*(1-My(y,ao[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<he.plans;A++){const{encre:k,epaisseur:E}=L2(A);e.lineWidth=E,e.strokeStyle=Et(o,k),e.beginPath();for(let L=0;L<s;L++){const P=ao[L];P.plan===A&&x(L)===1&&g(L)&&!m(L)&&f(L,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Et(o,k*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const P=ao[L];P.plan===A&&x(L)===1&&g(L)&&m(L)&&f(L,P.l*P.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const k=x(A);if(k<=0||k>=1||!g(A))continue;const E=ao[A],{encre:L,epaisseur:P}=L2(E.plan),T=m(A)?1-(d?.k??0):1;T<=0||(e.lineWidth=P,e.strokeStyle=Et(o,L*k*T),e.beginPath(),f(A,E.l*E.kz,T),e.stroke())}if(j.pouvoirs.bleu<=0&&j.pouvoirs.rouge<=0)return;const M=pe(o,Xj,he.pigment),b=pe(o,Kj,he.pigment),w=he.bleu.point;e.strokeStyle=Et(b,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&x(A)===1&&f(A,ao[A].l);e.stroke(),e.fillStyle=Et(M,he.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||x(A)!==1)continue;const k=c(A),E=l(A);e.moveTo(k+w,E),e.arc(k,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const k=r.bleu[A],E=r.rouge[A],L=x(A);if(L<=0||k===0&&E===0||(k===1||E===1)&&L===1)continue;const P=ao[A],T=L2(P.plan),S=1-k-E,R=pe(pe(o,M,k),b,k<1?E/(1-k):0),B=L*(S*T.encre+k*he.bleu.encre+E*he.rouge.encre),$=P.l*(S*P.kz+E);$>.3&&(e.strokeStyle=Et(R,B),e.lineWidth=S*T.epaisseur+k*.7+E*.9,e.beginPath(),f(A,$),e.stroke()),k>0&&(e.fillStyle=Et(R,B),e.beginPath(),e.arc(c(A),l(A),Math.max(.35,w*k),0,7),e.fill())}}function Zj(e,t,n,o){const r=t.k;e.strokeStyle=Et(o),e.lineWidth=1.2*r,e.lineCap="round";const s=j.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function eG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=Ij(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Et(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function _E(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/dl));return{sx:e*.72,sy:t*(.42-.22*o+.3*md(n)),mx:e*.2,my:t*.2}}function tG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function nG(){return!!u.dlLab||nv()||u.gcOuverture>=0}function oG(){const e=oe()?0:SE(j.coupAge),t=Il(j.heure,j.etats,e,Hf());return[...t.bas,...t.encre,255*Pv(j.etats),...LO(u,ij())]}function rG(e){return e<.7?Vo(e/.7):Vo((1-e)/.3)}function OE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function pl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=OE(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Et(r,.55*Tt.brume*rG(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function sG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),qE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function iG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=OE(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),pl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function aG(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=Mo[n],d=j.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const w=X$(n,o);if(w<=0)return;hl(e,t,n,d,h,0,w),pl(e,f,c,l,r,w);return}const p=FE(l),m=l/Yg,g=Y$(n,o,c,l,aO(p,n)*m);if(!g)return;if(g.sec){hl(e,t,n,d,h),pl(e,f,c,l,r);return}const y=Me.monts,x=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:Rv(n,l),crete:w=>iO(p,n,w/m)*m,perle:M,grain:null};hl(e,t,n,d,x,0,1,w=>IO(w,c,l,{...b,grain:IE(w)},g)),pl(e,f,c,l,r,g.brume)}function UE(e,t,n,o,r,s,i,a){const c=j,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:x,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,Et(g)),w.addColorStop(1,Et(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=md(c.heure),{sx:k,sy:E,mx:L,my:P}=_E(n,o,c.heure);if(A<.99&&(e.fillStyle=Et(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Qt.lueur>0){const S=Qt.lueurPortee*p,R=e.createRadialGradient(L,P,6*p,L,P,S);for(let B=0;B<=8;B++)R.addColorStop(B/8,Et(hf,.55*Qt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=R,e.fillRect(L-S,P-S,S*2,S*2)}const T=pe(y,x,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=Et(pe(T,hf,m)),tG(e,L,P,16*p,kj(c.jours,c.heure)),e.fill(),wg(e,n,o,l,p,1),hl(e,t,1,c.defile*.04,pe(y,x,Math.min(1,b*.35)),o*.7),oF(e,n,o,l,ME(g),a,c.defile,c.image),H8(e,l,p,0,y,c.defile,f),w}const P2=8;function cG(e,t,n,o,r,s,i){const a=j,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=md(a.heure),{sx:y,sy:x,mx:M,my:b}=_E(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,k=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),hf,c),P=Qt.lueurPortee*m;return{peindre:T=>UE(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,S)=>{const R=(Math.min(P2-1,Math.floor(Math.max(0,S/n)*P2))+.5)/P2;let B=pe(l,f,R);w>0&&Math.hypot(T-y,S-x)<w&&(B=pe(B,k,E));const $=Math.hypot(T-M,S-b);return c>.01&&Qt.lueur>0&&$<P&&(B=pe(B,hf,.55*Qt.lueur*c*Math.pow(1-$/P,2))),$<16*m&&(B=L),B},astres:{sx:y,sy:x,rs:w,mx:M,my:b,rl:A}}}function lG(e,t,n){if(t<1||n<1)return;const o=Yj(t,n);if(!o)return;const r=j,s=oe(),{trou:i}=r.etats,a=Pv(r.etats),c=a/Tt.paliDedale,l=s?0:SE(r.coupAge),f=Hf(),d=Il(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,x=tU(n,r.defile,()=>FE(n),s),M=HQ()?ej(t,n,()=>cG(o,t,n,l?Il(r.heure,r.etats,0,f):d,c,i,f),s):null,b=TO(e,t,n,r.origine,cj(M?.pouls??0,s));if(b?.couvre){e.save(),BO(e,b,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Dt.defi*r.etats.defi),k=JR(A,w),E=M?.peint?rj(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):UE(e,o,t,n,d,{lueurs:k,attenue:A},{ef:c,et:i},f),L=u.gcPhase==="retour"?As():null;for(let S=0;S<Mo.length;S++){const R=Mo[S];if(L!==null)aG(e,o,S,L,m,g,y,s);else if(!x)hl(e,o,S,r.defile*R.vit,pe(m,g,Math.min(1,y*R.prof))),pl(e,R,t,n,m);else if(!x.parti[S]){const $=pe(m,g,Math.min(1,y*R.prof)),{dec:I,opacite:F}=x,O=j4();hl(e,o,S,I[S],$,0,F[S],null,O),O?iG(e,o,R,m,F[S],O):pl(e,R,t,n,m,F[S])}const B=pe(m,g,Math.min(1,y*(R.prof+.25)));for(const $ of r.vols)$.plan===S&&Zj(e,$,n,B);r.fete&&r.fete.plan===S&&eG(e,r.fete,pe(m,g,Math.min(1,y*(R.prof+.25)*pn.encre))),S===0?(wg(e,t,n,k,w,.35),H8(e,k,w,1,m,r.defile,A)):S===1&&wg(e,t,n,k,w,.12)}const P=y/(1-a)*bn.encre;if(N_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:Mo.map(S=>Et(pe(m,g,Math.min(1,P*S.prof)))),image:r.image}),!s){const S=pe(pe(m,g,Math.min(1,y*1.8)),d1,.5*WR(k)),R=x?j4():null;R?Vk()<1&&sG(e,o,S,R):qE(e,t,n,S);const B=pe(m,g,Math.min(1,y/(1-a)*1.8));Q_(e,r.couloirs,r.origine.x,r.origine.y,$=>Et(B,$))}const T=IE(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),b){uj(e,s),lj(e,b.sphere,s);const S=sv(u,s);HO(e,t,n,b.sphere,S),RO(e,b,t,n,Et(g)),YO(e,t,n,b.sphere,S)}if(NQ(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(l*es.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*l*es.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}L!==null?qO(e,t,n,L,p,m,hf,s):b&&Yk(e,b,t,n),e.restore()}const hf=wt(Ue),De={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function mu(){return fR(u.smokeTimer,u.agite,u.penche)}function uG(e){const t=Math.abs(e),{min:n}=De.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function fG(e){const[t,n]=bR(e);return[t+De.recul,n*(1-De.recul/4)]}function dG(e){const t=mu(),[n,o]=e==="queue"?fG(t.queue):xR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function X4(e,t,n,o,r){const[s,i]=dG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function hG(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),X4("queue",o.queue,De.vie,De.eventail,n);const r=uG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=De.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(De.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);X4(r.de,o.filPointe,i,a,n)}function ql(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Fv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function NE(e){const t=De.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function QE(e){return 1-Fv((ql(e)-NE(e))/De.bascule.fondu)}function jE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function pG(e){return Fv(jE(e))}function mG(){const e=De.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=NE(n);if(ql(n)<o)continue;n.defait=!0;const r=n.large??De.eventail,s=e.chance*(r/De.eventail)*(n.dePointe?De.pointe.bouffees:1);if(Math.random()>=s)continue;const i=$v(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:De.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/De.eventail)*Math.max(e.col,GE(n))-i),a:zp*(n.life/n.maxLife)*e.densite,fondu:De.bascule.fondu*n.maxLife,avance:(ql(n)-o)/De.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function gG(e){return Math.min(1,(e.debut??De.bascule.debut)+(e.avance??0)*De.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function yG(e){return j.pluie.coups.length?DE(e+(j.largeur-u.width)/2):0}function bG(){if(oe())return;const e=De.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?gG(n):ql(n),e.depart),r=yG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+De.coup.agite*r)*i*o,n.x-=De.coup.etire*r*o,n.bulle){const a=Fv(jE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function $v(e){const t=e.large??De.eventail,n=e.dePointe?De.pointe.trait:De.trait;return(n+(t-n)*Math.pow(ql(e),De.courbe))*GE(e)*(1-De.bascule.amincit*(1-QE(e)))}function xG(e,t){const n=De.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function GE(e){const t=De.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ql(e),t.depart)*(2*r-1)}function vG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let x=y.x-g.x,M=y.y-g.y;const b=Math.hypot(x,M);b<1e-6?(x=-1,M=0):(x/=b,M/=b);const w=r[m],A=$v(w)/2;s.push([w.x-M*A,w.y+x*A]),i.push([w.x+M*A,w.y-x*A])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=St;function zE(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function ar(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Mx(e),s=wx(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=Bt;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,Bt=h/n;const p=t();return u.birdX=f,u.birdY=d,Bt=h,p}function VE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return c1(u.birdX,u.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return c1(u.birdX,u.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function JE(){const{birdX:e,birdY:t}=u,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Iv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of JE())if(bg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||bg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function MG(e){const t=D8(e);for(const[n,o]of JE())if(bg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function qv(e){return Jf(e,u.height).some(([t,n,o,r])=>c1(u.birdX,u.birdY,Bt,t,n,o-t,r-n))}function K4(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function wG(e,t){return c1(u.birdX,u.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function WE(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+$e()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+$e()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function AG(){Ii("ramassable");const e=u.width+22;u.relic={x:e,y:WE(e,13),s:13,bob:0,rot:0}}function CG(){Ii("ramassable");const e=u.width+22;u.braise={x:e,y:WE(e,11),s:11,bob:0,rot:0}}const wy={taille:15,pousse:2.4};function kG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<wy.taille}function LG(e){if(!ar(e,()=>VE(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=St+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ds(e),e.vx0=r*wy.pousse,e.vy0=s*wy.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function EG(){if(u.svPhase==="none"){xx(u)||(u.svTimer--,u.svTimer<=0&&SG());return}u.svT++,u.svPhase==="salve"&&u.svT>=mn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=mn.repit&&(u.svPhase="none",u.svT=0,zf(u,"sv"))}function SG(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,ec(),Kp()}function PG(){return u.svPhase==="repit"}function TG(e){return Math.max(mn.intervalleMin,Math.round(e/mn.cadence))}function DG(){return Math.max(mn.mecheMin,lC(Xn(mn.pres,mn.loin)))}function BG(e){const t=e<mn.carrees,n=t?e/mn.carrees:(e-mn.carrees)/(1-mn.carrees),o=n<mn.gigognes?"gigogne":n<mn.gigognes+mn.muettes?"muette":"simple";return{carree:t,variante:o}}function RG(e,t,n,o,r=mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function FG(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const Z4={meche:DG,hauteur:(e,t)=>RG(e,FG(),t,u.height-t)};function $G(){Ii("decor");const{carree:e,variante:t}=BG($e());e?yh(t,Z4):gh(t,Z4)}function IG(){u.bouOn=!1,u.bouT=0,u.bouPh=0,RR()}function qG(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ee.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function HE(){Qx()&&qG()}function Ay(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function _G(e){return zE(ee.r,()=>ar(e,()=>e.t==="gate"?Iv(e):qv(e)))}function YE(e){const t=e.w??ye,n=z(u.birdX,e.x,e.x+t),o=e.t==="couloir"?Jf(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function _v(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:VD})}function OG(e){const[t,n]=YE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Cx(Math.atan2(n-u.birdY,t-u.birdX),.75),J0(t,n,Math.sign(t-u.birdX)||1,0,.35)}function UG(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(zC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function XE(e,t){const[n,o]=YE(e),r=t.length;e.t==="couloir"?Og(e,t):UG(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),q3(a.x,a.y??0),q3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;J0(n,o,s,0,1),Cx(Math.atan2(o-u.birdY,n-u.birdX),1),Lx(n,o,ee.trophMur),_v(ee.ptsMur,n,o)}function NG(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ds(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ee.r,s=u.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;Cx(Math.atan2(n,t),i?.6:.25),J0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Lx(r,s,ee.trophObjet),_v(ee.ptsObjet,r,s))}function QG(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||fs(t)||Er(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&_G(t)&&OG(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ee.r+Ay(t);r>=s||NG(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function jG(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function GG(){const e=TR().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||fs(o)||Er(o)||!jG(o))continue;if(o.t==="couloir"||o.t==="gate"){zE(t,()=>ar(o,()=>o.t==="gate"?Iv(o):qv(o)))&&XE(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Ay(o))continue;if(i<t*ee.popDetruit){o.dead=!0,J0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Lx(o.x,o.y??0,ee.trophObjet),_v(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ds(o),o.tnTouche=1;const a=1-i/(t+Ay(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ee.popRepit),Ex(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;J0(u.birdX+Math.cos(r)*ee.r,u.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function zG(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Ex(.4)):(u.bouPh+=ee.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ee.dur),QG(),u.bouT<=0&&(u.bouOn=!1,GG())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&XE(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));BR()}function VG(){u.slowWave=Nt.dur,u.slowGraine=Math.random()}function _l(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function F1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Nt,a=u.height,c=_l(e/i)*_l((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function KE(e){const{veines:t,veineL:n}=Nt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function ZE(){return Nt.dur-u.slowWave}const JG=new Set(["mote","dislo","bcercle","betoile","batt"]);function eS(e,t,n,o){return _l((u.width-e)/n)*_l(t/o)}function WG(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||JG.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Ms(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=eS(o.x,i,Nt.ecluseAmont,Nt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=ew(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ya(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:ew(r,i,c)})}return{ecluses:t,cailloux:n}}function ew(e,t,n){const o=n+Nt.caillouPad;return eS(e,t,o*Nt.caillouAmont,o*Nt.caillouAval)}function Cy(e,t,n,o,r){return e<t?_l(1-(t-e)/o):e>n?_l(1-(e-n)/r):1}function ky(e,t,n){const o=Nt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*Cy(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*Cy(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Ov(t,r,n)}}function HG(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Nt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Ov(e,t,n){const o=Nt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Cy(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function tS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Nt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function YG(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Nt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function XG(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Nt,r=YG(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=ZE();let p=f;for(let x=0;x<3;x++)p=f-F1(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+F1(p,l,h),y=ky(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:tS(KE(p),m,h)*Ov(l,f+y.y-g,e)})}}function KG(e,t){const{caillouPousse:n,caillouPousseR:o}=Nt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function ZG(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Nt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=ZE();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=KE(g.ligne),x=ky(g.ligne+F1(g.ligne,g.hx,m),g.hx,t),M=HG(h*(l+(f-l)*y)*x.vite,p,x.serre),b=M.u;let w=g.hx+b,A=g.x+b;const k=w>u.width;k&&(w-=u.width,A-=u.width);const L=ky(g.ligne+F1(g.ligne,w,m),w,t).y-g.hy,P=k?L:Math.max(-2,Math.min(Nt.glisse,L));g.y+=P,g.x=A,g.hx=w,g.hy+=P,g.lum=tS(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,S=g.y-u.birdY,R=T*T+S*S;if(e&&R<d&&R>.01){const B=Math.sqrt(R),$=(1-B/r)*s;g.vx+=T/B*$,g.vy+=S/B*$}e&&KG(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=Ov(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function ez(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=WG();e&&(XG(t),u.slowWave--),ZG(e,t)}const nS=Math.PI/180;function No(e,t=0,n=1){return e<t?t:e>n?n:e}function tw(e){const t=No(e);return t*t*(3-2*t)}function mm(e=Xe.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=Wt(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return No(1-(o-n)/Math.max(1,r-n))*t.fade}function tz(e){return Xe.loin*Math.pow(Xe.pres/Xe.loin,No(e))}function oS(){if(u.apercu)return 0;if(u.tnPhase==="warn")return Xe.pressent*Math.min(1,u.tnWarn/fh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(Xe.pressent+(1-Xe.pressent)*mm())}function rS(e=!1){return e?oS():u.peur.effroi}function nz(e,t,n=!1){const o=rS(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+Wt()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return sS(e,t,a/l,c/l,o)}function sS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const v0=["Non","!"],$1=.3,iS=5,aS=3.5,cS=cx,pr=3,nw=56,ow=20;function Ly(e,t,n,o){return e*(t+n+o*$1)+Math.max(0,e-1)*2*o*$1}function oz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*$1,i:1}),s+=t+n+3*o*$1;return r}function lS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function rw(e){if(Math.cos(e)<-.9)return!1;const t=cS+lS(e,nw,ow)+Xe.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=pr+nw/2,s=pr+ow/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function rz(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Xe.eventail*nS;let c=a;if(!rw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&rw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function sz(e=Math.random){const{peur:t}=u;t.effroi+=(oS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=mm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/tz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Xe.maxi&&rz(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Xe.duree)}}function iz(e,t,n,o){const r=No(e.age/Xe.duree),s=1+Xe.grossit*e.p,i=Xe.corps*s,a=t*s+2*iS,c=i+2*aS,l=1-Math.pow(1-r,3),f=tw(e.age/5),d=cS+lS(e.a,a,c)*f+Xe.elan*e.loin*l;return{x:No(e.x+Math.cos(e.a)*d,pr+a/2,n-pr-a/2),y:No(e.y+Math.sin(e.a)*d,pr+c/2,o-pr-c/2),l:a,h:c,corps:i,echelle:f*(1+Xe.rebond*Math.sin(Math.PI*No(e.age/11))),rot:e.penche*Xe.penche*nS*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-tw((r-.6)/.4))}}function az(e){return e<=0?0:e<.34?1:e<.67?2:3}function uS(e,t,n,o){const r=Xe.corps+2*aS,s=t-18-r<pr,i=e+12+n>o-pr;return{x:No(i?e-12-n/2:e+12+n/2,pr+n/2,o-pr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const cz=iS;function lz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=No(r-c-5,0,7);if(l<1.5)return null;const f=a?No(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:No(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function pf(e,t=0,n=1){return e<t?t:e>n?n:e}function T2(e){const t=pf(e);return t*t*(3-2*t)}function uz(){return u.injecting||u.dlLock?0:mm(_t.portee)}function fz(e){return _t.videLoin*Math.pow(_t.videPres/_t.videLoin,pf(e))}function dz(e){return _t.cadLoin*Math.pow(_t.cadPres/_t.cadLoin,pf(e))}function hz(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Wt()*1.5,r-cx),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function pz(){return Math.floor(_t.plafond*u.avale.entree)}function mz(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=uz();o>0&&n.entree===0&&(n.entree=u.souffle);const r=pz(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/fz(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=_t.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/dz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<_t.maxi&&(n.charge=Math.max(0,n.charge-1),hz(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<_t.chute)}function gz(e){const t=pf(e.age/_t.chute),n=Wt()*an.dessin*.7,o=_t.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+_t.tours*2*Math.PI*Math.pow(r,1.2),a=T2(e.age/5)*(1+.3*Math.sin(Math.PI*pf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=cx+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:_t.corps*(1+_t.grossit*e.q),echelle:a*(1-.85*T2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-T2((t-.82)/.18)}}function fS(e){return`−${e}`}function yz(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-_t.corps,o),texte:fS(t.perdu)}}function Uv(e,t=0,n=1){return e<t?t:e>n?n:e}function dS(){return Wt()*an.dessin*1.3}function bz(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=dS()+Gn.plein,o=Math.max(n+1,Gn.portee*Wt());return Math.pow(Uv(1-(t-n)/(o-n)),Gn.monte)*e.fade}function xz(e){const t=u.happe;t.age++;const n=bz(),o=n>t.e,r=o?Gn.tension:Gn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Gn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Uv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const vz=-3;function Mz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-vz,g=h,y=Math.hypot(m,g)||.001,x=p*Math.pow(Math.max(0,(m*t+g*n)/y),Gn.partie)*Math.min(1,y/8);let M=o*Gn.longueur*x;if(M>0){const A=Math.max(0,r-s-Gn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*l)*Gn.pince*f*x*(.4+.6*Uv(M/10));return w-=Gn.courbe*M*M/28,a||(w+=Gn.onde*f*x*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+l*w]}}function wz(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Mz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:dS(),age:o.age,reduit:t})}const Az=9;function Cz(){u.serieAge=0,FI()}function kz(){u.smoke.push({x:u.birdX-Az,y:u.birdY,vx:-1.6,vy:0,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,porte:!0})}function Lz(){const e=u.serieAge;e<0||(e%t2.ecart===0&&kz(),u.serieAge=e+1>(t2.bouffees-1)*t2.ecart?-1:e+1)}function Ez(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Sz(e){const t=(e%rn.cadence+rn.cadence)%rn.cadence/rn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Pz(e){return 1+rn.ampleur*Sz(e)}const sw=8;function Tz(e){const t=[];for(const n of[0,rn.anneau*rn.second]){const o=(e-n)/rn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:sw+(rn.rayon-sw)*r,encre:rn.encre*(1-Ez(o)),trait:rn.trait*(1-.6*o)})}return t}const Dz=Math.ceil(rn.anneau*(1+rn.second));function hS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const iw=8;function Bz(e){const t=e/Wn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:iw+(Wn.rayon-iw)*n,encre:Wn.encre*(1-hS(t)),trait:Wn.trait*(1-.6*t)}}function Rz(e){return e<0||e>=Wn.rentre?null:hS(e/Wn.rentre)}function Fz(e){return e>=Wn.yeuxApres&&e<Wn.yeuxApres+Wn.yeux}const $z=Math.max(Wn.anneau,Dz,Wn.rentre,Wn.yeuxApres+Wn.yeux);function D2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function pS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=t1;if(e<t){const g=D2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*D2(h),a:f*(h<d?1:1-D2((h-d)/(1-d)))}}function Iz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qz(){if(Iz())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Bc=[];function _z(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function mS(){const e=u.coeursPerdus;for(;Bc.length>e.length;)Bc.shift()?.remove();for(;Bc.length<e.length;)Bc.push(_z());e.forEach((t,n)=>{const o=pS(t.age),r=Bc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Oz(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>t1.elan&&(t.glisse+=t1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>pS(t.age)!==null)}(Bc.length||u.coeursPerdus.length)&&mS()}function Nv(){u.coeursPerdus=[],mS(),AF()}const Uz=8;function gS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>Uz,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,x=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let k=Math.max(0,Math.floor(m-b));k<=Math.min(t-1,Math.ceil(m+b));k++){const E=A*t+k;(k-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,x.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),k=g-Math.floor(w/2);for(let E=Math.max(0,k);E<Math.min(n,k+w);E++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const P=E*t+L;c(P)&&(a[P]=y,x.push(P))}}l.push(x),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,x=1/0,M=-1/0,b=-1/0;for(const L of h){const P=L%t,T=Math.floor(L/t);m+=P,g+=T,P<y&&(y=P),T<x&&(x=T),P>M&&(M=P),T>b&&(b=T)}const w=h.length||1,A=m/w+.5,k=g/w+.5;let E=0;for(const L of h){const P=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-k);P>E&&(E=P)}return{pixels:h,cx:A,cy:k,rayon:E+.5,x0:y,y0:x,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Nz(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const Qz=2;function yS(e,t=1024){const n=Qz,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function jz(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Ey(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(jz(e,t,n,o,r)),i.putImageData(a,0,0),s}function bS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Lh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Gz(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-We.lancer*(1-Math.exp(-r/We.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=Lh(1-o/We.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(Lh(o/.14),Lh((1-o)/.45))}}function xS(e){return e*We.ecart}function zz(e){return xS(Math.max(0,e-1))+We.effrite+We.vie[1]}const Vz={cote:40,haut:220,bas:20};function B2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const I1=new Set;function Jz(){for(const e of I1)e.boucle.stop(),e.cv.remove();I1.clear()}function Wz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function vS(e,t,n){if(Wz())return!1;const o=wL(e,Vz);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=gS(a,i,o.ch,f,{forme:"rond",petite:We.petite*s,grande:We.grande*s},Math.random),h=bS(a,i,f,o);if(!h||!d.length)return!1;const p=yS(d),m=Ey(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,S)=>{const R=T.cx/s,B=T.cy/s,$=Nz(T.cy,o.lignes),I=o.lignes[$],F=I?(I.haut+I.bas)/2/s:B,O=(o.gauche+o.droite)/2/s,U=Math.atan2(B-F,R-O)+(Math.random()-.5)*.8,W=We.eclat[0]+Math.random()*(We.eclat[1]-We.eclat[0]),V=Math.max(1.2,2*T.rayon/s),te=Lh((V-We.petite)/Math.max(.5,We.grande-We.petite));g.push({b:{x:R,y:B,d:V,depart:xS($)+Math.random()*We.effrite,vie:We.vie[0]+Math.random()*(We.vie[1]-We.vie[0]),ex:Math.cos(U)*W,ey:Math.sin(U)*W,vitesse:We.montee*(.7+.6*te)*(.85+.3*Math.random()),balance:We.balance*(.5+.5*te)*(.7+.6*Math.random()),rythme:We.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,x=yn(B2("--muted"),We.cerne.gris),M=yn(B2("--bad"),We.cerne.faux),b=B2("--surface"),w=yn(b,We.reflet),A=yn(b,0),k=zz(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:S,place:R,faux:B}of g){const $=Gz(T,E);if(!$)continue;const I=T.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const W=S.x1-S.x0+1,V=S.y1-S.y0+1,te=W/s*$.s,X=V/s*$.s;r.drawImage(m,R.x,R.y,W,V,$.x+(S.x0/s-T.x)*$.s,$.y+(S.y0/s-T.y)*$.s,te,X)}if(y(S)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const F=$.x-.36*I,O=$.y-.4*I,U=r.createRadialGradient(F,O,0,F,O,I*.6);U.addColorStop(0,w),U.addColorStop(.6,w),U.addColorStop(1,A),r.fillStyle=U,r.beginPath(),r.arc($.x,$.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:x,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=_i({step(){E+=1e3/to;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<k?!0:(P.boucle.stop(),P.cv.remove(),I1.delete(P),!1)},draw:L}),AL(o,n),L(),I1.add(P),P.boucle.start(),!0}let Ae=null,MS=null,gm=0,Ws=0,ym=!1,q1=1,Sy=[],Eh=0;const wS=560,AS=320,Hz=wS+AS,CS=1e3;function mf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function Yz(e,t){PS(),gm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();MS=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=El(t),s.style.setProperty("--mult-l",`${Zz(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),Zh.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;mf(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function Xz(){return Ae}function kS(e,t){Ae&&(Ae.classList.add("en-paire"),mf(Ae,e,t))}function Kz(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&kS(t.left+t.width/2,t.top)}function Zz(e){return Math.max(El(Math.max(1,e)).length,...YC.map(t=>El(t).length))}function eV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,mf(Ae,n.left+n.width/2,n.top)}function tV(){return MS}function nV(){Ae?.classList.add("withmult")}function LS(e){if(ym){q1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=El(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!bm()&&(n.offsetWidth,n.classList.add("saut"))}const ES=840;function bm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function oV(e){Qv(),Ae&&(ym=!0,Sy=[setTimeout(()=>jv(e,!0),Zh.descente+Zh.lecture)])}function Qv(){for(const e of Sy)clearTimeout(e);Sy=[],ym=!1,q1=1}function rV(e){SS(e),Qv();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(jv(e),!0)}function jv(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Eh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Eh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),ym=!1;const f=q1;q1=1,f>1&&LS(f)};if(bm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Ae!==n||r!==Eh)return;const f=Math.min(1,(performance.now()-c)/ES),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function sV(){Ae?.classList.add("acquis")}function SS(e){gm=Math.max(0,Math.floor(e))}const iV=620;function aV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=G6(gm,e),r=parseInt(n.textContent??"",10)||0;if(Ws&&cancelAnimationFrame(Ws),Ws=0,bm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),aw(n,{nombre:5,retard:80,teinte:"faux"}),aw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/iV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Ws=a<1?requestAnimationFrame(i):0};Ws=requestAnimationFrame(i)}function cV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const qn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function aw(e,t={}){if(bm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??qn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=qn.min+Math.pow(Math.random(),1.6)*(qn.max-qn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=qn.eclatMin+Math.random()*(qn.eclatMax-qn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(qn.monteeMin+Math.random()*(qn.monteeMax-qn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*qn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*qn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+qn.etalement+50)}}function lV(){if(!Ae)return;const e=Ae;Ae=null,vS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},CS)}function PS(){Ws&&cancelAnimationFrame(Ws),Ws=0,Qv(),Eh++,gm=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function uV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,mf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,mf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},AS)},wS)}const lt={setMult:LS,start:Yz,toEl:eV,origine:tV,showMult:nV,porterFerveur:oV,valider:rV,fondre:jv,miser:SS,entamer:aV,acquire:sV,setValue:cV,bloc:Xz,placer:kS,suivre:Kz,evaporate:lV,kill:PS,home:uV};function TS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function cw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const DS=e=>Math.min(5,Math.max(1,e));function BS(e){return Qf(Math.round(DS(e.p)))}function RS(e){return e.mode==="ressort"?e.cible:BS(e)}function fV(e,t,n){e.v=t,e.cible=Qf(Math.round(DS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function dV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function xm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const lw=4;function hV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/lw;for(let i=0;i<lw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(xm(e,e.cible),!1):!0}function pV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const mV=1/60;let Ge=TS(),Py=null,M0=!1,gf=!1,Ty=1,vm=0,Dy=[],FS=()=>{},Vc=null,R2=0,uw=0,gc=1,Rs=[],mr=0;function Gv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const zv=()=>vm*rt.repere,w0=()=>rt.ecart;function gV(e){ie(e),Dy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Dy.push({el:n,u:t})}}function yV(){const e=D("tiLuCorps");e&&!Gv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(rt.vibre)}catch{}}function $S(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=g0(e)),n&&(n.textContent=El(X0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${g0(e)}, mise ${El(X0(e))}`)}function yf(){const e=zv();for(const n of Dy){const o=pV(n.u,Ge.p,rt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/rt.fondu),i=e-o.y*w0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=BS(Ge);t!==Ty&&(Ty=t,$S(t),yV(),FS(t))}function Sh(){Py??=_i({step:()=>hV(Ge,mV,rt.raideur,rt.amorti),draw:yf}),Py.start()}function By(e){if(fV(Ge,e,rt.elan),Gv()){xm(Ge,Ge.cible),yf();return}Sh()}function bV(e,t){const n=e-t.getBoundingClientRect().top,o=rt.rayon,r=Math.max(-1,Math.min(1,(zv()-n)/(o*w0())));return Qf(Math.round(Math.min(5,Math.max(1,Ge.p+o*Math.asin(r)))))}function xV(e){e.addEventListener("pointerdown",n=>{if(!(!M0||gf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Vc=n.pointerId,Ge.mode="tire",Ge.v=0,gc=Ge.p,R2=uw=n.clientY,Rs=[{t:n.timeStamp,y:n.clientY}],Sh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Vc||Ge.mode!=="tire")return;const o=n.clientY-R2;for(R2=n.clientY,gc+=o*rt.sensibilite/w0(),Ge.p=cw(gc,rt.elastique),Rs.push({t:n.timeStamp,y:n.clientY});Rs.length>2&&n.timeStamp-(Rs[0]?.t??0)>100;)Rs.shift()});const t=n=>{if(n.pointerId!==Vc||(Vc=null,Ge.mode!=="tire"))return;if(Math.abs(n.clientY-uw)<4){dV(Ge,bV(n.clientY,e)),Gv()?(xm(Ge,Ge.cible),yf()):Sh();return}const o=Rs[0],r=Rs[Rs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),By(s*rt.sensibilite/w0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{M0&&(vm=e.clientHeight,IS(),yf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!M0||gf)return;Ge.mode!=="tire"&&(gc=Ge.p),Ge.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;gc-=o*rt.molette/w0(),Ge.p=cw(gc,rt.elastique),Sh(),mr&&clearTimeout(mr),mr=setTimeout(()=>{mr=0,By(0)},130)},{passive:!1})}let fw=!1;function IS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${rt.largeur}px`),t("--repere",`${zv()}px`),t("--lu-echelle",String(rt.badge)),t("--cran-echelle",String(rt.cranEchelle)),t("--cran-ms",`${rt.cranMs}ms`),t("--jouer-d",`${rt.bouton}px`),t("--jouer-y",`${vm*rt.boutonHaut}px`),t("--jouer-bord",`${rt.boutonBord}px`)}function vV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(fw||(fw=!0,xV(t)),FS=e,vm=t.clientHeight,IS(),gV(n),Ge=TS(1),Ty=1,gf=!1,M0=!0,$S(1),yf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function MV(){mr&&(clearTimeout(mr),mr=0),Ge.mode==="tire"&&By(0),gf=!0,Vc=null;const e=RS(Ge);return D("tiRoulette")?.classList.add("valide"),e}function wV(){return RS(Ge)}function AV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function qS(){M0=!1,gf=!1,Vc=null,mr&&clearTimeout(mr),mr=0,Py?.stop(),xm(Ge,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ue=Yn.vitrail,Ie=ZD,Di=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ro=(e,[t,n])=>Di((e-t)/(n-t)),Jo=e=>{const t=Di(e);return t*t*(3-2*t)},_1=e=>{const t=Di(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Ry=e=>1-(1-Di(e))**3;function F2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function CV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Di(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const fa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function kV(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const dw=(1+Math.sqrt(5))/2,LV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-dw,dw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),mi=e=>LV[e],Vv=(()=>{const e=(r,s)=>{const i=mi(r),a=mi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function _S(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Rc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],qo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Jr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],O1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],OS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],A0=e=>Jr(e,1/(Math.hypot(...e)||1));function hw(e,t,n,o){const r=Rc(e,t),s=Math.cos(o),i=Math.sin(o);return qo(t,qo(qo(Jr(r,s),Jr(OS(n,r),i)),Jr(n,O1(n,r)*(1-s))))}function Fy(e,t){const[n,o,r]=Vv[e],s=[mi(n),mi(o),mi(r)].map(c=>_S(c,t.a)),i=A0(qo(qo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function EV(e,t,n,o,r,s){const i=Ie.petale,[a,c,l]=Vv[e],[f,d,h]=[mi(a),mi(c),mi(l)].map(U=>_S(U,t.a)),p=(U,W)=>{const V=Jr(qo(U,W),.5);return Jr(V,1+(1/Math.hypot(...V)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),x=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,W,V)=>{const te=A0(OS(Rc(W,U),Rc(V,U)));return O1(te,qo(qo(U,W),V))<0?Jr(te,-1):te},b=Math.floor(fa(e+.5)*3)%3,[w,A,k]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=A0(Rc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*fa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*fa(e+.8)));let P=i.angle*o+L;Math.hypot(...hw(k,w,E,.1))<Math.hypot(...k)&&(P=-P);const T=U=>{const W=Rc(U,w),V=Rc(W,Jr(E,O1(W,E)));return hw(qo(U,Jr(V,i.pointe*s+i.effile*o)),w,E,P)},[S,R,B,$,I,F]=[f,d,h,m,g,y].map(T),O=(U,W,V)=>({pts:[x(U),x(W),x(V)],n:M(U,W,V)});return{faces:[O(S,$,F),O($,R,I),O(F,I,B),O($,I,F)],bord:[S,$,R,I,B,F].map(x),bord0:[f,m,d,g,h,y].map(x),n:A0(qo(qo(f,d),h))}}function US(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function pw(e){return 1-(1-Jo(Ro(Math.min(e,ue.monte[1]),ue.monte)))**1.65}function gu(e,t){const n=pw(t),o=1-n,r=Math.min(t,ue.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ue.rayonLache+(e.rayon-ue.rayonLache)*_1(Ro(t,ue.serre)),sx:1,sy:1,a:.03*r+2.4*pw(r)}}function mw(e,t){if(t<0||t>=ue.casse)return null;const n=gu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function gw(e,t){const n=gu(e,t);return[n.cx,n.cy]}const Mm=e=>e-ue.pose[0];function $y(e){const t=Mm(e);if(t<=0)return 0;const n=e-(ue.casse-2*Ie.souffle.periode);return Jo(t/Ie.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Ie.souffle.periode))}function SV(e,t){const n=Mm(t),o=n<=0?0:Jo(n/Ie.murmure.entree);let r=0,s=0,i=0;for(const a of Ie.murmure.vagues){const c=a.tour*n+a.ph,l=A0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=O1(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Ie.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function PV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function TV(e,t){const n=e1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function DV(e,t){const n=ue.escortes,[o,r]=e.p0,s=TV(n,t),i={...gu(e,ue.pose[1]),cx:o,cy:r,r:ue.rayonLache},a=c=>{const l=Fy(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Vv.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:ue.pose[0]+(ue.pose[1]-ue.pose[0])*l/(n-1),col:s[l]}))}function NS(e,t,n,o){const r=Mm(o),s=Jo((o-t.arrivee)/12),i=.42+.58*_1(Ro(o,ue.ferme)),a=Ry((o-t.arrivee)/Ie.nait),c=(Ie.petale.min+(1-Ie.petale.min)*$y(o))*s,l=EV(t.f,n,s,c,r,s),f=l.bord0.reduce((y,x)=>[y[0]+x[0]/6,y[1]+x[1]/6],[0,0]),[d,h,p]=SV(l.n,o),m=1+(Ie.souffle.ampl*$y(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Ie.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Ie.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Jo(r/Ie.chaos.entree)*s;l.faces.forEach((x,M)=>{const b=x.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*fa(w))+6.28*fa(w+.3))+.4*Math.sin(r*(.11+.05*fa(w+.7))+6.28*fa(w+.9)),k=Math.max(0,A-Ie.chaos.seuil)/(1-Ie.chaos.seuil)*y*Ie.chaos.ecart,E=[(x.pts[0][0]+x.pts[1][0]+x.pts[2][0])/3,(x.pts[0][1]+x.pts[1][1]+x.pts[2][1])/3];let L=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(L,P)<.5)&&(L=f[0]-n.cx,P=f[1]-n.cy);const T=Math.hypot(L,P)||1,S=L/T*k,R=P/T*k;(b?e.dos:e.devant).push({pts:x.pts.flatMap(B=>{const $=g(B);return[$[0]+S,$[1]+R]}),col:t.col,a:Di(2*a),dos:b})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function BV(e,t,n){const o={dos:[],devant:[]};if(n>=ue.casse||!e.escortes.length)return o;const r=gu(t,n);for(const s of e.escortes)n>=s.arrivee&&NS(o,s,r,n);return o}function RV(e,t,n){const o=ue.casse-1,r=gu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=NS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function FV(e){const t=Ie.feuille;e.t++;const n=Jo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Ie.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function QS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function $V(e,t){const n=Ie.rond;e.touche&&(e.x-=e.vent*Jo(e.t/45));const o=QS(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],k=o[(w+1)%r];o.push([(A[0]+k[0])/2,(A[1]+k[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,x=i[1]-e.y,M=d*c+g*h,b=d*l+g*p;e.spin+=n.rotation*n.spin*(y*b-x*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function IV(e,t,n,o){const r=Mm(n);if(n>=ue.casse||r<=10)return;const s=Ie.miette,i=n-(ue.casse-2*Ie.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Ie.souffle.periode===Ie.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=gu(t,n),l=1+Ie.souffle.ampl*$y(n),f=e.escortes.filter(d=>n>=d.arrivee&&Fy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Fy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function qV(e,t,n,o,r){Number.isFinite(o)&&IV(e,n,o,r),o===ue.casse&&e.escortes.length&&RV(e,n,r);for(const i of e.feuilles)FV(i),e.rond&&$V(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Ie.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function _V(e,t){const n=[];for(const o of e.feuilles){const r=QS(o).flat(),s=CV(o.teinte,o.col,Jo(o.t/20));n.push({pts:r,col:s,a:Di((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:kV(o.x,o.y,o.s,o.rot),col:o.col,a:Di((t.hauteur-6-o.y)/40)});return n}function OV(e,t,n,o){const r=US(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ue.casse){if([s.cx,s.cy]=gw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ue.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ue.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ue.monte[0]?.35*Ro(t,[0,ue.ferme[1]]):0,t>=ue.monte[0]&&t<ue.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Ro(t,[ue.monte[0],ue.arret[0]]))),t>=ue.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ue.elan[0]){const x=_1(Ro(t,ue.elan));s.th=n.th+F2(n.th,r.thTouche)*x,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*x-b*6*x,w[1]-b*4*x+M*6*x];let k=A;if(t>=ue.touche[0]){const E=Ry(Ro(t+1,ue.touche));k=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ue.touche[1]&&(s.peur=.6*Jo(Ro(t,[ue.touche[1],ue.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=gw(r,ue.casse),f=ue.lance[1]-ue.casse,d=ue.casse+f,h=[l[0],l[1]+Ie.pese/2*f*f],p=x=>r.thTouche+F2(r.thTouche,Math.PI/2)*(1-.88**x),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const x=t-ue.casse;m.cx=l[0],m.cy=l[1]+Ie.pese/2*x*x,m.th=p(x),m.sx=1,m.sy=1}else{const x=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*x)*Math.exp(-x/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-x/14);let E=c+k*((A-c)*Math.cos(.24*x)+.22*Math.sin(.24*x));const L=_1(Ro(t,ue.raccord));E+=(c-E)*L;const P=a+w*(1-L);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const T=Math.PI/2-E;m.th=T+F2(T,p(f))*.65**x;const S=w*(1-L)/b;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<ue.lance[1]){const x=Ry(Ro(t+1,ue.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*x,r.touche[1]+(i[1]-r.touche[1])*x],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Jo(Ro(t,ue.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Jo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const bf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ct=(e,t,n)=>e+(t-e)*n,mt=e=>{const t=bf(e);return t*t*(3-2*t)},kt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Jc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(mt(e/n),mt((t-e)/n)),yw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,UV=e=>Math.min(yw((e%197+197)%197),yw((e%431+431)%431-14)),wm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function jS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function GS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function bw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Fu=3,$u=20,U1=3.5,NV=Yn.debut,QV=Yn.arrivee,gs=Yn.vitrail.debut,xf=gs+Yn.vitrail.duree,jV=128,zS=e=>e>=xf?e-(xf-jV):e,Jv=e=>e>=gs&&e<xf;function Am(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Io(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:U1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Os(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function vf(e,t){if(Jv(t))return OV(e,t-gs,vf(e,gs-1),vf(e,xf));const n=zS(t),o=Am(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=kt(f,0,10);return Os(o,s,d,ct(24,i,mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Io(s,{tours:2.5,R:2.6-.5*kt(f,0,12)}),o.peur=.3*(1-mt(f/30)),o.reg=wm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Jc(f,20,6);return Os(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Io(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=mt(f/14);return Os(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Io(s,{tours:ct(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=mt((f-9)/5);return o.q={...Io([ct(h[0],s[0],p),ct(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Os(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Io(s,{tours:1.5,extTours:mt(f/6),R:2.4}),o.peur=ct(.9,.2,mt(f/22)),o.reg=[0,-1],o.oG=1-.95*kt(f,26,33),o.oD=1-.95*kt(f,29,36),o}if(n<266+Fu*$u){const f=n-266,d=Math.floor(f/$u),h=f%$u/$u,p=d%2?1:-1,m=c-4,g=(m-i)/Fu,y=(U1-1.5)/Fu,x=mt(h/.6),M=m-g*(d+x);Os(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=kt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=Io(s,{tours:1.5+y*(d+x),R:ct(2.4,2.1,(d+x)/Fu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Fu*$u);return Os(o,s,0,i),o.sx=1+.04*kt(l,0,6)-.05*kt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*kt(l,1,14),o.q=Io(s),o.reg=[0,0],o}function GV(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=bw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:NV,v:0,pose:Am(),fumee:[],rnd:o,vitrail:PV(),chemin:null,rndVerre:bw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Wc(r),r}function zV(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Yn.suitGeste?e.geste:e.geo.centre}function VV(e){let t=0;for(const n of e.inclins)t+=n.a*Jc(e.v-n.v0,n.d,10);return t}function VS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function JV(e){const t=Am(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=UV(n),t.reg=e.regard,e.reduit)return Os(t,r,0,o.tige),t.q=Io(r,{tours:U1}),t.rieur=e.content||e.reactions.some(g=>WV(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=VV(e),c=o.tige,l=2.1,f=U1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=kt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const x=mt(y/6);c+=2.5*x,t.sx*=1+.06*x}else if(y<28){const x=(y-6)/22;c+=-12*Math.sin(Math.PI*x)+2.5*(1-mt(x*4)),t.sx*=1+.07*Math.sin(Math.PI*x)}else if(y<38){const x=kt(y,28,38);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const x=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*x,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*bf(y/2)),c+=2*kt(y,0,8),t.peur=Math.max(t.peur,.75*bf(y/2)*(1-mt((y-4)/18))),l-=.3*kt(y,2,22);const x=Jc(y-22,66,14);a-=.26*x,t.oD=Math.min(t.oD,ct(1,.58,x));const M=y-26;M>=0&&M<50&&(t.doute=.55*Jc(M,50,8),t.douteY=2*mt(M/12))}else if(g.type==="penche"&&y<80){const x=Jc(y,76,16);a+=.22*x;const M=kt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const x=kt(y,34,42)+kt(y,68,76);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Jc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const x=kt(y,0,26);c+=2*x,t.sy*=1-.04*x,t.oG=Math.min(t.oG,1-.35*x),t.oD=Math.min(t.oD,1-.35*x),a+=.12*(kt(y,34,52)+kt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=ct(l,1.8,m),f+=.8*m,t.sx=ct(t.sx,.965,m),t.sy=ct(t.sy,1.02,m),t.oG=ct(t.oG,.72,m),t.oD=ct(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<VS(g.type))&&(t.rieur=1),Os(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Io(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function WV(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function HV(e){const t=Am(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=mt(n/8);return t.cx=ct(r.cx,i[0],a),t.cy=ct(r.cy,i[1],a),t.th=ct(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Io(s)),t.reg=wm(o[0]-t.cx,o[1]-t.cy),t}if(n<Yn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=mt((n-8)/48),f=jS(i,a,c,o,l),d=GS(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ct(ct(Math.PI/2,h,mt((n-8)/10)),0,mt((l-.75)/.25));const p=kt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-mt((n-10)/16);return s&&m>0&&(t.q=Io(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Wc(e){if(e.mode==="arrivee"){const t=vf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?HV(e):JV(e)}function gi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Iy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Aa(e,t=.3){return(e.rnd()-.5)*2*t}function Ph(e,t,n,o){gi(e,[t.cx+Aa(e,3),t.cy+12],n+Aa(e),o+Aa(e),{vie:20,r0:2.2,a:.32})}function xw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();gi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function YV(e,t){if(e.t<gs&&e.t%3===0){const o=Iy(t);gi(e,[o[0],o[1]+Aa(e,1.5)],-.5,0)}if(Jv(e.t))return;const n=zS(e.t);n===150&&gi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Ph(e,t,0,1.3),(n===328||n===332||n===336)&&gi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function XV(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Ph(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?xw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Ph(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Ph(e,t,.2,1),o===76&&xw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&gi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function KV(e,t){const n=e.retourU;if(n>=9&&n<13&&gi(e,Iy(t),-1.3*Math.cos(t.th)+Aa(e),-1.3*Math.sin(t.th)+Aa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Iy(t);gi(e,[o[0],o[1]+Aa(e,1.5)],-.6,0)}}function vw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-gs:1/0;if(t===0&&!e.vitrail.choisi){const n=vf(e.geo,gs-1),o=vf(e.geo,xf);e.chemin=US(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=DV(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||qV(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function ZV(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<VS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=zV(e),o=e.pose,r=n==="joueur"?[0,0]:wm(n[0]-o.cx,n[1]-o.cy);e.regard=[ct(e.regard[0],r[0],.3),ct(e.regard[1],r[1],.3)]}function eJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-gs;if(t<Yn.vitrail.ferme[1])return null;const n=mw(e.chemin,t);if(!n)return null;const o=mw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function tJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&vw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=QV?(e.mode="vie",e.regard=[0,0],e.pose=Wc(e)):(e.pose=Wc(e),YV(e,e.pose)),vw(e)):e.mode==="vie"?(ZV(e),e.pose=Wc(e),XV(e,e.pose)):(e.retourU++,e.retourU>=Yn.retour&&(e.mode="fini"),e.pose=Wc(e),e.mode==="retour"&&KV(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,JS(e)):e.attente--))}function JS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Wc(e)}function nJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function WS(e,t){e.geste=t,e.gesteDepuis=e.v}function oJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Yn.retour-1;o<0?JS(e):e.attente=o}function rJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ue,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ue,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ue,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function sJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=J,Vp(e,t.queue),e.fill(),rJ(e,t),e.restore()}function iJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=jS(i,l,f,a,b),A=GS(i,l,f,a,Math.min(.999,Math.max(.001,b))),k=wm(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:w[0]+k[0]*E,y:w[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=bf(1-(c-13)/60,.55,1),y=M=>d[M].helice?ct(1.3,2.4,bf((m-1-M)/10)):ct(3,2.4,M/h)*ct(1,g,Math.sin(Math.PI*M/h)),x=(M,b,w)=>{const A=d[M-1],k=d[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||x(M,y(M),J)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${Sr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=J,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&x(w,y(w)+1,b);for(let w=h+1;w<p;w++)d[w].devant&&x(w,y(w),J)}}function aJ(e,t){e.fillStyle=Ze;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function cJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=J,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function $2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Ux(t.col),e.fill(),e.globalAlpha=1}}function lJ(e,t){const n=t.pose;aJ(e,t);const o=t.mode==="arrivee"&&Jv(t.t)&&t.chemin?BV(t.vitrail,t.chemin,t.t-gs):null;if(o)for(const r of o.dos)$2(e,r);if(iJ(e,n,t.geo.K0[1]),sJ(e,n),cJ(e,n),o)for(const r of o.devant)$2(e,r,Z6.devant);for(const r of _V(t.vitrail,t.geo))$2(e,r)}const oi=16,uJ=30,HS=e=>Math.max(oi,Math.min(uJ,Math.floor(e)));let Yt=null,Ct=null,ri=null,qy=null,_y=[0,0];function fJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function YS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function dJ(){const e=yd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function XS(e,t){const n=yd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function KS(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?XS(t.left+t.width/2,t.top+t.height/2):null}function N1(e){if(!Yt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=XS(e.clientX,e.clientY);t&&WS(Yt,t)}function ZS(){if(!Yt)return;const e=KS(document.activeElement);e&&WS(Yt,e)}function hJ(e){Yt&&nJ(Yt,e.signal,KS(e.cible))}function pJ(e){if(!Ct||!ri)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=HS(e.top),o=Math.round(e.width+2*oi),r=Math.round(e.height+oi+n),s=`${e.left-oi}px`,i=`${e.top-n}px`;Ct.style.left!==s&&(Ct.style.left=s),Ct.style.top!==i&&(Ct.style.top=i),(Ct.width!==Math.round(o*t)||Ct.height!==Math.round(r*t))&&(Ct.width=Math.round(o*t),Ct.height=Math.round(r*t),Ct.style.width=`${o}px`,Ct.style.height=`${r}px`),ri.setTransform(t,0,0,t,t*oi,t*n)}function mJ(){const e=Yt;if(!e)return;const t=yd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){yu();return}if(ri&&Ct){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};pJ(n);const o=HS(n.top);ri.clearRect(-oi,-o,n.width+2*oi,n.height+oi+o),lJ(ri,e),Ox(ri)}}function gJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=yd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const e9=_i({step(){Yt&&(Yt.vitrail.rond=Yt.vitrail.feuilles.length?gJ():null,tJ(Yt))},draw:mJ});function yJ(){const e=Yt?eJ(Yt):null;return e?{...e,x:e.x-_y[0],y:e.y-_y[1]}:null}function bJ(e,t){yu();const[n,o]=YS();_y=[n,o];const{w:r,h:s}=dJ(),i=lu()?Yn.coinTel:Yn.coin,a=yd()?.r.top??125;Yt=GV({F:[e+n,t+o],K0:[i,.75],tige:Yn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:fJ()}),u.spectateur=!0,Ct=document.createElement("canvas"),Ct.className="zspectateur",Ct.setAttribute("aria-hidden","true"),document.body.appendChild(Ct),ri=Ct.getContext("2d"),qy=H.ecouter(hJ),document.addEventListener("pointerdown",N1,{capture:!0,passive:!0}),document.addEventListener("pointermove",N1,{capture:!0,passive:!0}),document.addEventListener("keydown",ZS,{capture:!0}),e9.start()}function xJ(e,t,n){if(!Yt)return;if(!(n>0)){yu();return}const[o,r]=YS();oJ(Yt,[e+o,t+r],n/1e3*60)}function yu(){e9.stop(),qy?.(),qy=null,document.removeEventListener("pointerdown",N1,{capture:!0}),document.removeEventListener("pointermove",N1,{capture:!0}),document.removeEventListener("keydown",ZS,{capture:!0}),Ct?.remove(),Ct=null,ri=null,Yt=null,u.spectateur=!1}const on=KD;function Mw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const I2=e=>Math.abs(e)<.001?0:e;function q2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=I2(t.bx*on.amorti),t.by=I2(t.by*on.amorti),t.bs=I2(t.bs*on.amorti))}function vJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=on.amorti,n.by*=on.amorti,n.bs*=on.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function MJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*on.biais*Math.abs(m)*i,f+=h*g*on.biais*Math.abs(m)*i,[l,f]}function wJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<on.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+on.epaisseur+o.s*.5;if(a>=c+on.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=MJ(d,h,l,f,a,c),g=Mw(o);g.bx+=p*on.prise,g.by+=m*on.prise,g.bs+=z((p*-f+m*l)*on.prise*on.tour*.02,-.08,.08)}if(a<c){const p=Math.min(on.sortieMax,c-a);if(r!==null){const m=Mw(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Mf=e=>{const t=z(e,0,1);return t*t*(3-2*t)},Oy=e=>1-(1-z(e,0,1))**3;function AJ(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const t9=2.5*un.depassement;function CJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(un.etalement*z(o,0,1))}function kJ(e){const t=un.elan*un.trajet/(3+t9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function LJ(e,t,n){const o=e.arc;if(!o)return;const r=z(t/un.trajet,0,1),s=AJ(r,t9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Oy(r);const l=o.r0+(e.spin??.08)*un.trajet*.6*Oy(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Mf((r-.6)/.4)}function n9(e){return 1-Mf(e/un.trajet)}function Uy(e){const t=(e+3)/un.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:un.tache*Oy(t),pigment:un.pigment*.32*(1-Mf(t*.9-.1)),eclat:1-Mf(t*1.5)}}const o9=e=>e+un.diffusion;function EJ(e,t){const n=un.diffusion*.35;return Mf((e-(t-n))/n)}function SJ(e){const t=e/un.bondPas;return t<=0||t>=1?1:1+un.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Ln=[],oa=null,C0=null;function PJ(){const e=new URLSearchParams(location.search).get("defi");return Ml.find(t=>t===e)??null}function Mie(e){C0=e}function r9(){Ln=[],oa=null,C0=PJ()}function TJ(){Ii("sac"),Ln=Vt(Ml);const e=Ln[Ln.length-1];if(Ln.length>1&&e===oa){const t=$e()*(Ln.length-1)|0;Ln[Ln.length-1]=Ln[t],Ln[t]=e}}function DJ(){return Ln.length||TJ(),C0?(oa=C0,C0=null,Ln=Ln.filter(e=>e!==oa),oa):(oa=Ln.pop(),oa)}const Ny={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let so=null,Dn=null,Qn=null,On=null,Oo=null,Zt=null;const s9=1.2,i9=1.4;let Q1=2.4,Qy=0,a9=0,jy=!1,c9={x:0,y:0};function BJ(){Dn=null}function RJ(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Th(e,t){return`${e8} ${e}px ${t}`}function Gy(e){try{e.letterSpacing=t8}catch{}}function FJ(e,t,n,o){try{const r=RJ(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,GD));Gy(i),i.font=Th(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*zD);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=Th(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Gy(i),i.font=Th(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const x=[];for(let b=1;b<d;b+=y)for(let w=1;w<f;w+=y)h[(b*f+w)*4+3]>120&&x.push([w-f/2,b-d/2]);if(!x.length)continue;const M=Math.abs(x.length-o);M<g&&(g=M,p=x,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function l9(){return e1[Math.random()*e1.length|0]}function $J(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,c9={x:e.x,y:e.y},u.shards=[])}function IJ(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Jf(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:l9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function qJ(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??l9()})}}function _J(){if(!so)return;const e=z(u.shards.length,170,460),t=FJ(u.injName,so.w,so.h,e);if(!t||!t.points.length){u.shards=[];return}Q1=Math.max(1.6,t.step*.68),Dn={cx:so.cx,cy:so.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Qn=document.createElement("canvas"),Qn.width=Math.round(t.pw*s9*n),Qn.height=Math.round(t.ph*i9*n),On=Qn.getContext("2d"),Oo=document.createElement("canvas"),Oo.width=Qn.width,Oo.height=Qn.height,Zt=Oo.getContext("2d")}catch{Qn=null,On=null,Oo=null,Zt=null}qJ(u.shards,t.points.length,u.width,u.height,c9);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=so.cx+m[0],p.ty=so.cy+m[1],p.keep=!0,p.cf=p.col??J,p.depart=CJ(m[0],c,Math.random()),p.pose=p.depart+un.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-so.cy,d.x-so.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Qy=l.reduce((f,d)=>Math.max(f,d.pose??0),0),jy=p9(),a9=o9(Qy)+(jy?0:un.bondPas)}const _2=new Map;function ww(e,t){const n=`${e}${t?"+":""}`;if(_2.has(n))return _2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return _2.set(n,o),o}function u9(e,t,n,o){Gy(e),e.font=Th(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=J,e.fillText(t.txt,n,o)}function OJ(e){if(Dn){if(u.injPhase==="mot"){UJ(e,Dn);return}u.injPhase==="tirage"&&(e.save(),u9(e,Dn,Dn.cx,Dn.cy),e.restore())}}function UJ(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Uy(n-h.pose);if(p.pigment<=.005)continue;const m=ww(h.cf??J,!1);if(!m)continue;const g=Q1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=ww("#000000",!0);if(!Zt||!Oo||!On||!Qn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*s9,i=t.ph*i9,a=t.cx-s/2,c=t.cy-i/2,l=o9(Qy);On.setTransform(1,0,0,1,0,0),On.clearRect(0,0,Qn.width,Qn.height),On.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Q1*Uy(n-h.pose).rayon;p<=0||On.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=EJ(n,l);f>0&&(On.globalAlpha=f,On.fillStyle="#000",On.fillRect(0,0,s,i),On.globalAlpha=1),Zt.setTransform(1,0,0,1,0,0),Zt.globalCompositeOperation="source-over",Zt.clearRect(0,0,Oo.width,Oo.height),Zt.setTransform(r,0,0,r,0,0);const d=jy?1:SJ(n-l);Zt.translate(s/2,i/2),Zt.scale(d,d),u9(Zt,t,0,0),Zt.globalCompositeOperation="destination-in",Zt.setTransform(1,0,0,1,0,0),Zt.drawImage(Qn,0,0),Zt.globalCompositeOperation="source-over",e.drawImage(Oo,a,c,s,i)}function f9(){D("tiScoreSlot")?.classList.remove("on"),qS(),u.tapArm=!1}function NJ(){D("tawInject")?.classList.add("on")}function QJ(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function jJ(){f9();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}so={cx:r,cy:s,w:n,h:o}}let Ca=0,ml=0,wf=!1;const GJ=Zh.attente;function d9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function zJ(e,t,n){return Math.floor(d9(e,t)*X0(n))}function h9(){Ca&&clearTimeout(Ca),ml&&clearTimeout(ml),Ca=0,ml=0}function p9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function m9(){Ca&&clearTimeout(Ca),Ca=0,!(wf||!u.injecting)&&(wf=!0,D("tiScoreSlot")?.classList.add("on"),tc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),X0(wV())))}function VJ(e){wf&&lt.setMult(X0(e))}function JJ(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(vV(VJ),h9(),wf=!1,u.tapArm=!0,Ca=setTimeout(m9,GJ))}function Aw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function WJ(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Cw(e){const t=yJ();t&&wJ(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?n9(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function HJ(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/QD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=ND&&(u.relic=null,IJ(),bJ(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)Aw(n,.994,e,t),q2(n);if(Cw(null),u.injT>=jD){jJ();const n=DJ();u.chosenKey=n,u.injName=Ny[n].toUpperCase(),_J(),f9(),NJ(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){WJ(o,n),q2(o);continue}const r=o.depart??0;if(n<r){Aw(o,.95,e,t),q2(o);continue}o.arc||kJ(o),LJ(o,n-r,Q1),vJ(o,n9(n-r)),o.a=Uy(n-(o.pose??0)).eclat}Cw(n),n>=a9&&(u.shards=[],Qn=null,On=null,Oo=null,Zt=null,so=null,JJ())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<K6),u.injPhase!=="tirage"}function YJ(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=MV();m9(),u.mise=zJ(u.souffle,u.mult,e);const t=lt.valider(u.mise),n=u.chosenKey,o=()=>{if(ml=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){ml=setTimeout(o,400);return}tc.onLaunch(n,e)}},r=p9()?0:rt.lancer+(t?ES:0);return r>0?ml=setTimeout(o,r):o(),!0}function g9(){h9(),qS(),wf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,so=null,Dn=null,Qn=null,On=null,Oo=null,Zt=null}function XJ(){const e=D("tawCanvas");if(!Dn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Dn.txt,fs:Dn.fs,fam:Dn.fam,weight:e8,track:t8,x:t.left+Dn.cx,y:t.top+Dn.cy}}catch{return null}}const He={active:!1,dx:0,dy:0,cote:0},Af=Math.PI/180;function y9(e,t){const n=e*Af,o=t*Af;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function b9(e,t){const n=t*Af,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function x9(e){return{pitch:Math.atan2(e.y,e.z)/Af,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Af}}function zy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Vy(e){const t=(Math.abs(e)-aa.mort)/aa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),aa.courbe)}function KJ(e,t){let n=Vy(zy(e.roll,t.roll)),o=Vy(zy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function v9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function M9(){return(Math.round(v9())%360+360)%360}const Ol=new Map;let kw=null,ra=[],Lw=0;function w9(){Ol.clear(),ra=[],He.dx=0,He.dy=0,He.cote=0}function ZJ(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Dh(e){D("taw")?.classList.toggle("prise",e)}function eW(e,t,n=performance.now()){if(e===null||t===null)return;const o=M9(),r=x9(b9(y9(e,t),o));o!==kw&&(kw=o,ra=[],He.dx=0,He.dy=0,He.cote=0,Dh(!1));let s=Ol.get(o);if(!s){if(ra.length||(Lw=n,Dh(!0)),ra.push(r),n-Lw<aa.prise){Ew();return}s=ZJ(ra),Ol.set(o,s),ra=[],Dh(!1)}const i=KJ(r,s);He.dx+=(i.dx-He.dx)*aa.lissage,He.dy+=(i.dy-He.dy)*aa.lissage,He.cote+=(Vy(zy(r.roll,s.roll))-He.cote)*aa.lissage,Math.abs(He.dx)<.02&&(He.dx=0),Math.abs(He.dy)<.02&&(He.dy=0),Math.abs(He.cote)<.02&&(He.cote=0),Ew()}function Ew(){He.active||(He.active=!0,D("taw")?.classList.add("tilt"))}let Sw=!1,Pw=!1,Vi=null;const j1=new Set;function Tw(){Pw||(Pw=!0,window.addEventListener("deviceorientation",tW))}function tW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(j1.size){const n=x9(b9(y9(e.beta,e.gamma),v9()));for(const o of j1)o(n,t)}eW(e.beta,e.gamma,t)}function G1(){if(Vi)return Vi;if(typeof matchMedia!="function"||!matchMedia(Vf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Tw(),Vi=Promise.resolve(!0),Vi):(Vi=t.call(e).then(n=>(n==="granted"&&Tw(),n==="granted")).catch(()=>(Vi=null,!1)),Vi)}function A9(e){return j1.add(e),()=>j1.delete(e)}function nW(e){Ol.clear(),Ol.set(M9(),{...e}),ra=[],Dh(!1)}function C9(){return Ol.size>0}function oW(){if(Sw||(Sw=!0,!matchMedia(Vf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){G1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||G1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Sn={u:!1,d:!1,l:!1,r:!1},Pn={active:!1,dx:0,dy:0};function rW(){let e=0,t=0,n=0;const o=Sn.l||Sn.r||Sn.u||Sn.d;return Pn.active?(e=Pn.dx,t=Pn.dy,n=e):o||!He.active?(Sn.l&&(e-=1),Sn.r&&(e+=1),Sn.u&&(t-=1),Sn.d&&(t+=1),n=e):(e=He.dx,t=He.dy,n=He.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Cm(){Sn.u=!1,Sn.d=!1,Sn.l=!1,Sn.r=!1,Pn.active=!1,Pn.dx=0,Pn.dy=0}function Dw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Bw=!1;function sW(e){Bw||(Bw=!0,rr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return HE(),t.preventDefault(),!0;const n=Dw(t);return n?(Sn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=Dw(t);n&&(Sn[n]=!1)}),sx(Cm),oW(),aW(),iW(e),cW(e))}function iW(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function aW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Pn.dx=0,Pn.dy=0):(Pn.dx=l/d,Pn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Pn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Pn.active=!1,Pn.dx=0,Pn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function cW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():HE()})}function yc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:Y8()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(qz(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,Zf(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:qp})),u.lives<=0?(tc.onDeath(),!0):!1)}function lW(){const e=Math.floor(u.souffle);u.souffle=0,zu(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:qp}),u.mult>1&&(u.mult=1,Zf(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,tc.onDeath()}function uW(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*iR(V0())*S8(u.width)*cI(),u.targetGap=z(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function fW(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Ll(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function dW(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Ll(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<sn+s?(a=2*(sn+s)-a,r<0&&(r=-r)):a>t-sn-s&&(a=2*(t-sn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||fs(l)||Er(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let x,M;if(y>1e-4){const w=Math.sqrt(y);x=m/w,M=g/w;const A=s-w;i+=x*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,k=a-d[1],E=d[3]-a,L=Math.min(w,A,k,E);L===w?(x=-1,M=0,i=d[0]-s):L===A?(x=1,M=0,i=d[2]+s):L===k?(x=0,M=-1,a=d[1]-s):(x=0,M=1,a=d[3]+s)}const b=o*x+r*M;b<0&&(o-=2*b*x,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&fC(e)}const Us={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function hW(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*Us.ecart+0,y:u.birdY+t*Us.ecart+o,vx:e*Us.elan,vy:t*Us.elan,life:Us.vie,maxLife:Us.vie,r0:2,a:.26,glycine:n})}function Rw(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=rW();y_(e,t,n);const r=!u.apercu&&!u.dlLock&&(!ca()||_g())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=ui*(u.injecting?.45:1)*Math.min(1,n),k=b<0?rR(u.currentSpeed*u.slowMul):1,E=u.birdX,L=u.birdY;u.birdX=z(u.birdX+b*A*k,Te,u.width-Te),u.birdY=z(u.birdY+w*A,sn+Te,u.height-sn-Te),s=(u.birdX-E)/(ui*k),i=(u.birdY-L)/ui}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=dR(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=pR();r&&u.smokeTimer%Us.tous===0&&s<-.35&&hW(1,0,c),bG(),mG();for(const b of u.smoke)b.vx===void 0?b.x-=De.derive:(b.x+=b.vx-(b.derive??Us.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;u.smoke=u.smoke.filter(b=>b.life>0),hG(r,i,c),ez(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/lx),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Cl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/YD)),!u.injecting&&!u.dlLock&&!Cl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/XD)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?d0.relique:u.slowActive?d0.ralenti:1;if(u.frein=lR(u.frein,l),u.slowMul=u.frein*u.bouVit,uW(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(gI(),yI(lW))return!1;EG(),kQ(),qQ(o)}Zp(),nk();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const b=z((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(PD-1)*b*u.tn.fade}const d=f*u.bouVit*nR(u.width,u.height)*(u.apercu?_D:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),vI();const h=u.progress+oR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*qD),g=!u.injecting&&!bx(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!C4());g&&!a1(u)&&HC.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=UD&&(AG(),u.relicTimer=X6)),y&&u.mult<ug&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(CG(),u.braiseTimer=FD)),u.spawnTimer<=0&&(!u.injecting&&jF()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!PG()&&!ca()&&!C4()&&(u.svPhase==="salve"?$G():VF()),u.spawnTimer=u.svPhase==="salve"?TG(m):m));for(const b of u.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)fW(b);else if(b.bouncy)dW(b);else if(b.libre){const w=(b.plaqT??0)>0?u.tnScroll:Ll(b.x);b.x+=((b.vx0??0)-u.currentSpeed*w)*u.slowMul,b.y=(b.y??0)+(b.vy0??0)*u.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*u.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*u.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*u.slowMul)}else{let w=-u.currentSpeed*(b.t==="couloir"?u.tnScroll:Ll(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*u.slowMul,b.y=(b.y??0)+A*u.slowMul}if($F(),xI(),bI(),zG(),aI()&&kN(),u.obs=u.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<u.width+80),!u.injecting&&!ca()){for(const b of u.obs)if(!(b.dead||b.inerte||fs(b)||Er(b))){if(b.t==="gate"){if(ar(b,()=>Iv(b))&&yc())return!1;const w=b.cy??0,A=b.gap??0,k=b.w??ye;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+k/2<=u.birdX)if(b.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>w-A/2&&u.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;u.progress+=E,u.souffle+=E,b.flash=16,u.floats.push({x:b.x+k/2,y:w,t:`+${E}`,life:42,col:Da}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:b.x+k/2,y:w-22,t:"+50",life:60,col:Da}),Cz()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(ar(b,()=>MG(b))&&yc())return!1}else if(b.t==="couloir"){if(ar(b,()=>qv(b))&&yc())return!1;!b.passe&&b.x+(b.w??ye)<=u.birdX&&(b.passe=!0,u.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,ar(b,()=>K4(b,7))&&yc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];vg(b).map((k,E)=>[(w[E]??4)*Math.cos(k),(w[E]??4)*Math.sin(k)]).forEach((k,E)=>{b.nested&&E===1?u.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:e5(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...u1("bomb")}):u.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,ar(b,()=>wG(b,8))&&yc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];vg(b).map((k,E)=>[(w[E]??8.5)*Math.cos(k),(w[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(b.nested&&E===1){u.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:e5(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...u1("bombsq")});return}u.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),ar(b,()=>K4(b,(b.s??0)*.5))){b.dead=!0;const w=u.lives<(b.rare?vx:ho);w&&u.lives++,u.apercu||(u.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&RI())}}else if(kG(b))LG(b);else if(ar(b,()=>VE(b))&&yc())return!1}}for(const b of u.floats)b.y-=.6,b.life--;u.floats=u.floats.filter(b=>b.life>0),Oz(),wF(),u.cueillette&&++u.cueillette.age>=$z&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!ca()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:x}=u;if(x&&!u.injecting){const b=u.currentSpeed*u.slowMul*u.tnScroll;if(x.x-=b,x.bob+=.11,x.rot+=.03,x.x<-30)u.braise=null;else if(wv()&&YN(x,b)||x.noir)XN(x)&&(u.braise=null);else if(Pg(x))x.trem=(x.trem??0)+1,x.rot+=br.vrille*x.trem/Math.max(1,br.tremble),x.trem>=br.tremble&&VC();else{const w=u.birdX-x.x,A=u.birdY-x.y,k=St+x.s*.7;w*w+A*A<k*k&&(u.braise=null,u.mult=Math.min(ug,u.mult+1),Zf(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Ai}))}}else x&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(Pg(M))M.trem=(M.trem??0)+1,M.trem>=Br.tremble&&JC();else{const b=u.birdX-M.x,w=u.birdY-M.y,A=St+M.s*.7;b*b+w*w<A*A&&u.dlPhase==="none"&&!Ui()&&!a1(u)&&tc.onRelicCaptured()}return HF(),UI(),HN(),Lz(),sz(),mz(oe()),xz(oe()),nq(),qq(),HJ()}let Fw=null,sa=null,$w=!1;function Iw(e,t){t!==$w&&($w=t,e?.classList.toggle("plie",t))}function pW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Fw&&(Fw=e,sa=e.getContext("2d")),!sa)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return sa.setTransform(s,0,0,s,0,0),sa.clearRect(0,0,o.width,o.height),sa.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Ns(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Wv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function qw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Jy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[qw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(qw(e,t,o)),r}function cr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function mW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Wv(e);return Jy(e,r,0,r[r.length-1]*t)}function _w(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function Ow(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:cr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function gW(e,t,n,o,r,s,i){const a=Math.min(o+Ve,t.boite.x1+r),c=rd(e),l=[];for(let k=s;k<a;k+=3)l.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&l.push(k+r);l.push(a),l.sort((k,E)=>k-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,x=-1;for(const k of l){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,x=g.length,m.push(...Ow(h,r,d),..._w(h,r,a).slice(1)),g.push(...Ow(p,r,d),..._w(p,r,a).slice(1));break}k>f-d||(m.push([k,nd(e,n,E)]),g.push([k,od(e,n,E)]))}const M=e.xPente-c+r,b=k=>k>=rm?k:0,w=b(z(M-s,0,i)),A=b(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:x<0?g.length:x}}function yW(e,t,n,o,r,s,i){const a=l=>gk(t,l[0]-r,l[1]),c=t.grille?void 0:l=>Xq(t,l[0]-r,l[1]);return Oq(bW(gW(e,t,n,o,r,s,i)),rm,!0,void 0,a,c)}function bW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...cr(i,[0,-1],[1,0],o),...s(t,e.nH),...cr(a,[1,0],[0,1],r),...cr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...cr(c,[-1,0],[0,-1],o),cr(i,[0,-1],[1,0],o)[0]]}function xW(e,t,n){const o=-Ve,r=e+Ve,s=-Ve,i=t+Ve,a=Math.max(0,n-Ve),c=[[o,t/2],...cr([o,s],[0,-1],[1,0],a),...cr([r,s],[1,0],[0,1],a),[r,t/2]],l=Wv(c),f=l[l.length-1];return c.push(...cr([r,i],[0,1],[-1,0],a),...cr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ve-a+Math.PI*a/2}}function vW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=xW(t,n,o),c=Wv(s),l=c[c.length-1],f=(1-r)*a,d=[Jy(s,c,f,i-f),Jy(s,c,i+f,l-f)];for(const h of d)Ns(e,h)}function MW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Iw(t,!1);return}e.style.display="block";const r=pW(e,t);if(!r||!sa)return;Iw(t,!0);const s=sa,{width:i,height:a}=u;s.strokeStyle=J,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=sd(),h=o.ploie,p=Math.max(0,r.rayon-Ve);if(c==="arrivee"){const m=oe(),g=Math.min(u.dlXG,n.xBouche+u.dlS);Ns(s,yW(n,o,a,i,u.dlS,g,p));const y=m?1:id(n);for(const x of o.murs){const M=wk(y,x.rang);M<=.001||(s.globalAlpha=m?M:1,Ns(s,mW(x.base,m?1:M).map(([b,w])=>[b+u.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of C1(o,d,f))Ns(s,m);for(const m of o.murs)Ns(s,Oa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)Ns(s,hk(g));const m=se.sortie;Uw(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...C1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Oa(g.base,g.graine,d,f,h,10),g.graine])];if(l-se.effondre<wW)for(const[g,y]of m)Ns(s,k9(g,y));u.lives>0&&l>=ur.recadre&&Uw(s,i,a,r.rayon,(l-ur.recadre)/(ur.recadreFin-ur.recadre));return}}const wW=120;function Uw(e,t,n,o,r){const s=er(r/.45),i=er((r-.4)/.45),a=Math.max(0,o-Ve);if(i<=0&&s>0){const c=(t/2+Ve-a)*s;for(const l of[-Ve,n+Ve])Ns(e,[[t/2-c,l],[t/2+c,l]])}i>0&&vW(e,t,n,o,i)}function k9(e,t){const n=Math.max(0,u.dlT-se.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function AW(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){LW(e,t);return}let[o,r]=_a(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=oe()||!m?1:z(id(m)*1.5,0,1)}else n==="porte"?i=er((u.dlT/se.porte-.35)/.65):n==="effondre"&&([o,r]=k9([[o,r]],.5)[0]);if(s<=.01)return;const a=xa(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?J:Ue,p=h===J?Ue:J;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ue,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=J,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const CW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function kW(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ze,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function LW(e,t){const n=u.dlT,o=se.sortie,r=oe(),s=vk(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*er(n/30):.7;kW(e,s.x,s.y,s.r,s.tourne,f,J,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...EW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:xa(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=J,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=xa(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=xa(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ze;for(const d of CW){const h=f+2+d.v*(1-(1-z(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ze,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function EW(e){const[t,n]=_a(e,e.sortie);return{x:t,y:n}}const SW=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function PW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=J,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=J,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ze;const i=a=>r[a];for(const[a,c,l]of SW){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Wy=ur,Hy=Zs,Cn=(e,t)=>e[t];function TW(e,t){return fi.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Kd=new Float32Array(Bo),Zd=new Float32Array(Bo);function DW(e,t,n){const o=t.t;if(o>=Hy.retraitFin)return;const r=Cn(t.qx,0),s=Cn(t.qy,0),i=Cn(t.qx,Bo-1),a=Cn(t.qy,Bo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Wy.accroche?1:yt((o-Hy.lache)/8);for(let p=0;p<Bo;p++){const m=p/(Bo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Kd[p]=Cn(t.qx,p)+l*g,Zd[p]=Cn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Bo-1,p+1),x=Cn(Kd,y)-Cn(Kd,g),M=Cn(Zd,y)-Cn(Zd,g),b=Math.hypot(x,M)||1,w=m*TW(p/(Bo-1),d)/2;return[Cn(Kd,p)-M/b*w,Cn(Zd,p)+x/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Bo;p++)e.lineTo(...h(p,1));for(let p=Bo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function BW(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function L9(e,t,n,o){if(t.t<Wy.accroche||t.t>=Hy.mue+Wy.efface)return;e.save(),e.globalAlpha*=1-lF(t.t);const r=Cn(t.qx,0)-t.vuX,s=Cn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])BW(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,fi.large,o);e.restore()}function RW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,DW(e,t,n),L9(e,t,!1,n),e.restore())}function FW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,L9(e,t,!0,n),e.restore())}const $W="Esquive et retiens le chemin.",IW="Esquive et",Nw="retiens le chemin.";function Qw(e){return[...e.keys()].sort((t,n)=>e[t][0]-e[n][0]||e[t][1]-e[n][1])}function E9(e,t=e){const n=e.length,o=t.length,r=Math.max(n,o);if(!n||!o)return[];const s=Qw(e),i=Qw(t),a=[];for(let c=0;c<r;c++){const l=Math.floor(c*n/r),[f,d]=e[s[l]],[h,p]=t[i[Math.floor(c*o/r)]];a.push({tx:f,ty:d,tx2:h,ty2:p,enPlus:c>0&&l===Math.floor((c-1)*n/r),u:Fe(11,c,1,0),v:Fe(11,c,2,0),allume:Fe(11,c,3,0),depart:Fe(11,c,4,0),phase:Fe(11,c,5,0)*Math.PI*2,taille:Fe(11,c,6,0)})}return a}const eh=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Hv(){const e=Ka,t=e.de+e.allume,n=t+e.premiere,o=n+e.melange,r=o+e.tenue;return{allume:t,melange:n,forme:o,lu:r,fin:r+e.disperse}}function qW(e,t,n=!1){const o=Ka,r=t*_,s=Hv();if(r<o.de)return{mix:0,part:0,eclat:1,alpha:0};if(n){const d=r>=s.melange?1:0,h=r<s.lu?1:1-(r-s.lu)/o.disperse;return{mix:d,part:0,eclat:1,alpha:e.enPlus&&!d?0:Math.max(0,h)}}const i=e.enPlus?eh((r-s.melange-e.allume*o.melange*.5)/(o.melange*.4)):eh((r-o.de-e.allume*o.allume*.75)/(o.allume*.25)),a=eh((r-s.melange-e.depart*o.melange*.3)/(o.melange*.7)),c=o.disperse*(1-o.ecart),l=s.lu+e.depart*o.disperse*o.ecart,f=eh((r-l)/c);return{mix:a,part:f,eclat:1-f,alpha:i}}function k0(e,t,n,o,r,s,i=Ka.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function _W(e){const t=e*_,n=Hv();return t>=Ka.de&&t<n.lu}function OW(e){const t=document.createElement("p");t.className="sr-only tube-annonce",t.setAttribute("role","status"),t.textContent="",e.append(t);let n=null;return{poser(o){o!==n&&(n=o,t.textContent=o?$W:"")},retirer(){t.remove()}}}let Bh=null,Yu=null;function O2(e,t,n){const o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return{pts:[],demi:0};const s=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=s;const i=Math.ceil(r.measureText(e).width);o.width=i+4,o.height=Math.ceil(t*1.15+4),r.font=s,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#000",r.fillText(e,o.width/2,o.height/2);const a=r.getImageData(0,0,o.width,o.height).data,c=[];for(let l=n/2;l<o.height;l+=n)for(let f=n/2;f<o.width;f+=n)a[(Math.floor(l)*o.width+Math.floor(f))*4+3]>128&&c.push([f-o.width/2,l-o.height/2]);return{pts:c,demi:o.width/2}}function UW(e){const t=Ka,n=e.w*(1-t.libre)-12,o=`${Math.round(e.h*t.corps)}|${Math.round(n)}`;if(Bh?.cle!==o){let r=Math.round(e.h*t.corps),s=O2(Nw,r,Math.max(2,r*t.pas));s.demi*2>n&&s.demi>0&&(r=Math.max(8,Math.floor(r*n/(s.demi*2))),s=O2(Nw,r,Math.max(2,r*t.pas)));const i=O2(IW,r,Math.max(2,r*t.pas));Bh={cle:o,etoiles:E9(i.pts,s.pts),demi:Math.max(i.demi,s.demi)}}return Bh}function NW(e,t,n){const o=Yx(e,t);return{x:(oe()?0:-n*_*q.derive)+o.x,y:o.y}}const jw=(e,t)=>(e%t+t)%t,bc=8;function QW(e,t,n,o){const r=Ka,s=t.age*_;if(s<r.de)return;const i=oe(),a=Hv();if(i&&s>=a.fin)return;const{etoiles:c,demi:l}=UW(o);if(!c.length)return;const f=Math.max(Math.min(o.x+o.w*r.cote,o.x+o.w-l-12),o.x+o.w*r.libre+l),d=o.y+o.h*r.hauteur,h=Ni(n),p=NW(t,n,t.age),m=Math.round(a.lu/_);(t.age<m||Yu?.tube!==t)&&(Yu={tube:t,...p});const g=p.x-Yu.x,y=p.y-Yu.y,x=Array.from({length:bc},()=>new Path2D),M=Array.from({length:bc},()=>new Path2D);for(const w of c){const{mix:A,part:k,eclat:E,alpha:L}=qW(w,t.age,i);if(L<=.01)continue;const P=o.x+w.u*o.w,T=o.y+w.v*o.h,S=k0(f+w.tx,d+w.ty,f,l,h.cx,h.cy),R=k0(f+w.tx2,d+w.ty2,f,l,h.cx,h.cy),B=Math.sin(A*Math.PI),$={x:S.x+(R.x-S.x)*A+B*(w.u-.5)*30,y:S.y+(R.y-S.y)*A+B*(w.v-.5)*50,s:S.s+(R.s-S.s)*A},I=$.x,F=$.y,O=I+(P-I)*k+Math.sin(k*Math.PI)*(w.v-.5)*40,U=F+(T-F)*k,W=o.x+jw(O+g*k-o.x,o.w),V=o.y+jw(U+y*k-o.y,o.h),te=.85+.15*Math.sin(s*5+w.phase),X=r.etoile.r*(.6+.8*w.taille)*(1-E)+r.eclat.r*$.s*E,be=(r.etoile.force*(1-E)+te*E)*L,Q=Math.min(bc-1,Math.floor(be*bc));if(!(Q<=0)&&(M[Q].moveTo(W+X,V),M[Q].arc(W,V,X,0,Math.PI*2),E>.05)){const N=r.eclat.halo*$.s*E;x[Q].moveTo(W+N,V),x[Q].arc(W,V,N,0,Math.PI*2)}}const b=ze.etoiles[0];for(let w=1;w<bc;w++){const A=(w+.5)/bc;e.fillStyle=`rgba(${b},${(A*r.eclat.force).toFixed(3)})`,e.fill(x[w]),e.fillStyle=`rgba(${b},${A.toFixed(3)})`,e.fill(M[w])}}function jW(){Bh=null,Yu=null}let Rh=null;function GW(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=iv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*cs.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*cs.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:E9(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function zW(e,t){const n=Math.round(t.h*cs.corps),o=`${e}|${n}`;return Rh?.cle!==o&&(Rh={cle:o,texte:GW(e,n)}),Rh.texte}let z1=[],_n=null;function VW(){return z1}const Gw=(e,t)=>(e%t+t)%t,Iu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},xc=8;function JW(e,t,n,o,r,s){if(z1=[],!n){_n=null;return}const i=Ka,a=cs,c=oe(),l=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=Yx(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};l<f||!_n?_n={tube:t,x:h.x,y:h.y,dx:0,dy:0}:_n.tube!==t?Object.assign(_n,{tube:t,x:h.x,y:h.y}):(_n.dx+=h.x-_n.x,_n.dy+=h.y-_n.y,_n.x=h.x,_n.y=h.y);const{dx:p,dy:m}=_n,g=zW(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:x}=g,M=iv(n),b=Math.min(s.x+s.w*i.cote,s.x+s.w-y-12),w=s.y+s.h*i.hauteur,A=Ni(r),k=M.map((S,R)=>pU(n,R,o,c)),E=Array.from({length:xc},()=>new Path2D),L=Array.from({length:xc},()=>new Path2D);g.etoiles.forEach((S,R)=>{const B=k[g.ligne[R]];if(B<=0)return;const $=c?B:Iu((B-S.allume*.75)/.25);let I=0;if(l>=f){const ae=i.disperse*(1-i.ecart);I=c?1:Iu((l-f-S.depart*i.disperse*i.ecart)/ae)}if($<=.01)return;const F=1-I,O=k0(b+S.tx,w+S.ty,b,y,A.cx,A.cy,a.fuite),U=s.x+S.u*s.w,W=s.y+S.v*s.h,V=O.x+(U-O.x)*I+Math.sin(I*Math.PI)*(S.v-.5)*40,te=O.y+(W-O.y)*I,X=I>0?s.x+Gw(V+p*I-s.x,s.w):V,be=I>0?s.y+Gw(te+m*I-s.y,s.h):te,Q=.85+.15*Math.sin(l*5+S.phase),N=i.etoile.r*(.6+.8*S.taille)*I+i.eclat.r*O.s*F,Y=(i.etoile.force*I+Q*F)*$,K=Math.min(xc-1,Math.floor(Y*xc));if(!(K<=0)&&(L[K].moveTo(X+N,be),L[K].arc(X,be,N,0,Math.PI*2),F>.05)){const ae=i.eclat.halo*O.s*F;E[K].moveTo(X+ae,be),E[K].arc(X,be,ae,0,Math.PI*2)}});const P=HW(n),T=P&&l>=f?YW(ze.etoiles[0],l4(P,n.precedent),Iu((l-f)/a.teinte)):ze.etoiles[0];for(let S=1;S<xc;S++){const R=(S+.5)/xc;e.fillStyle=`rgba(${T},${(R*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${T},${R.toFixed(3)})`,e.fill(L[S])}l>=f+i.disperse||M.forEach((S,R)=>{if(!S.reponse)return;const B=k[R];if(B<=0)return;const $=g.lignes[R],I=k0(b+$.g-a.ecart*x,w+$.y,b,y,A.cx,A.cy,a.fuite),F=k0(b+$.d,w+$.y,b,y,A.cx,A.cy,a.fuite),O=S.reponse===P;let U=B,W=1;if(l>=f){const ae=(l-f)/i.disperse;O?(W=1+1.2*Math.sin(Math.min(1,ae*2)*Math.PI*.5),U*=1-Iu((ae-.4)/.6)):U*=1-Iu(ae*3)}const V=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+R),te=Math.max(2.5,a.etoile.r*x*I.s)*V*W,X=Math.max(8,a.etoile.halo*x*I.s)*V*W,be=l4(S.reponse,n.precedent);U>.01&&WW(e,I.x,I.y,te,X,be,U);const Q=x*a.interligne*Math.min(I.s,F.s),N=a.cible,Y=Math.min(I.x-X,F.x)-N,K=Math.max(F.x,I.x+X)+N;z1.push({reponse:S.reponse,texte:S.texte,x:I.x,y:I.y,r:te,boite:{x:Y,y:(I.y+F.y)/2-Q/2,w:K-Y,h:Q},ouverte:B>=1&&!n.mode})})}function WW(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=cs.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${ze.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function HW(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function YW(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function XW(){Rh=null,z1=[],_n=null}const zw=Math.PI*2;function Vw(e,t,n,o,r,s,i,a=1,c=1,l=1){const f=t.pts[n],d=t.sols[n],h=hL(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=J,e.beginPath(),f.forEach((w,A)=>{const[k,E]=h(w,d);A?e.lineTo(k,E):e.moveTo(k,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[k,E]=h(A,d),[L,P]=h(A,A.z);e.moveTo(k,E),e.lineTo(L,P)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,k]=h(f[w],f[w].z);w?e.lineTo(A,k):e.moveTo(A,k)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*l,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,zw),e.fillStyle=Ue,e.fill(),e.lineWidth=1.3,e.stroke();const x=f[p-1],[M,b]=h(x,x.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,zw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function KW(e,t,n){const o=e.pts[t],r=o[o.length-1];return hL(e,t,n)(r,r.z)}function Yy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,l)=>l),a=e.globalAlpha;for(const c of i){const l=lv(t,c,n),f=RU(t,c),d=s?s(c,l):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(Me.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(l.boite.x,l.boite.y,l.boite.w,l.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,Vw(e,t,c,f.faux?qp:J,f.tenu?2.4:2,1,l,h,p,m),c===t.iVrai&&yL(t)&&(e.globalAlpha=a*o,Vw(e,t,c,n8,3,BU(t,r),l,h,p,m)),e.restore()}e.globalAlpha=a}const ZW=8,eH=350,tH=.0015,nH=16,Jw="Quel tunnel as-tu parcouru ?",Ww="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",oH="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",rH="Juste, c’était celui-là.",sH="Non : c’était celui en vert.",iH="Non, ce n’était pas celui-là.";function Fs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function aH(e){const t=Fs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Fs("div","tc-tete"),o=Fs("button","btn btn-retour tc-retour","Retour");o.type="button";const r=Fs("div","tc-textes"),s=Fs("p","tc-question",Jw),i=Fs("p","tc-aide",Ww);r.append(s,i);const a=Fs("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=Fs("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let l=null;c.forEach((p,m)=>p.addEventListener("click",()=>{l&&uv(l,m)})),a.addEventListener("click",()=>{l&&mL(l)}),o.addEventListener("click",()=>{l&&l.grand>=0&&gL(l,l.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,x=""){l=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=hu(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?rH:p.cache?iH:sH:Jw,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?x:p.grand>=0?oH:Ww;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const k=pL(p);d(a,`${M},${k}`,()=>{h(a,!M),a.disabled=!k}),c.forEach((E,L)=>{const T=L<p.pts.length&&(p.grand<0||p.grand===L)?lv(p,L,m):null,S=T?T.cx-m.x-nH/2:0,R=T?T.caseY-m.y:0,B=p.coche===L,$=M&&L===p.choisi&&!b,I=M&&L!==p.choisi;d(E,`${!!T},${S},${R},${B},${M},${$},${I}`,()=>{h(E,!!T),T&&(E.style.transform=`translate(${S}px, ${R}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",$),E.classList.toggle("pale",I)})})},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ie(t),t.remove()}}}function cH(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},l=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[x,M]=a(p),b=p4(m,g,x,M),w=b>=0&&kU(m,g,x,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&m4(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){SU(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>ZW&&(s.glisse=!0),s.glisse&&(LU(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){uv(g,m.i);return}const x=performance.now();i&&x-i.t<eH&&i.i===m.i?(gL(g,m.i),i=null):i={t:x,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[x,M]=a(p),b=p4(m,g,x,M);b<0||(m4(m,b),EU(m,b,Math.exp(-p.deltaY*tH)))};return e.addEventListener("pointerdown",l),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",l),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const S9=.05;function V1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of JL){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+S9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function P9(e,t,n,o,r=S9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=WL[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-ni/2)*o-r,c+(d.v-ni/2)*o-r,ni*o+2*r,ni*o+2*r)}}e.clip()}function lH(e,t,n,o,r){if(t.echelle<=.01)return;const s=dm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>va){e.beginPath();for(const c of WL[n])c.h<=r||e.rect(t.x+(c.u-ni/2)*s-.1,t.y+(c.v-ni/2)*s-.1,ni*s+.2,ni*s+.2);e.clip()}e.fillStyle=Ue,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=J,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=J,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function T9(e,t,n,o,r,s,i,a=!1){const c=_N(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=J,e.fill(),e.globalAlpha*=st.lisereA,e.lineWidth=st.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Fh=null;function uH(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Fh?.cle!==o&&(Fh={cle:o,ch:UN(e,t)}),Fh.ch}pd(()=>{Fh=null});let uo=null,Hc=null,Yc=null,Xy=null,Or=null,L0=null;const ns=(e,t)=>({x:0,y:0,w:e,h:t});function D9(){const e={rogne:ll(),rayonMax:1/0,zephyr:!0,lueur:1};return u.gcT<RN&&!oe()?{...e,balle:fH}:e}function fH(e,t,n,o,r){const s=u.gcT,i=o/hs;T9(e,s,t,n,i,u.height,Ue);const a=sy(s);if(!(a>=sf)){if(a<=va){r();return}e.save(),V1(e,a,t,n,i),r(),e.restore()}}let kn=null;function dH(){const e=D("cassureFond"),t=j.largeur,n=j.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!kn||kn.canvas!==e){const s=e.getContext("2d");if(!s)return null;kn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(kn.l!==t||kn.h!==n||kn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),kn.l=t,kn.h=n,kn.dpr=o);const{ctx:r}=kn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function B9(){kn&&(kn.canvas.width=0,kn.canvas.height=0,kn=null)}function hH(e,t){const n=u.gcTube,o=u.gcPhase,r=oe(),s=tv(n,u.gcEssais,u.gcT,r),i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&s<1;if(!n||!i){B9();return}const a=dH();if(!a)return;if(a.translate(j.origine.x,j.origine.y),o==="effondrement"||o==="entree"){mH(a,e,t);return}const c=a.globalAlpha;a.globalAlpha=c*vO(u.gcEssais,u.gcT,r),u.gcQuestion?JW(a,n,u.gcQuestion,u.gcT,ns(e,t),ll()):QW(a,n,ns(e,t),ll()),Xg(a,n,ns(e,t),D9()),a.globalAlpha=c,pH(a,()=>mO(a,n,ll(),Ue,s))}pd(B9);function pH(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function mH(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=ns(t,n),i=e.globalAlpha;if(oe()){const S=Zo(r).entree;if(S<=0)return;e.globalAlpha=i*S,Xg(e,o,s,D9()),e.globalAlpha=i;return}const a=qC(r);if(a<gH)return;const c=Dl(r,!1),l=Dl(Math.max(ws,r-zO),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=Ni(s),d=c.r/Xk(),h=ll(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const x=(S,R)=>[f.cx+(S-c.x)/d,f.cy+(R-c.y)/d],[M,b]=x(p,m),[w,A]=x(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Xg(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:l.r/d*(1+yH),zephyr:!1,lueur:aL(r)}),e.restore();const k=h.x-l.x,E=h.x+h.w-l.x,L=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(k,L),Math.hypot(E,L),Math.hypot(k,P),Math.hypot(E,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const gH=.01,yH=.05;function bH(e){const t=D("lavisFond")?.clientHeight||u.height;return m1(e,t).y-j.origine.y}function xH(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=As();if(oe()){Yy(e,o,ns(t,n),qg(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=j.origine.y;Yy(e,o,ns(t,n),1,!1,(c,l)=>K$(r,a+l.caseY,i,o.verdict>=0&&c===o.iVrai))}function vH(e,t){const n=u.gcChoix;if(!n)return null;const o=lv(n,n.iVrai,ns(e,t)),[r,s]=KW(n,n.iVrai,o);return{x:r,y:s}}let Hi={masque:"",stick:"",bandeau:""};function MH(e,t,n){if(u.gcPhase!=="retour")return;const o=As(),r=oe(),s=u.gcChoix,i=D("tawCanvas");if(uo&&s&&i){const l=bH(o),f=Me.page.masque,d=r?qg(o)<=0:l-f>=n;uo.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(qg(o)*100)/100:1,!1);const h=r||d||l<=0?"":`linear-gradient(to bottom, transparent ${(l-f).toFixed(1)}px, #000 ${l.toFixed(1)}px)`;h!==Hi.masque&&(Hi.masque=h,uo.racine.style.maskImage=h,uo.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Hi.bandeau&&(Hi.bandeau=a,tk((l,f)=>oI(l,f,o,r)));const c=(r?o>=NC.main?1:0:rI(o)).toFixed(2);if(c!==Hi.stick){Hi.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function wH(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=ns(t,n),s=u.gcChoix,i=oe();if(LH(),kH(!u.gcQuestion&&!s&&_W(o.age)),CH(MO(u.gcEssais,u.gcT,i)),!s)return uo?.cacher(),!0;const a=wU(o,i);Yy(e,s,r,a,i);const c=D("tawCanvas");return c&&EH(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,$h(),AH(s)),!0}function AH(e){const t=u.gcEssais;return!t||e.verdict<0?"":hu(e)?wO(t):AO(t)}function CH(e){if(!Or&&e.alpha<=0)return;if(!Or){const o=D("tawStage");if(!o)return;const r=document.createElement("p");r.className="tube-essai",r.setAttribute("role","status"),o.append(r),Or={p:r,ecrit:""}}const t=Math.round(e.alpha*100)/100,n=`${e.texte}|${t}`;n!==Or.ecrit&&(Or.ecrit=n,Or.p.textContent=t>0?e.texte:"",Or.p.style.opacity=String(t))}function kH(e){if(!(!Hc&&!e)){if(!Hc){const t=D("tawStage");if(!t)return;Hc=OW(t)}Hc.poser(e)}}function LH(){const e=u.gcQuestion,t=VW(),n=D("tawCanvas");if(!e||!n||!t.length&&!Yc)return;if(!Yc){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),Yc={racine:l,boutons:new Map,ecrit:""}}const o=Yc,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",iv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),cE(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function EH(e){return uo||(uo=aH(e.parentElement??document.body),Xy=cH(e,()=>({ch:u.gcChoix,b:ns(u.width,u.height),ouvert:$h()})),L0=t=>{const n=u.gcChoix;if(!(!n||!$h())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")PU(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||TU(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",L0,!0),uo.racine.addEventListener("click",t=>{$h()||(t.preventDefault(),t.stopPropagation())},!0),uo)}function $h(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&AU(u.gcTube)}function SH(){uo?.retirer(),uo=null,Yc?.racine.remove(),Yc=null,Hc?.retirer(),Hc=null,jW(),Or?.p.remove(),Or=null,XW(),Xy?.(),Xy=null,L0&&window.removeEventListener("keydown",L0,!0),L0=null}function PH(){SH(),Hi={masque:"",stick:"",bandeau:""}}pd(PH);let v,Ih=null;function Po(e){return Ih??e}function TH(e){v=e}let Hw=!1,Yw=!1;function DH(e,t){if(e===Hw&&t===Yw)return;Hw=e,Yw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function J1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function BH(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;J1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;J1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function R9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function F9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);R9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function $9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);R9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Ky(e,t){v.fillStyle=e;for(let n=0;n<4;n++)F9(t,n);v.fillStyle=dd(e,.35);for(let n=0;n<4;n++)$9(t,n)}function RH(e,t,n){v.fillStyle=e,F9(t,n),v.fillStyle=dd(e,.35),$9(t,n)}function I9(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function FH(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function Zy(e,t){if(e.muet)return;const n=vg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*gl;v.save(),v.globalAlpha=o,v.strokeStyle=J,v.fillStyle=J,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*FH(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function th(e){return e==="mote"?Ba:Ai}function $H(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-_p/2)}function q9(e,t,n,o,r,s=Op.lavis){$L(v,e,t,n,o,r,s)}function _9(e){const{couleur:t,alpha:n}=bh(e*Br.terniT,au);return{couleur:t,alpha:n,queue:dd(t,fi.encre),alphaQueue:n*fi.opacite}}function IH(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=_9(e.terni);RW(v,e,t,n)}function qH(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=_9(e.terni);FW(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,q9(0,0,e.largeur,t,e.a*n),v.restore())}function eb(e){const t=e.y??0;if(e.t==="bomb"){const o=ud(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=fd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function _H(e){const t=e.gc,n=bv(e),o=u.gcT,r=e.x-t.x0,s=pi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Da:Po(Ze):Po(J),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&Xw(a.poly,r,s);v.fill();for(let a=i?ka:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||O9(TN(l))!==a||(c||v.beginPath(),Xw(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/ka,v.fill())}v.globalAlpha=n,gl=n*GL(e),(e.t==="bomb"||e.t==="bombsq")&&gl>0&&Zy(e,eb(e)),gl=1,v.globalAlpha=1}const ka=8;function O9(e){return Math.max(0,Math.min(ka,Math.round(e*ka)))}function Xw(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let gl=1,Xu=1;function tb(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Da:Po(Ze);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Ky(gn(th("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:bh(e.terni,gn(Ai),br),o=n?n.couleur:gn(th("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:bh(e.terni,gn(Ai),br),o=n?n.couleur:gn(th("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?RH(o,s,e.branche):Ky(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:gn(th("mote")),alpha:1}:bh(e.terni,gn(Ba)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=_p,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Po(Ze);const n=D8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Po(J);for(const{cote:n,rect:o}of Ms(e,u.height)){const[r,s,i,a]=o,c=BL(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Po(J),v.strokeStyle=Po(J),v.lineWidth=2;const n=ud(e);v.beginPath(),v.arc(e.x,t,n,0,7),P1(e)?v.stroke():v.fill(),Zy(e,eb(e));return}if(e.t==="bombsq"){v.fillStyle=Po(J),v.strokeStyle=Po(J),v.lineWidth=2;const n=fd(e);J1(e.x-n,t-n,n*2,n*2,3),P1(e)?v.stroke():v.fill(),Zy(e,eb(e));return}if(e.t==="heart"){const n=e.rare?Ba:au,o=e.rare&&!oe()?Pz(e.battu??0):1,r=(e.s??0)*yv*o;q9(e.x,t,r,n,1,Op.cueilli),e.rare&&(v.globalAlpha=.75*Xu,v.strokeStyle=dd(n,.35),v.lineWidth=.8,v.beginPath(),FL(v,e.x,t,r+rn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Po(J),v.strokeStyle=Po(J),v.lineWidth=2,BH(e)}function OH(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function Kw(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*OH(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const Zw=new WeakMap;function UH(e){const t=Wt()*an.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*an.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=J;const i=t*BD+Ix()*an.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(Zw.get(e)??0)+1;Zw.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,Kw(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,Kw(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function eA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ue,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=J,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=J,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function U9(e,t,n=1){eA(2,-5,e,t,n),eA(2,5,e,t,n)}function NH(){v.strokeStyle=Ue,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function tA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=J,v.lineWidth=1,v.lineJoin="round",v.fillStyle=of(Ue,Xe.papier),J1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=lz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ue,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=Yv(r),v.fillStyle=J,v.textAlign="left",v.textBaseline="middle";const x=v.measureText(v0[0]).width,M=v.measureText(v0[1]).width,b=-Ly(s,x,M,r)/2;for(const w of oz(s,x,M,r))v.fillText(v0[w.i],b+w.x,.5);v.restore()}function Yv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function QH(){if(u.apercu)return;const{bulles:e}=u.peur,t=oe(),n=t?az(mm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=Yv(Xe.corps);const o=v.measureText(v0[0]).width,r=v.measureText(v0[1]).width;if(t){const s=Ly(n,o,r,Xe.corps)+2*cz,i=uS(u.birdX,u.birdY,s,u.width);tA(i.x,i.y,s,i.h,Xe.corps,n,0,1,1,i.tx,i.ty)}else{const s=Ly(1,o,r,Xe.corps);for(const i of e){const a=iz(i,s,u.width,u.height);tA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function nA(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=Yv(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ue,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=J,v.fillText(e,0,.5),v.restore()}function jH(){if(!u.apercu){if(oe()){const e=yz(uS(u.birdX,u.birdY,0,u.width).h);e&&nA(e.texte,e.x,e.y,_t.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=gz(e);nA(fS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function GH(){const e=u.cueillette;if(!e||oe())return;const t=Rz(e.age);t!==null&&tb({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ba:au,o=Bz(e.age);for(const r of e.rare?Tz(e.age):o?[o]:[])v.strokeStyle=of(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const vc=[2,80,87],qh=[40,171,186],zH=[74,145,159],Cf=()=>em(zH),nb=[1,99,111],oA=[24,102,113],N9=[15,109,122],VH=[171,211,235],JH=[3,79,88],xn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,WH=18;function cn(e,t){const n=1/(ks()||1),o=Math.min(255,(vc[0]+(qh[0]-vc[0])*e)*n),r=Math.min(255,(vc[1]+(qh[1]-vc[1])*e)*n),s=Math.min(255,(vc[2]+(qh[2]-vc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Xv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function si(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?LR(l,r,s):[0,0],h=e*(1+t*(.5+.5*Xv(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function W1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ii(e,t=!0){const n=e.length,o=W1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=W1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function rA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=z((.5+.5*Xv(l-n*1.7,t*1.4))*o,0,1),d=W1(e,a===0?i-1:a-1,a),h=W1(e,a,c),p=e[a];v.strokeStyle=cn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let U2=null;function HH(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function YH(){if(u.bouOn){const e=u.bouPh,t=ee.r,n=ee.dur-u.bouT-(oe()?0:ee.ondeImplo),o=z(n/WH,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ee.endWin){const b=u.bouT/ee.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(u.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,xn(Cf(),0)),h.addColorStop(.66,xn(Cf(),(.06*r).toFixed(3))),h.addColorStop(.88,xn(nb,(.18*r).toFixed(3))),h.addColorStop(1,xn(nb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=si(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=cn(.06,.2*r),ii(y),ii(si(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const x=si(t*p,.3+a,e*.85+.6,m,g,f),M=si(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=cn(.22,.42*r),ii(x),ii(M,!1),v.fill("evenodd"),rA(x,e*.85,m,i,r,1.1),rA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*Xv(w,e*.7+b*.13),k=(.86+.04*Math.sin(e*.9+b))*t,E=k+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),P=z(A*i,0,1);v.strokeStyle=cn(P,(.1+.3*P)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*k,Math.sin(w)*k);const T=w+L,S=(k+E)/2;v.quadraticCurveTo(Math.cos(T)*S,Math.sin(T)*S,Math.cos(w+L*.4)*E,Math.sin(w+L*.4)*E),v.stroke()}U2??=HH();for(const b of U2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=z((w-.76)/.4,0,1)*i;v.fillStyle=cn(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),v.fill()}v.restore()}else U2=null;sY(),aY(),cY(),uY()}function XH(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!oe()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=xn(Cf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,xn(oA,0)),r.addColorStop(1,xn(oA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const KH={bleue:Ci,rouge:iu};function ZH(){if(!oe())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=of(gn(KH[e.cote]),Number((at.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function eY(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ee.r*.8,u.birdX,u.birdY,ee.chaleurR);return e.addColorStop(0,xn(qh,.95)),e.addColorStop(.25,xn(Cf(),.8)),e.addColorStop(.6,xn(nb,.35)),e.addColorStop(1,xn(N9,0)),e}function tY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function nY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(z(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function oY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function rY(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/ee.fisDur,0,1),o=e.w??ye,r=oY(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Ms(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=cn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function sY(){if(u.bouOnde<0||!u.bouOn||oe())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ee.ondeImplo){const a=u.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ii(si(f,.08,s*.9,s*.3)),v.strokeStyle=cn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,xn(VH,(.85*d).toFixed(3))),h.addColorStop(.5,xn(Cf(),(.45*d).toFixed(3))),h.addColorStop(1,xn(N9,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;ii(si(l,.1,s*.9,s*.3)),v.fillStyle=cn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=cn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);ii(si(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=cn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function iY(e,t){if(e===0){I9(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function aY(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),iY(e.forme,e.s),v.globalAlpha=t,v.fillStyle=J,v.fill(),v.fillStyle=cn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function cY(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=cn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Ze):(v.globalAlpha=1,v.fillStyle=cn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function lY(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?xn(JH,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function uY(){if(u.bouPop<0)return;const e=u.bouPop/O8,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(u.bouPopR*1.05-ee.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=cn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),ii(si(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=cn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function fY(){const{braise:e}=u;if(!e)return;v.save();const t=gn(Ai);v.fillStyle=t;const n=e.noir?[]:Dx(e,br);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!oe()?pC(e.trem,br):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=ZL(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{eE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Ky(t,e.s),v.restore()}function dY(){const{relic:e}=u;if(!e)return;v.save();const t=gn(Ba);if(!u.injecting){v.fillStyle=t;for(const r of Dx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!oe()?pC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=$H(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=_p,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function hY(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=gn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=gn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function pY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function mY(){if(u.shards.length){v.save();for(const e of u.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of pY(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Ux(e.col):J,v.fill(),v.restore()}}v.restore()}}function gY(){if(u.pulses.length){v.save(),v.strokeStyle=J,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/K6;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function yY(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let N2=!1;function bY(){v.globalAlpha=1;for(const e of vG(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>$8(i.glycine??0,i.life/i.maxLife*QE(i)*I8(zp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function xY(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=A$(u.gcT);if(t<=.01)return;const n=kl(Sr(),us()),o=Ne.lisere.largeur;for(let r=ka;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||fs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?O9(bv(a)):ka)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&P1(a))!==s)){for(const l of lN(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Ne.lisere.force*t*r/ka,v.lineWidth=s?gv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function Q9(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=J,v.strokeStyle=J,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(vY()||wY()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!N2){N2=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),Q9(e),v.restore(),N2=!1;return}const n=i_();if(u.dlBoule>0||n>0){TY(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const b=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/b)%2===1}const r=u.rebuildT>0?1-u.rebuildT/H6:1;if(u.rebuildT>0){v.save(),v.fillStyle=J;for(let b=0;b<11;b++){const w=b*.5712+r*.9,A=(1-r)*(30+b*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+b*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(w)*A,u.birdY+Math.sin(w)*A),v.rotate(w+r*3),I9(0,0,k),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=mu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const b=r-1,A=.55+.45*(1+2.70158*b*b*b+1.70158*b*b);v.scale(A,A),v.globalAlpha*=Math.min(1,r*1.9)}const i=oe(),a=u.gcPhase==="montee"?j9(u.gcT,i):0,c=u.gcPhase==="montee"?Kv(u.gcT,i):0,l=u.gcPremier,f=u.gcT-_e.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?b=>(l.noirZephyr.get(b)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(b,w)=>(l.noirYeux.get(100*b+w)??1/0)<=f:void 0,g=a>va||d;g&&(v.save(),V1(v,a,0,0,1,h));const y=wz(s.rot,i);y?(v.beginPath(),vR(s.queue).forEach((b,w)=>{const[A,k]=y(b);w?v.lineTo(A,k):v.moveTo(A,k)}),v.closePath()):Vp(v,s.queue),o?v.stroke():v.fill();const x=u.gcPhase==="montee"&&i?DC(u.gcT):0;if(x>.004&&!o){const b=v.globalAlpha;v.globalAlpha=b*x,v.lineWidth=Xx,v.strokeStyle=kl(Sr(),us()),v.stroke(),v.globalAlpha=b,v.strokeStyle=J,v.lineWidth=1.5}g&&v.restore();const M=c>va||p;if(M){v.save();const b=u.gcPhase==="montee"?Y0(u.gcT):0;P9(v,c,vv(b),dm(b),void 0,m)}if(u.stunTimer>0)v.strokeStyle=J,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const b=u.cueillette!==null&&Fz(u.cueillette.age),w=u.gcPhase==="montee",A=w?Y0(u.gcT):rS(i);if(b)NH();else if(A>.01){const k=w?G9(Dl(u.gcT,i),u.birdX,u.birdY,1,A):nz(...T1(u.lookX,u.lookY),i),E=y?(L,P)=>{const[T,S]=y([L,P],Gn.yeux);return[T-L,S-P]}:void 0;Wf(v,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:Xe.yeux),k,E)}else{const[k,E]=T1(u.lookX,u.lookY);U9(k,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function j9(e,t){return e<Za?sy(Math.max(0,e-_e.relais),t):sy(e,t)}function Kv(e,t){return e<Za?k4(Math.max(0,e-_e.relais),t):k4(e,t)}function vY(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=oe(),t={x:u.birdX,y:u.birdY},n=rv(e),o=cv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Q2(o,0,o.alpha*(1-o.roule)),o.roule>0&&Q2(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=kl(Sr(),us());T9(v,r,o.x,o.y,o.echelle,u.height,s);const i=Mv(r)>.01;return Q2(o,o.roule,o.alpha,j9(r,!1),i),i&&MY(o,t,n),!0}function MY(e,t,n){const o=u.gcT,r=Y0(o),s=mu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=vv(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=uH(t,n,VO()),p=jN(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=Kv(o,!1);m>=sf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>lH(v,g,y,r,m)),v.restore())}function wY(){if(u.gcPhase!=="retour")return!1;const e=As(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=oe()?nI(e,t,n):tI(e,vH(u.width,u.height)??t,t,n);return o&&AY(o),!0}function AY(e){const t=mu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Vp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,Tx(v,e.roule,hs,t.queue)}v.fillStyle=J,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*Me.reserve.filLarg)/n,v.strokeStyle=J,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Sr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=T1(u.lookX,u.lookY);U9(r,s,t.ouv)}else Wf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function Q2(e,t,n,o=0,r=!1){if(o>=sf)return;const s=mu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>va;a&&(v.save(),V1(v,o)),v.fillStyle=J,Tx(v,t,hs,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Xx/e.echelle,v.strokeStyle=kl(Sr(),us()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:Zo(u.gcT).entree,l=Y0(u.gcT),f=e.croise?0:Kv(u.gcT,!1);c<1&&!r&&f<sf&&(v.globalAlpha=n*(1-c),f>va&&(v.save(),P9(v,f,vv(l),dm(l))),Wf(v,Math.max(s.ouv,Math.min(1,l*3)),l,G9({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>va&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&V1(v,o,e.x,e.y,e.echelle),Qk(v,e.x,e.y,hs*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:kl(Sr(),us()),liseA:e.lisere}),v.restore())}function G9(e,t,n,o,r){const[s,i]=T1(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return sS(s,i,a/l*o,c/l*o,r)}function nh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const CY=[-2.05,-1.35,-.7,-.05,.6,1.25],kY=[-1.75,-.85,.25],LY=10,EY=8,SY=60;function PY(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=J,v.lineCap="round",v.lineWidth=1,CY.forEach((s,i)=>{if((Math.floor(o/EY)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,kY.forEach((s,i)=>{const a=SY,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ue,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function TY(e,t){const n=se.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=sF(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(nh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(nh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/LY),x=nh(y)*Math.PI*2,M=.55+.45*nh(y+71),b=[u.lookX+(Math.cos(x)*M-u.lookX)*h,u.lookY+(Math.sin(x)*M-u.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),k=d*(1-.18*w);if(iF(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,k),v.rotate(l),v.fillStyle=J,Tx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Wf(v,1-o,h,b),v.restore()}v.restore(),PY(m,g,h),a>0&&PW(v,u.birdX,u.birdY,n*(1+.1*w),u.dlRot,a)}function km(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),hH(e,t),wH(v,e,t)){L5();return}xH(v,e,t),XH(e,t),lY(),ZH(),QH();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),xY();const o=eY();for(const r of u.obs){if(r.dead||fs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){_H(r);continue}r.gc&&(Xu=bv(r),gl=Xu*GL(r),v.globalAlpha=Xu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Mx(r),c=wx(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}tb(r);const i=r.bouChaud??0;if(i>0||o&&tY(r)&&nY(r)){const a=v.globalAlpha;i>0?(Ih=cn(i,1),v.globalAlpha=a*i):(Ih=o,v.globalAlpha=a*u.bouFond),tb(r),Ih=null,v.globalAlpha=a}r.bouFis&&rY(r),s&&v.restore(),r.gc&&(Xu=1,gl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=z(r.life/et.eclatVie,0,1),v.fillStyle=J,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&UH(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=gn(Ci),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),DH(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),hY(),fY(),dY(),OJ(v),mY(),gY(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||n8,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",bY();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Da:r.pouvoir===void 0?yR(i):gn(YL(r.pouvoir));const a=r.bulle?pG(r):1,c=r.life/r.maxLife*a*I8(r.a??zp,i);if(r.bulle){const l=xG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,$8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}yY(u.slowMotes,gn(Ci)),AW(v),IH(),GH(),jH(),XO(v,e,t),Q9(n),qH(),YH(),L5(),QQ(v,e,t),GQ(),MW(),Ox(v,us()),zQ(v),MH(v,e,t)}const sA=24,iA=8;function DY(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Te+sA,c=n-Te-sA;for(let l=t*.2;l<=t*.4;l+=iA)for(let f=a;f<=c;f+=iA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,BY(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function BY(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Ms({...e,x:t},r))a=Math.min(a,RY(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Te,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/ui*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Te}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Te}function RY(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Te}let Ji=null,aA=null;function z9(){if(Ji)return Ji;const e=C("tawCanvas");return Ji=rx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=z(u.birdX,Te,t-Te),u.birdY=z(u.birdY,sn+Te,n-sn-Te)}),TH(Ji.ctx),u.width=Ji.width,u.height=Ji.height,Ji}const V9=ED(()=>J9());function FY(){const e=J6(),t=e?performance.now():0;km(),e?.("vol",performance.now()-t)}function ko(){return aA??=_i({step:V9.pas,draw:FY}),aA}const cA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function J9(){if(!u.apercu)return Rw();const e=cA.map(n=>u[n]),t=Rw();return cA.forEach((n,o)=>{u[n]=e[o]}),t}const $Y=40;function IY(e){nM({garderTenue:!0},!0),Lm(),u.apercu=!0,e&&qY(e(u.width,u.height)),ko().start()}function qY({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+$Y)/t),km()}function _Y(e){if(!u.apercu)return;const t=DY(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function OY({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,eP(),(li.actif||eM!==null)&&(zf(u,null),r9()),(!e||!C9())&&w9(),tM(),Zp())}function Zv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function W9(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",ko().stop(),Cm(),D("tawPauseOverlay")?.classList.add("on"),Zv(!0))}function H9(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Zv(!1),ko().start())}function ob(){u.injecting||u.apercu||(u.phase==="play"?W9():u.phase==="paused"&&H9())}function wie(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",ko().stop(),Cm(),!0)}function Aie(){u.phase==="paused"&&(u.phase="play",ko().start())}function Cie(){return u.phase!=="paused"||(u.phase="play",J9(),km(),u.phase!=="play")?!1:u.injecting?(ko().start(),!1):(u.phase="paused",!0)}function kie(e){V9.regler(e)}let eM=null;function Lie(e){eM=e}function UY(){u.apercu||Nx()&&(u.slowActive=!0,u.slowTimer=lx,VG())}let _h=0;const NY=["left","top","width","height"];function Y9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function X9(e){for(const t of NY)e.style.removeProperty(t)}function H1(){_h&&window.clearTimeout(_h),_h=0;const e=C("tawStage");e.classList.remove("part","revient"),X9(e)}function QY(){H1();const e=C("tawStage"),t=()=>{H1(),e.classList.remove("show"),Lm()};if(!Y9(e))return t();e.classList.add("part");const n=ox(e);if(!(n>1))return t();_h=window.setTimeout(t,n)}let Oh=0;function E0(){Oh&&window.clearTimeout(Oh),Oh=0;const e=C("tawResult");e.classList.remove("part"),X9(e)}function jY(){E0();const e=C("tawResult"),t=e.classList.contains("show")&&Y9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=ox(e);return n>1?(Oh=window.setTimeout(E0,n),!0):(E0(),!1)}const K9="distance",Z9="duree",lA={libre:"Vol terminé",jour:"Vol du jour"};function GY(){u.phase="over",u.live=!1,ko().stop(),Nv(),pm(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,li.actif){const n=li.finir(e);Xo("#tawResult .g-over-title").textContent=lA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${li.resultat().meilleur}`)}else{const n=Xm("zephyr",e);Xm(K9,u.progress);const o=Math.floor(u.dureePas/to);Xm(Z9,o),xt.noterVol({duree:o,score:e,distance:u.progress}),Xo("#tawResult .g-over-title").textContent=lA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${f0("zephyr")}`)}QY(),E0(),C("tawResult").classList.add("show")}function Lm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function tM(){D("tawStick")?.classList.add("on")}function zY(){ko().stop(),yu(),Nv(),pm(),nx(null),H.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,Cm(),H1(),E0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),Lm()}function eP(){const e=li.commencer();nx(e??eM),H.jour(e!==null),vD()}function VY(){nx(null)}function nM({garderTenue:e=!1}={},t=!1){const n=jY();H1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=z9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),yu(),Nv(),pm(),t?VY():eP(),sR(),IG(),SI(),g9(),r9(),u.phase="play",u.live=!0,(!e||!C9())&&w9(),vr("tawScore",0),vr("tawSouffle",0),Zf(!1),Ei(),nk(),tM(),D("tawPauseOverlay")?.classList.remove("on"),Zv(!1)}function tP(){ko().start()}function nP(e={}){nM(e),tP()}function JY(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function WY(){BJ(),km()}function HY(){ko().stop(),u.phase="suspended"}function YY(e,t=0,n=0,o=e){QJ(),D("tiScoreSlot")?.classList.remove("on"),g9();const r=o?G6(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Ei(),u.relicTimer=X6,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Gp(),xJ(u.birdX,u.birdY,t);const i=Math.round(Y6*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),tM(),ko().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,ko().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,Zf(!1)),!o){zu(0),vr("tawScore",Math.floor(u.score)),Ei(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");zu(r),m&&lt.suivre(m);const g=t>0?Math.max(200,t-Hz):1500,y=performance.now(),x=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);vr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(lt.setValue(A),zu(A),m&&lt.suivre(m),b<1){requestAnimationFrame(x);return}vr("tawScore",p),lt.setValue(0),zu(0),lt.home(()=>{d=!0,h()})};requestAnimationFrame(x)}let uA=!1;function XY(){if(uA)return;uA=!0,z9(),WC({onDeath:GY,onRelicCaptured:$J,onStake:(t,n,o)=>{Lm(),lt.start(t,n),requestAnimationFrame(()=>lt.toEl("tiScoreSlot")),n>1?lt.porterFerveur(d9(t,n)):lt.setMult(o)}}),sW({togglePause:ob,activateSlow:UY,fireTirage:YJ}),C("tawAgainBtn").addEventListener("click",()=>nP());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),ob()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),H9())}),sx(()=>{u.phase==="play"&&W9()}),Zp()}function KY(e){u.gaugesHeld=e}const jt={install:XY,start:nP,preparer:nM,envol:tP,placeDeDepart:JY,apercu:IY,choisirDepart:_Y,finApercu:OY,stop:zY,suspend:HY,togglePause:ob,resumeFromInjection:YY,arreterSpectateur:yu,holdGauges:KY,nameInfo:XJ,hideName:WY,features:HC};function Rn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function rb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function ZY(e,t,n){return n?!!(Rn(e)===n||t.some(o=>Rn(o)===n)||n.length>=4&&(rb(n,Rn(e))<=2||t.some(o=>{const r=Rn(o);return r.length>=4&&rb(n,r)<=2}))):!1}function eX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function oP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const tX=5,nX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ji(e){return Math.max(1,Math.min(tX,e|0))}function oX(e,t){e&&(t!=null&&(e.textContent=String(t)),Ta(e,"juice-pop"))}function rX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function oM(e){return e?.querySelector(":scope > .juice-combo")??null}function bd(e,t,n=!1){if(!e)return;let o=oM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ji(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ta(o,"bump"),n&&Ta(o,"shake")}function rP(e,t){oM(e)?.classList.toggle("warn",t)}function rc(e){const t=oM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function sX(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function sc(e){const t=e.combo??0,n=ji(t);if(e.scoreEl&&e.scoreValue!=null&&oX(e.scoreEl,e.scoreValue),e.host&&bd(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&rX(o,r,s);const i=nX.find(a=>a.at===t);i&&sX(i.label)}let j2=null;function sP(){return j2??=tx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw j2=null,e}),j2}const iX=`[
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
]`,aX=`{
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
}`,cX=`{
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
`,lr=JSON.parse(iX),lX=JSON.parse(aX),uX=JSON.parse(cX);function iP(e){return lX[e]??null}function fX(e){return uX[e]??null}function Ku(e){return e!==""&&e!=="—"}function dX(e){return Ku(e)?e.split(" et "):[]}const fA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function hX(e,t){return fA[e.kind]===fA[t.kind]}function dA(e,t){return Rn(e.title)===t||e.accepted.some(n=>Rn(n)===t)}function pX(e,t,n){return ZY(e.title,e.accepted,t)?dA(e,t)?!0:!n.some(o=>o!==e&&dA(o,t)):!1}function ic(e,t){C(e).addEventListener("click",()=>{H.active||t()})}const Y1=new Set;function aP(e){return Y1.add(e),()=>Y1.delete(e)}function Eie(e){for(const t of Y1)e?t.figer():t.rendre()}function Sie(){for(const e of[...Y1])e.ecouler()}function xd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return aP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const G2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],mX=["1","2","3","4","5","6","7","8","9","0"],gX=["W","X","C","V","B","N","'","-"],rM="⌫",hA="123",yX="ABC";function bX(e,t){return t===rM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Mc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===rM&&n.setAttribute("aria-label","Effacer"),n}function oh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function cP(e,t){const n=oh(G2[0].map(c=>Mc(c))),o=Mc(hA,"large");e.append(n,oh(G2[1].map(c=>Mc(c))),oh([...gX.map(c=>Mc(c)),Mc(rM,"large")]),oh([o,Mc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?mX:G2[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?yX:hA};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=bX(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Vf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const xX="(orientation: landscape) and (max-height: 500px)",wr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},lP=42,vX=24,yl=e=>Math.min(1,Math.max(0,e)),sb=e=>e*e*(3-2*e),uP=e=>1-(1-e)**3;function da(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function fP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function dP(){return matchMedia(xX).matches}function MX(e,t,n,o=wr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return yl((e-t*s)/r)}function wX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,lP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function hP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function pP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function sM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function AX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function mP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/wr.duree):Math.max(n,t-c/wr.retour)},i=_i({step(){return s(1e3/to),t!==n},draw:r}),a=c=>{n=c,fP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){dP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*wr.retour):0,pas(c){s(c),r()}}}function CX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:da(e,s,1)*t,y:da(e,s,2)*n,rayon:n*.5+da(e,s,4)*n*.45,retard:da(e,s,3)*.32}))}function kX(e,t){const{style:n}=e.el;if(t<=0){gP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-sb(yl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(wr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),sM(n);return}n.filter=`blur(${(sb(yl(t*1.7))*wr.flou).toFixed(2)}px)`,pP(n,hP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*uP(yl((t-o.retard)/.62))}))))}function gP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),sM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function yP(e,t){let n=[];return mP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=wX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:CX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>kX(r,MX(o,s,n.length)))},rendre(){for(const o of n)gP(o),o.eau.remove();n=[]}})}function LX(e,t,n=vX){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+da(f,d,7)*.4)*a,p=r+(f+.3+da(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function EX(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function SX(e,t){let n=null,o=[];return mP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=LX(r,EX(s)).map(x=>({...x,px:(x.x-a)*d,py:(x.y-c)*d})),m=p.map(x=>Math.hypot(f-x.px,lP-x.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((x,M)=>({x:x.px,y:x.py,rayon:h*(.9+da(x.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-wr.ecart);n.style.opacity=(1-sb(yl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(wr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),pP(n.style,hP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*uP(yl((r-i.d*wr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),sM(n.style),delete n.dataset.eau),n=null,o=[]}})}const X1=new WeakMap;function bP(e){const t=X1.get(e);t!==void 0&&clearTimeout(t),X1.delete(e)}function xP(e){bP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Em(e,t=!1){bP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!dP()||fP()){e.classList.remove("part"),ie(e);return}e.classList.add("part"),X1.set(e,setTimeout(()=>{X1.delete(e),e.classList.remove("part"),ie(e)},wr.listePart))}const PX={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function TX(e,t,n,o=Math.random){const r=PX,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const x=c(g,y,l);x>d&&(d=x,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let x=r.marge;x<=n-l.h-r.marge;x+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,x,l.w,l.h,r.ecartMin)){f={x:M,y:x};break e}const b=a(M,x,l.w,l.h);b<y&&(y=b,f={x:M,y:x})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const rh=2e4,vP=45e3,pA=4e3,mA=.45,DX=2400,BX=2600,RX=3800,FX=2e3,$X=2400,IX=[0,.2,.4,.55,.7];let Sm=!1,Yi=[],tr=null,S0=0,Zr=0,Zn=!1,P0=0,Ur=0,T0=3,K1=0,Qo=!1,gr=0,Z1=!0,iM=0,Ye=!1,ai=[],ep=0,Qs=0,ib=[],Pm=[],kf=0,js=[];const tp=new Set,Qa=yP(()=>C("stage"),()=>js.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function qX(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function _X(){const e=Ye?IX[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,iM/8);return{cap:mA-(mA-.2)*e,start:pA+(8e3-pA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function OX(){if(Ye){const t=lr.filter(n=>n.tier===H.level);return Kh("pixele",t.length?t:lr,n=>n.title)}Yi.length||(Yi=Vt(lr.map((t,n)=>n)));let e=Yi.pop();return tr&&lr[e].title===tr.title&&Yi.length&&(Yi.unshift(e),e=Yi.pop()),lr[e]}function UX(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=TX(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const NX=/[a-z0-9\u00c0-\u024f]/i;function MP(e){return NX.test(e)}function QX(e){const t=[...e].map(MP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Vt(n.filter(i=>!o(i)));return r.concat(s)}function jX(e,t){return t>0&&e>=t?1:0}function GX(e){ib=[...e].map(n=>({ch:n,letter:MP(n)})),Pm=QX(e),kf=0;const t=C("amask");t.style.setProperty("--mask-n",String(ib.length)),t.classList.remove("rate")}function ab(){const e=new Set(Pm.slice(0,kf)),t=C("amask");ie(t),ib.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function zX(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),tp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);tp.add(a)})}function wP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function aM(){for(const e of tp)clearInterval(e);tp.clear()}function VX(e){const t=document.createElement("span");t.className="flag";const n=fX(e);return n?(t.innerHTML=n,t):(sP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function JX(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=iP(e.val)??"";else if(e.kind==="pays")t.append(...dX(e.val).map(VX),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?oP(n):n}return t}function D0(){tr=OX();const e=tr;cancelAnimationFrame(Zr),Zn=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",ja(),Qa.oublier(),t.focus(),GX(e.title),ab();const n=eX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Ku),r=[];n.forEach((y,x)=>{const M=n.length>1?DX*Math.pow(x/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:BX}),Ku(e.year)&&r.push({kind:"year",val:e.year,at:RX}),Ku(e.studio)&&r.push({kind:"studio",val:e.studio,at:FX}),iP(e.title)&&r.push({kind:"motif",val:e.title,at:$X}),Ku(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=rh-6e3,a=Vt(r);a.forEach((y,x)=>{y.at=Math.round(s+(i-s)*(a.length>1?x/(a.length-1):0))}),aM();const c=C("stage");ie(c),js=[{kind:"categorie",val:oP(e.kind),at:0},...a].map(y=>{const x=JX(y);return c.appendChild(x),{...y,shown:!1,gone:!1,hideAt:0,el:x}}),UX(js);const f=_X(),d=Ye?0:Math.floor(Pm.length*f.cap);let h=!1;S0=performance.now();let p=0,m=S0;const g=y=>{if(Qs){m=y,Zr=requestAnimationFrame(g);return}const x=y-S0,M=Math.min(1,x/rh),b=Qa.enCours();b||(p+=y-m),m=y;let w=0;Ye?w=AP(y):C("timebar").style.width=`${100-M*100}%`;const A=C("score").parentElement;if(rP(A,Zn&&(Ye?w:M)>.82&&Ur>=2),!b)if(x>=rh-f.finalWin){if(!h){h=!0;for(const L of js)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&wP(L.el,L.val)}}else for(const L of js)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+qX(L.kind)*f.flashMul,L.kind==="year"&&zX(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const k=p-f.start,E=Ye?jX(js.filter(L=>L.shown).length,js.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(rh-f.start))));if(E>kf&&(kf=E,ab()),Ye?w>=1:M>=1){Ul(!1);return}Zn&&(Zr=requestAnimationFrame(g))};Zr=requestAnimationFrame(g)}function AP(e){const t=Math.min(1,(e-ep)/vP);return C("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function CP(e){!Qs&&AP(e)>=1||(Zr=requestAnimationFrame(CP))}function gA(){if(gr=0,Ye&&H.ecoule){Qo=!0,C("go").disabled=!0,ub();return}D0()}function Ul(e){if(!tr)return;const t=tr;Zn=!1,cancelAnimationFrame(Zr);const n=e&&Qa.enCours();ja(e);const o=e?0:Qa.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(xt.reconnaitre("pixele",t.title),xt.mesurer("pixele",Math.round(performance.now()-S0)));const r=C("score").parentElement;rP(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||Ye,e||(C("go").textContent="Suivant"),aM();for(const a of n?[]:js)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&wP(a.el,a.val);if(kf=Pm.length,ab(),C("amask").classList.toggle("rate",!e),Ye||(C("timebar").style.width="0%"),e){Ur++;const c=100*(Ye?1:ji(Ur));P0+=c,iM++,Ur>K1&&(K1=Ur),sc({scoreEl:C("score"),scoreValue:P0,gain:c,host:r,combo:Ur,perfect:!0}),C("result").className="result bad",ie(C("result")),Ye&&(ai.push(!0),lb(),is(ai)&&(Qo=!0,C("go").disabled=!0,ub())),Qo||(gr=setTimeout(gA,o+Bl))}else Ur=0,rc(r),T0--,Cs("aLives",T0,Ye?It:3),C("result").className="result bad",ie(C("result")),Ye?(ai.push(!1),lb(),s=is(ai)||H.ecoule,s||(gr=setTimeout(gA,o+ps))):s=T0<=0;C("score").textContent=String(P0),C("streak").textContent=String(Ur),Ye&&!Qo&&!s&&(Zr=requestAnimationFrame(CP)),s&&(Qo=!0,C("go").disabled=!0,gr=setTimeout(()=>{gr=0,ub()},o+ps))}function cb(e){if(!Zn||!tr)return;const t=Rn(e);if(t){if(pX(tr,t,lr)){Ul(!0);return}Ul(!1)}}let yi=[],Fo=-1;function ja(e=!1){Em(C("sug")),yi=[],Fo=-1,e||Qa.fermer()}function kP(){const e=C("sug");ie(e),yi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Fo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function WX(){const e=Rn(C("answer").value),t=tr;if(!Zn||!t||e.length<1){ja();return}if(yi=lr.filter(n=>hX(n,t)&&Rn(n.title).includes(e)).slice(0,6),!yi.length){ja();return}Fo=-1,kP(),xP(C("sug")),Qa.ouvrir()}function yA(e){const t=yi[e];t&&(C("answer").value=t.title,ja(!0),cb(t.title))}function lb(){const e=D("aRemain");if(!e)return;if(!Ye){e.style.display="none";return}const t=Ya(ai);e.textContent=Xa(t),e.style.display="",H.showDiamonds(t)}function ub(){Qo=!0,Zn=!1,cancelAnimationFrame(Zr),C("go").disabled=!0,C("answer").disabled=!0;const e=Ye&&!H.ecoule&&su(ai);nc("aOver",e);const t=C("aOverSub");ie(t),Ye?(H.report(e),C("aOverScore").textContent=`${ai.filter(Boolean).length} / ${qi}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${P0}`,t.style.display="",t.append(`Série max ${K1}`)),Ye||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function LP(){gr&&clearTimeout(gr),gr=0}function EP(){LP(),Ye=H.active,ai=[],P0=0,Ur=0,iM=0,T0=Ye?It:3,K1=0,Qo=!1,C("score").textContent="0",C("streak").textContent="0",bd(C("score").parentElement,0),Cs("aLives",T0,Ye?It:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,Yi=[],Zn=!1,C("result").textContent="",C("result").className="result",lb()}function fb(){Sm=!0,EP(),Z1=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",ep=performance.now(),D0()}function HX(){Sm=!0,Z1=!0,EP(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function YX(){LP(),Sm=!1,Zn=!1,cancelAnimationFrame(Zr),aM(),ja(),Em(C("sug"),!0),Qa.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let bA=!1;function XX(){if(bA)return;bA=!0;const e=C("answer");e.addEventListener("input",WX),cP(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&yA(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{Qo||Z1||gr||(Zn?e.value.trim()?cb(e.value):Ul(!1):D0())}),C("aGoBtn").addEventListener("click",fb),ic("aOverAgain",fb),rr(t=>{if(!Sm)return!1;if(gr)return t.key==="Enter";if(Qo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(Z1)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Fo+=t.key==="ArrowDown"?1:-1,Fo<0&&(Fo=yi.length-1),Fo>=yi.length&&(Fo=0),e.value=yi[Fo].title,kP(),!0):t.key==="Escape"?(ja(),!0):t.key!=="Enter"?!1:n&&Fo>=0?(t.preventDefault(),yA(Fo),!0):Zn?(e.value.trim()?cb(e.value):D0(),!0):(D0(),!0)},{section:"game",allowWhileTyping:!0})}function KX(){Qo||!Zn||!tr||Ul(!1)}function ZX(){Qo||!Zn||!tr||Ul(!0)}aP({figer(){Ye&&!Qs&&(Qs=performance.now())},rendre(){if(!Qs)return;const e=performance.now()-Qs;Qs=0,S0+=e,ep+=e},ecouler(){if(!Ye)return;Qs=0,ep=performance.now()-vP-1}});const eK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:HX,stop:YX,begin:fb,passer:KX,reussir:ZX},vd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],tK=vd.length,cM=3,SP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],db=SP.length,nK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],xA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},oK=4e4;let Zu=0,ha=1,np=cM,ia=0,ut=!1,ci=[],Wo=2,Hs=2,La=[],ys=[],jo=0,ft="idle",PP=0;const op=new Set;function lM(e,t){const n=setTimeout(()=>{op.delete(n),e()},t);op.add(n)}function bu(){for(const e of op)clearTimeout(e);op.clear()}const Tm=xd({fillId:"mtimeFill",duration:oK,onExpire:()=>{!ut||ft==="over"||mb(!1)}}),TP=e=>SP[Math.min(e,db)-1];function rK(e){const t=TP(e)[2];return e<=db?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-db)))}const vA=e=>25*e;function sK(e){const t=H.level,n=nK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function iK(e){return jf([...Array(vd.length).keys()]).slice(0,e)}const z2=e=>`var(${vd[e].jeton})`;function hb(){const e=C("mhud");ie(e);const t=Ya(ci);if(ut){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Xa(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Cs("mLives",np,ut?It:cM),ut&&H.showDiamonds(t)}function aK(){const e=C("mgrid");ie(e),e.style.gridTemplateColumns=`repeat(${Hs},1fr)`,e.style.width=xA[Hs]??xA[4];for(let t=0;t<Wo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ft==="recall"&&(jo=t,Bi())}),e.appendChild(n)}}function Bi(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ft==="observe"){t.style.backgroundColor=z2(La[n]);return}if(ft==="reveal"){t.style.backgroundColor=z2(La[n]),ys[n]===La[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=ys[n];t.style.backgroundColor=r>=0?z2(r):"transparent",ft==="recall"&&n===jo&&t.classList.add("m-cur")})}function cK(){const e=C("mswatches");ie(e),vd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>RP(n)),e.appendChild(o)})}function DP(e){for(const t of eo("#mswatches button"))t.disabled=e}function pb(){bu();const e=ut?sK(Math.min(ci.length,2)):TP(ha);Wo=Math.min(e[0],tK),Hs=e[1],La=iK(Wo),ys=new Array(Wo).fill(-1),jo=0,ft="idle",aK(),hb(),Bi(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),ie(C("mbanner")),lM(BP,950)}function BP(){if(C("mstartBtn").classList.add("hidden"),ft="observe",PP=performance.now(),Bi(),ie(C("mbanner")),ut){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}lM(Dm,rK(ha))}function MA(){ft==="observe"&&(C("mstartBtn").classList.add("hidden"),Dm())}function Dm(){ft="recall",ys=new Array(Wo).fill(-1),jo=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,DP(!1),ie(C("mbanner")),Bi()}function RP(e){ft==="recall"&&(ys[jo]=e,jo=Math.min(Wo-1,jo+1),Bi())}function rp(){if(ft!=="recall")return;ft="reveal",C("mvalidBtn").disabled=!0,DP(!0);let e=0;for(let r=0;r<Wo;r++)ys[r]===La[r]&&e++;Bi();const t=e===Wo;t&&xt.mesurer("memoire",Math.round(performance.now()-PP));const n=La.findIndex((r,s)=>ys[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){Zu++;const r=vA(ha)*e*(ut?1:ji(Zu));ia+=r,C("mtotal").textContent=String(ia),sc({scoreEl:C("mtotal"),scoreValue:ia,gain:r,host:o,combo:Zu,perfect:!0})}else Zu=0,ia+=vA(ha)*e,C("mtotal").textContent=String(ia),rc(o),np--,hb();if(ut&&(ci.push(t),hb()),!t){const r=C("mbanner");ie(r);const s=document.createElement("b");s.textContent=`${e}/${Wo}`,r.append(s," cases")}ut&&is(ci)&&Tm.pause(),lM(()=>{if(ut){if(is(ci)){mb(su(ci));return}ha++,pb();return}if(np<=0){mb(!1);return}t&&ha++,pb()},t?Bl:ps)}function mb(e){bu(),Tm.stop(),ft="over",ut||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),ie(C("mbanner"))),nc("mresult",e),ut?(H.report(e),C("mgain").textContent=`${ci.filter(Boolean).length} / ${qi}`):C("mgain").textContent=`Total ${ia} points`,C("mroundName").textContent="",ut||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function FP(){bu(),ut=H.active,ci=[],ha=ut?5:1,np=ut?It:cM,ia=0,Zu=0,bd(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ut),C("mresult").classList.remove("show"),cK(),C("mswatches").classList.remove("hidden"),pb(),Tm.start(ut)}function lK(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function uK(){bu(),Tm.stop(),ft="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),ie(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function $P(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",FP()}let wA=!1;function fK(){wA||(wA=!0,C("mstartBtn").addEventListener("click",()=>{ut?MA():BP()}),C("mvalidBtn").addEventListener("click",rp),ic("mnextBtn",FP),C("mGoBtn").addEventListener("click",$P),rr(e=>{if(ut&&ft==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),MA(),!0;if(ft!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Wo/Hs);let o=Math.floor(jo/Hs),r=jo%Hs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Hs-1,r+1));const s=o*Hs+r;return s<Wo&&(jo=s),Bi(),!0}if(t==="Enter")return e.preventDefault(),rp(),!0;if(t==="Backspace")return e.preventDefault(),ys[jo]=-1,Bi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=vd.length&&(e.preventDefault(),RP(n-1)),!0}return!1},{section:"memoire"}))}function dK(){!ut||ft==="over"||ft==="reveal"||(bu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&Dm(),rp())}function hK(){!ut||ft==="over"||ft==="reveal"||(bu(),C("mstartBtn").classList.add("hidden"),ft!=="recall"&&Dm(),ys=[...La],rp())}const pK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:lK,stop:uK,begin:$P,passer:dK,reussir:hK};let V2=null;function IP(){return V2??=tx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw V2=null,e}),V2}function mK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const gK=1.5,yK=1.04;function bK(e){const[t,n,o,r]=e,s=uM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function uM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*gK,Math.max(t,n)*yK)}const xK=.1,vK=.1,AA=new WeakMap;function qP(e){let t=AA.get(e);return t||(t=MK(e.d),AA.set(e,t)),t}function MK(e){const t=wK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*xK),r=CA(o.map(c=>c.boite)),s=kK(r),i=uM(r)*vK,a=t.filter(c=>o.includes(c)||LK(c.boite,s)||EK(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:CA(a.map(c=>c.boite))}}function wK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:CK(f),aire:AK(f)})}return t}function AK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function CK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function CA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function kK(e){const[t,n,o,r]=e,s=uM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function LK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function EK(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const _P=["contour","drapeau","capitale"],OP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),SK=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function PK(e){return _P.filter(t=>!(t==="capitale"&&OP.has(e.fr))&&!(t==="drapeau"&&SK.has(e.fr)))}function TK(){const e=new URLSearchParams(location.search).get("forme");return _P.find(t=>t===e)??null}function DK(e,t=$e){const n=PK(e),o=TK();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function BK(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return OP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const kA=2,RK=4;function FK(e,t,n){const o=Rn(e);if(!o)return null;const r=t.find(c=>Rn(c.fr)===o);if(r)return r;if(o.length<RK)return null;const s=c=>rb(o,Rn(c.fr));if(n&&s(n)<=kA)return n;let i=null,a=kA+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const fM=[1e3,750,500,300,150],$K=45e3,LA="http://www.w3.org/2000/svg";let e0=0,ln=null,os=0,fn=!1,Nl=0,B0=0,dM=[],EA=null,Ql=3,pa=0,wo=!1,Re=!1,Ga=[],Pr=!1,UP=0,go=[],sp=new Map,NP={},gb=0;const ip=new Set;function ap(e,t){const n=setTimeout(()=>{ip.delete(n),e()},t);ip.add(n)}function QP(){for(const e of ip)clearTimeout(e);ip.clear()}const hM=xd({fillId:"ctimeFill",duration:$K,onExpire:()=>IK()});function IK(){!Re||wo||!ln||(fn=!0,wo=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,Ri(),pM(ln.fr,!0,!0),rc(Xo("#carte .g-hud")),ap(()=>{Pr||Rm()},ps))}function yb(){return Xo("#carte .g-hud")}function Bm(){C("cHudTotal").textContent=String(Nl),C("ctotal").textContent=String(Nl),Cs("cLives",Ql,Re?It:3)}function jP(){const e=D("cRemain");if(!e)return;if(!Re){e.style.display="none",e.textContent="";return}const t=Ya(Ga);e.textContent=Xa(t),e.style.display="block",H.showDiamonds(t)}function qK(e){return FK(e,go,ln)}function pM(e,t,n=!1){const o=C("cmask");ie(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Wr=[],$o=-1,GP=null;const Md=SX(()=>C("cshape").querySelector("svg"),()=>GP),wd=yP(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Ri(e=!1){Em(C("csug")),Wr=[],$o=-1,!e&&(Md.fermer(),wd.fermer())}function zP(){const e=C("csug");ie(e),Wr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===$o&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function _K(){const e=Rn(C("canswer").value);if(!Re||fn||e.length<1){Ri();return}if(Wr=go.filter(t=>Rn(t.fr).includes(e)).slice(0,6),!Wr.length){Ri();return}$o=-1,zP(),xP(C("csug")),Md.ouvrir(),wd.ouvrir()}function qu(e){if(!Re||fn)return;const t=qK(e);t&&mM(t===ln)}function mM(e){Ri(e),fn=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?lp(!0,fM[os]):(Ql--,Bm(),lp(!1,0))}function OK(){const e=sp.get(H.level)??[];return Kh("carte",e.length?e:go,t=>t.fr)}function VP(){const e=C("cstages");ie(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=os&&(r.className="on"),e.appendChild(r)}const t=C("chint");ie(t);const n=document.createElement("b");n.textContent=String(fM[os]),t.append(n," pts en jeu")}function UK(e){const t=dM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function SA(e){const t=C("cchoices");ie(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>VK(n,o)),t.appendChild(o)}}function NK(){if(!ln)return;const e=ln;if(Re){const o=sp.get(e.tier)??[];let r=Vt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Vt(go.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}SA(Vt([e,...r]));return}const t=pa<=6?4:pa<=9?5:6;let n;if(pa<=3)n=Vt((sp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Vt(go.filter(r=>r!==e&&r.cont===e.cont));if(pa>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Vt(go.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Vt(go.filter(o=>o!==e&&!n.includes(o))))),SA(Vt([e,...n.slice(0,t-1)]))}function QK(e){const t=qP(e),[n,o,r,s]=t.vb;GP=t.vb;let i;if(Re)i=bK(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");ie(a);const c=document.createElementNS(LA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(LA,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function jK(e){const t=C("cshape");ie(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(NP[e.fr]??"")}`,t.appendChild(n)}function GK(e){const t=C("cshape");ie(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function zK(e,t){Md.oublier(),wd.oublier(),t==="drapeau"?jK(e):t==="capitale"?GK(e):QK(e)}function JP(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=B0<dM.length?"":"hidden")}function cp(){if(fn=!1,os=0,B0=0,pa++,Re)ln=OK();else do ln=nB(go);while(go.length>1&&ln.fr===EA);const e=ln;EA=e.fr;const t=DK(e);if(dM=BK(e,t),zK(e,t),UP=performance.now(),ie(C("cclues")),VP(),Re){pM(e.fr,!1),Ri(),ie(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,ap(()=>{!Pr&&Re&&!fn&&o.focus()},60)}else NK();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),JP(),C("cnextBtn").textContent="Suivant",Bm()}function WP(){if(!(os>=4)){for(os++,VP();B0<os;)UK(B0),B0++;JP()}}function VK(e,t){if(!fn){if(e===ln){fn=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;lp(!0,fM[os]);return}t.classList.add("wrong"),t.disabled=!0,Ql--,Bm(),Ql<=0||os>=4?(fn=!0,lp(!1,0)):WP()}}function lp(e,t){if(!ln)return;const n=ln,o=e?0:Math.max(Md.retourRestant(),wd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(xt.reconnaitre("carte",n.fr),xt.mesurer("carte",Math.round(performance.now()-UP))),!Re&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Re&&pM(n.fr,!0,!e),!e&&!Re)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Re||(e0++,r=t*ji(e0)):e0=0,Nl+=r,Bm(),e?sc({scoreEl:C("cHudTotal"),scoreValue:Nl,gain:r,host:yb(),combo:Re?0:e0,perfect:!0}):rc(yb()),Re){Ga.push(e),jP(),wo=is(Ga),ap(()=>{Pr||(wo?Rm():cp())},o+(e?Bl:ps));return}if(e){ap(()=>{Pr||cp()},o+Bl);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(nU);const s=C("cgain");ie(s),s.className="pts",Ql<=0&&(wo=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function Rm(){hM.stop(),QP(),Re||C("cresult").classList.remove("show");const e=Re&&!H.ecoule&&su(Ga);nc("cOver",e),Re?(H.report(e),C("cOverScore").textContent=`${Ga.filter(Boolean).length} / ${qi}`,ie(C("cOverSub"))):(C("cOverScore").textContent=`Total ${Nl} points`,C("cOverSub").textContent=`${pa} pays affrontés`),C("cOver").classList.add("show")}function bb(){Re=H.active,Ga=[],Pr=!1,Ql=Re?It:3,Nl=0,pa=0,wo=!1,e0=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Re),C("cTotalWrap").style.display=Re?"none":"",Ri();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,ie(C("cmask")),jP(),bd(yb(),0),cp(),hM.start(Re)}function HP(){return Promise.all([IP(),sP()]).then(([e,t])=>{go.length||(go=e,sp=mK(e),NP=t)})}function YP(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",go.length){bb();return}const e=++gb;Re=H.active,Ga=[],ln=null,wo=!1,Pr=!1,fn=!0,HP().then(()=>{e===gb&&!Pr&&!wo&&bb()},()=>{})}function JK(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function WK(){fn=!0,Pr=!0,gb++,Ri(),Em(C("csug"),!0),Md.oublier(),wd.oublier(),hM.stop(),QP(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let PA=!1;function HK(){if(PA)return;PA=!0;const e=C("canswer");e.addEventListener("input",_K),cP(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),$o+=t.key==="ArrowDown"?1:-1,$o<0&&($o=Wr.length-1),$o>=Wr.length&&($o=0),e.value=Wr[$o].fr,zP();return}if(t.key==="Escape"){Ri(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Re||Pr||fn))){if(o&&$o>=0){const r=Wr[$o];e.value=r.fr,qu(r.fr);return}qu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Wr[Number(n.dataset.i)];o&&(e.value=o.fr,qu(o.fr))}),C("cgo").addEventListener("click",()=>{Re&&qu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{fn||WP()}),C("cnextBtn").addEventListener("click",()=>{wo?Rm():cp()}),ic("cOverAgain",bb),C("cGoBtn").addEventListener("click",YP),rr(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Re||Pr||fn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),qu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function YK(){if(!(!Re||wo)){if(!ln){wo=!0,Rm();return}fn||mM(!1)}}function XK(){!Re||wo||!ln||fn||mM(!0)}const KK={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:JK,stop:WK,begin:YP,passer:YK,reussir:XK},R0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],XP=e=>`var(${e.jeton})`,KP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];KP.map(e=>e.tries);const ZP=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],ZK=75e3;let t0=0,up=0,fp=0,Ft=3,Fi=5,Ea=6,xb=!1,dp=[],Go=[],Hn=[],In=!1,jl=0,Fm=!1,Bn=0,hp=3,bs=!1,Rt=!1,Sa=!1;const TA=e=>$e()*e|0,$m=xd({fillId:"ktimeFill",duration:ZK,onExpire:()=>{!Rt||bs||(In=!0,Sa=!1,bs=!0,rc(Xo("#code .g-hud")),gM(),bM())}});function gM(){const e=D("kRemain");if(!e)return;if(!Rt){e.style.display="none",e.textContent="";return}const t=Ya(bs?[Sa]:[],1);e.textContent=Xa(t),e.style.display="",H.showDiamonds(t)}function vb(){C("kHudTotal").textContent=String(jl),C("ktotal").textContent=String(jl);const e=D("kHudTotalWrap"),t=D("kLives");if(Rt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Cs("kLives",hp,3)}function eZ(){if(xb)return Array.from({length:Ft},()=>TA(Fi));const e=Array.from({length:Fi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=TA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ft)}function tZ(e){let t=0;const n=new Array(R0.length).fill(0),o=new Array(R0.length).fill(0);for(let s=0;s<Ft;s++)e[s]===dp[s]?t++:(n[dp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<R0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Lf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=R0[e];n.style.backgroundColor=XP(o),n.setAttribute("aria-label",o.name)}return n}function nZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ft;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function oZ(){return Ft<=3?38:Ft===4?36:Ft===5?34:30}function rZ(){return Ft<=4?10:9}function DA(e){for(let t=0;t<Ft;t++){const n=Hn[t],o=n!=null?Lf(n):Lf(-1,"slot");t===Bn&&o.classList.add("sel"),o.addEventListener("click",()=>{In||(Bn=t,Ad())}),e.appendChild(o)}}function Ad(){const e=C("kboard");ie(e),Rt?(e.style.setProperty("--kpeg",`${oZ()}px`),e.style.setProperty("--kgap",`${rZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(Ea)),t.style.setProperty("--k-long",String(Ft)),t.style.setProperty("--k-couleurs",String(Fi));for(let o=0;o<Ea;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Go.length){const a=Go[o];r.classList.add("done");for(const c of a.g)i.appendChild(Lf(c));r.appendChild(i),r.appendChild(nZ(a.fb.ex,a.fb.co))}else if(o===Go.length&&!In)r.classList.add("active"),DA(i),r.appendChild(i);else{for(let a=0;a<Ft;a++)i.appendChild(Lf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(ie(n),!In&&Go.length<Ea){const o=document.createElement("div");o.className="k-pegs",DA(o),n.appendChild(o)}C("kokBtn").disabled=In||Hn.includes(null)||Hn.length!==Ft}function sZ(){const e=C("kpalette");ie(e);for(let t=0;t<Fi;t++){const n=R0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=XP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>e7(t)),e.appendChild(o)}}function BA(){for(let e=0;e<Ft;e++)if(Hn[e]==null)return e;return-1}function e7(e){if(In||e>=Fi||((Bn<0||Bn>=Ft)&&(Bn=BA()),Bn<0))return;Hn[Bn]=e;const t=BA();t>=0&&(Bn=t),Ad()}function RA(){if(!In){if(Hn[Bn]!=null)Hn[Bn]=null;else for(let e=Bn-1;e>=0;e--)if(Hn[e]!=null){Hn[e]=null,Bn=e;break}Ad()}}function FA(){if(In||Hn.includes(null))return;const e=Hn.map(o=>o),t=tZ(e);Go.push({g:e,fb:t});const n=t.ex===Ft;Hn=new Array(Ft).fill(null),Bn=0,(n||Go.length>=Ea)&&yM(n),Ad()}function t7(){const e=Rt?KP[Math.min(4,Math.max(0,H.level-1))]:ZP[up];Ft=e.len,Fi=e.colors,Ea=e.tries,xb=e.repeats,!Rt&&fp>0&&(Ea=Math.max(7,Ea-fp)),dp=eZ(),Go=[],Hn=new Array(Ft).fill(null),Bn=0,In=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(ie(t),!Rt){const n=document.createElement("b");n.textContent=String(Ft);const o=document.createElement("b");o.textContent=String(Fi),t.append(n," cases · ",o,xb?" couleurs · répétitions":" couleurs · sans répétition")}sZ(),Ad(),$m.start(Rt)}function yM(e){$m.stop(),In=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&xt.mesurer("code",Go.length),Rt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(Go.length-1)*120):0;e?(t0++,t*=Rt?1:ji(t0)):t0=0,jl+=t,vb();const n=Xo("#code .g-hud");if(e?sc({scoreEl:C("kHudTotal"),scoreValue:jl,gain:t,host:n,combo:Rt?0:t0,perfect:!0}):rc(n),Rt){Sa=e,bs=!0,gM(),bM();return}C("kverdict").textContent=e?`résolu en ${Go.length} essai${Go.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");ie(o);for(const s of dp)o.appendChild(Lf(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(hp--,vb()),e&&(up<ZP.length-1?up++:fp++),hp<=0&&(bs=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function bM(){$m.stop(),Rt||C("kresult").classList.remove("show"),nc("kOver",Sa),Rt?(H.report(Sa),C("kOverScore").textContent=`${Sa?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${jl} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function n7(){Rt=H.active,Sa=!1,up=0,fp=0,jl=0,hp=3,bs=!1,Fm=!0,t0=0,C("kPlayArea").classList.toggle("kdefi",Rt),C("kOver").classList.remove("show"),bd(Xo("#code .g-hud"),0),gM(),vb(),t7()}function o7(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",n7(),C("kTotalWrap").style.display=Rt?"none":""}function iZ(){Fm=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function aZ(){Fm=!1,In=!0,$m.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let $A=!1;function cZ(){$A||($A=!0,C("keraseBtn").addEventListener("click",RA),C("kokBtn").addEventListener("click",FA),C("knextBtn").addEventListener("click",()=>{bs?bM():t7()}),ic("kOverAgain",n7),C("kGoBtn").addEventListener("click",o7),rr(e=>!Fm||In?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Fi?(e7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),RA(),!0):e.key==="Enter"?(FA(),!0):!1,{section:"code"}))}function lZ(){!Rt||In||bs||yM(!1)}function uZ(){!Rt||In||bs||yM(!0)}const fZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:iZ,stop:aZ,begin:o7,passer:lZ,reussir:uZ},dZ=["+","−","×","÷"],hZ=3,J2=["calcul","voles","symboles"],xM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],pZ=xM.length;function Im(e){return xM[r7(e)-1]}function r7(e){return Math.min(pZ,Math.max(1,Math.floor(e)||1))}function mZ(e,t="calcul"){const n=Im(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function gZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const s7=Math.max(...xM.map(e=>String(gZ(e)).length));function $s(e,t){return Do(Math.min(e,t),Math.max(e,t))}function Mb(e,t){const n=Im(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=$s(o,n.addMax-o),s=$s(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=$s(Math.min(2*o,n.addMax),n.addMax),s=$s(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=$s(n.tableMin,n.tableMax),s=$s(n.multMin,n.multMax);return Do(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=$s(n.tableMin,n.tableMax),s=$s(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function i7(){let e=[];return()=>(e.length===0&&(e=Vt(dZ)),e.pop())}function yZ(e){return`${e.a} ${e.op} ${e.b}`}const bZ=400,xZ=200;function a7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const W2=e=>String(e).split("").map(Number);function vZ(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(a7(l,t,f)===d&&++o>1)return o}return o}function IA(e,t){const n=t.map((o,r)=>[e,r]);return Vt(n).slice(0,Math.max(1,t.length-1))}function qA(e,t){const n=[W2(e.a),W2(e.b),W2(e.answer)],o=[IA(0,n[0]),IA(1,n[1])],r=Vt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),vZ(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function MZ(e,t){const n=Im(e).trous;for(let o=0;o<bZ;o++){const r=o<xZ?n:Do(1,n),s=qA(Mb(e,t),r);if(s)return s}for(;;){const o=qA(Mb(e,t),1);if(o)return o}}function wZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const c7=["rond","triangle","carre","etoile"],_A=["+","−","×"],OA=999,AZ=400;function UA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=a7(n,o,t[e.symboles[r+1]])}),n}function CZ(e,t,n){const o=Array.from({length:e},()=>Do(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Do(0,2)]];for(let x=1;x<e;x++){const M=Do(0,x-1),b=_A[Do(0,2)],w=Do(0,1)?[x,M]:[M,x],A=UA({symboles:w,ops:[b]},o);if(!(A>=1)||A>OA)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(x,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(x)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),c=[];for(let x=0;x<e;x++)for(let M=x+1;M<e;M++)(e===2||!a(x,M))&&c.push([x,M]);const l=c.filter(x=>x.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Do(0,f.length-1)],p=_A.filter(x=>!a(d,h,x)),m=p[Do(0,p.length-1)],g={symboles:Do(0,1)?[d,h]:[h,d],ops:[m]},y=UA(g,o);return!(y>=0)||y>OA?null:{valeurs:o,formes:Vt(c7).slice(0,e),indices:i,question:g,reponse:y}}function kZ(e){const t=Im(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,c7.length);r>=2;r--)for(let s=0;s<AZ;s++){const i=CZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const LZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function EZ(e){const t=o=>o.symboles.map((r,s)=>LZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function SZ(e,t,n){switch(e){case"calcul":{const o=Mb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=MZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=kZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function PZ(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function vM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function TZ(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function DZ(e){switch(e.epreuve){case"calcul":return yZ(e.calcul);case"voles":return wZ(e.voles);case"symboles":return EZ(e.symboles)}}const BZ=" ";function Ar(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Ef(e,t,n=!1){const o=Ar(e||BZ,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function l7(e,t,n){const o=n?Ef(e.reponse,n,!0):Ef(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(u7)),o}const u7=s7,_u="http://www.w3.org/2000/svg";function f7(e){const t=document.createElementNS(_u,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(_u,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(_u,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(_u,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(_u,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function d7(e){const t=Ar("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function RZ(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=d7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Ef(String(a),n));else{const f=t[l];r.append(Ef(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Ar(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Ar(" = ","co-op"))}),r}function NA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(f7(e.formes[o]));const s=t.ops[r];s&&n.append(Ar(s,"co-op"))}),n}function FZ(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(NA(o,a),Ar("=","co-op"),Ar(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(l7(e,t,n)),r.append(NA(o,o.question),Ar("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(f7(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function $Z(e,t,n,o){switch(ie(e),t.epreuve){case"calcul":{const r=t.calcul,s=d7(`${r.a}${r.b}`.length+6+u7);s.append(String(r.a),Ar(` ${r.op} `,"co-op"),String(r.b),Ar(" = ","co-op"),l7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(RZ(t.voles,n,o));return;case"symboles":e.appendChild(FZ(t,n,o))}}function IZ(e,t,n){if(ie(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Ef(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const qZ=120,QA=700,_Z=75e3;let n0=0,Gt=!1,za=1,qm=0,Sf=3,Ot=!1,Va=[],wb=0,ot=null,nr=!1,_m=null,Ab=0,h7=i7(),yr="",Cb=0,MM=0;const pp=new Set;function Om(e,t){const n=setTimeout(()=>{pp.delete(n),e()},t);return pp.add(n),n}function Cd(){for(const e of pp)clearTimeout(e);pp.clear(),bi=null,o0=null}const Um=xd({duration:_Z,onExpire:()=>{Gt&&kd(!1)}});function Pf(){return C("co_frame")}function p7(){Pf().classList.remove("on")}function wM(){if(!ot)return;const e=Pf();$Z(e,ot,yr,_m),e.setAttribute("aria-label",DZ(ot)),e.classList.add("on")}function m7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function g7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let bi=null,o0=null,y7=0,b7=0,AM=0;function x7(e,t=e){Ot||(g7(e,!1,t>0?e/t:1),bi&&clearTimeout(bi),y7=t,b7=Date.now()+e,bi=Om(()=>{Gt&&kd(!1)},e))}function OZ(){bi&&(clearTimeout(bi),AM=Math.max(0,b7-Date.now())),bi=null}const UZ=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function NZ(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");ie(e);for(const t of UZ){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>kb(t)),e.appendChild(n)}mp("")}function mp(e){yr=e,IZ(C("co_entry"),Gt?ot:null,e),ot&&Pf().classList.contains("on")&&wM()}function kb(e){if(!(!Gt||nr||!ot)){if(MM=performance.now(),e==="⏎"){vM(ot,yr)&&CM();return}if(e==="⌫")mp(yr.slice(0,-1));else if(yr.length<PZ(ot,s7))mp(yr+e);else return;QZ()}}function QZ(){if(o0&&clearTimeout(o0),o0=null,!ot||!vM(ot,yr)){!bi&&!Ot&&Gt&&!nr&&x7(Math.max(AM,1),y7);return}OZ(),g7(QA,!0),o0=Om(CM,QA)}function CM(){!Gt||nr||!ot||kd(TZ(ot,yr))}function kM(e){C("co_ask").textContent=e}function jZ(){const e=D("co_remain");if(!e)return;if(!Ot){e.style.display="none";return}const t=Ya(Va);e.textContent=Xa(t),e.style.display="",H.showDiamonds(t)}function LM(){Cs("co_lives",Sf,Ot?It:3),jZ()}function v7(){if(!Gt)return;Cd();const e=J2[Ot?Math.min(Va.length,J2.length-1):Ab%J2.length];Ab++;const t=SZ(e??"calcul",za,h7);ot=null,nr=!1,_m=null,p7(),kM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),Ot||m7(),Om(()=>GZ(t),qZ)}function GZ(e){Gt&&(ot=e,Cb=performance.now(),MM=Cb,AM=0,NZ(),wM(),x7(mZ(za,e.epreuve)))}function zZ(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&ot&&(t.textContent=`${yr||"—"} → ${ot.reponse}`)}function kd(e){if(!(!Gt||nr)){nr=!0,Cd(),m7(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&xt.mesurer("compte",Math.round(MM-Cb)),ot&&(_m=e?"juste":"faux",zZ(e),wM());for(const t of eo("#co_keys .co-key"))t.style.pointerEvents="none";if(kM(""),e){n0++;const t=za*(Ot?1:ji(n0));qm+=t,Ot||wb++,sc({gain:t,anchor:C("co_stage"),combo:n0,perfect:!0})}else n0=0,Sf--;Ot&&Va.push(e),LM(),Ot||(za=r7(1+Math.floor(wb/hZ))),Om(()=>{if(!Gt)return;(Ot?is(Va)||H.ecoule:Sf<=0)?VZ():v7()},e?Bl:ps)}}function VZ(){Gt=!1,Um.stop(),Cd(),Ot||C("co_zone").classList.remove("show");const e=Ot&&!H.ecoule&&su(Va);nc("co_result",e),Ot?(H.report(e),C("co_finalScore").textContent=`${Va.filter(Boolean).length} / ${qi}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${qm}`,C("co_finalLevel").textContent=`Niveau ${za}`),C("co_result").classList.add("show")}function M7(){p7(),ie(Pf()),Pf().removeAttribute("aria-label"),kM(""),mp(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),ie(C("co_keys"))}function Lb(){Ot=H.active,Va=[],wb=0,za=Ot?H.level:1,qm=0,Sf=Ot?It:3,Gt=!0,n0=0,ot=null,nr=!1,_m=null,Ab=0,h7=i7(),M7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),LM(),Um.start(Ot),v7()}function JZ(){Gt=!1,Um.stop(),Cd(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),M7(),za=1,qm=0,Sf=3,LM()}function WZ(){Gt=!1,Um.stop(),Cd(),C("co_result").classList.remove("show")}let jA=!1;function HZ(){jA||(jA=!0,C("co_goBtn").addEventListener("click",Lb),ic("co_againBtn",Lb),rr(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):Gt&&!nr&&ot&&vM(ot,yr)?(e.preventDefault(),CM(),!0):!1:!Gt||nr||!ot?!1:e.key==="Backspace"?(e.preventDefault(),kb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),kb(e.key),!0):!1,{section:"compte"}))}function YZ(){!Gt||nr||!ot||kd(!1)}function XZ(){!Gt||nr||!ot||kd(!0)}const KZ={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:JZ,stop:WZ,begin:Lb,passer:YZ,reussir:XZ},ZZ=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,eee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,tee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,nee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,oee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",ree=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,see=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,iee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,aee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,cee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",lee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,uee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",fee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,dee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,hee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,pee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,mee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",gee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,yee=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,bee=""+new URL("per-C3XGuirF.svg",import.meta.url).href,xee=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,vee=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,Mee=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,wee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Aee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Cee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,kee=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Lee=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Eee=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,See=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Pee=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Tee=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Dee=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Bee=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Ree=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Fee=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,$ee=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Iee=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,qee=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,_ee=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Oee=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Uee=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Nee=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Qee=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,jee=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Gee=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,zee=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Vee=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Jee=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Wee=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Hee=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Yee=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Xee=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Kee=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Zee=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,ete=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,tte=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,nte=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,ote=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,rte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,ste=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,ite=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,ate=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,cte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,lte=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,ute=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,fte=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,dte=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,hte=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,pte=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,mte=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,gte=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,yte=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,bte=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,xte=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,vte=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Mte=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,wte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Ate=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Cte=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,kte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Lte=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Ete=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Ste=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Pte=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Tte=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Dte=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Bte=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Rte=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Fte=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,$te=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Ite=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,qte=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,_te=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Ote=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Ute=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Nte=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Qte=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,jte=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Gte=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,zte=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Vte=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Jte=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Wte=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Hte=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Yte=Object.assign({"../assets/constellations/and.svg":ZZ,"../assets/constellations/aql.svg":eee,"../assets/constellations/aur.svg":tee,"../assets/constellations/boo.svg":nee,"../assets/constellations/cas.svg":oee,"../assets/constellations/cep.svg":ree,"../assets/constellations/cma.svg":see,"../assets/constellations/crb.svg":iee,"../assets/constellations/cru.svg":aee,"../assets/constellations/crv.svg":cee,"../assets/constellations/cyg.svg":lee,"../assets/constellations/del.svg":uee,"../assets/constellations/dra.svg":fee,"../assets/constellations/gem.svg":dee,"../assets/constellations/her.svg":hee,"../assets/constellations/leo.svg":pee,"../assets/constellations/lyr.svg":mee,"../assets/constellations/ori.svg":gee,"../assets/constellations/peg.svg":yee,"../assets/constellations/per.svg":bee,"../assets/constellations/sco.svg":xee,"../assets/constellations/sgr.svg":vee,"../assets/constellations/tau.svg":Mee,"../assets/constellations/uma.svg":wee,"../assets/constellations/umi.svg":Aee,"../assets/monuments/aboussimbel.webp":Cee,"../assets/monuments/alhambra.webp":kee,"../assets/monuments/angkor.webp":Lee,"../assets/monuments/arc.webp":Eee,"../assets/monuments/basile.webp":See,"../assets/monuments/bigben.webp":Pee,"../assets/monuments/borobudur.webp":Tee,"../assets/monuments/brandebourg.webp":Dee,"../assets/monuments/carcassonne.webp":Bee,"../assets/monuments/chambord.webp":Ree,"../assets/monuments/chichen.webp":Fee,"../assets/monuments/citeinterdite.webp":$ee,"../assets/monuments/colisee.webp":Iee,"../assets/monuments/djenne.webp":qee,"../assets/monuments/eiffel.webp":_ee,"../assets/monuments/gizeh.webp":Oee,"../assets/monuments/goldengate.webp":Uee,"../assets/monuments/himeji.webp":Nee,"../assets/monuments/liberte.webp":Qee,"../assets/monuments/machupicchu.webp":jee,"../assets/monuments/moais.webp":Gee,"../assets/monuments/msm.webp":zee,"../assets/monuments/muraille.webp":Vee,"../assets/monuments/neuschwanstein.webp":Jee,"../assets/monuments/notredame.webp":Wee,"../assets/monuments/pantheon.webp":Hee,"../assets/monuments/parthenon.webp":Yee,"../assets/monuments/persepolis.webp":Xee,"../assets/monuments/petra.webp":Kee,"../assets/monuments/pise.webp":Zee,"../assets/monuments/pontcharles.webp":ete,"../assets/monuments/pontdugard.webp":tte,"../assets/monuments/potala.webp":nte,"../assets/monuments/sagrada.webp":ote,"../assets/monuments/saintesophie.webp":rte,"../assets/monuments/shwedagon.webp":ste,"../assets/monuments/stonehenge.webp":ite,"../assets/monuments/tajmahal.webp":ate,"../assets/monuments/templeduciel.webp":cte,"../assets/monuments/towerbridge.webp":lte,"../assets/portraits/bach.webp":ute,"../assets/portraits/balzac.webp":fte,"../assets/portraits/baudelaire.webp":dte,"../assets/portraits/beethoven.webp":hte,"../assets/portraits/berlioz.webp":pte,"../assets/portraits/bernhardt.webp":mte,"../assets/portraits/catherine2.webp":gte,"../assets/portraits/chopin.webp":yte,"../assets/portraits/curie.webp":bte,"../assets/portraits/darwin.webp":xte,"../assets/portraits/dumas.webp":vte,"../assets/portraits/eiffel.webp":Mte,"../assets/portraits/einstein.webp":wte,"../assets/portraits/elisabeth1.webp":Ate,"../assets/portraits/freud.webp":Cte,"../assets/portraits/galilee.webp":kte,"../assets/portraits/hugo.webp":Lte,"../assets/portraits/lavoisier.webp":Ete,"../assets/portraits/lincoln.webp":Ste,"../assets/portraits/liszt.webp":Pte,"../assets/portraits/louis14.webp":Tte,"../assets/portraits/lovelace.webp":Dte,"../assets/portraits/marie-antoinette.webp":Bte,"../assets/portraits/marx.webp":Rte,"../assets/portraits/mendeleiev.webp":Fte,"../assets/portraits/mozart.webp":$te,"../assets/portraits/napoleon.webp":Ite,"../assets/portraits/newton.webp":qte,"../assets/portraits/nightingale.webp":_te,"../assets/portraits/pasteur.webp":Ote,"../assets/portraits/rembrandt.webp":Ute,"../assets/portraits/rousseau.webp":Nte,"../assets/portraits/sand.webp":Qte,"../assets/portraits/shakespeare.webp":jte,"../assets/portraits/sissi.webp":Gte,"../assets/portraits/tesla.webp":zte,"../assets/portraits/tolstoi.webp":Vte,"../assets/portraits/van-gogh.webp":Jte,"../assets/portraits/verne.webp":Wte,"../assets/portraits/voltaire.webp":Hte}),Xte={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Kte=(()=>{const e={};for(const[t,n]of Object.entries(Yte)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Zte(e){const t=Xte[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function ene(e){const t=Zte(e);return t?Kte[t]??null:null}function tne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const w7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function nne(e,t,n=w7){const o=one(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return Kh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return Kh("pansophie",a.length?a:i,c=>c.id)}function one(){const e=new URLSearchParams(location.search).get("famille");return w7.find(t=>t.famille===e)?.famille??null}function rne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor($e()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const sne=3,ine=5,ane=45e3;let Ss=!1,Fn=!1,Gl=1,Ld=3,EM=0,r0=0,zl=[],Eb=0,Vl=null,Ja=!1,Sb=null,A7=0;const gp=new Set;function cne(e,t){const n=setTimeout(()=>{gp.delete(n),e()},t);gp.add(n)}function Ed(){for(const e of gp)clearTimeout(e);gp.clear()}const xu=xd({duration:ane,onExpire:()=>{Ss&&!Ja&&Sd(null)}});function lne(){const e=C("pa_remain");if(!Fn){e.style.display="none";return}const t=Ya(zl);e.textContent=Xa(t),e.style.display="",H.showDiamonds(t)}function SM(){Cs("pa_lives",Ld,Fn?It:3),lne()}function PM(){return eo("#pa_props .pa-prop")}function C7(e){const t=e?ene(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=tne(e.famille)}function k7(){if(!Ss)return;Ed();const e=nne(Gl,Sb);Vl=e,Sb=e.famille,Ja=!1,C("pa_question").textContent=e.question,C7(e);const t=C("pa_props");ie(t),rne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Sd(r)),t.append(r)}),A7=performance.now(),xu.resume()}function Sd(e){if(!Ss||Ja||!Vl)return;Ja=!0,xu.pause();const t=Vl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of PM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&xt.mesurer("pansophie",Math.round(performance.now()-A7)),n){r0++;const r=Gl*(Fn?1:ji(r0));EM+=r,Fn||Eb++,sc({gain:r,anchor:C("pa_lecture"),combo:r0,perfect:!0})}else r0=0,Ld--;Fn&&zl.push(n),SM(),Fn||(Gl=Math.min(ine,1+Math.floor(Eb/sne))),cne(une,n?Bl:ps)}function une(){if(!Ss||!Ja)return;(Fn?is(zl)||H.ecoule:Ld<=0)?fne():k7()}function fne(){Ss=!1,xu.stop(),Ed();const e=Fn&&!H.ecoule&&su(zl);nc("pa_result",e),Fn?(H.report(e),C("pa_finalScore").textContent=`${zl.filter(Boolean).length} / ${qi}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${EM}`,C("pa_finalLevel").textContent=`Niveau ${Gl}`),C("pa_result").classList.add("show")}function L7(){C("pa_question").textContent="",ie(C("pa_props")),C7(null)}function Pb(){Ed(),Fn=H.active,Gl=Fn?H.level:1,Ld=Fn?It:3,EM=0,r0=0,zl=[],Eb=0,Vl=null,Ja=!1,Sb=null,Ss=!0,L7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),SM(),xu.start(Fn),k7()}function dne(){Ss=!1,xu.stop(),Ed(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),L7(),Gl=1,Ld=3,Fn=!1,SM()}function hne(){Ss=!1,xu.stop(),Ed(),C("pa_result").classList.remove("show")}function pne(){Sd(null)}function mne(){if(!Vl)return;const e=PM().find(t=>t.textContent===Vl?.bonne)??null;e&&Sd(e)}let GA=!1;function gne(){GA||(GA=!0,C("pa_goBtn").addEventListener("click",Pb),ic("pa_againBtn",Pb),rr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!Ss||Ja||!/^[1-4]$/.test(e.key))return!1;const t=PM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Sd(t),!0):!1},{section:"pansophie"}))}const yne={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:dne,stop:hne,begin:Pb,passer:pne,reussir:mne},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},bne=-Math.SQRT1_2,xne=-Math.SQRT1_2,s0=Ce.vitesse*Ce.duree+1;function vne(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<s0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const x=s-e.cx,M=i-e.cy,b=x*a+M*c,w=x*x+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const k=-b-Math.sqrt(A);k>1e-6&&k<g&&(g=k,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=s0){g=s0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(s0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const A=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*A+c*k;a-=2*E*A,c-=2*E*k,l.coups.push({s:f,ang:Math.atan2(k,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function E7(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=vne(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Mne(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function S7(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function P7(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function T7(e,t){const n=S7(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of P7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>s0)continue;const l=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function wne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of T7(e,t)){for(let m=0;m<r;m++)c[m]=Mne(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],x=a[g],M=Math.hypot(x.x-y.x,x.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,x.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*bne+y.uy*xne;if(b*=1-Ce.reflets*.5*w,w>.15){const A=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,x.x-x.ux*A,x.y-x.uy*A)}n(!1,d,b,y.x,y.y,x.x,x.y)}}}function Ane(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of T7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,x=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[x]=i[x]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function Cne(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function kne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ce.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,k,E,L,P)=>{h[A]=k-t/2,p[A]=E-t/2,m[A]=L,g[A]=P},x=(A,k,E,L)=>y(A,k+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let k=A*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(A,s+k,0,0,1):E===1?x(A,o-s,s,-Math.PI/2+k/s):E===2?y(A,o,s+k,-1,0):E===3?x(A,o-s,r-s,k/s):E===4?y(A,o-s-k,r,0,-1):E===5?x(A,s,r-s,Math.PI/2+k/s):E===6?y(A,0,r-s-k,1,0):x(A,s,s,Math.PI+k/s)}const b=(A,k,E)=>A<s?-c*(s-A)/s:A>k-s?E+c*(A-(k-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const k=A.x+t/2,E=A.y+t/2,L=A.cote===0?b(k,o,i):A.cote===1?i+c+b(E,r,a):A.cote===2?i+a+2*c+b(o-k,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(L/l*f)%f+f)%f}}}const Ou=1e3/240;function Lne(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/Ou),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let A=-l;A<=l;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of P7(e))if(Number.isFinite(A.delai))for(let k=0;k<A.nb;k++){const E=A.amp0*Math.pow(Ce.decroit,k),L=A.delai+k*A.ecart;for(const P of e.rais)for(const T of P.bords){const S=L+T.s/Ce.vitesse;if(S>=Ce.duree)break;const R=Math.round(S/Ou)*o,B=t.indice(T),$=E*S7(S)*Math.pow(a,T.b);for(let I=-l;I<=l;I++){const F=R+(B+I+o)%o;i[F]=i[F]+$*f[I+l]}}}const d=Ou/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),x=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let T=0;T<o;T++){const S=y[T],R=(y[(T+o-1)%o]-2*S+y[(T+1)%o])/(r*r);x[T]=(2*S-g[T]*(1-m)+d*d*(h*R-p*p*S))/(1+m)+i[(A-1)*o+T]*d}const k=Math.min(1,Math.max(0,(Ce.duree-A*Ou)/n.fin)),E=k*k*(3-2*k),L=A%2===0;for(let T=0;T<o;T++){const S=x[T]*E;Math.abs(S)>w&&(w=Math.abs(S)),L&&(b[A/2*o+T]=S)}const P=g;g=y,y=x,x=P}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:Ou*2,lignes:M,table:b}}function Ene(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let F0=0,Uh=!1;function D7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function TM(){Uh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function B7(){F0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(F0),F0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),TM()}function R7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let sh=null;function F7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(sh?.cle===i)return sh;const a=kne(e,r,s);return sh={cle:i,contour:a,ondulation:Lne(n??E7(e),a)},sh}function Sne(){if(D7())return;const e=R7();e&&F7(e.scene,e.cadre)}function Pne(){if(B7(),D7())return!1;const e=R7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=E7(e.scene),{contour:p,ondulation:m}=F7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),x=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Uh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let B=0;B<p.n;B++){const $=g[B],I=p.x[B]+p.nx[B]*$,F=p.y[B]+p.ny[B]*$;B===0?d.moveTo(I,F):d.lineTo(I,F)}d.closePath()},P=new Map,T=(B,$,I,F,O,U,W)=>{if(I<.004)return;const V=Math.min(1,Math.round(I*48)/48);if(V<=0)return;const te=`${B?1:0}|${$.toFixed(2)}|${V}`;let X=P.get(te);X||(X={papier:B,w:$,a:V,pts:[]},P.set(te,X)),X.pts.push(F,O,U,W)},S=performance.now(),R=()=>{const B=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Ce.duree){F0=0,n.classList.remove("sur-echo"),TM();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),Uh&&(Ene(m,B,g),L(),d.clip()),P.clear(),wne(h,B,T),d.lineCap="butt",d.lineJoin="round";for(const te of P.values()){d.strokeStyle=te.papier?yn(k,te.a):yn(x,te.a),d.lineWidth=te.w,d.beginPath();const X=te.pts;let be=NaN,Q=NaN;for(let N=0;N<X.length;N+=4)(X[N]!==be||X[N+1]!==Q)&&d.moveTo(X[N],X[N+1]),be=X[N+2],Q=X[N+3],d.lineTo(be,Q);d.stroke()}d.restore(),Uh&&(L(),d.strokeStyle=yn(w,1),d.lineWidth=A,d.stroke());const $=n.getBoundingClientRect(),I=$.width/s.width||1,F=($.left+$.width/2-r.left)*c-l,O=($.top+$.height/2-r.top)*c-f,U=($.width-M*I)/2*c,W=Ane(h,B),V=Ce.contour;d.beginPath();for(let te=0;te<=V;te++){const X=-Math.PI+2*Math.PI*te/V,be=U-Cne(W,X)*I;te===0?d.moveTo(F+be*Math.cos(X),O+be*Math.sin(X)):d.lineTo(F+be*Math.cos(X),O+be*Math.sin(X))}d.closePath(),d.strokeStyle=yn(x,1),d.lineWidth=M*I*c,d.stroke(),F0=requestAnimationFrame(R)};return R(),!0}const Tne=[[2e3,3200],[3400,5e3],[5200,6800]],zA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let yp="A",xs=0,Cr="idle";function Tr(e){Cr=e,C("pstage").dataset.phase=e}let VA=0,Jl=3,rs=0,Ut=!1,i0=1,Xi=0,Nh=0,Wa=[],Tb=[];const bp=new Set;function DM(e,t){const n=setTimeout(()=>{bp.delete(n),e()},t);bp.add(n)}let Qh=null;function $7(e,t){BM(),Qh=setInterval(e,t)}function BM(){Qh!==null&&(clearInterval(Qh),Qh=null)}function Ps(){for(const e of bp)clearTimeout(e);bp.clear(),BM()}function Dne(){if(Ut){const e=zA[H.level-1]??zA[0],t=Tb[Math.min(Tb.length-1,rs)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return rs<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:rs<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Bne(){const e=D("pRemain");if(!e)return;if(!Ut){e.style.display="none",e.textContent="";return}const t=Ya(Wa);e.textContent=Xa(t),e.style.display="",H.showDiamonds(t)}function RM(){C("pHudRounds").textContent=String(rs);const e=D("pHudRoundsWrap");e&&(e.style.display=Ut?"none":""),Cs("pLives",Jl,Ut?It:3),Bne()}function I7(){Pne()||Ta(C("pwave"),"go")}function Rne(){Ta(C("psquare"),"pulse")}function bl(e){return(e/1e3).toFixed(2).replace(".",",")}function FM(){Ps(),Tr("countdown");const e=Dne();yp=e.blind?"B":"A",i0=e.mul,Xi=e.tol,xs=e.lo+Math.floor($e()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Ut?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),$7(()=>{t--,t>=1?(C("pnum").textContent=String(t),Sne()):(BM(),Fne())},Ut?1e3:760)}function Fne(){Tr("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=yp==="A"?bl(0):"",I7();const e=Date.now();yp==="A"&&$7(()=>{const t=Date.now()-e;t<xs&&(C("pnum").textContent=bl(t))},40),DM($ne,xs)}function $ne(){Ps(),Tr("wait"),yp==="A"&&(C("pnum").textContent=bl(xs)),Rne(),DM(()=>{C("pnum").textContent="",Tr("ready")},600)}function JA(){if(Cr==="ready")Tr("running"),C("pnum").textContent="",I7(),VA=Date.now();else if(Cr==="running")Tr("result"),$M(Date.now()-VA);else return!1;return!0}function Ine(e,t){const n=C("prows");ie(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function qne(e,t,n,o){const r=C("prows");ie(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${bl(xs)} s · toi ${bl(n)} s · écart ${i}${bl(Math.abs(o))} s${a}`,r.append(s,c)}function $M(e){Ps();const t=e-xs,n=Math.abs(t)/xs;let o,r="";if(Xi>0){const i=Math.abs(t);i<=Xi*.2?(o="Parfait",r="good"):i<=Xi*.4?(o="Excellent",r="good"):i<=Xi*.7?o="Bien":i<=Xi?o="Presque":o="Loin"}else n<=.04*i0?(o="Parfait",r="good"):n<=.08*i0?(o="Excellent",r="good"):n<=.15*i0?o="Bien":n<=.25*i0?o="Presque":o="Loin";rs++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&xt.mesurer("parfait",Math.abs(t)),s?(Nh++,sc({scoreEl:C("pHudRounds"),scoreValue:rs,host:C("pHud"),combo:Ut?0:Nh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(Nh=0,Jl--,rc(C("pHud"))),Ut&&Wa.push(s),RM(),Ut){const i=Xi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Ine(s,a)}else qne(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Ut){DM(()=>{is(Wa)?q7():FM()},ps);return}C("pnextBtn").textContent=Jl<=0?"Voir le score":"Suivant"}function q7(){Ps(),TM(),Ut||C("presult").classList.remove("show");const e=Ut&&su(Wa);nc("pOver",e),Ut?(H.report(e),C("pOverScore").textContent=`${Wa.filter(Boolean).length} / ${qi}`):C("pOverScore").textContent=`${rs} instants saisis`,C("pOver").classList.add("show")}function _ne(){Ps(),Tr("idle"),Jl=3,rs=0,Wa=[],RM(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function One(){Ps(),B7(),Tr("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function Db(){Ut=H.active,Wa=[],Jl=Ut?It:3,rs=0,Nh=0,Tb=Vt(Tne),C("parfait").classList.toggle("pdefi",Ut),RM(),FM()}let WA=!1;function Une(){WA||(WA=!0,C("pgoBtn").addEventListener("click",Db),C("pnextBtn").addEventListener("click",()=>{Jl<=0?q7():FM()}),ic("pOverAgain",()=>{C("pOver").classList.remove("show"),Db()}),Xo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||JA()&&e.preventDefault()}),rr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Cr!=="ready"&&Cr!=="running"?!1:(e.preventDefault(),JA(),!0),{section:"parfait",allowWhileTyping:!0}),sx(()=>{Cr!=="idle"&&Ps()}))}function Nne(){!Ut||Cr==="idle"||Cr==="result"||(Ps(),Tr("result"),$M(xs*3))}function Qne(){!Ut||Cr==="idle"||Cr==="result"||(Ps(),Tr("result"),$M(xs))}const jne={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:_ne,stop:One,begin:Db,passer:Nne,reussir:Qne},Gne=.995,Bb=e=>parseFloat(e)||0;function xp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){xp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&xp(n,t))}return t}function zne(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Bb(t.borderTopWidth),{bas:o}=xp(e,{haut:1/0,bas:n});return o>n?o-n+Bb(t.paddingBottom):0}function Vne(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Bb(getComputedStyle(n).paddingBottom):0)}function Jne(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=xp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Wne(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Vne(e),o=zne(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Gne)return;const s=Math.round(Jne(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let HA=!1;function Hne(){if(HA)return;HA=!0;const e=eo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Wne(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||AX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Tn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Wi=1/240,YA=.25,Yne=12;class _7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Tn.longueur*o/Tn.segments;this.reprendre(Array.from({length:Tn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>YA&&(this.t=t-YA);this.t+Wi<=t;)this.t+=Wi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Tn.segments,i=Tn.longueur*n/s,a=Math.max(0,1-Tn.air*Wi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Tn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Wi*Wi,f.y+=h+Tn.poids*n*Wi*Wi}for(let l=0;l<Yne;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Is=e=>Math.round(e*100)/100;function O7(e){if(e.length<2)return"";const t=e;let n=`M${Is(t[0].x)} ${Is(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Is(t[r].x)} ${Is(t[r].y)} ${Is(s.x)} ${Is(s.y)}`}const o=t[t.length-1];return`${n}L${Is(o.x)} ${Is(o.y)}`}function Xne(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Tn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(O7(t))),e.beginPath(),e.arc(r.x,r.y,Tn.epais*Tn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Xc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},jh={tenu:0,souplesse:.5,suit:1.4},a0=[12,18.5],Kne=12-2.6,co={trait:1,tranche:.7,ecrit:.6},vp=new WeakSet,Rb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return vp.add(n),n},ih=([e,t])=>[24-e,t],IM=e=>{const t=[ih(e[0]),ih(e[1]),ih(e[2]),ih(e[3])];return vp.has(e)&&vp.add(t),t},Zne=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],XA=[Zne,Rb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Rb([12,20.8],[12,16.2])],KA=[Rb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Mp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],ZA=[IM(Mp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],eoe=[[12,20.8],[12,22.4]],toe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],U7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},noe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},N7=e=>e*e*(3-2*e),e6=e=>Math.max(0,Math.min(1,e));function H2(e,t){const n=[];for(const o of e){const r=vp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(U7(o,s/r))}return t&&n.pop(),n}function Q7(e){const t=e6(Math.abs(e-a0[0])/Kne);return N7(e6((t-jh.tenu)/(1-jh.tenu)))**jh.souplesse}function j7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-a0[0],s=t-a0[1],i=Math.cos(o),a=Math.sin(o);return[a0[0]+r*i-s*a,a0[1]+r*a+s*i]}const Y2=(e,t)=>j7(e,t*Q7(e[0]));function ooe(){const e=Mp[0],t=e[3],n=noe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Xc.descente];return[r,[r[0],r[1]+Xc.galbeCol],[t[0]+n[0]/o*Xc.galbeEcrit,t[1]+n[1]/o*Xc.galbeEcrit],t]}const G7=ooe(),roe=IM(G7);function t6(e,t){const n=t*Q7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(j7(U7(e,s),n*s**jh.suit))}return o}function z7(e,t){const n=(c,l,f=!1)=>({pts:H2(c,f).map(d=>Y2(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:H2(c.map(IM),f).map(d=>Y2(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:H2([c],!1).map(f=>Y2(f,-t)),k:l,ferme:!1}),s=[n(XA,co.trait,!0),o(XA,co.trait,!0),...KA.map(c=>n([c],co.tranche)),...KA.map(c=>o([c],co.tranche)),...Mp.slice(1).map(c=>n([c],co.ecrit)),...ZA.slice(1).map(c=>r(c,co.ecrit))],i=t6(G7,e),a=t6(roe,-t);return{pages:s,ecrits:[n([Mp[0]],co.ecrit),r(ZA[0],co.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function V7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*N7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const n6=e=>Math.round(e*1e3)/1e3;function Hr(e,t=!1){return"M"+e.map(n=>`${n6(n[0])} ${n6(n[1])}`).join("L")+(t?"Z":"")}const Nr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},o6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],r6=1.5*24/Nr.taille,s6=[12,22.4],soe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,ioe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function i6(e,t=!1){const n={dy:0,aile:0,reflets:o6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Nr.soufflePeriode)*ioe(0,.8,e);n.dy=-3*o,n.aile=Nr.pages*o;const r=e-Nr.premierReflet;if(r>=0){const s=r%Nr.periode;o6.forEach((i,a)=>{const c=(s-a*Nr.refletEcart)/Nr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+soe(c)*(i.a-i.de),long:Nr.refletLong*i.l})})}return n}let Fb=!1,a6=0,ah=!1;const ch=new _7;let Gh=null;function aoe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Nr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),coe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let c6=0;function coe(e,t){if(t===c6)return;c6=t;const n=z7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Hr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Hr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Hr(V7(i,r6,r6*co.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Hr(n.gomme,!0))}function loe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:s6[0]+a.x*o,y:s6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",O7(r)),s?.setAttribute("stroke-width",String(Tn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Tn.epais*Tn.noeud*o))}function uoe(e){Gh=e}function foe(e,t){if(e&&!Fb&&(a6=t,ah=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Gh&&!ah?ch.reprendre(Gh,{x:0,y:0},0):ch.pendre({x:0,y:0},0),Gh=null),Fb=e,!e)return;const n=(t-a6)/1e3;aoe(i6(n,ah)),ah||ch.avancer(n,o=>({x:0,y:i6(o).dy})),loe(ch.points())}function doe(){Fb=!1}const Ho={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},J7="http://www.w3.org/2000/svg",hoe="retour",Uu="RETOUR",Ha=11,l6=1.3,poe=.2*11,moe=[3.7,13,22.1,32.1,42.5,52.5],goe=56.2,W7=e=>e*e*(3-2*e),u6=e=>1-(1-e)**3,Kc=e=>Math.max(0,Math.min(1,e)),$b=e=>e*Math.PI/180;function yoe(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function boe(){return Math.min(Ho.largeur,Ho.largeur*(1-Math.cos($b(Ho.ouverture))))}function f6(e,t){const n=Ho,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ha+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*boe(),vy:a+n.fuiteY*n.hauteur}}function xoe(e,t){const n=Ho,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ha};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:Ha};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function voe(e,t,n,o){const r=Ho;if(o<0)return{x:e.lettres[t],y:Ha,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Kc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-W7(Kc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function c0(e){return{angle:Ho.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ha,sx:1,sy:1,opacite:1,dedans:!1}))}}function H7(e){return Math.max(...e.map((t,n)=>n*Ho.decalage+t.duree))}function Moe(e){const t=Ho;return H7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function woe(e,t,n){const o=Ho,r=H7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return c0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>voe(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ha,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Kc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Kc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=Kc((n-a)/o.reouverture);return{angle:o.ouverture*u6(l),lettres:e.lettres.map(f=>({x:f,y:Ha-o.revient*(1-u6(l)),sx:1,sy:1,opacite:W7(Kc(l*1.4-.25)),dedans:!1}))}}function So(e,t){const n=document.createElementNS(J7,e);return n.setAttribute("class",t),n}function qs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Aoe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Coe(e){const t=Ho;ie(e),e.setAttribute("aria-label",hoe);const n=document.createElementNS(J7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=So("clipPath",""),r="porteRetourCoupe";o.id=r;const s=So("rect","");o.append(s);const i=So("rect","porte-embrasure"),a=So("g","porte-lettres"),c=So("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...Uu].map(P=>{const T=So("text","porte-lettre");return T.textContent=P,T}),f=So("path","porte-trait"),d=So("path","porte-trait"),h=So("circle","porte-poignee"),p=So("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=moe,g=goe;function y(){const P=So("text","porte-lettre porte-mesure");n.append(P);const T=R=>(P.textContent=R,P.getComputedTextLength?.()??0),S=T(Uu);if(S>0){const R=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite(R)?R:poe;g=S-B,m=[...Uu].map(($,I)=>T(Uu.slice(0,I))+(T(Uu[I])-B)/2)}P.remove()}let x=f6(g,m),M=[],b=0;function w(){x=f6(g,m),M=x.lettres.map((S,R)=>xoe(x,R)),b=Moe(M);const P=t.perspective*t.largeur*Math.sin($b(t.ouverture)),T=x.yB+P+t.trait;qs(n,{viewBox:`0 0 ${x.large} ${T}`,width:x.large*l6,height:T*l6})}function A(P){const{x0:T,xR:S,yT:R,yB:B}=x,$=$b(P.angle),I=S-t.largeur*Math.cos($),F=t.perspective*t.largeur*Math.sin($),O=Math.max(0,Math.min(I,S)-T);qs(i,{x:T,y:R,width:O,height:t.hauteur}),qs(s,{x:T-30,y:R-3,width:O+30,height:t.hauteur+6}),qs(d,{d:`M${S} ${R}L${S} ${B}L${I} ${B+F}L${I} ${R-F}Z`}),qs(f,{d:yoe(T,S,I,R,B)});const U=Math.abs(S-I)/t.largeur,W=.2,V=I+(S-I)*W,te=R-F*(1-W),X=te+(B+F*(1-W)-te)*t.poigneeY,be=U>=.2;qs(h,{cx:V,cy:X,r:t.poigneeEpais*.75,opacity:be?1:0}),qs(p,{x1:V,y1:X,x2:V+(Math.sign(S-I)||1)*t.poignee*U,y2:X,"stroke-width":t.poigneeEpais,opacity:be?1:0}),l.forEach((Q,N)=>{const Y=P.lettres[N],K=Y.dedans?c:a;Q.parentNode!==K&&K.append(Q),qs(Q,{transform:`translate(${Y.x} ${Y.y}) scale(${Y.sx} ${Y.sy})`,opacity:Y.opacite})})}let k=0,E=!1;const L=_i({step(){k+=1},draw(){const P=k*1e3/to-t.premier,T=P<0?-1:P%t.periode,S=T<0||T>=b;S&&E||(E=S,A(S?c0(x):woe(x,M,T)))}});return w(),A(c0(x)),{demarrer(){y(),w(),A(c0(x)),k=0,E=!0,!Aoe()&&!L.running&&L.start()},arreter(){L.stop(),A(c0(x))}}}const wp="http://www.w3.org/2000/svg",Tf=" ",ss={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},koe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},l0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let xi=!1,Df=null,Wl="pixele",Gs=null,ma="",qM=null,Y7=()=>{};function le(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Nu(e,t,n){const o=document.createElementNS(wp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const $n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),$i=(e,t,n)=>`${$n(e)} ${e>1?n:t}`;function Ap(e,t,n){const o=le("p","carnet-legende");return o.append(le("b","",t),n),e.append(o),o}const Loe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Eoe(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),le("small","","min")),e.append(o,le("small","","s"))}const Soe=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Poe(){const e=le("div","carnet-vol"),t={duree:f0(Z9),score:f0("zephyr"),distance:f0(K9)},n=xt.dernierVol;for(const[o,r]of Loe){const s=t[o],i=le("div","carnet-vol-case");i.append(le("div","carnet-etq",r));const a=le("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Eoe(a,s):o==="distance"?a.append($n(s),le("small","","m")):a.textContent=$n(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=le("div",l?"carnet-suite battu":"carnet-suite"),d=le("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=le("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Soe(c):o==="distance"?`${$n(c)} m`:$n(c);f.append(d,le("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Tf}: ${p}`)),i.append(f)}e.append(i)}return e}function Toe(){const{n:e,nuls:t}=xt.vols;if(e===0)return null;const n=`sur${Tf}${$n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${$n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return le("div","carnet-nuls",o)}function X7(e,t,n=!1){const o=le("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=le("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(le("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ma&&(ma="",Cp()),_M(e),C("carnetFermer").focus({preventScroll:!0})}),o}function K7(){const e=new Map(lr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:xt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Doe(e){if(e==="pixele"){const t=K7().titres.length;return["films",t>0?$i(t,"titre","titres"):"titres"]}if(e==="carte"){const t=xt.reconnus("carte").length;return["pays",t>0?$i(t,"pays","pays"):"pays"]}return null}const Boe=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Roe(){const e=le("div","carnet-liste");for(const t of Ml){const n=xt.niveaux(t),o=le("div",t===Wl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=le("button","carnet-jeu-nom",Ny[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Wl));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${Ny[t]}, ${$i(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=le("span","carnet-jeu-tete");i.append(r);const a=Doe(t);a&&i.append(X7(a[0],a[1]));const c=le("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(le("i",Boe(l)));o.append(i,c),o.addEventListener("click",()=>Ioe(t)),e.append(o)}return e}function Foe(e,t){const{haut:n,rayon:o,bord:r}=l0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*l0.pas],c=document.createElementNS(wp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,x=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(Nu("line",x?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(Nu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/l0.grains-.1}`}));else{const m=l.gagnes>0;c.append(Nu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Nu("circle","carnet-coeur",{cx:d,cy:h,r:l0.coeur}))}const p=Nu("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function Z7(){const e=D("carnetMontee");e&&(ie(e),e.append(Foe(xt.niveaux(Wl),e.clientWidth||l0.largeur)))}const Qu=e=>`moy. ${$n(e/1e3,1)}${Tf}s`,$oe={pixele:Qu,memoire:Qu,carte:Qu,compte:Qu,pansophie:Qu,code:e=>`${$n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Tf}${$n(e/1e3,2)}${Tf}s`};function eT(){const e=C("carnetDetail");ie(e);const t=le("div","carnet-anneaux");t.id="carnetMontee";const n=le("div","carnet-chiffres");for(const o of xt.niveaux(Wl)){const r=le("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(le("span","",$i(o.joues,"joué","joués")),le("span","",$i(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(le("b","",$oe[Wl](o.moyenne)))),n.append(r)}e.append(t,n),Z7()}function Ioe(e){Wl=e;for(const t of eo(".carnet-jeu",C(ss.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}eT()}function qoe(){const e=C(ss.stats);ie(e);const t=le("div","carnet-sous-vol"),n=Toe();n&&t.append(n),t.append(X7("jour","vol du jour",!0));const o=le("div","carnet-tete-vol");o.append(Poe(),t);const r=le("div","carnet-jeux"),s=le("div","carnet-detail");s.id="carnetDetail",r.append(Roe(),s),e.append(o,r),eT()}function _oe(){const e=C(ss.films);ie(e);const{titres:t,annees:n}=K7();if(t.length===0){Ap(e,"Aucun titre",` reconnu sur ${$n(lr.length)}`),e.append(le("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Ap(e,$i(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${$n(lr.length)}`);const o=le("div","carnet-films");for(const r of t.slice().reverse()){const s=le("div","carnet-film");s.append(le("span","carnet-titre",r),le("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Ooe(e){const t=qP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(wp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(wp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Cp(){const e=C(ss.pays);ie(e);const t=new Set(xt.reconnus("carte")),n=Gs?Gs.filter(i=>t.has(i.fr)).length:t.size,o=Gs?` sur ${$n(Gs.length)}`:"",r=n>0?Ap(e,$i(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Ap(e,"Aucun pays",` reconnu${o}`);if(ma&&t.has(ma)&&r.append(` · ${ma}`),!Gs)return;const s=le("div","carnet-pays carnet-corps");for(const i of Gs){if(!t.has(i.fr)){const c=le("div","carnet-case");c.append(le("span","carnet-point")),s.append(c);continue}const a=le("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Ooe(i)),a.addEventListener("click",()=>{ma=i.fr;const c=e.scrollTop;Cp(),e.scrollTop=c}),s.append(a)}e.append(s)}function Uoe(){const e=C(ss.jour);ie(e);const t=le("div","carnet-jour"),n=li.resultat(),o=le("div","carnet-ligne");n.essais===0?o.append(le("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${$n(n.meilleur)}`:"Aucun vol fini",le("span","",` · ${$i(n.essais,"essai","essais")}`));const r=le("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{kp(),li.armer(),Y7()}),t.append(le("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function _M(e,t=!0){const n=ss[e??"stats"],o=ss[Df??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ss)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Df=e,C("carnetTitre").textContent=koe[e??"stats"]}}function d6(){const e=Df;e&&(_M(null),C(ss.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Noe(){return xi}function OM(e){foe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Qoe(){const e=D("carnet");xi||!e||(xi=!0,ma="",qoe(),_oe(),Cp(),Uoe(),Gs||IP().then(t=>{Gs=t,xi&&Cp()},()=>{}),_M(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),qM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function kp(e=!1){if(!xi)return;xi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),qM?.arreter(),doe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function joe(e){Y7=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Qoe()}),qM=Coe(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{Df?d6():kp(!0)}),window.addEventListener("resize",()=>{xi&&Z7()}),rr(n=>!xi||n.key!=="Escape"?!1:(Df?d6():kp(!0),!0),{section:"home",priority:1})}const lh={fenetre:450,appui:120,lent:400};function h6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Goe{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>lh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/lh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-lh.fenetre&&r.t<=t-lh.appui);return o.length?h6(o):n.length?h6(n):null}}const zh=3e3,tT=1.2,Ib=60,_s=20,Qr=.75,Bf=42*Qr,nT=23*Qr;function zoe(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Voe=(()=>{const e=zoe(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<zh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Bf/Qr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Qr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Qr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Qr});else{const c=(25+e()*33)*Qr,l=(9+e()*9)*Qr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function Joe(e,t){return((e.x-t)%zh+zh)%zh-Ib}function oT(e,t){const n=[];for(const o of Voe){const r=Joe(o,e);r<-Ib||r>t+Ib||n.push({...o,x:r})}return n}function p6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function m6(e,t,n,o){for(const r of oT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+nT;e.fillStyle=Ze;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Bf,i+c*a),e.lineTo(s+Bf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=J,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")p6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Qr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&p6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const wc=.5;class Woe{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*_s)*wc),l=Math.ceil((n+2*_s)*wc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(wc,0,0,wc,_s*wc,_s*wc),a.globalAlpha=1,a.clearRect(-_s,-_s,t+2*_s,n+2*_s),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),m6(a,n,t,o)):m6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Oe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Hl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Yl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Hoe=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function rT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const yo={descente:56,remontee:38,pose:40},Pd=(()=>{let e=0;const t={};for(const n of Object.keys(yo))t[n]=e,e+=yo[n];return t.fin=e,t})(),Yoe=Pd.fin,g6=440,y6=22,Xoe=.82;function sT(e,t){const n=Pd,o=-t*Xoe;if(e<n.remontee){const r=e/yo.descente;return g6+(o-g6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/yo.remontee;return o+(y6-o)*Yl(r)}if(e<n.fin){const r=(e-n.pose)/yo.pose;return y6*(1-Yl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Koe(e,t){const n=rT(),o=Pd;if(n.saut=sT(e,t),e<o.remontee){const r=e/yo.descente,s=Oe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/yo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Oe(r),n.sy=.96+.04*Oe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/yo.pose,s=1-Oe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Zoe(e,t){const n=Pd,o=[],r=sT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Oe(e/yo.descente*1.6):1-Oe((e-n.remontee)/yo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(yo.remontee+yo.pose);o.push([0,1/(1+Math.max(0,r)/70),Oe((s-.4)/.6)])}return o}const Ac=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function ere(e){const t=(e%400+400)%400;let n=0;for(;n+1<Ac.length&&Ac[n+1][0]<=t;)n++;const o=Ac[(n+Ac.length-1)%Ac.length][1],[r,s]=Ac[n],i=Oe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function b6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const qb=170,iT=300,Vh=34;function tre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(b6(e%197),b6(e%431-14)),peur:0,regard:ere(e),rieur:!1};if(t&&e>=qb){const r=(e-qb)%iT;if(r<10){const s=Oe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Vh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Vh+10){const s=Math.sin(Math.PI*(r-Vh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const En={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},UM=Math.PI/2;function nre(e){return-UM*Hoe((e-En.rotation)/En.rotationDuree)}const ore=!1;function aT(e,t){return 0}function rre(e){const t=(n,o)=>({k:Hl(n/En.flecheTrace),alpha:1-Oe((n-o)/14)});if(e>=En.fleche&&e<En.flecheFin+14)return t(e-En.fleche,En.flecheFin-En.fleche);if(e>=En.rappel){const n=(e-En.rappel)%En.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function cT(e){return e===270||e===-90?1:-1}const Ki={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function lT(e,t=Math.random){const n=()=>({tours:Math.min(Ki.toursMax,Math.floor(t()*(Ki.toursMax+1)))+.25,duree:Math.round(Ki.dureeMin+t()*(Ki.dureeMax-Ki.dureeMin))});return{oiseau:{...n(),tours:Ki.oiseau},lettres:Array.from({length:e},n)}}function sre(e){return 1-(1-Math.max(0,Math.min(1,e)))**Ki.freinage}function uT(e,t,n=.25){return t*n*4*UM*(1-sre(e))}const fT={ecart:5};function ire(e){return Math.max(0,...e.lettres.map((t,n)=>n*fT.ecart+t.duree))}function are(e,t,n,o){return uT((t-e*fT.ecart)/o.duree,n,o.tours)}const _b=34;function cre(e,t,n){return(e+t*UM)*(1-Yl(n/_b))}const lre=34;function ure(e,t,n){if(!(n||!(t>=0&&t<lre))){if(t<7){const o=Hl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Lp=60;function fre(e){return e===null||e<=0?1:1-2*Oe((e-10)/35)}function NM(e,t){return t.h>0?e.h/t.h:1}function dre(e,t,n,o){const r=NM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of oT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Bf):d.x;f.push({t:"gate",x:i(p),w:Bf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+nT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function hre(e,t){return tT/NM(e,t)}function pre(e,t,n){const o=NM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function mre(e){return Yl(e/Lp)}function gre(e){return Oe((e-Lp*.4)/(Lp*.6))}const Pt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function dT(){const e=Pt.touche-Pt.entre,t=Pt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Pt.entre,plane:Pt.entre+e*.38,freine:Pt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const hT=(22.4-12)/24,oo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function X2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function uh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function x6(e){const t=Pt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Pt.ecart+n:e.oiseau.gauche-Pt.ecart-n,a={x:e.cible.x+8*Pt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function yre(e){return[[e.entre,Pt.battements],[e.plane-.06,Pt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function bre(e){return[[e.entre,Pt.ailes],[e.plane-.06,Pt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Pt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function xre(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Cc=1/240;class vre{constructor(t){this.scene=t}horaire=dT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new _7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+hT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=yre(n),r=Math.ceil((n.fin-n.entre)/Cc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Cc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let x=0;g<n.plane?x=1+.55*y:g<n.freine?x=1-.25*oo(n.plane,n.freine,g):g<n.touche&&(x=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=x*Cc,a+=2*Math.PI*X2(o,g)*Cc}const l=i[Math.round((n.touche-n.entre)/Cc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=x6(this.scene),d=[0];let h=uh(f,0);for(let m=1;m<=400;m++){const g=uh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Cc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=x6(o),i=Pt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=uh(r,c);const d=uh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=X2(bre(n),t);t>n.freine+.08&&t<n.touche&&(p=Pt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=X2(xre(n),t)+p*Math.sin(h);const g=i*26*oo(n.touche-.02,n.touche+.06,t)*(1-oo(n.saut-.14,n.saut-.02,t));let y=m+g,x=0,M=1,b=1;if(a<1){const w=.18-.1*oo(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),x=Math.max(-8,Math.min(8,d*2))*(1-oo(n.freine-.1,n.freine+.1,t)),x+=-13*oo(n.freine-.06,n.freine+.2,t)*(1-oo(n.touche-.1,n.touche,t));const A=oo(n.plane-.05,n.plane+.15,t)*(1-oo(n.freine-.15,n.freine,t))*oo(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;l+=Pt.balance*Math.sin(k)*A,x+=7*Math.cos(k)*A,y+=5*Math.cos(k)*A,m-=5*Math.cos(k)*A}else{const w=(L,P)=>t>=L?P*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const k=(L,P,T)=>t>=L?P*Math.exp(-(t-L)/.28)*Math.sin((t-L)*T):0;if(x=k(n.touche,-11*i,13)+k(n.reTouche,Pt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else l=o.cible.x,f=o.cible.y;const E=oo(n.repos,n.fin,t);x*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=oo(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:l,y:f,rot:x,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let v6=null;function Mre(){return typeof Path2D>"u"?null:(v6??=toe.map(e=>new Path2D(e)),v6)}let kc=null;function wre(e){return kc??=document.createElement("canvas"),(kc.width!==e.width||kc.height!==e.height)&&(kc.width=e.width,kc.height=e.height),kc.getContext("2d")}function Are(e,t,n,o,r){const s=Mre();if(!s||t.fini)return;const i=wre(e.canvas);if(!i)return;const a=n/24,c=o/a,l=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+hT*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,x=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||x<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,x),i.setTransform(f),i.save(),l(i);const M=z7(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(Hr(w.pts,w.ferme)));i.lineWidth=c*co.tranche,i.stroke(new Path2D(Hr(eoe))),i.globalCompositeOperation="destination-out";const b=new Path2D(Hr(M.gomme,!0));i.lineWidth=c+2*Xc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,x,m,g,y,x),e.restore(),e.save(),l(e),e.lineWidth=c*co.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Hr(w.pts)));for(const w of M.bords)e.fill(new Path2D(Hr(V7(w,c,c*co.ecrit),!0)));e.translate(0,Xc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const fo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Cre='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',kre=44,pT=30,mT=34,gT=9;(fo.texte.length-1)*gT+pT+mT;function Lre(e,t){return`${e.poids} ${t}px ${Cre}`}function yT(e,t,n){e.font=Lre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function M6(e,t,n,o,r){const s=yT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function w6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=yT(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*gT,p=Math.max(0,Math.min(1,h/kre)),m=Math.max(0,Math.min(1,(h-pT)/mT)),g=m*m*(3-2*m),y=e.measureText(d).width,x=a?.(f)??0,M=l,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=J,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=J,e.fillText(d,M,n))};if(e.save(),x!==0){const w=r*.36;e.translate(l+y/2,n-w),e.rotate(x),e.translate(-(l+y/2),-(n-w))}b(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const Yr=3,Rf=20,A6=Rf+Pd.remontee,Xl=Rf+Yoe,K2=dT().fin*60,bT=Xl-30,Ere=12,Sre=72,xT=60,Pre=40,Tre=90,Qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let vi=null,Dr=null,Ob=null,vT=0,ce=0,we="repos",Be=!1,Ep=0;const $t=1/0;let Kl=$t,Zl=$t,or=$t,$0=-1,Sp=0,MT=Math.random,Pa=lT([...fo.texte].length,MT),Ff=0,Pp=0,Z2=null,Yo=$t,Nm=$t,Td=$t,Dd=$t,Tp=$t,Qm=!1,Dp=null,jn=null,Mi=null,bo=null,Uo={x:0,y:0},$f=!1,If=!1,Vn=null,I0=!1,xo=!1,QM=$t,jm=0,Jh=1,Ub=0,q0=null,qf=!1,wi=null,_f=!1;function vs(){return typeof matchMedia=="function"&&matchMedia(Vf).matches}function Dre(){if(!xo)return null;if(wi)return wi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Bre=56;function vn(){const e=Dr?.width??0,t=Dr?.height??0,n=t>e,o=t/2,r=Dre();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Bre:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function wT(e){return e.h/2-11*Yr-(e.port?56:22)}function AT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Dr||!t)return null;const n=Dr.ctx,o=fo.taille*e.titreEch,r=M6(n,e.cx,fo,o,0),s=M6(n,e.cx,fo,o,[...fo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*Yr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function C6(e,t){if(!Be&&e<Rf)return null;let n=t.cx,o=t.cy,r=Yr,s;Be?s=rT():e<Xl?s=Koe(e-Rf,wT(t)):s=tre(e-Xl,we==="repos"),n+=s.dx,Be||ure(s,e-Kl,vs());let i=0;if(e>=Zl&&e<or){const h=e-Zl;i=aT();const p=(h-En.rotation)/En.rotationDuree;!Be&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-or;if(a>=0&&!Be&&ore){i=cre(Sp,$0,a);const h=Math.abs(Sp+$0*(Math.PI/2));if(h>.1&&a<_b){const p=a/_b;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Oe(p*1.4)))}}else if(a>=0&&!Be&&a<Pa.oiseau.duree){const h=a/Pa.oiseau.duree;i=uT(h,$0,Pa.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Oe((h-.75)/.25))}we==="calibre"&&e>=Yo&&(n+=Uo.x,o+=Uo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Uo.x,Uo.y)/12)));const c=e-Td;!Be&&c>=0&&c<xT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-Dd;if(f>=0&&jn)if(f<Qe.elan){const h=Oe(f/Qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Qe.elan)/(Qe.pose-Qe.elan)),p=Yl(h);n=jn.de.x+(jn.vers.x-jn.de.x)*p,o=jn.de.y+(jn.vers.y-jn.de.y)*p,r=Yr+(1-Yr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Oe(h*2)}let d=o+s.dy*(r/Yr)-s.saut*(r/Yr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const x=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-x/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Rre(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=J,Vp(e,t.o.queue),e.fill(),t.o.rieur?MR(e):Wf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Fre(e,t,n){if(t.ombre<=0)return;const o=ce-Rf;if(!Be&&o>=0&&ce<Xl){for(const[i,a,c]of Zoe(o,wT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Yr),3.6*s*(t.s/Yr),0,0,7),e.fill(),e.restore()}function $re(){const e=[],t=Math.min(Kl,ce);for(let n=Xl+qb+Vh;n<t;n+=iT)e.push([n,.45]);return vs()||e.push([Kl+24,.35]),e}function Ire(e,t){const n=t.base+11*t.s+3;for(const[o,r]of $re()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ze;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*Hl(i)*(.6+l*.3)),n-2-6*Hl(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function qre(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function _re(e,t){if(ce<Zl)return;const n=(1-Ff)*(1-Math.min(1,Math.max(0,ce-or)/10));if(n<=0)return;const o=ce-Zl,r=Be?-Math.PI/2:nre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=J,e.lineWidth=1,e.lineCap="round";const a=Be?1:Math.min(1,o/En.trace);if(e.setLineDash([a*640,9999]),qre(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Be?1:Oe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=or)return;const c=Be?{k:1,alpha:1}:rre(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=J,e.fillStyle=J,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Oe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Ore(e,t){if(we==="calibre"&&ce>=Yo){const r=ce-Yo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=J,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Hl(a),0,7),e.stroke(),e.restore()}return}const o=ce-Td;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Oe(r),e.strokeStyle=J,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Hl(r),0,7),e.stroke(),e.restore()}}function Ure(e,t){const n=jn?.cadre;if(!n)return;const o=Oe(t/.5),r=Oe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=J,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let Zc=0,k6=-1;function CT(e){Math.abs(e-k6)<.004||(k6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function L6(e,t,n){Zc=1-(1-Zc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function jM(){if(!Dr)return;const e=Dr.ctx,t=vn();e.clearRect(0,0,t.w,t.h),Zc=0;const n=ce-Dd;let o=n>=0?1-Oe((n-Qe.voile[0])/(Qe.voile[1]-Qe.voile[0])):1;if(xo){o=Math.min(o,1-Oe((ce-Nm)/Tre));const i=1-Oe((ce-QM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Zc=1-(1-Zc)*(1-i*o),e.fillStyle=Ue,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&L6(e,t,o),Ob?.cacher()}else{const i=Be?1:Oe(ce/50);qf=t.port&&vs(),Ob?.dessiner(t.w,t.h,jm,i*.85,o,qf?"couche":"droit"),o>0&&L6(e,t,o)}n>=0&&!xo&&Ure(e,(n-Qe.cadre[0])/(Qe.cadre[1]-Qe.cadre[0]));const r=Vn&&n<0?Vn.etat(ce/60):null;if(Be||ce>=A6){const i=fo.taille*t.titreEch;if(n<Qe.titre[0]||!jn?.titre)n<Qe.titre[0]&&w6(e,t.cx,t.titreY,fo,i,Be?1/0:ce-A6,I0?0:1,Nre());else{const a=Yl((n-Qe.titre[0])/(Qe.titre[1]-Qe.titre[0])),c=jn.titre,l={...fo,esp:fo.esp+(c.esp-fo.esp)*a};w6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,I0?0:1-Oe((a-.7)/.3))}}const s=C6(ce,t);if(s&&$f===!1){if(Fre(e,s,t),n<0&&Ire(e,s),_re(e,t),Ore(e,t),n>=Qe.elan&&n<Qe.pose+12){e.save(),e.fillStyle=Ze;for(let i=1;i<=5;i++){const a=C6(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Oe((n-Qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Rre(e,s)}r&&Vn&&!r.fini&&!I0&&(Xne(e,Vn.ficelle.points(),Vn.scene.taille/48,J),Are(e,r,Vn.scene.taille,1.5,J)),CT(Zc)}function Nre(){const e=ce-or;if(!(Be||!(e>=0)||e>ire(Pa)))return t=>are(t,e,$0,Pa.lettres[t])}let Nb="";function kT(e){const t=D("accueilMot");if(!t)return;let n="",o="";we==="tourne"?n="Tourne ton téléphone":we==="calibre"&&ce>=Yo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):we==="note"&&(n="C’est noté"),t.classList.toggle("attend",we==="calibre"&&!Be&&ce-Yo<Pre);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Nb)return;Nb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Qre(){if(vn().port&&vs()){LT();return}ET()}function LT(){we="tourne",Zl=ce,Nm=$t,or=$t,Ff=Pp=0,Z2=null,q0=null,bo?.(),bo=Qm?A9(e=>{if(we!=="tourne")return;Z2??=e.roll,q0=e.roll-Z2;const t=Math.abs(q0);Pp=Math.max(0,Math.min(1,(t-12)/30))}):null}function ET(){if(!Qm||_f){Gb(S6());return}we="calibre",Yo=ce+S6(),Nm=Yo,Mi=new Goe,Tp=$t,bo?.(),bo=A9((e,t)=>{we!=="calibre"||!Mi||ce<Yo||(Mi.ajouter(e,t),Tp=ce)})}function ST(e){if(!vi||!Dr||we==="depart"||we==="parti")return;const t=!Be&&vs()&&!e.port;if(t&&!xo){const n=qf;qf=!1;const o=cT(FT());vi.ouvrirApercu(n?(r,s)=>jre(e,o,r,s):void 0),xo=!0,QM=n?-$t:ce,D("taw")?.classList.add("apercu","entree-titre"),TT()}else!t&&xo&&(Gm(),D("taw")?.classList.remove("apercu","entree-titre"),vi.fermerApercu(),xo=!1)}function E6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function jre(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=E6("#tawCanvas",s,i),l=E6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return wi={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:dre(jm,a,f,t),allure:hre(a,f)}}const GM=()=>document.querySelector("#taw .g-cadre"),PT=()=>document.querySelector("#taw .g-bande");function TT(){if(!wi)return;const e=ce-wi.t,t=GM(),n=PT();if(e>=Lp||!t){Gm();return}const{canevas:o,ecran:r,origine:s}=wi,i=mre(e),a=pre(i,r,o),c=gre(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Gm(){wi=null,D("taw")?.classList.remove("liaison");const e=GM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=PT();t&&(t.style.opacity="")}function Gre(e){const t=GM();if(!wi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function zre(){const e=Math.max(0,ce-Ub);if(Ub=ce,Be)return;const t=we==="tourne"&&Qm?fre(q0):1;Jh+=(t-Jh)*.3,jm+=tT*Jh*e}let Qb=!1;function DT(e){const t=Qb&&!e.port;Qb=e.port,!(!t||!vs())&&(we==="repos"||we==="demande"||we==="tourne")&&BT()}function BT(){Sp=we==="tourne"?aT():0,or=ce,$0=cT(FT()),Pa=lT([...fo.texte].length,MT)}function S6(){return or===$t?0:Math.max(0,or+Pa.oiseau.duree+Ere-ce)}function RT(e){I0=vs()&&!e.port&&we!=="repos"&&we!=="demande"}function jb(){zre(),DT(vn()),ST(vn()),TT(),If&&we==="repos"&&ce>=bT&&Bp();const e=vn();if(we==="demande")Dp!==null&&(Be||vs()||ce-Kl>=24)&&Qre();else if(we==="tourne")Ff+=(Pp-Ff)*.3,e.port||(or===$t&&BT(),bo?.(),bo=null,ET());else if(we==="calibre"&&Mi){if(e.port&&vs()){LT();return}const t=Mi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Uo={x:Uo.x+(n.x-Uo.x)*.3,y:Uo.y+(n.y-Uo.y)*.3},ce-Yo>Sre&&Tp===$t&&(bo?.(),bo=null,Gb())}else if(we==="note")ce-Td>=(Be?20:xT)&&Gb();else if(we==="depart"){const t=ce-Dd,n=D("taw");xo&&t>=Qe.voile[0]&&n?.classList.remove("apercu"),t>=Qe.titreReel&&n?.classList.remove("entree-titre"),t>=Qe.bande&&n?.classList.remove("entree-bande"),t>=Qe.pose&&!$f&&($f=!0,xo?jt.finApercu({garderTenue:_f}):jt.envol()),t>=Qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Qe.fin&&$T()}}function FT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Vre(){if(we!=="calibre"||!Mi||ce<Yo)return;const e=Mi.reference(performance.now());e&&nW(e),_f=!0,bo?.(),bo=null,we="note",Td=ce,Uo={x:0,y:0}}function Gb(e=0){if(!vi)return;if(we="depart",Dd=ce+e,xo){jt.choisirDepart(Qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),jn=Gre(P6);return}if(Be){vi.ouvrirVol(_f),jt.envol(),$f=!0,$T();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),vi.ouvrirVol(_f),jn=P6()}function P6(){const e=vn(),t=jt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function $T(){we="parti",CT(0),Gm(),xo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Ep),bo?.(),bo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),vi?.fermerAccueil()}function IT(e){if(we==="parti"||(ce=Be?ce+1:(e-vT)/1e3*60,jb(),we==="parti"))return;if(RT(vn()),Vn&&ce<K2&&(Vn.scene=AT(vn())??Vn.scene),Vn?.avancerFicelle(ce/60),Vn&&ce>=K2){const n=Vn.relaisFicelle();n&&uoe(n)}jM(),kT(vn());const t=D("accueilJouer");t&&(t.disabled=we!=="repos"),OM(we==="repos"&&!If&&(Be||ce>=Math.max(Xl,K2))),Ep=requestAnimationFrame(IT)}function Bp(){if(!(we!=="repos"||Noe())){if(OM(!1),!Be&&ce<bT){If=!0,G1();return}If=!1,Kl=ce,we="demande",Dp=null,G1().then(e=>{Qm=e,Dp=e,Be&&jb()}),Be&&jb()}}function Jre(){if(!Dr)return;Dr.measure(),Qb=vn().port,cancelAnimationFrame(Ep),Be=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,vT=performance.now(),ce=0,we="repos",Kl=Zl=or=Yo=Nm=Td=Dd=$t,Ff=Pp=0,Sp=0,I0=!1,Tp=$t,Dp=null,jn=null,Mi=null,$f=!1,If=!1,xo=!1,QM=$t,Gm(),jm=0,Jh=1,Ub=0,q0=null,qf=!1,D("taw")?.classList.remove("apercu"),Uo={x:0,y:0},Nb="",D("accueilMot")?.classList.remove("on"),li.quitter(),kp();const e=Be?null:AT(vn());Vn=e?new vre(e):null,OM(Be),jM(),Ep=requestAnimationFrame(IT)}function Wre(e){vi=e,Ob=new Woe(C("accueilFond")),Dr=rx(C("accueilCanvas"),()=>{we!=="parti"&&(ST(vn()),RT(vn()),DT(vn()),jM(),kT(vn()))}),C("home").addEventListener("click",Bp),C("home").addEventListener("pointerdown",Vre),rr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Bp(),!0),{section:"home"})}const Hre=new Set(["parfait"]),Yre=8e3;let eu=null,_0=0,ro=null;function qT(){return eu?D(eu.section):null}function _T(){return!!qT()?.querySelector(".g-over.show")}function Xre(){ro?.classList.remove("on")}function Kre(){if(_0=0,!eu||_T())return;const e=qT()?.querySelector(".g-cadre");e&&(ro||(ro=document.createElement("button"),ro.type="button",ro.className="link g-passe",ro.textContent="Je passe",ro.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Zre()})),ro.parentElement!==e&&e.appendChild(ro),ro.offsetWidth,ro.classList.add("on"))}function Zre(){const e=eu;!e||_T()||e.passer()}function ese(e){zM(),!Hre.has(e.key)&&(eu=e,_0=setTimeout(Kre,Yre))}function zM(){_0&&clearTimeout(_0),_0=0,Xre(),ro?.remove(),eu=null}const Rp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function tse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,x=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,b=ht.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*ht.flotte*Rp(f*2),k=t/l;return{x:e.x+y*w/M+A,y:e.y+b*f+(x-b)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const nse=ht.effrite+ht.vie[1],ose={cote:150,haut:140,bas:260};let Wh=null;function zb(){Wh?.boucle.stop(),Wh?.cv.remove(),Wh=null}function rse(){return e1.map(e=>Ux(e,1))}function sse(e,t){return ht.effrite*Rp(e+(t-.5)*.25)}function ise(e,t){const n=Rp(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:Rp(e/ht.installe)}}const ase=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function cse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function lse(e){if(zb(),cse())return!1;const t=wL(e,ose);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=gS(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=bS(s,r,m,t);if(!y||!g.length)return!1;let x=1;for(const T of g)x=Math.max(x,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=yS(g),b=rse(),w=g.map((T,S)=>{const R=T.cx/o,B=T.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),I=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:R,y:B,ox:h,oy:p,h:$},m:T,place:M.places[S]??{x:0,y:0},depart:sse(Math.hypot(R-h,(B-p)*2)/x,Math.random()),teinte:I,papier:T.pixels.length>=o*o,parti:!1}}),A=Ey(s,r,g,M),k=Ey(s,r,g,M,T=>ase(w[T]?.teinte??"#16160F"));if(!A||!k)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of w){const S=tse(T.p,E-T.depart);if(!S)continue;const R=ht.vie[0]+(ht.vie[1]-ht.vie[0])*T.p.h[2],{vire:B,installe:$}=ise(E-T.depart,R),I=T.m,F=I.x1-I.x0+1,O=I.y1-I.y0+1,U=F/o,W=O/o,V=I.x0/o-T.p.x,te=I.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*$),B<1&&(n.globalAlpha=S.alpha*(1-B),n.drawImage(A,T.place.x,T.place.y,F,O,V,te,U,W)),!(B<=0))if(T.papier){n.globalAlpha=S.alpha*B*(1-B),n.drawImage(k,T.place.x,T.place.y,F,O,V,te,U,W),n.globalAlpha=S.alpha*B,n.fillStyle=T.teinte;const X=I.long?2:3,be=I.long?4.5:3,Q=U+(X-U)*B,N=W+(be-W)*B;n.fillRect(-Q/2,-N/2,Q,N)}else n.globalAlpha=S.alpha*B,n.drawImage(k,T.place.x,T.place.y,F,O,V,te,U,W)}n.globalAlpha=1},P=_i({step(){E+=1e3/to;for(const T of w)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<nse?!0:(zb(),!1)},draw:L});return AL(t,"zconfettis"),L(),Wh={boucle:P,cv:t.cv},P.start(),!0}const use=420,T6=280,fse=50,zm=380,VM=160,Lc=560,OT=180,UT=VM+20+zm,eg=UT+OT,zs=VM+20+zm,Vb=use,dse=380,tg=170,ju=1900,NT="rgba(22,22,15,0.08)",QT="var(--slow)",jT="var(--bouclier)",ac=new Map,Jb=new Map;let Ao=null,GT=null;function hse(e,t){for(const n of e)ac.set(n.key,n);GT=t}function Wb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function JM(){D("defiBanner")?.classList.remove("on")}let Ys=null,tu=!1,O0=null,Vs=null,WM="0%",Fp="0%",Hb=0;function pse(){tu&&Vm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),O0=e.parentElement,!O0))return;Vs=document.createElement("div"),Vs.dataset.zspacer="1",Vs.style.height=`${o.bottom-n.top}px`,Vs.style.width="100%",Vs.style.pointerEvents="none",O0.insertBefore(Vs,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=NT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Hb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";WM=a(s),Fp=a(i),s&&(s.style.height="100%",s.style.background=QT),i&&(i.style.height="100%",i.style.background=jT,i.style.marginLeft="auto"),document.body.append(e,t),Ys=e,tu=!0,jt.holdGauges(!0)}function Vm(){if(tu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",WM],["tawWipeFill",Fp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??O0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Vs?.remove()}D("zTimebar")?.remove(),jt.holdGauges(!1),Ys=null,tu=!1,O0=null,Vs=null}let gt=null,Jn=null,u0=null,xl=null;function mse(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Jm(),gt=document.createElement("div"),gt.id="zHud",gt.style.left=`${o.left}px`,gt.style.top=`${o.top}px`,gt.style.width=`${o.width}px`,gt.style.height=`${o.height}px`,Jn=t.cloneNode(!0),Jn.removeAttribute("id"),Jn.removeAttribute("aria-live"),Jn.style.left=`${r.left+r.width/2-o.left}px`,u0=n.cloneNode(!0),u0.removeAttribute("id"),u0.style.left=`${s.left+s.width/2-o.left}px`,gt.append(Jn,u0),document.body.appendChild(gt),document.body.classList.add("zhud"),xl=e,e.style.visibility="hidden")}let HM=!1,U0=null;function gse(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Of(){if(!HM||!gt||!Jn)return;const e=parseFloat(gt.style.left)||0,t=parseFloat(gt.style.top)||0,n=e+(parseFloat(gt.style.width)||0)/2,o=Jn.getBoundingClientRect().width,r=lt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?gse():0,a=s+i+o;Jn.style.left=`${n+a/2-o/2-e}px`,r&&lt.placer(n-a/2+s/2,t)}function yse(){if(YM(),!(!gt||!Jn)){if(HM=!0,typeof ResizeObserver=="function"){U0=new ResizeObserver(()=>Of()),U0.observe(Jn);const e=lt.bloc();e&&U0.observe(e)}Of()}}function YM(){U0?.disconnect(),U0=null,HM=!1}function bse(){const e=xl,t=gt;Sse(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${tg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${tg}ms ease`,t.style.opacity="0"),xl=null,window.setTimeout(()=>{Jm(),e&&(e.style.transition="",e.style.opacity="")},tg)}function Jm(){YM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),xl&&(xl.style.visibility=""),xl=null,gt=null,Jn=null,u0=null}function XM(){return Ao?ac.get(Ao)??null:null}function KM(){const e=XM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Yb(e){if(!Ys||!Ao||KM())return;const t=XM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Ys.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Ys.offsetWidth):Ys.style.transition="none",Ys.style.top=`${r.top}px`)}function Xb(e){if(!gt||!Ao||KM())return;const t=XM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(gt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gt.offsetWidth):gt.style.transition="none",gt.style.top=`${o.top}px`,Of())}function D6(){Yb(!1),Xb(!1)}function B6(e){return e.filter(t=>t==="plein").length}function R6(e,t){ie(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function xse(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function vse(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Mse={diamonds(e){if(!Jn)return;const t=Jn;if(t.classList.contains("dia")){const n=B6(xse(t));R6(t,e),B6(e)>n&&vse(t),Of();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),R6(t,e),t.style.opacity="1",Of()},170)},entame(e){lt.entamer(e)},time(e){const t=Ys?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&lt.acquire(),Ose()}};function wse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Ase(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Cse(){const e=jt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),jt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Lc}ms ${s}`,`top ${Lc}ms ${s}`,`font-size ${Lc}ms ${s}`,`letter-spacing ${Lc}ms ${s}`,`text-indent ${Lc}ms ${s}`,`font-weight ${Lc}ms ${s}`].join(", "),r.style.left=`${Ase(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function kse(){const e=D("tawLives");e&&eo(".heart",e).forEach((t,n)=>{const o=90+n*fse;t.style.transition=[`transform ${T6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${T6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Lse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=VM+20+zm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Ese(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Hb>0?Hb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${zs}ms ease`,f.style.backgroundColor=NT;n.style.transition=`background-color ${zs}ms ease, width ${zs}ms ${r}`,n.style.backgroundColor=QT,n.style.width=WM,o.style.transition=[`background-color ${zs*.6}ms ease`,`width ${zs}ms ${r}`,`margin-left ${zs}ms ${r}`].join(", "),o.style.backgroundColor=jT,o.style.width=Fp,o.style.marginLeft=`calc(100% - ${Fp})`}function Sse(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Pse(){const e=D("tawLives");if(e)for(const t of eo(".heart",e))t.style.transition=[`transform ${Vb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Vb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Tse(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${zm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Dse(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${zs}ms ease`,t.style.opacity="1")}}function nu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of eo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(tu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of eo(".zmorph-title"))o.remove()}let Kb=null;function zT(e="taw"){Uf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Kb=o}function Uf(){Kb?.remove(),Kb=null}let Zb=null;function Bse(e,t,n){if(ZM(),!e||!t||!(t.width>0))return;const o=Rse(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Zb=o,n?lse(o):vS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${dse}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Rse(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of eo("[id]",t))n.removeAttribute("id");for(const n of eo("button",t))n.remove();return t.className="zover",EI(t),t}function ZM(){Zb?.remove(),Zb=null}function Fse(){Vm(),Jm(),Uf(),ZM(),nu(),document.body.classList.remove("zdefi")}let el=null;const $se="(orientation: landscape) and (max-height: 500px)";function Ise(e){const t=ac.get(e);if(!t)return;if(e3(),gt){yse();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;el=document.createElement("div"),el.className="zscore-slot",n.insertAdjacentElement("afterend",el);const o=el,r=lt.origine();window.matchMedia($se).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>lt.toEl(o))}function e3(){YM(),el?.remove(),el=null}function qse(e){if(Jb.has(e.key))return;const t=D(e.againButtonId);Jb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function VT(e){const t=ac.get(e),n=Jb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function _se(e,t=1){const n=ac.get(e),o=GT;if(!n||!o)return;Ao=n.key,qse(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),n3()},r.style.display="none"),Ii("defi"),H.begin(n.key,t),xt.ramasser(n.key,t),H.setPresenter(Mse),document.body.classList.add("zdefi"),JM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),ese(n);const l=D(n.section);l&&!Wb()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Ise(n.key),requestAnimationFrame(()=>{Yb(!0),Xb(!0)}),setTimeout(()=>{Yb(!1),Xb(!1)},430)};if(Wb()){i();return}Nf(!0),setTimeout(()=>Nf(!1),eg+480),pse(),zT(),AV(),wse();const a=Cse();kse(),n.key==="parfait"?Tse():Lse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{mse(),s&&(s.style.transition=`opacity ${OT}ms ease`,s.style.opacity="0")},UT),setTimeout(Uf,eg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(nu,320)):setTimeout(nu,120)},eg)}let N0=0;function t3(){N0&&window.clearTimeout(N0),N0=0}function Ose(){t3(),N0=window.setTimeout(()=>{N0=0,n3()},CI)}function Nf(e){document.body.classList.toggle("zbascule",e)}let $p=!1,ex=[];function Use(){for(const e of ex)clearTimeout(e);ex=[],$p=!1}function n3(){if(t3(),!Ao||$p)return;const e=Ao,t=ac.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;zM(),t?.stop(),VT(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(xt.clore(i&&r===0),H.setPresenter(null),JM(),Wb()||!tu){Uf(),F6(e,i,0,r,s),Vm(),Jm(),nu();return}$p=!0,Nf(!0),zT(t?.section),Bse(n,o,i),F6(e,i,ju,r,s),nu(),bse(),ex=[window.setTimeout(()=>{e==="parfait"?Dse():Ese()},ju-zs),window.setTimeout(Pse,ju-Vb),window.setTimeout(()=>Nse(),ju),window.setTimeout(Uf,ju+380)]}function F6(e,t,n,o=0,r=t){const s=ac.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-CS):0;a>0?window.setTimeout(()=>lt.evaporate(),a):lt.evaporate()}e3(),Ao=null,jt.resumeFromInjection(t,n,o,r)}function Nse(){$p=!1,Nf(!1),Vm(),ZM(),nu()}function Qse(){Use(),Jz(),zb(),jt.arreterSpectateur(),t3(),Nf(!1),zM(),Fse(),lt.kill(),e3(),Ao&&(VT(Ao),Ao=null),H.end(),xt.clore(!1),H.setPresenter(null),JM()}let $6=!1;function jse(){$6||($6=!0,jU(),window.addEventListener("resize",D6),window.addEventListener("scroll",D6,{passive:!0}),rr(e=>e.key!=="Enter"||!Ao||!KM()?!1:(e.preventDefault(),e.stopPropagation(),n3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Wm=[eK,pK,KK,fZ,KZ,jne,yne],o3=["home","taw",...Wm.map(e=>e.section)],JT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Gse(){for(const e of o3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Hm(){zse();for(const e of Wm)e.stop();H.injecting?jt.suspend():(jt.stop(),lt.kill())}function WT(e){Gse(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=JT[e]??"Déclic"}function Hh(){Qse(),Hm(),WT("home"),Jre()}let Q0=0;function zse(){Q0&&window.clearTimeout(Q0),Q0=0,Xo("main").classList.remove("cede")}function Vse(){if(Q0)return;const e=Xo("main");if(H.injecting||document.body.classList.contains("zbascule"))return Hh();e.classList.remove("monte"),e.classList.add("cede");const t=ox(e);if(!(t>1))return Hh();Q0=window.setTimeout(()=>{Hh(),e.classList.add("monte")},t)}function Jse(e){Hm();for(const t of o3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),jt.preparer({garderTenue:e})}function Wse(e){Hm();for(const t of o3)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),jt.apercu(e)}function Hse(){jt.stop(),C("taw").classList.remove("show")}function Yse(){C("home").style.display="none",document.title=JT.taw??"Déclic"}function Xse(e){const t=Wm.find(n=>n.key===e);t&&(Hm(),WT(t.section),t.begin())}function Kse(){Wre({ouvrirVol:Jse,ouvrirApercu:Wse,fermerApercu:Hse,fermerAccueil:Yse}),hse(Wm,Xse);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Vse);const e=Xo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let jr=null,ng=null;function Zse(e){if(!nG()||KO())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();j.origine.x=n.left+t.clientLeft-o.left,j.origine.y=n.top+t.clientTop-o.top}function eie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function tie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const HT=30,nie=3;let I6=HT,q6="",_6=null;function oie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=nie)}function rie(e){if(++I6<HT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...oG(),n,t.width,t.height];if(!oie(_6,o)||VR())return;I6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=tie(t.height,n,i);r=eie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(_6=o,r!==q6&&(q6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function og(){if(jr){Zse(jr.ctx.canvas);const e=J6(),t=e?performance.now():0;lG(jr.ctx,jr.width,jr.height),e?.("lavis",performance.now()-t),ZO(),rie(jr.ctx)}qI()}function sie(){if(ng)return;const e=C("lavisFond");jr=rx(e,(t,n)=>{j.largeur=t,j.hauteur=n,og()}),j.largeur=jr.width,j.hauteur=jr.height,by(),document.addEventListener("visibilitychange",()=>{document.hidden||by()}),ng=_i({step:Gj,draw:og}),ng.start(),og()}const iie=8,aie=90;function cie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=iie&&n<=aie?n:0}function lie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function O6(e=lie()){document.documentElement.classList.toggle("ampute",cie(e)>0)}let U6=!1;function uie(){U6||(U6=!0,O6(),window.addEventListener("resize",()=>O6()))}function fie(){tD(),jt.install(),XX(),fK(),HK(),cZ(),HZ(),gne(),Une(),WC({onLaunch:_se}),jt.features.relics=!0,jse(),Hne(),sie(),uie(),Kse(),joe(Bp),Hh(),document.documentElement.classList.add("pret"),HP().catch(()=>{})}fie();tx(()=>import("./essai-CUCufEka.js"),[],import.meta.url).then(e=>e.installEssai());export{r5 as A,AG as B,Ne as C,CG as D,ZF as E,die as F,Ml as G,D1 as H,bx as I,yc as J,Ei as K,tc as L,xx as M,Ny as N,nP as O,hie as P,Cie as Q,Mie as R,to as S,bie as T,ho as V,gie as a,yie as b,YF as c,h1 as d,H as e,wie as f,Eie as g,Aie as h,vie as i,ie as j,xie as k,pie as l,KF as m,bC as n,Wm as o,mie as p,_a as q,kie as r,Lie as s,Bp as t,D as u,EQ as v,u as w,Sie as x,n3 as y,t5 as z};
