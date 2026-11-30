(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const hT="modulepreload",pT=function(e,t){return new URL(e,t).href},GM={},_b=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=pT(f,o),f in GM)return;GM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":hT,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Eu=[];function mT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function gT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function er(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&gT(i.target)?!1:e(i),priority:n};return Eu.push(s),Eu.sort((i,a)=>a.priority-i.priority),()=>{const i=Eu.indexOf(s);i>=0&&Eu.splice(i,1)}}let jM=!1;function yT(){jM||(jM=!0,document.addEventListener("keydown",e=>{for(const t of Eu)if(!(t.section!==null&&!mT(t.section))&&t.handler(e)===!0)return},!0))}function Ei(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function yp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let sl=null,Rh=null;const L0=new Map;function qb(e){sl=e,L0.clear(),Rh=e===null?null:Ei(yp(`${e}:depart`))}function zM(){return sl!==null}function Si(e){if(sl===null)return;const t=L0.get(e)??0;L0.set(e,t+1),Rh=Ei(yp(`${sl}:${e}:${t}`))}function Fh(e){if(sl===null)return Math.random;const t=L0.get(e)??0;return L0.set(e,t+1),Ei(yp(`${sl}:${e}:${t}`))}function Fe(){return Rh?Rh():Math.random()}const y6="zephyr:",b6=new Map;function jl(e){try{return localStorage.getItem(y6+e)}catch{return b6.get(e)??null}}function kf(e,t){try{localStorage.setItem(y6+e,t)}catch{b6.set(e,t)}}function Ju(e){const t=jl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Rm(e,t){const n=Math.max(0,Math.floor(t));return n<=Ju(e)?!1:(kf(`best:${e}`,String(n)),!0)}function x6(e){const t=jl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function bT(){return x6("reussis")}function xT(e){kf("reussis",JSON.stringify(e))}function vT(){return jl("reussis")!==null}function MT(){return x6("bandes")}function wT(e){const t=jl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function AT(e,t){kf(`vus:${e}`,JSON.stringify(t))}function kT(){const e=jl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function CT(e){kf("carnet",JSON.stringify(e))}function LT(){const e=jl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function VM(e){kf("jour",JSON.stringify(e))}const il=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Cf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const ET=.2,It=3;function v6(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const Pi=It;function Va(e,t=Pi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ja(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function ns(e){return e.length>=Pi}function zl(e){return ns(e)&&e.every(t=>t)}const fe={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let cu=null;const O2=new Set;function Fm(e,t=null){if(fe.active)for(const n of O2)n({signal:e,cible:t})}const Ec=new Map;function JM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!il.includes(n)||o-t<1||Ec.set(n,Cf(o-t))}vT()?JM(bT(),0):JM(MT(),1);function WM(){xT(Object.fromEntries(Ec))}let $m=!1;const Y={get active(){return fe.active},get injecting(){return fe.injecting},get level(){return fe.level},meilleur(e){return Ec.get(e)??0},jour(e){$m=e},get duJour(){return $m},get game(){return fe.game},get erreurs(){return fe.erreurs},get ecoule(){return fe.ecoule},get miseGardee(){return fe.outcome!==null&&!fe.ecoule&&fe.erreurs<It},get outcome(){return fe.outcome},begin(e,t=1){fe.active=!0,fe.game=e,fe.outcome=null,fe.level=t,fe.chronoBas=!1,fe.erreurs=0,fe.ecoule=!1},setInjecting(e){fe.injecting=e},report(e){fe.outcome=e,fe.active&&cu?.verdict(e),Fm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&fe.active&&!fe.ecoule&&fe.outcome===null&&(fe.erreurs=Math.min(It,fe.erreurs+Math.max(1,Math.floor(n))),cu?.entame(fe.erreurs)),Fm(e,t)},ecouter(e){return O2.add(e),()=>O2.delete(e)},end(){const e=fe.outcome===!0;return e&&fe.erreurs===0&&fe.game&&!$m&&fe.level>(Ec.get(fe.game)??0)&&(Ec.set(fe.game,fe.level),WM()),fe.active=!1,fe.injecting=!1,fe.outcome=null,fe.game=null,fe.level=1,fe.erreurs=0,fe.ecoule=!1,e},oublierReussis(){Ec.clear(),WM()},setPresenter(e){cu=e},showDiamonds(e){fe.active&&cu?.diamonds(e)},showTime(e){if(!fe.active)return;cu?.time(e),e<=0&&(fe.ecoule=!0);const t=e<=ET;t!==fe.chronoBas&&(fe.chronoBas=t,Fm(t?"chrono-bas":"chrono-repris"))}},M6=["pixele","carte"],ST=5,N2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Q2=()=>Array.from({length:ST},N2),Rr=new Map,Sc=new Map,zi={pixele:[],carte:[]};let Wr=null,Ns={n:0,nuls:0},Ii=null;function jn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function HM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function PT(e){if(!Array.isArray(e))return N2();const t=jn(e[0]);if(t===0)return N2();const n=jn(e[2]),o=n>0?HM(e[3]):0;return{joues:t,gagnes:Math.min(t,jn(e[1])),n,somme:o,meilleur:n>0?Math.min(HM(e[4]),o/n):0}}function TT(){const e=kT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!il.includes(i)||!Array.isArray(a))continue;const c=jn(a[0]);c!==0&&Rr.set(i,{ramassees:c,gagnees:Math.min(c,jn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!il.includes(i)||!Array.isArray(a))continue;const c=Q2().map((l,f)=>PT(a[f]));c.some(l=>l.joues>0)&&Sc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Wr={duree:jn(o[0]),score:jn(o[1]),distance:jn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=jn(r[0]);Ns={n:i,nuls:Math.min(i,jn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of M6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");zi[i]=[...new Set(c)].slice(-600)}}TT();function tc(){CT({reliques:Object.fromEntries([...Rr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Sc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Wr?{vol:[Wr.duree,Wr.score,Wr.distance]}:{},...Ns.n>0?{vols:[Ns.n,Ns.nuls]}:{},reconnus:zi})}const bt={ramasser(e,t=1){const n=Rr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Rr.set(e,n);let o=null;if(!Y.duJour){const r=Sc.get(e)??Q2();Sc.set(e,r),o=r[Cf(t)-1]??null,o&&o.joues++}Ii={jeu:e,cumul:o},tc()},clore(e){const t=Ii;if(Ii=null,!t||!e)return;const n=Rr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),tc()},mesurer(e,t){const n=Ii?.jeu===e?Ii.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,tc())},reconnaitre(e,t){Ii?.jeu!==e||zi[e].includes(t)||(zi[e]=[...zi[e],t].slice(-600),tc())},compte(e){return Rr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Sc.get(e)??Q2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Rr.get(e)?.ramassees??0)>0},noterVol(e){Wr={duree:jn(e.duree),score:jn(e.score),distance:jn(e.distance)},Ns.n++,Wr.score===0&&Ns.nuls++,tc()},get vols(){return{...Ns}},get dernierVol(){return Wr},get ramassees(){let e=0;for(const t of Rr.values())e+=t.ramassees;return e},reconnus(e){return zi[e]},oublier(){Rr.clear(),Sc.clear(),Wr=null,Ns={n:0,nuls:0};for(const e of M6)zi[e]=[];Ii=null,tc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Wo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function vo(e,t=document){return Array.from(t.querySelectorAll(e))}function Ca(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Ub(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ne(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function YM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function DT(e){return yp(`zephyr:${e}`)}function XM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Im(e){const t=LT();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:XM(t.meilleur),essais:XM(t.essais)}}let Dr=null;const ni={get actif(){return Dr!==null},armer(e=new Date){Dr=YM(e)},quitter(){Dr=null},commencer(){if(Dr===null)return null;const e=Im(Dr);return VM({...e,essais:e.essais+1}),DT(Dr)},finir(e){if(Dr===null)return!1;const t=Im(Dr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(VM({...t,meilleur:n}),!0)},resultat(e=new Date){return Im(Dr??YM(e))}},BT=.5;function RT(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*BT));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function FT(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function $h(e,t,n,o=Fe){const r=wT(e),s=RT(t,n,zM()?KM(e):r,o);return zM()&&KM(e).push(n(s)),AT(e,FT(r,n(s))),s}const G2=new Map;function KM(e){let t=G2.get(e);return t||G2.set(e,t=[]),t}function $T(){G2.clear()}const IT=520,_T=460;function Ob(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||IT,d=e.clientHeight||_T,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let w6=null;function _re(e){w6=e}function A6(){return w6}const tr=60,Pc=1e3/tr,ZM=5,qT=600,e3=.01,UT=1e-6;function OT(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function NT(e){const t=OT(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Pc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<e3*i)return Pc/i;const a=r/Pc,c=Math.round(a);return c>=2&&Math.abs(a-c)<e3*c?Pc*c:r}function Ti(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=qT;)s-=r.shift();const h=NT(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Pc+UT);g>ZM?(g=ZM,o=0):o=Math.max(0,o-g*Pc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function QT(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const j2=new Set;let t3=!1;function n3(){for(const e of j2)e()}function Nb(e){return j2.add(e),GT(),()=>j2.delete(e)}function GT(){t3||(t3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&n3()}),window.addEventListener("blur",n3))}const Pe=7,Pt=4,ge=36,sn=0,oi=3,k6=.7,E0={largeur:655,hauteur:323,min:.85,max:1.5},ea={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Qb={reaction:12,allure:.8},z2={garde:40},Ze={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Ih={attente:300,descente:800,lecture:700},nt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},C6=58,Gb=460,an={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},o3={pas:30,devant:40},r3=.35,jT=1.6,zT=6,Yd=70,VT=55,JT=1.4,yd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},L6=6,yn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},te={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Wt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},_i={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},V2=5,WT=1500,HT=2400,YT=1e3,XT=1300,KT=1.2,ZT=.82,eD=1200,E6=1200,tD=60,nD=60,oD=8,rD=80,un={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},S6=26,_h=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],P6={devant:.55,teinte:.87},Ve={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ft={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},T6="500",sD=46,iD=.78,D6="0.022em",H="#16160F",Oe="#FBFBF9",B6="#0F6435",bp="#962F11",aD="#006467",La="#9468BF",yi="#12649A",Vl="#008A8E",al="#44A766",Ea="#BB8D0C",xp=1.9,Pr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},gr={...Pr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Jl="#AF484D",ri={large:.9,encre:.25,opacite:.6},vp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},s3=14.4,cD=240,lD=2700,J2={jusqua:25,ecart:.15,voisins:2},uD=25,on={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},lr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},qh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Yn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Qs={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Se={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},_m={bouffees:3,ecart:6},He={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},qt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},jb=22,Jn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},xt="#9A9A90",zb=360,Wu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},fD=1800,dD=2700,Nt={dur:zb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},Ye={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},rt={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Kn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},hD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},pD={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},At={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},vn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Dt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},gn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Xr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},pe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},X={montee:30,effondrement:2.5,entree:1.5,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:.15,marge:.05,eteint:1.2},x:.62,y:.33},ut={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:1,tourDuree:2.6},R6={a:360,garde:40},i3={debut:1.85,echelon:.8,fondu:.3},be={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:i3,cadre:{debut:i3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},ta={fil:.3,filLargeur:1.2,anneau:.6,anneauPart:.08,anneauLargeur:12,lumiere:[252,250,242],pluie:[2,14]},de={depart:[.12,.22,.32,.42],fenetre:.54,pas:[3,4.2,5.8,8],densite:1,bouge:.6,proche:.9,hasardAllure:60,vu:12,part:[.4,.6,.8,1],etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15,avant:{part:.1,des:.02,densite:2.5,envol:.5}},mD={irregulier:.45,lent:.7,retardDesMontagnes:.35},dn={de:.02,pas:6,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},_t={voyage:3.2,tourne:1.1,desordre:.75,aplati:.55,flotte:22,bouchee:.35,pouls:.012,poulsMax:1.2,aireBouchee:300,aireDuBandeau:80,echoAire:25},nc={duree:.55,loin:9,ecart:1.2,tourne:2.5,petit:.35,grandit:.6},ze={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,iterations:3,libres:2.4,part:.82,tous:4.2,tire:[180,700],tireEn:6,ondule:40,pesanteur:90,amorti:.985,mange:.85,mangeMin:4,mince:.9,minceEn:2,vide:2},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},qe={obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:.2,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Ar={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Ge={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,de:.3,puissance:2.5,reforme:Ar.reforme*Ar.duree,course:.7,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},G={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,eclaire:.16,verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},zt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ombre:.35,ecrase:.04,cahots:.025,tremble:.05},yr={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},ao={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},ve={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},Kt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6"};function Mp(e,t=Fe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Jt(e){return Mp(e.slice())}function gD(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Fe()*e.length|0]}function Lo(e,t){return e+(Fe()*(t-e+1)|0)}function Zn(e,t){return e+Fe()*(t-e)}const yD=Math.PI*2,F6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Uh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function $6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function I6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return $6();const o=Uh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function _6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function bD(e){const t=Uh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Uh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=F6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function q6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Vb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=F6(r,s);return[i[0]/G.boule,i[1]/G.boule,i[2]/G.boule]}function a3(e,t,n,o=0){_6(I6(t,n),e,e),o%60===0&&bD(e)}function xD(e,t,n){const o=new Float64Array(9);return _6(I6(t,-n),e,o),o}function c3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const qm=(()=>{const e=zt.couture.forme,t=1-e,n=[];for(let o=0;o<zt.points;o++){const r=o/zt.points*yD;n.push(Uh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function vD(e){return e<.25?0:e<.55?1:2}function MD(e,t){const n=[[],[],[]],o=qm.length;let r=c3(e,qm[o-1]);for(let s=0;s<o;s++){const i=c3(e,qm[s]);i[2]>0&&r[2]>0&&n[vD(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const l3=3,u3=10;function _r(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const wD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],AD=(e,t)=>(e%t+t)%t;function kD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[AD(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&wD.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,x=M=>f+(h-f)*M;for(let M=0;M<l3;M++){const b=(M+.25+.5*_r(e,c,g,M))/l3,w=.06+.05*_r(e,c,g,M+7),A=.12+.2*_r(e,c,g,M+3),k=y(b)+(c+.5-y(b))*A*2,E=x(b)+(.5-x(b))*A*2;s.push(y(b-w),x(b-w),k,E,y(b+w),x(b+w))}for(let M=0;M<u3;M++){const b=(M+_r(e,c,g+30,M))/u3,w=y(b),A=x(b),k=c+.5-w,E=.5-A,L=Math.hypot(k,E)||1,T=(_r(e,c,g+40,M)-.5)*1.1,P=Math.cos(T),S=Math.sin(T),R=(k*P-E*S)/L,F=(k*S+E*P)/L,$=.06+.12*_r(e,c,g+50,M);i.push(w,A,w+R*$,A+F*$);for(const I of[.4,.7]){const B=w+R*$*I,q=A+F*$*I;for(const _ of[-.7,.7]){const O=Math.cos(_),U=Math.sin(_);i.push(B,q,B+(R*O-F*U)*$*.35,q+(R*U+F*O)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Jb=Math.PI/2,Wb=Math.PI/4,U6=e=>yr.douceur*Math.abs(e)/Jb;function CD(e){return e.k==="g"?U6(e.a):e.a>0?ao.bosseLong:ao.plongeLong}function O6(e){return(e.a>0?ao.bosse+ao.fond:-8)*Math.PI/180}const bd=12;function N6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=U6(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=ve.relief,i=(t?s.long:CD(r))/bd,a=t?Math.sign(r.a)*s.angle*Math.PI/180:O6(r);for(let c=0;c<bd;c++){const l=a*(Math.sin(Math.PI*(c+1)/bd)-Math.sin(Math.PI*c/bd));n.push({len:i,dth:0,dps:l/i})}}}return n}function LD(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of N6(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Hb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return LD(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function Q6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const ED=()=>[Wb,Jb];function G6(e){const t=ED();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function j6(e){const t={k:"p",a:e()<ao.bosses?1:-1};return t.a=O6(t),t}const z6=e=>e()<yr.pentes?j6(e):G6(e);function SD(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function PD(e){const t=yr.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(z6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=j6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=G6(e));for(let r=0;r<=t;r++)n.d.push(yr.droit*(.6+.8*e()));if(!Q6(Hb(n,.5,!0)))return n}return SD(n),n}const W2=e=>e.k==="g"?`g${Math.round(e.a/Wb)}`:e.a>0?"m":"d";function f3(e){return e.v.map(W2).join(",")}const lu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Xd=(e,t)=>e[Math.floor(t()*e.length)];function Um(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function d3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const h3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function TD(e,t,n){switch(e){case"miroir":{const o=lu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>W2(t.v[s])!==W2(t.v[s+1]));if(!o.length)return null;const r=Xd(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Um(t,Math.floor(n()*t.v.length)),t);case"plus":return d3(t,Math.floor(n()*(t.v.length+1)),z6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=lu(t,"g");if(!o.length)return null;const r=t.v[Xd(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Wb:Jb),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=lu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=lu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Um(t,r);return t}case"deplacee":{const o=lu(t,"p");if(!o.length||t.v.length<2)return null;const r=Xd(o,n),s=t.v[r];Um(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return d3(t,i,s),t}}}const DD=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function BD(e,t){const n=new Set([f3(e)]),o=[],r=Mp([...h3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Xd(h3,t),a=TD(i,DD(e),t);if(!a)continue;const c=f3(a);n.has(c)||Q6(Hb(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const xd=.05;function RD(e){const t=N6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/xd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*xd<=a+f;i++){const p=Math.max(0,i*xd-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:xd,longueur:n}}function V6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function H2(e,t){return V6(e.caps,e.ds,t)}function Oh(e,t){return V6(e.pentes,e.ds,t)}const J6=Math.PI/180,Om=.05;function FD(e,t){return Oh(e,t)-ao.fond*J6}function $D(e,t){const n=G.vitesse,o=ao.allureFond*n,r=ao.gravite*Math.sin(ao.fond*J6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ao.plancher*n,a=ao.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function ID(e,t,n){const o=t-G.profondeur,r=Math.max(2,Math.ceil(o/Om)+2),s=new Float64Array(r);let i=0,a=G.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+$D(a,FD(e,f+G.profondeur-G.entree))*n);for(;c+1<r&&(c+1)*Om<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:Om,pas:l}}function wp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const z=1/60,Nh=Math.PI*2,S0=(e,t)=>(e%t+t)%t,Lf=(e,t,n)=>Math.max(t,Math.min(n,e));function _D(e=G.vitesse){const t=e/G.longueur;return G.rotation*G.cases/t*G.marge}function W6(e,t=!1,n=0){const o=PD(e),r=BD(o,e).map(d=>d.chemin),s=Mp([o,...r],e),i=RD(o),a=G.entree+i.longueur,c=ID(i,a,z);let l=G.sansTrou;for(let d=Math.round(n/z);d>0;d--)l+=wp(c,l-G.sansTrou)*z;const f={avance:0,vitesse:G.vitesse,tour:0,vitesseTour:0,roulis:0,balle:$6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:l,elan:null};return f.sure=f.sureCible=Math.floor(H6(f)),Yb(f),f}function ua(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function oc(e,t,n){const o=ua(e,t);return!!o&&o.trous[S0(Math.floor(n),G.cases)]===1}function H6(e){return S0(-Math.PI/2+e.roulis-e.tour,Nh)/(Nh/G.cases)}function Y6(e){return(e.avance+G.profondeur)/G.longueur}function X6(e){return e.avance+G.profondeur-G.entree}function qD(e,t){const n=G.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=Lf(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function UD(e,t){const n=G.cases,o=new Uint8Array(n),r=t*G.longueur;if(r<Math.max(G.entree,e.sansTrou)||r>e.fin-yr.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=_D(wp(e.allure,r-G.profondeur));e.motifs.length||qD(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=Lf(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let l=0;l<n;l++)e.alea()<i.motif.p&&(o[l]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const l=Math.floor(n/2),f=S0(c-a+l,n)-l;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[S0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function K6(e,t){const n=ua(e,t);n&&(n.givre=kD(t,n.trous,ua(e,t-1)?.trous??null,ua(e,t+1)?.trous??null))}function Yb(e){const t=G.longueur;for(;e.suivante*t<e.avance+G.loin+t;)e.rangees.push(UD(e,e.suivante)),e.suivante++,K6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+G.proche;)e.rangees.shift(),e.base++}function Z6(e,t){t>e.avance&&(e.avance=t,Yb(e))}function OD(e,t=G.roulis){return Math.max(-.5,Math.min(G.roulisMax,e*t))}const _o=1-G.boule,ND=Math.round(Ar.duree/z),QD=e=>{const t=Lf(e,0,1);return t*t*(3-2*t)};function GD(e,t){const n=-Math.PI/2+t*z;e.elan={x:_o*Math.cos(n),y:_o*Math.sin(n),vx:t*_o*Math.sin(n),vy:-t*_o*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Y2(e){const t=Ar,n=QD((e.pas*z-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-_o-e.y)*n}}function jD(e,t){const n=Ar;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<_o)return;const r=e.x/o,s=e.y/o;e.x=r*_o,e.y=s*_o;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const e8=.03;function zD(e,t){const n=Y2(t),o=Math.max(1,Math.round(z/Ar.pas));for(let i=0;i<o;i++)jD(t,z/o);t.pas++;const r=Y2(t),s=Math.hypot(r.x,r.y);if(e.roulis=S0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Nh)-Math.PI,s>_o-e8){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/z;t.w=Vb(e.vitesse,-i,e.roulis)}t.pas>=ND&&(e.elan=null,e.roulis=0)}function t8(e){if(!e.elan)return _o;const t=Y2(e.elan);return Math.hypot(t.x,t.y)}function VD(e){return Lf(1-(_o-t8(e))/(4*e8),0,1)}function JD(e){return e.elan?e.elan.w:Vb(e.vitesse,e.vitesseTour,e.roulis)}const p3=Math.ceil(G.grace*G.vitesse*ao.plafond*z/G.longueur)+2;function WD(e,t){for(let n=t-1;n<=t+p3;n++)ua(e,n)?.trous.fill(0);for(let n=t-2;n<=t+p3+1;n++)K6(e,n)}function HD(e,t){const n=Lf(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=wp(e.allure,e.avance),e.avance+=e.vitesse*z,Yb(e),e.avance+G.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*G.rotation*Nh,s=1-Math.exp(-z/G.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*z,o?(a3(e.balle,o.w,z,e.age),zD(e,o)):(e.roulis+=(OD(e.vitesseTour)-e.roulis)*(1-Math.exp(-z/.15)),a3(e.balle,Vb(e.vitesse,e.vitesseTour,e.roulis),z,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=Y6(e),a=Math.floor(i),c=i-a,l=H6(e),f=Math.floor(l),d=l-f;let h=0;for(let g=1;g<=G.peur;g++)if(oc(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-z/.12)),e.elan)return;if(e.chute>=0){++e.chute>=G.chute&&(WD(e,a),e.chute=-1,e.grace=G.grace);return}if(e.grace>0||!oc(e,a,f))return;const p=G.tolerance;d<p&&!oc(e,a,f-1)||d>1-p&&!oc(e,a,f+1)||c<p&&!oc(e,a-1,f)||c>1-p&&!oc(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=G.eclair,e.grace=G.graceImmortel):e.chute=0)}function Xb(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Qh(ze.fils.bleue),rouge:Qh(ze.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1}}}function Qh(e){return Math.round(e*X.montee/z)}const X2=Qh(1)-1;function n8(e){return Math.min(X2,Qh(e))}function YD(e){const t=ze.eclats,n=[];for(let o=0;o<t.n;o++)n.push(n8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function XD(e,t,n,o,r){const s=ze.bandeau,i=[],a=c=>{i.push({c,t:n8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function o8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const KD=["tn","dl","sv"];function Kb(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"}function Gh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-R6.garde*tr}function Zb(e){return Kb(e)||Gh(e)}function ZD(e,t){const n=KD.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function eB(e,t=!1){const[n,o]=t?[yd.premierMin,yd.premierMax]:[yd.ecartMin,yd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Ef(e,t,n=Fe){Si("evenement");const o=ZD(t,n),r=eB(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Sf="(hover: none) and (pointer: coarse)";let Nm=null;function Wl(){return Nm===null&&(Nm=typeof matchMedia=="function"&&matchMedia(Sf).matches),Nm}function K2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(E0.max,Math.max(E0.min,n)):1}function r8(e){return Wl()?k6*K2(e,E0.largeur):1}function tB(e,t){return Wl()?k6*K2(e,E0.largeur)*K2(t,E0.hauteur):1}function nB(){return Wl()?XT:YT}function oB(e){return Wl()?1+2*e/oi:1}const uo=3,ex=4,u=s8();function s8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:uo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:eD,motesRejetees:[],ondes:[],braise:null,braiseTimer:WT,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:R6.a*tr,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:Xb(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Ef(e,null),e}function Ap(){u.birdX=u.width/3,u.birdY=u.height*.5}function rB(){const{width:e,height:t}=u;Object.assign(u,s8()),u.width=e,u.height=t,Ap(),u.currentSpeed=u.targetSpeed=2.4*r8(e)}function j(e,t,n){return e<t?t:e>n?n:e}function jh(e,t,n,o,r,s,i){const a=j(e,o,o+s),c=j(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Z2(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function tx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function nx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function i8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function fa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function ms(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,sn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-sn]}),s}function Pf(e,t){return ms(e,t).map(n=>n.rect)}function a8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const c8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function P0(){return u.flightFrames/tr}function l8(e){return u.flightFrames>=c8[e]*tr}const zh={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},qre=Math.max(...Object.values(c8),...zh.paliers.map(e=>e.a+zh.montee))*tr;function sB(e){let t=1;for(const n of zh.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/zh.montee);t+=(n.vitesse-t)*o}return t}const Ao=e=>e*Math.PI/180,eg=[[Ao(-60),0,Ao(60)],[0,Ao(120),Ao(240)],[Ao(90),Ao(180),Ao(270)],[0,Ao(75),Ao(165)],[0,Ao(100),Ao(195)]],iB=Math.PI*(3-Math.sqrt(5)),aB=7,m3=4;function Vh(e){const t=u.fuseTurn++,n=eg[t%eg.length],o=t%aB*iB,r=l8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%m3===m3-1}}function tg(e){return e.dirs??eg[0]}function cB(e,t){const n=t-e;return Math.abs(n)<Wu.seuil?t:e+n*(n<0?Wu.entree:Wu.sortie)}function g3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const lB=1.4;function uB(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-lB*Math.max(-1,Math.min(1,n)),ouv:Math.min(g3(e%197),g3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function fB(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const kp=.4;function y3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function dB(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(V2-2));return Qs.premier+(Qs.plafond-Qs.premier)*t}function b3(e,t,n){const o=dB(n),r=o>=e?Qs.montee:Qs.retour;return(e+(o-e)*(r<=0?1:y3(t/r)))*(1-y3((t-Qs.tenue)/Qs.effacement))}function hB(){return u.mult!==u.traineeMult?(u.traineeDe=b3(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,b3(u.traineeDe,u.traineeAge,u.traineeMult)}const u8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),pB=u8(xt),mB=u8(La);function gB(e){return e<=0?xt:`rgb(${f8(e).join(",")})`}function f8(e){const t=Math.max(0,Math.min(1,e));return pB.map((n,o)=>Math.round(n+((mB[o]??n)-n)*t))}function d8(e,t){return`rgba(${f8(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function h8(e,t){return e*(1+(Qs.encre/kp-1)*Math.max(0,Math.min(1,t)))}function yB(e=0){return[-11,.75*e]}const bB={haut:[-3,-10],bas:[-3,10]};function Cp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function xB(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Tf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Oe,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Oe,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function vB(e){e.strokeStyle=Oe,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const p8=800,MB=1.3,wB=8,AB=46,m8=54,g8=36;function x3(e){const t=j(e,0,1);return t*t*(3-2*t)}function Qm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ae(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function kB(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ee.dur-u.bouT-ee.ondeImplo,t=x3(e/ee.vitIn),n=x3((u.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function ox(e,t){u.bouChocs.push({an:e,t:0,f:j(t,0,1)}),u.bouChocs.length>wB&&u.bouChocs.shift()}function CB(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Qm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Qm(e,i+l),h=Qm(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function Hu(e,t,n,o,r,s,i){u.bouParts.length>=p8||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function T0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);Hu("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;Hu("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;Hu("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function v3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;Hu("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function LB(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);Hu("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function y8(){return ee.dur-u.bouT}function b8(){const e=y8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return j(.5+.5*t,0,1)}function rx(){const e=y8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*j(.5+.5*t,0,1)}function EB(){if(u.bouOnde>=0&&u.bouOnde<ee.ondeImplo)return;const e=b8(),t=j((u.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*MB*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=rx(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=p8)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function SB(){const e=u.currentSpeed*u.slowMul,t=rx();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function sx(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:m8})}}function PB(){return u.bouTroph.filter(e=>!e.lache)}function ix(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=m8}}function TB(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function DB(){const e=kB();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(LB(),EB()),SB(),TB();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<AB);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ee.ondeImplo+ee.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>g8&&(u.bouPop=-1)}function BB(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const RB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],cl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function si(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const ax=e=>Math.max(0,Math.min(1,e)),Jh=(e,t)=>(e%t+t)%t,Wh=[228,233,246],FB=[174,185,224],$B=[185,166,204],os=375,IB=[.05,.15],ng={retard:30,duree:300},Sa={alea:Ei(Dt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function _B(e){return si((e-.3)/.6)}function Df(){return Sa.presence*Dt.charge}function qB(e,t){return e<0?0:e<t.monte?si((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Kd(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*qB(e.age-o.d,o));return n}function Lp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function M3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Lp(e)}function UB(e,t){const n=os*.27,o=os*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const x=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(x)*M,p+=Math.cos(x)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const b=e()<.5?-1:1,w=(l?25:45)+e()*(l?40:110);s(h,p,m+b*(.45+e()*.6),l+1,w,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function OB(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:os*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=UB(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Dt.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Lp(s)}function NB(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:os*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Lp(o)}function QB(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Dt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Lp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:os*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function GB(e,t,n,o=!1){const r=Sa;r.presence=_B(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<ng.retard+ng.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ae(),c=i(),l=i(),f=i();if(!o&&c<Dt.lointains/3600*s){const d=NB(i,t,n);r.eclairs.push(a?M3(d):d)}if(!o&&r.calme>Dt.ecart&&l<Dt.eclairs/3600*s*s*1.6){const d=OB(i,t,f<Dt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(M3(d));else{r.eclairs.push(d);const h=Math.round(Dt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(QB(i,d,t))}}}function jB(){let e=0;for(const t of Sa.traits){const n=(t-ng.retard)/60;n>0&&(e+=.6*si(n/.8)*(1-si((n-1.5)/3.5)))}return Dt.pluie*(.8*Sa.presence+Math.min(1,e))}function zB(){return Sa.eclairs.length>0}function VB(e,t){const n=[];if(e<=0)return n;for(const o of Sa.eclairs){const r=Kd(o)*Dt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*si(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function JB(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const cx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function WB(e){return 1-cx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Tc=3;function HB(e,t,n){const o=Ei(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(os/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=ax(d-p),y=m*m*(3-2*m),x=g*g*(3-2*g),M=Jh(h,r),b=Jh(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*x}}function Gm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([HB(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return ax((l/i-.5)*2.4+.5)}}function YB(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=os*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=si(a)*Math.min(1,.45+.75*r),l=1-si((i-o)/120),f=si(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function XB(e){return{corps:Gm(e.graine,e.periode,260,5),detail:Gm(e.graine+7,e.periode,70,4),bord:Gm(e.graine+13,e.periode,340,3)}}let vd=null,w3=!1;function KB(){if(vd||w3)return vd;const e=[];for(const t of cx){const n=Math.ceil(os*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Tc),r=Math.ceil(n/Tc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return w3=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=XB(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=YB(t,f,h*Tc,d*Tc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return vd=e,vd}let rc=null;function x8(e,t){if(rc&&rc.W===e&&rc.H===t)return rc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Tc),a.height=Math.ceil(t/Tc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(rc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},rc)}function v8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function M8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let A3=[];function ZB(e,t,n){const o=cl(n),r=A3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),A8(i,t.width,t.height,n),A3[e]={cle:o,toile:s},s):null}let k3=null,uu=null,Md=0;const eR=.5/255;function og(e,t,n,o,r,s){if(!o.length)return;const i=x8(t,n);if(i){if(k3!==o){k3=o,uu=null,Md=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?$B:FB;Md=Math.min(1,Md+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),x=g*(h?.5:.8);uu=v8(uu,{x0:f-g,y0:y-x,x1:f+g,y1:y+x}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,cl(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}uu&&Md*s>=eR&&M8(e,i.c,t,n,uu,s)}}function tR(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),w8(e,t,n,o,r,s,i,a)}function w8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-Jh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function A8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=cl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function nR(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=KB(),l=x8(t,n);if(!c||!l)return;const f=n/os,d=-(1-Sa.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:x,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=x*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+d*.6,k=y.r*f;h=v8(h,{x0:M-k,y0:A-k,x1:M+k,y1:A+k});const E=p.createRadialGradient(M,A,0,M,A,k);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,A-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),cx.forEach((y,x)=>{const M=c[x],b=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=ZB(x,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-Jh(w,b);E<t;E+=b)e.drawImage(A,E,d,b,M.haut*f);e.restore()}if(!h)return;x>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,w8(g,t,n,M.sombre,b,M.haut*f,w,d),g.globalAlpha=1),tR(l.bx,t,n,M.clair,b,M.haut*f,w,d);const k=l.bx;k.globalCompositeOperation="source-in",k.drawImage(l.a,0,0),A8(k,l.b.width,l.b.height,Wh),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&M8(e,l.d,t,n,h)}function oR(e){const t=Kd(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Kd(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Kd(e,n=>!!n.premier)+3*t),avance:e.age<0?ax((e.age+5)/5):1}}const k8=[[9,.05],[4,.13],[1.5,.9]];function C8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of k8)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,cl(r,0)),d.addColorStop(1,cl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let x=g*m;x<=Math.min(h.length-1,(g+1)*m);x++){const[M,b]=h[x];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let C3=new WeakMap;function L3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=k8[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),C8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function L8(e,t,n,o,r,s,i){const a=Math.min(1,Dt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=oR(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?RB(Wh,r,.25):Wh;if(e.save(),e.translate(f.x-(s-f.defile0)*IB[o],0),e.scale(n,n),d.avance<1||!(l>0)){const x=m.y0+(m.y1-m.y0)*d.avance;C8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,x)}else{const x=l*n,M=`${cl(y)}|${x}|${g}`;let b=C3.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:L3(m,m.brins.filter(A=>A.niveau===0),y,g,x),branches:L3(m,m.brins.filter(A=>A.niveau!==0),y,g,x)},C3.set(f,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,k]of[[b.branches,p],[b.tronc,h]])!A||k<.01||(e.globalAlpha=k,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const E8={actif:!1};function lx(){return E8.actif&&u.lives<=1}const fu=.17,jm=.43,As=.83,Yu=e=>Math.max(0,Math.min(1,e)),mt=e=>{const t=Yu(e);return t*t*(3-2*t)},E3=e=>{const t=Yu(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function rR(e){const t=mt(e/fu),n=Yu((e-fu)/(As-fu)),o=.8*mt((e-fu)/(jm-fu))+.2*mt((e-As)/((1-As)*.7)),r=1-mt((e-As)/((1-As)*.6)),s=Yu((e-jm)/(As-jm)),i=Yu((e-As)/(1-As)),c=-.3*t*(1-E3(n*3))+3*Math.PI*E3(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function ux(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,x)=>[r(m,y),r(g,x)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function sR(e,t,n,o,r,s){if(r<=0||r>=1||ae())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*mt(r);e.save(),e.strokeStyle=xt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const Q=lr,Eo=26,Vt=Eo,Hr=Q.detache+Q.elan,Dc=Q.hisse+Q.coups*Q.coup,bi=Dc+Q.pose,S8=bi+Q.formation,Ho=S8+Q.tient,P8=Ho+Q.retrait,jc=P8,Vi=jc+Q.fane,Gs={mue:bi,mueFin:S8,lache:Ho,retraitFin:P8,vol:Ho+Q.reprise,feuille:Vi,fin:Vi+Q.feuille},iR=(()=>{const e=Array.from({length:Q.coups},(o,r)=>r===0?.55:r===Q.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ye=(e,t)=>e[t];function aR(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function T8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*Q.vaEtVient*n;return{dx:Q.balance*Math.sin(r)*o,dy:Q.chute*Math.pow(n,1.3),rot:Q.incline*Math.cos(r)*o,a:n<.5?1:1-mt((n-.5)/.5),u:n}}const cR=e=>mt((e-bi)/Q.efface);function lR(e){return e<Ho||e>=Gs.vol?0:-3*Math.sin(Math.PI*(e-Ho)/Q.reprise)}function S3(e,t,n,o,r,s){return{t:Q.detache-1,e:s/Q.cadreRef,x0:e,y0:t,large0:n,xBille:j(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Vt),qy:new Float32Array(Vt),qxAvant:new Float32Array(Vt),qyAvant:new Float32Array(Vt),nee:!1,chute:null,glisse:0}}function D8(e,t){const n=Q.queue*e,o=Q.masse*Q.pesanteur*e,r=o/Q.raideur,s=t/2-n-Q.pointe-o/Q.raideurQueue-r;return{L:n,poids:o,bas0:t-Q.tenue*e,haut:s}}function uR(e,t,n,o){const{poids:r,bas0:s,haut:i}=D8(e.e,o),a=r/Q.raideur,c=k=>{const E=iR[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<Q.hisse)return{x:e.xBille,y:s,k:Q.raideur,ecrase:0,effort:0};if(t>=Dc){const k=t>=jc?i+Q.descend*mt((t-jc)/Q.fane):i;return{x:n/3,y:k,k:Q.raideur,ecrase:0,effort:0}}const l=Math.min(Q.coups-1,Math.floor((t-Q.hisse)/Q.coup)),f=(t-Q.hisse-l*Q.coup)/Q.coup,d=c(l),h=c(l+1),p=k=>k>0&&k<Q.coups?Q.cede*e.e:0,m=d.y+p(l),g=Q.creux*e.e,y=h.y-Q.depasse*e.e;let x,M,b,w=0,A=0;if(f<.2)w=mt(f/.2),x=m+g*w,M=d.x,b=Q.raideur*.85;else if(f<.74){const k=(f-.2)/.54;A=Math.sin(Math.PI*k),w=1-mt(k/.3);const E=mt(k);x=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=Q.raideur*1.5}else x=y+(h.y+p(l+1)-y)*mt((f-.74)/.26),M=h.x,b=Q.raideur*.8;return{x:M,y:x-r/b,k:b,ecrase:w,effort:A}}function fR(e,t,n,o){const{L:r,poids:s}=D8(e.e,n),i=t>=Q.accroche&&t<Ho;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-Q.freinCoeur*e.vx,f=o.k*(o.y-e.y)-Q.freinCoeur*e.vy;if(i&&t<bi){const d=e.bx-(e.x-Math.sin(e.rot)*Q.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*Q.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,x=p>r?Math.max(0,Q.raideurQueue*(p-r)+Q.freinQueue*y):0;l+=x*m,f+=x*g,e.tension=x,e.bvx=(e.bvx-x*m/Q.masse*.25)*Q.freinBalance,e.bvy=(e.bvy+(-(x*g)/Q.masse+Q.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function dR(e,t){return e<Q.arret?t*mt((e-Hr)/(Q.arret-Hr)):e<Ho?t-7:Math.max(.01,(t-7)*(1-mt((e-Ho)/Q.retrait)))}function hR(e,t,n,o,r,s){if(t<Q.accroche||t>=Ho)return null;if(t<bi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*mt((t-bi)/Q.formation)]}function pR(e,t,n,o,r,s){if(t<Hr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=Q.queue*e.e,d=dR(t,f)/(Vt-1),h=hR(e,t,n,o,r,s);for(let p=1;p<Vt;p++){const m=(ye(i,p)-ye(c,p))*.985,g=(ye(a,p)-ye(l,p))*.985;c[p]=ye(i,p),l[p]=ye(a,p),i[p]=ye(i,p)+m,a[p]=ye(a,p)+g+.12}if(t>=Q.arret-4&&t<Q.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Vt-7;g<Vt;g++){const y=(g-(Vt-8))/7;i[g]=ye(i,g)+j((p-ye(i,g))*.05,-3,3)*y,a[g]=ye(a,g)+j((m-ye(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Vt-1]=h[0],a[Vt-1]=h[1];else for(let p=1;p<Vt-1;p++)i[p]=ye(i,p)+(ye(i,p-1)+ye(i,p+1)-2*ye(i,p))*.3,a[p]=ye(a,p)+(ye(a,p-1)+ye(a,p+1)-2*ye(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Vt-1;m++){const g=ye(i,m+1)-ye(i,m),y=ye(a,m+1)-ye(a,m),x=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===Vt-1&&h?0:1,w=M+b;if(!w)continue;const A=(x-d)/x/w;i[m]=ye(i,m)+g*A*M,a[m]=ye(a,m)+y*A*M,i[m+1]=ye(i,m+1)-g*A*b,a[m+1]=ye(a,m+1)-y*A*b}if(!(t<Ho))for(let p=1;p<Vt;p++){const m=ye(i,p)-ye(i,p-1),g=ye(a,p)-ye(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ye(i,p-1)+m/y*d,a[p]=ye(a,p-1)+g/y*d)}}function P3(e,t,n){const o=j((t-Hr)/(Q.arret-Hr),0,1),r=n-Q.tenue*e.e;return aR([e.x0,e.y0-6*Q.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function B8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===Q.accroche&&(e.bx=ye(e.qx,Vt-1),e.by=ye(e.qy,Vt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Hr){const g=mt((o-Q.detache)/Q.elan);e.y=e.y0-6*Q.gonfle*g,e.largeur=e.large0*(1+Q.gonfle*g)}else if(o<Q.arret-6){const[g,y]=P3(e,o,n),[x,M]=P3(e,o-1,n);e.vx=g-x,e.vy=y-M,e.x=g,e.y=y,e.vise=j(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+Q.gonfle);e.largeur=b+(Q.largeur-b)*mt((o-Hr)/(Q.arret-Hr))}else if(o<Vi){const g=uR(e,o,t,n);r=g.ecrase,s=g.effort,fR(e,o,n,g),e.largeur=Q.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=T8(o-Vi,Q.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=Q.masse*Q.pesanteur*e.e,c=o>=Q.accroche&&o<Ho,l=c?j((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=mt((o-jc)/Q.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=jc&&o<Vi&&(e.largeur=Q.largeur*(1-.12*f));const d=j((o-Q.hisse)/(Dc-Q.hisse),0,1)*Q.coute;if(o<jc?e.terni=d:o<Vi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=Q.arret-6&&o<Vi){const g=-Math.atan2(ye(e.qx,4)-ye(e.qx,0),Math.max(1,ye(e.qy,4)-ye(e.qy,0)))*.7;e.vise+=(j(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+Q.penche*f;const h=o>=Dc?mt((o-Dc)/(bi-Dc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/Q.largeur;pR(e,o,t,n,e.x-Math.sin(e.rot)*Q.pointe*e.sy*p,e.y+Math.cos(e.rot)*Q.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Hr&&e.y>=Q.largeur*.75&&(e.relais=o)}function mR(e,t,n){return e.t<bi?[e.vuX,e.vuY]:[t/3,n/2+lR(e.t)]}const dt=lr;function rg(e,t,n){return Math.max(t,Math.min(n,e))}function sg(e){const t=rg(e,0,1);return t*t*(3-2*t)}function T3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const gR=dt.dessous-dt.detache-dt.elan;function zm(e,t,n,o){const r=rg((e-dt.elan)/gR,0,1),s=r*r,i=[0,-6*dt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=T3(i,a,c,l,s),[h,p]=T3(i,a,c,l,Math.max(0,s-.03)),m=rg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+dt.gonfle+(o-1-dt.gonfle)*sg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function yR(e,t,n,o){if(e<dt.elan){const m=sg(e/dt.elan),g=1+dt.gonfle*m;return{dx:0,dy:-6*dt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=dt.flanche-dt.detache;if(e<r)return zm(e,t,n,o);const s=zm(r,t,n,o),i=zm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=dt.tombeDernier-dt.detache,l=Math.min(e,c)-r,f=sg(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+dt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=T8(e-c,dt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function bR(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/dt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function xR(e,t){if(ae())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=S3(u.width-30,-20,dt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+dt.sous-c,bas:i.bottom,porte:dt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=S3(a-i.left,c-i.top,s.width,t,u.width,u.height))}let vc=null;function vR(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function R8(e){return e.dernier?yR(e.age,e.cx,e.cy,e.porte):bR(e)}function F8(){const e=u.sauveur,t=e?R8(e):null;if(!e||!t){vc?.remove(),vc=null;return}vc??=vR(),vc.style.height=`${e.bas}px`;const n=vc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function MR(){const e=u.sauveur;e&&(e.age++,R8(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||B8(t,u.width,u.height),t.t>Gs.feuille&&(t.glisse+=qh.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=Gs.fin&&(u.porteur=null)),(vc||u.sauveur)&&F8()}function wR(){u.sauveur=null,u.porteur=null,F8()}const D0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],D3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function AR(e){let t=D3[0]?.parts??{};for(const n of D3)e>=n.a&&(t=n.parts);return t}function kR(e,t){const n=D0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of D0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function B3(e,t){const n=D0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of D0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const Vm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",R3=e=>e==="porte"||e==="serie";function Ep(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function $8(e){return Math.max(0,e-Pt)/2}function CR(e,t){return Math.max(0,e)*oi*Qb.allure+$8(t)}function LR(e,t){return Math.max(0,e-$8(t))/(oi*Qb.allure)}function ER(e){return e==="haut"?"bas":"haut"}function ig(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function SR(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<Ze.apres||n)return!1;u.dernierFendu=!0;const o=Fe()<.5?"haut":"bas",r=t===1?Zn(Ze.distMin,Ze.distMax):Zn(Ze.foncerMin,Ze.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function PR(e,t){if(e.x-t.dist<=u.birdX+Pt+Ze.gardeFonce)return!1;const n=e.x-t.dist-Ze.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function TR(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ze.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=LR(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Pt-c*Ep())}return r}function F3(e,t){return t.sens===-1&&!PR(e,t)&&(t.sens=1,t.dist=Zn(Ze.distMin,Ze.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,TR(e,t)),t.dist>=Ze.reculMin)}function DR(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-ig(t.t/Ze.recul))*t.dist}function $3(e){return e.x>u.birdX+Pt+Ze.garde}function I3(){return!u.injecting&&u.tnPhase==="none"}function BR(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ze.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ze.eclatVie})}}function RR(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=ER(t.cote),t.etat="fini",BR(e,t.cote)}function FR(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?Ze.declicFonce:Ze.declic;if(t.x+o/2>u.width*r)continue;I3()&&$3(t)&&F3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<Ze.presage)continue;I3()&&$3(t)&&F3(t,n)?RR(t,n,e):n.etat="fini"}else{const o=ig(n.t/Ze.recul);n.t=Math.min(Ze.recul,n.t+u.slowMul),t.x+=(ig(n.t/Ze.recul)-o)*n.dist*(n.sens??1),n.t>=Ze.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const ag=["dot","square","diamond","bar"];function I8(e,t){const n=ag[Fe()*ag.length|0];if(n==="bar"){const o=Zn(22,50),r=Zn(8,16);return Fe()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function $R(e=!1){const t=8+Math.min(8,u.progress*.015)+Fe()*12,n=22,o=I8(n+Fe()*(u.height-2*n),t);qR(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function IR(e,t){const{width:n,height:o}=u,r=Ep();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=u.birdX-Pt)continue;const y=DR(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Pt))/r,c=s?Math.max(0,i+(s.w??ge)-(u.birdX-Pt))/r:0,l=a-Math.max(Qb.reaction,c),f=s?s.cy??o/2:u.birdY,d=CR(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=j(f,t,o-t);return[m,m]}function cg(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function _8(e){return!e.dead&&!e.bouncy&&ag.includes(e.t)}function _R(e,t,n){const o=z2.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function qR(e,t){const[n,o,r,s]=fa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!_R(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Pt,g+y/2+i+Pt])}const c=P0()<J2.jusqua?UR():[];if(!a.length&&!c.length)return;const l=u.height,f=J2.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=cg(d,t,l-t,[...a,...h])??cg(d,t,l-t,a);p!==null&&(e.y=p)}function UR(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<J2.voisins;t--){const n=u.obs[t];!n||!_8(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function lg(e,t){const[n,o]=IR(e,t),r=Fe(),s=u.width,i=u.obs.filter(l=>{if(!_8(l))return!1;const[f,,d]=fa(l);return d>s-z2.garde&&f<s+ge+z2.garde}),a=i.map(l=>{const[,f,,d]=fa(l);return[f-e-Pt,d+e+Pt]}),c=cg(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=fa(l);if(d<=c-e-Pt||f>=c+e+Pt)continue;const h=c-e-Pt-d,p=c+e+Pt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function OR(e=null){const t=j(u.currentGap+(Fe()-.5)*20,60,180),o=lg(t/2,t/2+8),r={t:"couloir",x:u.width,w:ge,cy:o,gap:t},s=SR(r,e);return u.obs.push(r),s}function NR(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=Zn(50,100),m=h/2+20,g=f===null?lg(h/2,m+o):j(f+(Fe()<.5?-1:1)*Zn(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=cD,u.serieCD=lD;return}let r=130-Math.min(70,u.progress*.05)-Fe()*55;r=j(r,40,130);const i=r/2+20,a=lg(r/2,i+o);u.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const q8=2;function U8(){const e=j(O8(40),50,110),t=Math.max(40,e-60);return Zn(t,e)}function O8(e){return(u.width-(u.birdX+e))/Ep()-q8}function _3(e,t){return Math.max(1,Math.min(Zn(45,90),N8(e,t)))}function N8(e,t){const n=Ep()+Math.max(0,-t);return(e-(u.birdX+40))/n-q8}function Q8(e){const t=Math.max(1,N8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function G8(e,t){const n=e+Fe()*(u.height-2*e);return t?t.hauteur(n,e):n}function Zd(e="simple",t){const{dirs:o}=Vh("bomb");u.obs.push({t:"bomb",x:u.width,y:G8(22,t),life:0,fuse:t?t.meche():U8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function eh(e="simple",t){const{dirs:o}=Vh("bombsq");u.obs.push({t:"bombsq",x:u.width,y:G8(30,t),life:0,fuse:t?t.meche():U8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function q3(e=!1){u.obs.push({t:"heart",x:u.width,y:22+Fe()*(u.height-44),s:e?s3*on.taille:s3,...e?{rare:!0,battu:0}:{}})}function QR(){const e=ge+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Jm=.02,GR=.03*on.part;function jR(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=P0()+uD),P0()<u.coeurApres}function zR(){Si("decor");const e=Fe(),t=jR();if(e<Jm)return u.lives<uo&&!t?q3():u.lives===uo&&e<GR&&l8("coeurRare")?q3(!0):N3(O3(e/Jm));N3(O3(j8(e,Jm,1)))}function j8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const U3=3;function O3(e){const t=AR(P0()),n=B3(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return Vm(n)&&u.mursDus.length<U3&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=R3(n)&&!r(n)?n:null,l}const s=l=>Vm(l)&&u.couloirCD>0||R3(l)&&u.porteCD>0||r(l);if(!s(n))return n;Vm(n)?u.mursDus.length<U3&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of D0)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=kR(n,t);return B3(j8(e,a,c),i)}function N3(e){switch(e){case"flottant":case"retour":return $R(e==="retour");case"porte":case"serie":return NR(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=OR(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Zd("simple");case"gigogne":return Zd("gigogne");case"muette":return Zd("muette");case"carree":return eh("simple");case"carreeGigogne":return eh("gigogne");case"carreeMuette":return eh("muette")}}function VR(e){const{tn:t}=u;if(!t)return;Si("afflux");const n=26,o=n+Fe()*(u.height-2*n),r=I8(o,e*Zn(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Fe()<.5?-1:1)*Zn(.42,.84),c=Math.atan2(i,s)+a,l=Zn(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function ug(e){return e.trem!==void 0}function fx(e,t=Pr){const n=ug(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function z8(e,t=Pr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function th(e,t=Ea,n=Pr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(xt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function V8(e,t=Pr,n=Ea){for(const o of fx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const JR=Math.max(Pr.terniT,gr.terniT);function WR(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<JR&&t.terni++}const HR=[1,1.5,2];let Sp=1;function Ure(){return Sp}function Ore(e){HR.includes(e)&&(Sp=e)}function Pp(e){return e*Sp}function YR(e){return e/Math.sqrt(Sp)}let J8=dn.echos;function XR(){return J8}function Nre(e){J8=e}const KR={onde:!0,traine:!0,tour:!0,surLeVol:!0,desLaMontee:!0};let fg={...KR};function W8(){return fg}function Qre(e){fg={...fg,...e}}function Ie(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const ZR=4,zc=512,ro=96,H8=1.5,Q3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],eF=7,tF=9.4,Y8=.9,X8=1.6,G3=Math.PI*2,Bf=mD;function nF(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function oF(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const rF=1+Bf.irregulier*(Y8+X8),j3=new Map;function sF(e){let t=j3.get(e);if(t)return t;t=new Float32Array(zc*ro);const n=Q3.map(([s,i],a)=>({m:s,a:i,p:Ie(7,e,a,0)*G3,w:(Ie(7,e,a,1)-.5)*tF})),o=Q3.reduce((s,[,i])=>s+i,0),r=Array.from({length:eF},(s,i)=>({th:Ie(7,e,10+i,0)*G3,l:.12+Ie(7,e,10+i,1)*.25,u0:Ie(7,e,10+i,2),ul:.25+Ie(7,e,10+i,3)*.4}));for(let s=0;s<zc;s++){const i=oF(s/zc*4);for(let a=0;a<ro;a++){const c=a/(ro-1)*H8;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*ro+a]=1+Bf.irregulier*(Y8*l/o+X8*f)}}return j3.set(e,t),t}function iF(e,t,n,o){const r=sF(e),s=nF(t,n)/4*zc,i=Math.min(ro-1.001,Math.max(0,o/H8*(ro-1))),a=Math.floor(s)%zc,c=(a+1)%zc,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*ro+l]+(r[c*ro+l]-r[a*ro+l])*f,p=r[a*ro+l+1]+(r[c*ro+l+1]-r[a*ro+l+1])*f;return h+(p-h)*d}function aF(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:Math.min(1,r/(iF(o,e,t,r/n)*n))**(1/Bf.lent)}function cF(e,t){return Math.min(1,Math.max(0,e)/(rF*t))**(1/Bf.lent)}function Wm(e,t,n,o){const r=Math.floor(n),s=Math.floor(o),i=n-r,a=o-s,c=i*i*(3-2*i),l=a*a*(3-2*a),f=(p,m)=>Ie(8+t,e,p,m)*2-1,d=f(r,s)+(f(r+1,s)-f(r,s))*c,h=f(r,s+1)+(f(r+1,s+1)-f(r,s+1))*c;return d+(h-d)*l}const sc={large:55,fine:22,langue:90};function lF(e,t,n){const o=.65*Wm(e,0,t/sc.large,n/sc.large)+.35*Wm(e,1,t/sc.fine,n/sc.fine),r=Math.max(0,Math.min(1,.5-uF*o)),s=Math.max(0,(Wm(e,2,t/sc.langue,n/sc.langue)-.25)/.75);return r*(1-Math.sqrt(s))}const uF=1.1,B0=Bf.retardDesMontagnes,Xu=(e,t,n)=>Math.max(t,Math.min(n,e)),Hm=(e,t,n)=>e+(t-e)*n,dx=e=>{const t=Xu(e,0,1);return t*t*(3-2*t)},nr=Math.round(X.montee/z),K8=Math.round((X.montee+X.effondrement)/z);function fF(e){const t=1-X.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(X.accel*o)-1)/(Math.exp(X.accel)-1)}function dF(e){const t=Math.log(1+e*(Math.exp(X.accel)-1))/X.accel,n=1-X.douceur,o=t*(1-X.douceur/2);return o<=n?o:n+(1-n)*(1-Math.sqrt(Math.max(0,1-2*(o-n)/(1-n))))}const R0=X.effondrement+X.entree;function hF(){const e=X.seuil,t=X.ecranRef,n=Rf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(e.r*n/X.rMontee)/Math.log(n/X.rMontee),r=X.montee+R0,s=Math.min(X.montee+dF(o)*R0,r-e.duree/2-e.marge),i=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/z);return{a:s-e.duree/2,milieu:s,duree:e.duree,horloge:e.duree+i*z,ajout:i}}const Et=hF(),gs=Math.round((X.montee+R0)/z)+Et.ajout;function vt(e){const t=e*z;if(t<=Et.a)return e;const n=t-Et.a;if(n>=Et.horloge)return e-Et.ajout;const o=Et.duree/Et.horloge,r=Math.PI*n/Et.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Et.a+Et.duree*i/Math.PI)/z}const ic={milieu:Et.milieu,b:Et.a+Et.duree};function pF(e){const t=vt(e)*z-Et.a;return t>0&&t<Et.duree?Math.sin(Math.PI*t/Et.duree)**2:0}const Di=Math.round((Et.a+Et.horloge/2)/z);function Z8(e){const t=vt(e)*z;return 1-dx((t-(Et.milieu-X.seuil.eteint))/X.seuil.eteint)}const mF=Math.round(dn.de*X.montee/z);function ek(e){return dx((vt(e)*z-X.montee)/R0)}function gF(e){const t=vt(e)*z;if(t<X.montee)return{phase:"montee",part:Math.max(0,t/X.montee)};const n=t-X.montee;if(n<X.effondrement)return{phase:"effondrement",part:n/X.effondrement};const o=n-X.effondrement;return o<X.entree?{phase:"entree",part:o/X.entree}:{phase:"tube",part:0}}function Tr(e){const t=vt(e)*z;return{montee:Xu(t/X.montee,0,1),effondrement:Xu((t-X.montee)/X.effondrement,0,1),entree:Xu((t-X.montee-X.effondrement)/X.entree,0,1)}}function Rf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function yF(e,t,n){const o=Tr(e).montee,r=t.h/X.ecranRef,s=X.rMontee*r,i=Rf(t,n);let a=e>0?Hm(2*r,s,o**1.3):0;const c=Xu((vt(e)*z-X.montee)/R0,0,1);c>0&&(a=s*Math.pow(i/s,fF(c)));const l=dx(c);return{x:Hm(t.x+t.w*X.x,n.x,l),y:Hm(t.y+t.h*X.y,n.y,l),r:a}}const bF=32,F0=4,yt=Math.round(dn.de*nr);function Kr(){return Di}const tk=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function nk(e){return dn.pas*e/375}function ok(e,t,n,o,r){const s=e>0&&e<n?(Ie(F0,e,t,0)-.5)*dn.bouge*r:0,i=t>0&&t<o?(Ie(F0,e,t,1)-.5)*dn.bouge*r:0;return[e*r+s,t*r+i]}function Hl(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}function rk(e,t,n,o,r,s){const i=aF(e-r.x,t-r.y,s,ZR),a=dn.proche*i+(1-dn.proche)*Ie(F0,n,o,2);return yt+Math.round(Math.min(1,a)*(Kr()-yt))}const du=new Map,xF=4;function vF(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=du.get(o);if(r)return r;const s=nk(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Hl(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=ok(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);for(let p=0;p<a;p++)for(let m=0;m<i;m++){const g=m*(a+1)+p,y=(m+1)*(a+1)+p,x=(l[g]+l[y]+l[y+1]+l[g+1])/4,M=(f[g]+f[y]+f[y+1]+f[g+1])/4;d[p*i+m]=rk(x,M,m,p,n,c)}const h={pas:s,nx:i,ny:a,tb:d};return du.size>=xF&&du.delete(du.keys().next().value),du.set(o,h),h}function MF(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function wF(e,t,n,o,r,s=!1){const i=vF(n,o,r),a=MF(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*AF(e,t,n,o,r,s=2e3){const i=nk(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1));for(let k=0;k<=a;k++)for(let E=0;E<=c;E++){const[L,T]=ok(k,E,a,c,i);f[k*(c+1)+E]=L,d[k*(c+1)+E]=T}const h=yt,p=Kr()-h,m=Hl(e,t,n),g=new Int32Array(l),y=new Uint8Array(l),x=Math.min(1,r);let M=h;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const E=Math.floor(k/c),L=k-E*c,T=E*(c+1)+L,P=(E+1)*(c+1)+L,S=(f[T]+f[P]+f[P+1]+f[T+1])/4,R=(d[T]+d[P]+d[P+1]+d[T+1])/4,F=rk(S,R,E,L,n,m);g[k]=F,y[k]=Ie(F0,E,L,3)<x?1:0,L===c-1&&Math.abs(S-e/2)<bF+i&&(M=Math.max(M,F))}const b=new Int32Array(p+2);for(let k=0;k<l;k++)b[g[k]-h+1]++;for(let k=1;k<b.length;k++)b[k]+=b[k-1];const w=b.slice(0,p+1),A=new Uint32Array(l);for(let k=0;k<l;k++)A[w[g[k]-h]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:g,envol:y,ordre:A,debut:b,basFini:M}}function sk(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function kF(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-yt+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function CF(e,t){const n=Math.floor(t/e.ny);return Math.floor(Ie(F0,n,t-n*e.ny,4)*4294967296)}function LF(e){if(e<yt)return 0;const t=Math.max(dn.lisere.min/z,dn.lisere.part*(Kr()-yt));return tk((e-yt)/t)}function dg(e){return e<yt?0:tk((e-yt)/(dn.zephyr/z))}function EF(e,t){return t>=e.basFini}function SF(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o])continue;sk(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const hg=ze.cadre,PF=(e,t,n)=>Math.max(t,Math.min(n,e)),wd=(e,t,n)=>e+(t-e)*n,Vc=yt,ik=gs-Math.round(hg.avance/z),ak=gs-1,TF=1.5;function DF(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=PF(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:wd(d,p,y/g),y0:wd(h,m,y/g),x1:wd(d,p,(y+1)/g),y1:wd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,x=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(x),y1:h+a*Math.sin(x),arc:{cx:d,cy:h,r:a,a0:y,a1:x}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function BF(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function RF(e,t,n,o){return e.map((r,s)=>{const i=BF(r);return{...r,tb:Math.min(ak,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Ie(5,s,0,1)<Math.min(1,hg.envol*Pp(hg.densite))}})}function FF(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(ak,Math.max(i.tb,n))}})}function $F(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Bi=(e,t,n)=>Math.max(t,Math.min(n,e)),IF=(e,t,n)=>e+(t-e)*n,Yt=e=>{const t=Bi(e,0,1);return t*t*(3-2*t)};function _F(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const qF=_F(.2,.7,.3,1),ii=be.monts,Gn=be.zephyr,pg=ii.traversee+ii.descente,hx=[0,1,2,3].map(e=>ii.debut+e*ii.ecart),mg=Gn.naissanceDebut,gg=mg+Gn.naissanceDuree,yg=gg+Gn.voyage,ck=yg+Gn.deroule,Yl=ck+Gn.plane,UF=be.ciel.debut+be.ciel.duree,ur=Math.max(hx[3]+pg+ii.sechage,be.bandeau.debut+be.bandeau.echelon+be.bandeau.fondu,be.cadre.debut+be.cadre.fondu,Yl+.3,UF+be.page.lavage+be.page.retardVrai),OF=Bi(be.reserve.extinction,Yl,ur-.3),lk={main:Yl},NF=Math.round(ur*60);function Hh(e,t){const n=be.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Bi((e-n.debut)/n.duree,0,1),a=.7*i+.3*Yt(i);return{y:r+(s-r)*a,e:a}}function QF(e,t){const n=be.ciel;let o=n.debut,r=n.debut+n.duree;if(Hh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;Hh(i,t).y<e?o=i:r=i}return r}function px(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Yh=Math.PI*2,GF=Yh*px(5,1,2,3),jF=Yh*px(5,4,5,6);function zF(e,t){return be.ciel.ondulation*t*(1/3*Math.sin(Yh*e/(60*t)+GF)+2/3*Math.sin(Yh*e/(220*t)+jF))}function uk(e){return Yt((e-be.ciel.debut)/be.ciel.duree)}function fk(e){return 1-uk(e)}function VF(e,t,n,o,r){const s=hx[e];if(t<s)return null;const i=(t-s-pg)/ii.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Bi((t-s)/pg,0,1),l=a*ii.traversee/ii.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Yt(i),seche:!0}}function JF(e,t){return Bi((t-hx[e])/.5,0,1)}function WF(e,t,n,o){const r=QF(t,n)+(o?be.page.retardVrai:0);return Bi((e-r)/be.page.lavage,0,1)}function bg(e){return 1-Yt((e-.15)/.4)}const HF=10.5;function YF(e){if(e>=ur)return null;const t=OF,n=1-Yt((e-t)/(.6*(ur-t))),o=1-Yt((e-(t+.3*(ur-t)))/(.7*(ur-t))),r=be.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function XF(e,t,n,o,r=1){if(e<mg)return null;const s=Gn.naissanceRayon/HF,i=YF(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Gn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),x=Math.hypot(g,y)||1;return[g/x,y/x]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<gg){const p=Yt((e-mg)/Gn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Yt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Gn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<yg){const p=Yt((e-gg)/Gn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:IF(s,1,p),peur:Gn.peur*(1-p),regard:f(g,y)}}if(e<ck){const p=(e-yg)/Gn.deroule,m=Yt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Gn.souffle*r*Math.sin(Math.PI*Bi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Yl?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function KF(e,t,n){const o=Yt((e-.6)/.4);if(o<=0)return null;const r=1-Yt((e-(ur-.3))/.3),s=be.reserve,i=e<Yl?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=ur?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function ZF(e,t,n,o=!1){const r=be.bandeau;return o?n>=r.debut?1:0:qF((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function dk(e,t=!1){const n=be.cadre;return t?e>=n.debut?1:0:Yt((e-n.debut)/n.fondu)}function e$(e){return Bi((e-Yl)/be.stick,0,1)}function t$(e){return e<be.rampe?0:Yt((e-be.rampe)/(ur-be.rampe))}function n$(e){return 1-Yt((e-(ur-be.pluie))/be.pluie)}function Wa(e=u){return e.gcPhase!=="none"}function na(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function o$(e=u){return e.gcPhase==="montee"&&e.gcT>=mF||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function kr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ys(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*z:0}function xg(e=u){return e.gcPhase==="retour"&&ys(e)>=lk.main}const Ym=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function $0(e){const t=Tr(e),n=qe.zephyr,o=Math.max(Ym((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Ym(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Ym((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function r$(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return t$(ys(e));case"effondrement":return 1-Tr(e.gcT).effondrement;default:return 0}}function xi(e=u){return e.gcPhase==="retour"?uk(ys(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-ek(e.gcT)}function s$(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Vc+ze.relais;case"retour":return dk(ys(e),t)<1;default:return!0}}function ll(e,t=u){return na(t)||Wa(t)&&t.gcPremier.coupe[e]}function i$(e,t=u){const n=t.gcPremier.depart[e];if(!Wa(t)||n<0)return null;const o=(t.gcT-n)*z/ze.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function ul(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Oe.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Tp(){return Math.min(u.width,u.height)}function Ht(){return Tp()*an.coeur/Gb}function a$(){return Tp()*.174}function mx(){return Tp()*an.portee/Gb}function z3(){return Tp()*an.rupture/Gb}function c$(){return u.currentSpeed*(an.vit/2.4)}function fl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=j((e-t.x)/a$(),0,1);return n+(1-n)*o}function rs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function l$(e,t,n){i8(e,t,n)}function hk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function vg(e,t){const n=e.w??ge,o=Pf(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(hk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ss(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function V3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*fl(e.x),y=(l-(e.pvy??l))/m;const x=7;g=Math.max(-x,Math.min(x,g)),y=Math.max(-x,Math.min(x,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),ss(b)}function u$(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(V3(e,n,(i+a)/2,e.w??ge,a-i,1)),l-c>3&&t.push(V3(e,n,(c+l)/2,e.w??ge,l-c,-1))}function Dp(){const{braise:e}=u;e&&(gr.tremble>0?e.trem=0:pk())}function pk(){const{braise:e}=u;if(!e)return;const t=gr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(ss({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(ss({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}V8(e,t,La),u.braise=null}function f$(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ss({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Xl(){const{relic:e}=u;e&&(Pr.tremble>0?e.trem=0:mk())}function mk(){const{relic:e}=u;if(!e)return;const t=Pr,n=e.s*.6-xp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(ss({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(ss({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}V8(e),u.relic=null}function d$(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Zb(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,Xl(),Dp())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Yd),s=e+Ht()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=an.fond*r*u.slowMul;u.birdX=Math.min(e-Pe,u.birdX+a/l*f),u.birdY=j(u.birdY+c/l*f,sn+Pe,t-sn-Pe);const d=Math.min(1,u.tnWarn/Yd);u.tnScroll=1-(1-r3)*(1-(1-d)*(1-d)),u.tnWarn>=Yd&&(u.tn={x:e+Ht()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=c$()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=j(o,-.5,an.chase)*u.slowMul,n.y=j(n.y,Ht(),t-Ht()),n.ring+=.05*u.slowMul,n.x<-Ht()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/VT)),u.tnScroll=1-(1-r3)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",Ef(u,"tn"))}function h$(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/mx()),c=Math.max(0,an.force-an.fond),l=(an.fond+c*Math.pow(a,an.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=j(u.birdX,Pe,n-Pe),u.birdY=j(u.birdY,sn+Pe,o-sn-Pe),i<Ht()?u.invulnTimer>0||E8.actif?(u.birdX=j(u.birdX-r/i*(Ht()+6),Pe,n-Pe),u.birdY=j(u.birdY-s/i*(Ht()+6),sn+Pe,o-sn-Pe),!1):(e(),!0):!1}function J3(e,t,n){i8(e,t,n)}function p$(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||kr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=fa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||kr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of Pf(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],x=p[3]-a[1];let M,b,w,A;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=x,A=1):y<x?(w=y,A=-1):(w=x,A=1),M<=w?(J3(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&Q8(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(J3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=fa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function m$(){const{tn:e}=u;if(!e)return;const t=mx()*1.1,n=Ht(),o=[];for(const r of u.obs){if(r.dead||rs(r))continue;const s=e.x-tx(r),i=e.y-nx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){W3(r)&&(vg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*an.frag*.06*u.slowMul,(a<z3()||r.fat>=1||W3(r))&&(vg(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){f$(r,o),r.dead=!0;continue}}}else l$(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<z3()){u$(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function W3(e){const t=e.w??ge;return e.x+t>u.width||e.x<u.birdX+o3.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=o3.pas)}function g$(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(VR(Ht()),u.tnAffluxT=zT):u.tnAffluxT=0}const Ad=()=>{},Ri={onDeath:Ad,onLaunch:Ad,onRelicCaptured:Ad,onStake:Ad};function gk(e){Object.assign(Ri,e)}const yk={relics:!1};function Ku(e){return`Niveau ${e}`}const bk=[1,1.5,2,2.5,3];function I0(e){return bk[e-1]??1}function dl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const y$=120,xk=y$+350,b$=600,x$=1e3,v$=xk+b$+x$,kd=new WeakMap;function M$(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function w$(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&kd.set(e,(kd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=Ku(t),o.append(r),o.setAttribute("aria-label",n?`${Ku(t)} réussi`:Ku(t)),!(e instanceof HTMLElement))return;const s=e,i=kd.get(s)??0,a=()=>kd.get(s)===i&&s.isConnected;M$(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},xk)})}function A$(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function bs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Ha(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=Y.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&w$(o,Y.active?Y.level:null,t)}let Mg=-1,Xh=-1,_0=-1,wg=null,Bc=uo;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let fo=null;const Pa=()=>D("taw")?.querySelector(".g-head h2")??null;function br(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){ne(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function k$(){Mg=-1,Xh=-1,_0=-1,wg=null,Bc=uo,yx()}function Bp(){const e=Math.floor(u.score);e!==Mg&&(Mg=e,br("tawScore",e));const t=Math.floor(u.souffle);t!==Xh&&(Xh=t,br("tawSouffle",t));const n=u.avale.rougit>0;n!==wg&&(wg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==_0&&(_0=o,is())}function is(){const e=Math.max(0,u.lives);e>uo&&(Bc=ex),bs("tawLives",e,Bc,Bc-uo),gx(),Bc>uo&&e<=uo&&S$()}function gx(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function vk(){const e=Pa();if(!e)return[];if(fo===null){fo=e.textContent??"",e.setAttribute("aria-label",fo),ne(e);for(const t of fo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Ag(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),gx();return;case"lettre":{Ee.lettres.add(e.rang),vk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&br(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,Pa()?.classList.add("parti");return}}function Mk(){return[...fo??Pa()?.textContent??""].length}function C$(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function L$(){return Ee.coeurs}function Ff(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function $f(e){if(e.sorte==="lettre"){const t=Pa();if(!t||e.rang<0)return null;if(fo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function E$(e,t=!0){if(!Ee.coeurs.delete(e)||(_0=Math.max(0,u.lives),is(),!t))return;const n=Ff(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function H3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function wk(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function yx(){if(!wk())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&gx(),fo!==null){const n=Pa();n&&(n.textContent=fo,n.removeAttribute("aria-label")),fo=null}for(const n of t){const o=D(n);o&&br(n,o.textContent??"")}for(const n of Ee.cases)H3(D(n));Ee.cases.clear(),Ee.nom&&H3(Pa()),Ee.nom=!1}const Xm=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Km=!1;function Ak(e){if(e===null){if(!Km)return;Km=!1;for(const s of Xm)D(s)?.style.removeProperty("opacity");const r=Pa();r&&fo!==null&&!wk()&&(r.textContent=fo,r.removeAttribute("aria-label"),fo=null);return}Km=!0;const t=vk(),n=t.length+Xm.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),Xm.forEach((r,s)=>o(D(r),t.length+s))}function S$(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Bc=uo,is()},{once:!0}))}function P$(){_0=Math.max(0,u.lives),is();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>uo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Su(e){Xh=e,br("tawSouffle",e)}function T$(){const e=D("tawSouffle");e&&(Ca(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function If(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Ca(t,"bump"))}function kk(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||na(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!ll("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!ll("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const D$=60;function B$(){const e=Df(),t=qL(Al(J.heure,{trou:0,defi:J.etats.defi},0,e),e);return{jour:Kg(t,UL),gris:Kg(t,pQ),nuit:t.nuit,teinte:OL(t.nuit)}}let q0=1;function Fi(){return q0}function bx(e,t=1){const n=e.canvas;q0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-q0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let Y3=-1;function R$(e=document.documentElement){const t=B$(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*D$),r=t.nuit>0;if(o===Y3&&r===e.classList.contains("nuit"))return;if(Y3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);q0=1;return}const s=Al(J.heure,{trou:0,defi:J.etats.defi},0,Df()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),q0=Number((t.teinte*100).toFixed(1))/100}const Kh=new Map;function xx(e,t=Fi()){const n=Math.min(1,P6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Kh.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Kh.set(o,r)),r}function Rp(e,t=Fi()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function bn(e,t=Fi()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Kh.get(n);return o||(o=`#${Rp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Kh.set(n,o)),o}function vx(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!ll("bleue")}function Mx(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!ll("rouge")}function Zh(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function Cd(e,t){return e+Math.random()*(t-e)}function F$(e){if(e<0||e>=rt.duree)return 0;if(e<rt.montee)return e/rt.montee;const t=(e-rt.montee)/(rt.duree-rt.montee);return 1-t*t*(3-2*t)}function $$(e){const t=Math.round(Cd(rt.vieMin,rt.vieMax)),n=Cd(rt.elanMin,rt.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:Cd(-.15,.15),vie:t,vieMax:t,r:Cd(rt.rMin,rt.rMax),cote:e}}function Jc(e){if(e<0)return 0;const t=Math.min(1,e/rt.course);return(1-Math.cos(Math.PI*t))/2}function X3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=rt.course&&(r=-1,o=0)):o>=0&&(o++,n=F$(o),o>=rt.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-rt.tombe)),{presence:n,t:o,pret:t,c:r}}function K3(e,t){if(!(t<0||t>=rt.emission))for(let n=0;n<rt.debit;n++)u.nueeGrains.push($$(e))}function I$(){const e=Wl(),t=X3({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(vx()||Zh(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=X3({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Mx()||Zh(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,K3("bleue",u.nueeBleueT),K3("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=rt.frein,s.vy=Math.max(-.35,Math.min(rt.erranceMax,s.vy+(Math.random()-.5)*rt.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const Z3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],_$={bleue:Z3(yi),rouge:Z3(Vl)};function Ji(e,t=1){const[n,o,r]=Rp(_$[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const kg=Ye.coudeTrait,hu=kg*.9;function Zm(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function e5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ta(e,t+(n-t)*i/s,o));return r}function q$(e,t,n){const o=wx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(Zm(e,e5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Ji(t.cote),kg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));Zm(e,e5(t,t.sBas,i,o),Ji(t.cote),kg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Rc(t,i,n),l=Rc(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Ta(t,t.sBas,o):[a.x,a.y],h=l?Ta(t,t.sHaut,o):[f.x,f.y];let p=Ji(t.cote),m=hu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Ji(t.cote,1-.75*Math.min(1,g)),m=hu+(.5-hu)*Math.min(1,g)}else{const g=Tk(t,i,n);g>0&&(p=Ji(t.cote,1-.5*g),m=hu+(.6-hu)*g)}Zm(e,[d,h],p,m)}}function U$(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)q$(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Ji(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Ji(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function ot(e,t){return e+Math.random()*(t-e)}const et={w:Ye.ref,bord:0,r:Ye.coudeR,cote:Ye.coudeCote,rb:Ye.coinBas,bas:Ye.basLong};function O$(e){Object.assign(et,e)}function _f(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function Ck(e=et){const t=_f(e);return t.total>0?t.droit/t.total:1}function N$(e=et){const t=_f(e);return t.total>0?(t.droit+t.arc)/t.total:1}function Q$(e,t=et){const n=_f(t),o=n.droit+n.arc+n.cote*Ye.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function da(e,t,n=et){const o=_f(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function G$(e,t){return da(e,Jc(t)).x/et.w}function j$(e,t){return da(e,Jc(t)).y}function Fp(e){u.filetGrains.length<Ye.max&&u.filetGrains.push(e)}function z$(e,t){const n=G$(e,t),o=j$(e,t),r=e==="bleue"?1:-1;for(let s=0;s<Ye.traineeDebit;s++){const i=Math.round(ot(22,46));Fp({cote:e,u:n,y:o+ot(-1,1),vx:r*ot(0,.35),vy:ot(-.25,.45),vie:i,vieMax:i,r:ot(.6,1.5)})}}function V$(e){const t=da(e,1),n=t.x/et.w,o=e==="bleue"?1:-1;for(let r=0;r<Ye.bris;r++){const s=Math.round(ot(20,40));Fp({cote:e,u:n,y:t.y,vx:o*ot(.2,1.4),vy:ot(-.8,1.4),vie:s,vieMax:s,r:ot(.8,1.8)})}}function J$(e){if(H$(e),Math.random()>Ye.fumee)return;const t=Math.round(ot(50,95)),n=ot(.01,.49);Fp({cote:e,u:e==="bleue"?n:1-n,y:ot(-1,1),vx:ot(-.12,.12),vy:ot(-.22,.22),vie:t,vieMax:t,r:ot(.6,1.7)})}function W$(e,t){const n=et.bord+t;return{u:(e==="bleue"?n:et.w-n)/et.w,y:et.r+Math.random()*et.cote}}function H$(e){if(et.cote<=0||Math.random()>Ye.fumeeCote)return;const t=Math.random()<.5,n=W$(e,t?-ot(1,3):ot(1,4)),o=Math.round(ot(50,95)),r=e==="bleue"?1:-1;Fp({cote:e,u:n.u,y:n.y,vx:r*(t?-ot(.02,.1):ot(.05,.3)),vy:ot(-.15,.15),vie:o,vieMax:o,r:ot(.6,1.7),pale:t?1:Ye.dedans})}function Y$(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Jc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-Ye.coudeTombe),r.a===0&&(r.e=0))}function X$(e){if(u.injecting)return null;const t=i$(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function K$(){const e=ae();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(Y$(n,o,r,X$(n)),e)continue;o>0&&z$(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&V$(n),r&&o<0&&J$(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/Ye.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const t5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Z$={bleue:t5(yi),rouge:t5(Vl)};function oa(e,t){const[n,o,r]=Rp(Z$[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let n5=null,Lk=0,Nr=null,e1=!1;function eI(){if(!Nr)return null;const e=Nr.y0-Nr.oy;return{yF:e,r:et.r,haut:e+et.r,bas:e+et.r+et.cote,xG:et.bord-Nr.ox,xD:et.w-et.bord-Nr.ox}}let Ld=null;function tI(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;Lk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Nr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return O$({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(Ye.basLong,(t/2-m-f)/2))}),d}function nI(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=tI(e,t,n);if(e!==n5&&(n5=e,Ld=e.getContext("2d"),e1=!1),!Ld)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,e1=!1),Ld.setTransform(r,0,0,r,0,0),{c:Ld,w:t,h:n,y0:o}}function o5(e,t,n,o){const r=da(t,Jc(n)),s=r.x,i=o+r.y,a=Jc(n),c=Jc(Math.max(0,n-Ye.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const x=da(t,c+(a-c)*y/l),M=da(t,c+(a-c)*(y+1)/l),b=(y+1)/l;e.strokeStyle=oa(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(x.x,o+x.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Cr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,oa(t,1)),h.addColorStop(.45,oa(t,.55)),h.addColorStop(1,oa(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function t1(e){const t=u.coudes[e];return t.a>0&&t.e>Ck()}function oI(){return!t1("bleue")&&!t1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function r5(e,t,n){const o=u.coudes[t],r=Ck();if(!t1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=N$(),c=_f(et),l=(c.droit+c.arc+c.cote*Ye.fonduDepuis)/c.total,f=(w,A,k)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/k)),L=[];for(let T=0;T<=E;T++){const P=da(t,w+(A-w)*T/E);L.push({x:P.x,y:n+P.y})}return L},d=w=>{e.beginPath(),w.forEach((A,k)=>k===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=Cr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,l),x=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=Ye.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=oa(t,s),e.lineWidth=Ye.coudeTrait,d(x.concat(M.slice(1))),e.stroke(),i<=l)return;const b=f(l,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=l+(i-l)*(w+.5)/(b.length-1),k=1-Q$(A),E=[b[w],b[w+1]];e.strokeStyle=g(o.a*k),e.lineWidth=Ye.coudeGomme,d(E),e.stroke(),e.strokeStyle=oa(t,s*k),e.lineWidth=Ye.coudeTrait,d(E),e.stroke()}}function s5(e,t){if(!e)return;const n=t1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(et.bord+et.r-Lk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function i5(){const e=nI();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");s5(s,"bleue"),s5(i,"rouge");const a=oI()||na();if(!(a&&!e1)&&(t.clearRect(0,0,n,o),e1=!a,!a)){r5(t,"bleue",r),r5(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*Ye.grainAlpha*(c.pale??1);t.fillStyle=oa(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&o5(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&o5(t,"rouge",u.nueeRougeC,r),Nr&&U$(t,Nr.ox,Nr.oy),bx(t)}}function rI(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Cg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let x=0;x<n;x++){const[M,b]=e[x],[w,A]=e[x+1],[k,E]=qf(M,b,w,A,s,i),L=Math.hypot(k-s,E-i);L<c&&(c=L,a=x)}const[l,f]=e[a],[d,h]=e[a+1],p=([x,M])=>(x-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let x=1;x<n;x++){const[M,b]=e[x],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=x)}const y=(x,M)=>{const b=[x];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const k=e[w],E=b[b.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&b.push(k),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function $p(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Lg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function U0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function qf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function e2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),x=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let b=x;b<=M;b++)for(let w=g;w<=y;w++)c[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const sI=[];function Ek(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:sI}function Zu(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function iI(e,t,n){const o=e/2,r=t/2;let s=t*Wt.hauteur/2,i=s*Wt.rapport;i>e*Wt.largeur/2&&(i=e*Wt.largeur/2,s=i/Wt.rapport);const a=[];for(let p=2;p<=Wt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Wt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function aI(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function cI(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],x=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&x<=0)l.push(h),f.push(M);else if(p<=0){const b=p/(p-x);l.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(x<=0){const b=p/(p-x);l.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=x}return[l,f]}function a5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const c5=(e,t)=>(e+1048576)*2097152+(t+1048576);function lI(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function uI(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let x=0;x<c;x++){const M=y%2?.5:0;f.push([r+(x+.5+M+(n()-.5)*Wt.desordre)*t,i+(y+.5+(n()-.5)*Wt.desordre)*t])}const d=Wt.portee*t,h=()=>{let y=1/0,x=1/0,M=-1/0,b=-1/0;for(const[L,T]of f)y=Math.min(y,Math.floor(L/d)),x=Math.min(x,Math.floor(T/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(T/d));const w=M-y+1,A=b-x+1,k=Array.from({length:w*A},()=>[]);f.forEach(([L,T],P)=>{k[(Math.floor(T/d)-x)*w+Math.floor(L/d)-y].push(P)});const E=[];return f.map((L,T)=>{let P=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const R=Math.floor(L[0]/d),F=Math.floor(L[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let B=-1;B<=1;B++){const q=R+I-y,_=F+B-x;if(q<0||_<0||q>=w||_>=A)continue;const O=k[_*w+q];for(const U of O){const N=f[U];U!==T&&Math.abs(N[0]-L[0])<=d&&Math.abs(N[1]-L[1])<=d&&E.push(U)}}E.sort((I,B)=>I-B);let $=a5(P,L);for(const I of E){const B=f[I];if(P.length<3||Math.hypot(B[0]-L[0],B[1]-L[1])<1e-6)continue;const q=B[0]-L[0],_=B[1]-L[1];q*q+_*_>4*$*(1+1e-9)+1e-6||([P,S]=cI(P,S,L,B,I),$=a5(P,L))}return{x:L[0],y:L[1],poly:P,nb:S}})};let p=h();for(let y=0;y<Wt.detente;y++)f=p.map((x,M)=>x.poly.length>=3?lI(x.poly):f[M]),p=h();const m=new Map,g=([y,x])=>{const M=Math.round(y*100),b=Math.round(x*100);for(let A=-1;A<=1;A++)for(let k=-1;k<=1;k++){const E=m.get(c5(M+A,b+k));if(E&&Math.hypot(E[0]-y,E[1]-x)<.01)return E}const w=[y,x];return m.set(c5(M,b),w),w};for(const y of p){const x=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(x.length&&x[x.length-1]===A){M[M.length-1]=y.nb[w];return}x.push(A),M.push(y.nb[w])});x.length>1&&x[0]===x[x.length-1];)x.pop(),M.pop();y.poly=x,y.nb=M}return p}function fI(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Sk(e,t){return Math.max(Wt.passage*e,2*t+1+2*Wt.ploieMin)}const Pk=e=>e/2-1,Ed=3;function l5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function dI(e,t,n,o,r,s,i,a=Wt.voronoi){const c=iI(e,t,r),l=o==="voronoi"?uI(c,n*a,r):aI(c,e,t,n),f=l.map(W=>W.poly.length>=3&&c.dedans(W.x,W.y)),d=Sk(o==="voronoi"?n*a:n,s),h=(W,V)=>{const K=l[W],Z=K.nb[V];return Z>=0&&!!f[Z]&&fI(K,V)>=d},p=(W,V)=>{const K=l[W].nb[V];return K<0||!f[K]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((W,V)=>{if(!f[V]||m[V]>=0)return;const K=g.length;let Z=0;m[V]=K;for(const he=[V];he.length;Z++){const ie=he.pop();l[ie].nb.forEach((xe,oe)=>{h(ie,oe)&&m[xe]<0&&(m[xe]=K,he.push(xe))})}g.push(Z)});const y=g.indexOf(Math.max(...g));let x=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],k=0;if(l.forEach((W,V)=>{if(!f[V]||m[V]!==y)return;const K=W.poly.length,Z=he=>{const[ie,xe]=W.poly[he],[oe,Mt]=W.poly[(he+1)%K];return p(V,he)&&xe-Mt>=Math.abs(oe-ie)&&xe>Mt};for(let he=0;he<K;he++){if(!Z(he)||Z((he-1+K)%K))continue;let ie=he;for(;Z((ie+1)%K)&&(ie+1)%K!==he;)ie=(ie+1)%K;const xe=W.poly[he],oe=W.poly[(ie+1)%K],Mt=xe[1]-oe[1],Ce=Pk(n);if(Ce<i+2||Mt<2*Ce+2||Math.abs(oe[0]-xe[0])>.6*Mt)continue;const ws=Math.min(Math.max(W.y,oe[1]+Ce+1),xe[1]-Ce-1),UM=(xe[0]+oe[0])/2+Math.abs(ws-t/2)*3;if(UM>=w)continue;const OM=QM=>[xe[0]+(oe[0]-xe[0])*(xe[1]-QM)/Mt,QM],md=OM(ws-Ce),gd=OM(ws+Ce),NM=Math.max(md[0],gd[0])+Ce+1;S(W.poly,NM,md[1],gd[1])&&P(V,he,ie,Math.min(md[0],gd[0])-.5,ws-Ce-Ed,ws+Ce+Ed)&&(w=UM,x=V,M=he,b=ie,A=[md,gd],k=NM)}}),x<0)return null;{const W=l[x],V=W.poly.length;if(b!==M){const K=[];for(let ie=0;ie<V;ie++)(M<=b?ie>M&&ie<=b:ie>M||ie<=b)||K.push(ie);const Z=K.map(ie=>W.poly[ie]),he=K.map(ie=>ie===M?-1:W.nb[ie]);M=K.indexOf(M),W.poly=Z,W.nb=he}}const E=new Uint8Array(l.length);E[x]=1;for(const W=[x];W.length;){const V=W.pop();l[V].nb.forEach((Z,he)=>{h(V,he)&&!E[Z]&&(E[Z]=1,W.push(Z))})}l.forEach((W,V)=>{E[V]||(f[V]=!1)});const L=new Int32Array(l.length).fill(-1),T=[];l.forEach((W,V)=>{f[V]&&(L[V]=T.length,T.push({x:W.x,y:W.y,poly:W.poly,nb:[]}))});function P(W,V,K,Z,he,ie){for(let xe=0;xe<l.length;xe++){if(!f[xe]||m[xe]!==y)continue;const oe=l[xe],Mt=oe.poly.length;for(let Ce=0;Ce<Mt;Ce++)if(!h(xe,Ce)&&!(xe===W&&(V<=K?Ce>=V&&Ce<=K:Ce>=V||Ce<=K))&&l5(oe.poly[Ce],oe.poly[(Ce+1)%Mt],Z,he,ie))return!1}return!0}function S(W,V,K,Z){return[K+s,(K+Z)/2,Z-s].every(he=>U0(W,V,he)&&pI(W,V,he)>=s)}const R=[];l.forEach((W,V)=>{if(!f[V])return;const K=L[V];T[K].nb=W.nb.map((Z,he)=>h(V,he)?L[Z]:(Z>=0&&f[Z]&&Z>V&&R.push({base:[W.poly[he],W.poly[(he+1)%W.poly.length]],cases:[K,L[Z]]}),-1))});const F=[],$=l[x],I=$.poly[M],B=$.poly[(M+1)%$.poly.length];l.forEach((W,V)=>{f[V]&&W.poly.forEach((K,Z)=>{!p(V,Z)||V===x&&Z===M||F.push({a:K,b:W.poly[(Z+1)%W.poly.length],i:L[V],pris:!1})})});const q=(W,V)=>Math.abs(W[0]-V[0])<.01&&Math.abs(W[1]-V[1])<.01,_=[I,B];let O=B,U=[B[0]-I[0],B[1]-I[1]];for(let W=0;W<=F.length&&!q(O,I);W++){let V=null,K=1/0;for(const Z of F){if(Z.pris||!q(Z.a,O))continue;const he=[Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]],ie=Math.atan2(U[0]*he[1]-U[1]*he[0],U[0]*he[0]+U[1]*he[1]);ie<K&&(K=ie,V=Z)}if(!V)return null;V.pris=!0,_.push(V.b),O=V.b,U=[V.b[0]-V.a[0],V.b[1]-V.a[1]]}if(!q(O,I))return null;_[_.length-1]=I;for(const W of F)W.pris||R.push({base:[W.a,W.b],cases:[W.i,W.i]});const{haut:N,bas:re}=Cg(_,A),ke=[N,re].map(W=>{const[V,K,Z]=W,he=Math.hypot(K[0]-V[0],K[1]-V[1])<Wt.recolle,[ie,xe]=he?[K,Z]:[V,K];return xe&&xe[0]-ie[0]<-.5*Math.abs(xe[1]-ie[1])?null:ie});if(!ke[0]||!ke[1]||(A=[ke[0],ke[1]],!S($.poly,k,A[0][1],A[1][1])))return null;{const W=Math.min(A[0][0],A[1][0])-.5,V=A[0][1]-Ed,K=A[1][1]+Ed;for(let Z=1;Z<_.length;Z++)if(l5(_[Z-1],_[Z],W,V,K))return null}return{cases:T,cote:n,entree:L[x],contour:mI(_,r),bouche:A,xEntree:k,fixes:R,grille:null,creusage:{suite:Wt.suite,porte:Wt.porte}}}function hI(e,t,n,o,r,s){const i=n,a=Pk(n);if(a<r+2)return null;const c=Sk(n,o),l=Math.min(t*_i.hauteur/2,e*_i.largeur/2),f=Math.max(2,Math.floor(l/i-_i.coeur)),d=B=>(_i.coeur+B-1)*i,h=[1,_i.premier];for(let B=2;B<=f;B++){const q=h[B-1],_=2*Math.PI*(d(B)+i/2)/q,O=2*d(B)*Math.sin(Math.PI/(2*q));h.push(_>_i.dedouble*i&&O>=c?q*2:q)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,q)=>{const _=h[B];return p[B]+(q%_+_)%_},y=B=>m/h[B],x=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=B=>w+(B%m+m)%m*b,k=(B,q)=>{const _=A(q);return[x+B*Math.cos(_),M+B*Math.sin(_)]},E=(B,q)=>[x+B*Math.cos(q),M+B*Math.sin(q)],L=(B,q,_)=>{const O=Math.max(2,Math.ceil((_-q)*b*B/4)),U=A(q),N=[k(B,q)];for(let re=1;re<O;re++)N.push(E(B,U+(_-q)*b*re/O));return N.push(k(B,_)),N},T=d(f+1),P=Math.asin(a/T),S=E(T,Math.PI-P),R=E(T,Math.PI+P),F=()=>{const B=Math.max(1,Math.ceil((b/2-P)*T/4)),q=A(0),_=A(1),O=[k(T,0)];for(let U=1;U<B;U++)O.push(E(T,q+(Math.PI-P-q)*U/B));O.push(S,R);for(let U=1;U<B;U++)O.push(E(T,Math.PI+P+(_-Math.PI-P)*U/B));return O.push(k(T,1)),O},$=[];{const B=d(1),q=y(1),_=Array.from({length:_i.premier},(O,U)=>L(B,U*q,(U+1)*q));$.push({x,y:M,poly:_.map(O=>O[0]),nb:_.map((O,U)=>g(1,U)),arcs:_,fin:_.flatMap(O=>O.slice(0,-1))})}for(let B=1;B<=f;B++){const q=h[B],_=y(B),O=d(B),U=d(B+1);for(let N=0;N<q;N++){const re=N*_,ke=re+_,W=[],V=[],K=[];if(B===f){const oe=B===f&&N===0?F():L(U,re,ke);W.push(oe[0]),V.push(-1),K.push(oe)}else{const oe=h[B+1]/q,Mt=y(B+1);for(let Ce=0;Ce<oe;Ce++){const ws=L(U,re+Ce*Mt,re+(Ce+1)*Mt);W.push(ws[0]),V.push(g(B+1,N*oe+Ce)),K.push(ws)}}W.push(k(U,ke)),V.push(g(B,N+1)),K.push(null),W.push(k(O,ke)),V.push(B===1?0:g(B-1,Math.floor(N*h[B-1]/q))),K.push(L(O,re,ke).reverse()),W.push(k(O,re)),V.push(g(B,N-1)),K.push(null);const Z=[];W.forEach((oe,Mt)=>{const Ce=K[Mt];Ce?Z.push(...Ce.slice(0,-1)):Z.push(oe)});const he=A(re)+_*b/2,[ie,xe]=E((O+U)/2,he);$.push({x:ie,y:xe,poly:W,nb:V,arcs:K,fin:Z})}}const I=[];for(let B=0;B<m;B++){const q=$[g(f,B)].arcs?.[0];I.push({base:q,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:I,bouche:[R,S],xEntree:Math.max(R[0],S[0])+a+1,fixes:[],grille:null}}function pI(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=qf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function mI(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function gI(){const e=eI();if(e)return e;const t=u.width,n=u.height,o=Ye.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-je,xD:t+je}}let n1=0;const Eg=(e,t,n)=>e+(t-e)*n,yI=(e,t,n)=>{const o=j((n-e)/(t-e),0,1);return o*o*(3-2*o)},gt=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],hl=e=>e.cote==="bleue"?-1:1;function bI(e){const t=j(e,0,1);return j(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function xI(e){let t=pl(e);const n=Cx(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Lx(t,n),o++;return Math.max(1,o)}function wx(e){if(e.cote==="bleue")return e.bord0+u.dlXG+je;const t=u.dlLab,n=u.width+je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Ta(e,t,n){if(t<e.arc){const o=-Math.PI/2+hl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Rc(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function vI(e,t){return yI(e.necrose,e.cede,t)}function Tk(e,t,n){return t>=Le.jonction||n>=e.cede?0:vI(e,n)*(1-t/Le.jonction*.6)}function MI(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=u.dlFilD,l=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Le.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ta(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=j(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(gt(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function wI(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=xI(e),u.dlRetrait={bleue:!1,rouge:!1},n1=u.dlS,ae())return;const t=gI();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(MI(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function AI(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Ip(e){u.dlGrains.length<Le.grains&&u.dlGrains.push(e)}function u5(e,t,n){Ip({k:"fibre",cote:e.cote,x:t-hl(e),y:n,vx:-hl(e)*gt(15,65)/60,vy:gt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Dk(e,t,n,o,r){const s=Math.round(gt(30,42));Ip({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:gt(.6,1.3)})}function Sg(e,t,n,o){Ip({k:"cendre",cote:e.cote,x:t,y:n,vx:gt(o?-30:-18,o?30:18)/60,vy:(gt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:gt(.45,1)})}function kI(e,t,n,o){const r=Math.round(gt(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;Ip({k:"cendre",cote:e.cote,x:t,y:n,vx:gt(-6,6)/60,vy:(gt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:gt(.5,1.1),tient:r,suit:o})}function Pg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Bk(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?hl(e):-hl(e);s.px=s.x-a*Le.fouet*i*n}}function Bk(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+gt(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function CI(e,t,n){const o=u.height,r=u.dlS,s=wx(e),i=t.xPente-Nf(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*j(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=j((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Eg(Uf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Eg(Of(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,j(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,j(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&Bk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,Pg(e,n))}function LI(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(gt(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(gt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+Eg(Le.defaitMin,Le.defaitMax,j(i,0,1))*gt(.85,1)}}function EI(e,t){const n=u.dlS,o=u.dlXG,r=u.width+je,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Nf(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Uf,Of]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function SI(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function PI(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=n1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+je;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<l&&U0(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of EI(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(SI([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,x=d.y+(h.y-d.y)*g;p?kI(e,y+gt(-1.2,1.2),x+gt(-1.2,1.2),a):Sg(e,y,x,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=gt(10,50)/60;Dk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function TI(e,t,n){const o=e.pts.length-1,r=hl(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(Rc(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,k]=h.ph;g+=Le.tord*(Math.sin(7.3*l+w)+.7*Math.sin(12.9*l+A)),y+=Le.tordY*Math.sin(9.1*l+k)}const x=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*x,b=(h.y-h.py)*x;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*Tk(e,h,t)),y=m.x-p.x,x=m.y-p.y,M=Math.hypot(y,x)||1e-6,b=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*b,m.y-=x*b):(p.x+=y*b/2,p.y+=x*b/2,m.x-=y*b/2,m.y-=x*b/2)}for(let h=1;h<=o;h++){const p=me(e,h);Rc(e,h,t)?[p.x,p.y]=Ta(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Rc(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);Rc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function DI(e,t,n){const o=wx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*bI(t/Math.max(1,Le.decolle*u.dlFilD)),e.sHaut>=e.long&&Pg(e,t)):n?CI(e,n,t):Pg(e,t),e.lache<0)){const[s,i]=Ta(e,e.sHaut,o);if(e.sHaut>0&&u5(e,s,i),e.sBas<e.long){const[a,c]=Ta(e,e.sBas,o);u5(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&LI(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(TI(e,t,o),e.cote==="rouge"&&n&&PI(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*Le.jonction));Dk(e,s.x,s.y,gt(-18,18)/60,gt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Sg(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Sg(e,c,l,!0)}}function BI(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function RI(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)DI(r,e,t);u.dlFils=u.dlFils.filter(r=>!BI(r,e));const n=u.dlS-n1;n1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const _p=6,Rk=Math.PI/6,f5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function nh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function d5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function h5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Fk(e,t,n,o,r){const s=d5(e,t,n),i=d5(e,t,o),a=h5(e,t,n),c=h5(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),x=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=x;b++){const w=b/x,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function Ax(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const FI=Math.PI/9;function o1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Ax(e[a-n],e[a],e[a+n]),s>FI))break}return r}function p5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Ax(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=nh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(o1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(o1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),x=Math.min(t,g,y);for(;f<e.length&&a[f]<m-x;)l.push(e[f++]);for(l.push(...Fk(e,a,m-x,m+x,e[h]));f<e.length&&a[f]<=m+x;)f++});f<e.length;)l.push(e[f++]);return l}function m5(e,t,n=_p){const o=nh(e),r=nh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,o1(a,c,-1,l),o1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=nh(a),h=Fk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,x)=>o[x]<s-f),g=t.filter((y,x)=>r[x]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const g5=()=>!1;function $I(e,t=_p,n=!1,o=Rk,r=g5,s=g5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!f5(c,a))&&i.push(a)}if(n){for(;i.length>2&&f5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,x]=i[(p+1)%i.length],M=Math.hypot(y-m,x-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return p5([d,...h,d],t,o,r,s)}return i.length<3?i:p5(i,t,o,r,s)}const II=.12,y5=.14;function b5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function $k(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function _I(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function qI(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=_I($k(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-y5,Math.min(y5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*II}}}const je=.75,Yo=e=>{const t=j(e,0,1);return t*t*(3-2*t)};function Da(){return te.boule+.75}function UI(e){return Math.max(0,(e-2*Da()-1)/2)}function OI(e,t,n){let o=Math.max(5,Math.floor(t*te.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*te.largeur,r*te.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-te.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+je,xPente:Math.min(l-n,Math.max(n,e*te.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function x5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=Zu(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-te.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*te.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const NI=["rectangle","grille","voronoi","rond"];function QI(e,t=Fe){const n=NI.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*GI(e,t,n,o,r){if(o==="rond"){const i=hI(e,t,n,Da(),Pe,r);if(i)return{plan:x5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=dI(e,t,n,o,r,Da(),Pe);if(a)return{plan:x5(e,t,a),forme:a};yield}const s=OI(e,t,n);return{plan:s,forme:rI(s)}}let Ik=null;function Gre(e){Ik=e}function Uf(e,t,n){return n>=e.xBouche?null:_k(e,n,t/2-e.demi,e.milieu-e.g)}function Of(e,t,n){return n>=e.xBouche?null:_k(e,n,t/2+e.demi,e.milieu+e.g)}function Nf(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function _k(e,t,n,o){const r=Nf(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Wc=e=>1<<e;function kx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function v5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of kx(e,s))e.ouvert[s]&Wc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ba(e,t){const n=e.cases[t];return[n.x,n.y]}function jI(e,t){return kx(e,t).filter(([,n])=>e.ouvert[t]&Wc(n)).length}function zI(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),T=f[L],P=kx(e,T).filter(([F])=>!l[F]);if(!P.length){f.splice(L,1);continue}const[S,R]=P[Math.floor(t()*P.length)];c[T]=c[T]|Wc(R),c[S]=c[S]|Wc(s[S].nb.indexOf(T)),l[S]=1,f.push(S)}const d=v5({cases:s,ouvert:c},i),h=Array.from({length:a},(L,T)=>T).filter(L=>L!==i&&jI({cases:s,ouvert:c},L)===1).sort((L,T)=>d[T]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=v5({cases:s,ouvert:c},p),g=Lg(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,x,M,b]=Zu(g),w={x0:y,y0:x,x1:M,y1:b},A=Cg(g,e.bouche);let k=e.cote;s.forEach((L,T)=>{L.poly.forEach((P,S)=>{if(!(c[T]&Wc(S)))return;const R=L.poly[(S+1)%L.poly.length];k=Math.min(k,Math.hypot(R[0]-P[0],R[1]-P[1]))})});const E={cases:s,cote:e.cote,ploie:UI(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:e2(s.map(L=>Zu(L.fin??L.poly)),w,e.cote,0),seauxMurs:e2([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=HI(E,e.fixes,t),E.joints=VI(E.murs,g),e.grille||(E.contour=WI(e.contour,E.joints),E.enroule=Cg(Lg(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=e2(E.murs.map(L=>Zu(L.base)),w,e.cote,2*Da()+E.ploie),E}function VI(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=qf(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function JI(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function qk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function WI(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function HI(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=Ba(e,e.entree),[d,h]=Ba(e,e.sortie),p=[],m=(g,y,x)=>{const[M,b]=x[0],[w,A]=x[x.length-1],E=Math.hypot(M-l,b-f)<=Math.hypot(w-l,A-f)?x:[...x].reverse(),[L,T]=E[0],[P,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,T-h)<=Math.hypot(P-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((x,M)=>{if(x<=y||r[y]&Wc(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,x,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,x]}of t)m(y,x,[...g]);return p}function Ra(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,x=(a+l)/2,M=Math.sin(.018*y+.011*x+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=T=>{const P=Math.pow(Math.sin(Math.PI*T),1.3),S=Math.sin(Math.PI*T+o*.03+t*6);return r*n*P*(.8*b+.2*S)},A=[];if(e.length===2){for(let T=0;T<=s;T++){const P=T/s,S=w(P);A.push([i+f*P+p*S,a+d*P+m*S])}return A}const k=[0];for(let T=1;T<e.length;T++){const[P,S]=e[T-1],[R,F]=e[T];k.push(k[T-1]+Math.hypot(R-P,F-S))}const E=k[k.length-1];let L=1;for(let T=0;T<=s;T++){const P=T/s,S=P*E;for(;L<e.length-1&&k[L]<S;)L++;const[R,F]=e[L-1],[$,I]=e[L],B=Math.hypot($-R,I-F)||1,q=T===s?1:(S-k[L-1])/B,_=w(P);A.push([R+($-R)*q-(I-F)/B*_,F+(I-F)*q+($-R)/B*_])}return A}function Qf(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(j((e-te.mouDebut)/(1-te.mouDebut),0,1),1.2)}function Uk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=j(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const x=Math.hypot(i,a)||1;g=-a/x,y=i/x}return e.x=f+g*t,e.y=d+y*t,[g,y]}function M5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=Uk(e,t,s,i,a,c);l&&o(l)}}function Ok(e){return Math.ceil($p(e)/4)}function YI(e,t,n,o,r){const s=Da(),i=e.ploie,a=Ek(e.seauxMurs,t.x,t.y);for(const c of e.contour)M5(t,s,Ra(c.base,c.graine,n,o,i,Ok(c.base)),r);for(const c of a){const l=e.murs[c];M5(t,s,Ra(l.base,l.graine,n,o,i),r)}XI(e,t,s)}function XI(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=qf(h,p,m,g,t.x,t.y),x=Math.hypot(t.x-y[0],t.y-y[1]);if(x<i){i=x,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=U0(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function KI(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*te.elan)*(1-te.frottement),i.vy=(i.vy+o*te.elan)*(1-te.frottement);const a=Math.hypot(i.vx,i.vy);a>te.vMax&&(i.vx*=te.vMax/a,i.vy*=te.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,YI(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+te.rebond)*d*l,i.vy-=(1+te.rebond)*d*f)});return i}function ha(e){return e.cote*.42}function ZI(e,t,n){const[o,r]=Ba(e,e.sortie);return Math.hypot(t-o,n-r)<ha(e)}function r1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>Ra(l.base,l.graine,t,n,o,Ok(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(qk(e,g[0],g[1])||Ax(p[p.length-2],g,m[1])<=Rk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=m5(s[f],s[l]);continue}const[y,x]=m5(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(x,h.rebours)}return s}function Nk(e,t,n){return Lg(r1(e,t,n),e.contour.map(o=>o.rebours))}function Qk(e,t,n){const o=te.sortie,r=ha(e);if(n<o.effaceFin){const[a,c]=Ba(e,e.sortie),l=j((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=j((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Yo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=j((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=j((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=j((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function qp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return e_(h)}function e_(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function t_(e,t,n){return t+n>=e.xGoulot}function n_(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return Yo(Math.min(1,e/te.paniqueMonte))}return 0}function o_(e){return e.xEntree-Da()+.5}function Gk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Uf(e,t,f+m),y=Of(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=j(s,d+i,Math.max(d+i,h-i));return[l,p]}function Cx(e,t){const n=e/(te.arriveeMax-te.freinage/2);return Math.max(.5,t,n)}function Lx(e,t){const n=Math.max(.5,t),o=n*te.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Gf(e){const t=1-u.dlS/pl(e);return j((t-.45)/.5,0,1)}function jk(e,t){return Yo((e-.1-.6*t)/.3)}function r_(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,mn=null,Xl(),Dp()}let mn=null;function s_(){const e=u.width,t=u.height;if(mn&&(mn.W!==e||mn.H!==t)&&(mn=null),!mn){const n=Fh("formeDedale"),o=Ik??QI(u.dlForme,n),r=Fh("dedale");mn={W:e,H:t,forme:o,rng:r,essais:GI(e,t,zk(te.cases),o,r),trace:null}}if(!mn.trace){const n=mn.essais.next();return n.done&&(mn.trace=n.value),!1}return!0}function zk(e){return e[Math.min(u.dlCompte,e.length-1)]}function i_(){const e=s_(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<te.blanc||!e||!mn?.trace)return;const{plan:o,forme:r}=mn.trace;u.dlForme=mn.forme,u.dlPlan=o,u.dlLab=zI(r,mn.rng),mn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=pl(o),u.dlXG=-je,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(zk(te.chrono)*60),u.dlChrono=u.dlChronoMax,wI(o)}function pl(e){return u.width+je-e.xPente+Nf(e)+10}function jf(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,AI(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,Ef(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=C6,u.invulnTimer=90)}function a_(e){(u.dlBoule>0||c_(u.dlS,Cx(pl(e),u.currentSpeed))<=te.mue+te.roulade||t_(e,u.birdX-u.dlS,Pe))&&Vk()}function c_(e,t){let n=0;for(;e>0&&n<1e4;)e=Lx(e,t),n++;return n}function Vk(){const e=u.dlBoule+1/te.mue;u.dlBoule=e>1-1e-9?1:e}function l_(){return Pe+(Da()-Pe)*u.dlBoule}function u_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Uf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Of(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function f_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*te.elan)*(1-te.frottement),c.vy=(c.vy+i*te.elan)*(1-te.frottement);const l=Math.hypot(c.vx,c.vy);l>te.vMax&&(c.vx*=te.vMax/l,c.vy*=te.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+te.rebond)*p*d,c.vy-=(1+te.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[x,M,b,w]of u_(e,t,n,o,c.x,a)){const A=Uk(c,a,x,M,b,w);A&&f(A)}const[h,p]=Gk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function d_(e,t,n,o){const r=u.birdX,s=u.birdY;a_(e);const i=l_();if(u.dlBoule>0){const a=o>1?1/o:1,c=f_(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=qp(u.dlRot,c.x-r,c.y-s,te.boule);return}if(o>.001){const a=oi*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=Gk(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function h_(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Zb(u)&&(u.dlTimer--,u.dlTimer<=0&&r_());return}if(u.dlPeurT++,u.dlPhase==="calme"){i_();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){jf(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Lx(u.dlS,Cx(pl(o),u.currentSpeed));const i=1-u.dlS/pl(o);u.dlXG=-je+(o_(o)+je)*i,d_(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/te.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){Vk(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=KI(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Qf(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=qp(u.dlRot,l.x-a,l.y-c,te.boule),ZI(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*te.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=Ba(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-Yo((s/te.porte-.05)/.4),s>=te.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,y_(r));return}if(u.dlPhase==="teleporte"){b_(r,s);return}p_(s)}function p_(e){const t=lr;if(e===t.detache&&(lx()||(u.lives--,u.lives>0&&u.coups++),xR(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){Ex(e),e>=t.finPartie&&(u.lives=0,is(),jf(!1),Ri.onDeath());return}e>=t.detache&&!ae()&&u.porteur?m_(e):g_(e)}function m_(e){const t=lr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)B8(n,o,r);if(e<t.accroche){Ex(e);return}const[s,i]=mR(n,o,r);e>t.accroche&&(u.dlRot=qp(u.dlRot,s-u.birdX,i-u.birdY,te.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+te.boule*3?0:1,e>=Gs.mue&&(u.dlBoule=Math.max(0,1-(e-Gs.mue)/t.formation)),e>=Gs.mueFin&&(u.lookX=0,u.lookY=-1),e>=Gs.vol&&jf(!0)}function g_(e){const t=lr.repli;if(e<t.remonte){Ex(e);return}u.dlEchelle=1,Ap(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&jf(!0)}function Ex(e){e<=te.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+te.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function y_(e){const t=Qf(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...r1(e,t,n).map((r,s)=>b5(r,e.contour[s].chute)),...e.murs.map(r=>b5(Ra(r.base,r.graine,t,n,o,10),r.graine))]}function b_(e,t){const n=te.sortie,o=Qk(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+je+.5}:null;for(const a of u.dlDebris)qI(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=ha(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=j((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=qp(u.dlRot,c-u.birdX,0,te.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-j(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&jf(!0)}const Up=-1,Jk=-2,w5=new WeakMap;function vi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function x_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Sd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function v_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=qf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function M_(e,t){const n=t[0],o=t[t.length-1],r=x_(t);for(const a of Ek(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(Sd(l,n)&&Sd(f,o)||Sd(l,o)&&Sd(f,n))return a}let s=Jk,i=.05;return e.contour.forEach((a,c)=>{const l=v_(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function w_(e,t){const n=$p(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Wk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=vi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Hk(e,t,n,o){const r=Wk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Yk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Xk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function A5(e,t,n){const o=vi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const A_=.7;function k5(e,t,n){const o=vi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>A_*Math.abs(i-r)}function zf(e){const t=w5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil($p(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let x=0;x<d;x++)h[x]=o[f]&1<<x?Up:M_(e,vi(l,x));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([x,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=x*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=Zu(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,x=l.rebours?p-g:g-p;Math.abs(x)<=Math.abs(y)?y>0&&a.couches.push(d):x>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Hk(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:w_(vi(l,h[1].k),1.5),yc:h[1].y})}),w5.set(e,a),a}function Vf(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-te.effondre):0}function C5(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Gf(e)>0;case"jeu":case"porte":return!0;case"effondre":return Vf()===0;default:return!1}}function Op(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return Yo(Gf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Yo(Vf()/(vn.retombee*60));default:return 0}}function k_(){const e=u.dlLab,t=Op();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=zf(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||U0(l,f-n,d)||U0(l,f-n,d-h))}}const Pd=0,Tg=1,Pu=2,Hc=3,sr=vn.gouttes*2,C_=169,L5=1.2,L_=.035;function Kk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Zk=(()=>{const e=Kk(53);return Array.from({length:sr},()=>({l:4+e()*5,v:e()}))})();function E_(){return{lab:null,alea:Kk(4321),x:new Float32Array(sr),y:new Float32Array(sr),al:new Float32Array(sr),mode:new Uint8Array(sr).fill(Hc),dir:new Int8Array(sr),cible:new Float32Array(sr),ici:new Int16Array(sr),bord:new Int16Array(sr)}}function eC(e){return Math.min(sr,Math.round(vn.gouttes*e.cases.length/C_))}function tC(e,t,n,o){return Ra(e.base,e.graine,t,n,o,e.n)}function nC(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=tC(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,x=Math.min(g-1,Math.floor(y)),M=h[x][1],b=h[x+1][1];return M+(b-M)*(y-x)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,x]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=x+(b-x)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:Yk(h,t)}function oC(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(A5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Up)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return A5(f,p,d)?{i:l,k:p,passe:!0}:null}function S_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(k5(e.cases[n],o,g))return null;let y={i:n,k:o},x=0;for(let M=0;M<s;M++){const b=oC(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if(k5(w,b.k,g))return null;b.passe&&x++;const A=t.bords[b.i]?.[b.k];if(A===Up)return{d:x,ligne:vi(w,b.k)};if(A===Jk)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=P_(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const E5=1.5;function P_(e,t){const[n,o]=Xk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-E5){a=d;continue}a=f===h?l:l+(d-l)*(i-E5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function S5(e){e.lab=null,e.mode.fill(Hc),e.al.fill(0)}function T_(e){const t=u.dlLab;if(!t){e.lab&&S5(e);return}e.lab!==t&&(S5(e),e.lab=t);const n=Op(),o=Vf()>0,r=zf(t),{cases:s}=t,i=eC(t),a=Qf(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>nC(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Zk[p].v*.8)*vn.chute;if(m===Hc){if(n<=0||o||e.alea()>L_)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),k=b+A+e.alea()*(w-2*A),E=Wk(s[M],k)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(L>=0?h(L,k,E.y):E.y)+2,e.mode[p]=Pd,e.al[p]=0;continue}const x=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Hc:Pd;continue}if(m===Pd){const M=e.x[p];let b=e.y[p]+y;const w=Hk(s[x],M,e.y[p],f)?.[1];if(!w)e.mode[p]=Pu;else{const A=r.bords[x]?.[w.k];if(A>=0){const k=h(A,M,w.y)-L5;if(b>=k){b=k;const E=S_(t,r,x,w.k,e.alea);E?(e.mode[p]=Tg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=Pu}}else b>=w.y&&(A===Up?e.ici[p]=s[x].nb[w.k]:e.mode[p]=Pu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Tg){const M=e.dir[p],b=e.x[p]+M*vn.glisse;let w=x,A=e.bord[p],k=!1;for(let E=0;E<32;E++){const[L,T]=Xk(vi(s[w],A));if(M<0?b>=L:b<T)break;const P=oC(t,r,w,A,M);if(!P){k=!0;break}w=P.i,A=P.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,k)e.mode[p]=Pu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,b,Yk(vi(s[w],A),b))-L5);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=Pd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Hc)}}}function D_(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Gf(e):1,s:t?u.dlS:0,tau:Vf(),mol:Qf(),q:u.dlJeuT,reduit:ae()}}const P5=14;function B_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*$p(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function R_(e,t){const n=zf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:jk(t.f,a.rang);d>.001&&i.push(B_(a.base,d));continue}const c=tC(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=P5*(1-Math.exp(-l/P5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const rC=5;function F_(e,t,n,o){const r=zf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:nC(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+vn.respire*.35*Math.sin(n*.021+i*1.7),p=vn.brumeHaut*e.cote*h*(1-o/rC),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function $_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Nk(e,t.mol,t.q)]}const Cn=16,t2=8,n2=4;let Fr=null;function I_(e,t){if(!Fr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Fr={c:n,x:o}}return(Fr.c.width!==e||Fr.c.height!==t)&&(Fr.c.width=e,Fr.c.height=t),Fr.x}function pu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function __(e,t){const n=u.dlLab,o=u.dlPlan,r=Op();if(!n||!o||r<=.001)return;const s=zf(n),i=D_(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Nk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:$_(n,i))pu(e,[F],m,g),e.fill();e.globalAlpha=1;const x=c>0?Yo(c/(vn.retombee*60)):0,M=l?1:1+(vn.resserre-1)*(1-r),b=vn.portee*n.cote*(a?M:1)*(1+1.2*x),w=a?.35+.65*r:1-x,A=2/vn.flou,k=Math.ceil((h+2*Cn)*A),E=Math.ceil((p+2*Cn)*A),L=I_(k,E);if(!L||!Fr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,k,E),L.setTransform(A,0,0,A,(Cn-f)*A,(Cn-d)*A);const T=s.droit||c>0?null:y??n.tour;T&&(L.save(),pu(L,[T]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:P,debout:S}=R_(n,i);for(let F=0;F<t2;F++){const $=(F+1)*b/t2;L.globalAlpha=.04+.42*(1-F/t2),L.lineWidth=$,pu(L,P,0,$/2),L.stroke()}for(let F=0;F<n2;F++){const $=(F+1)*b*.5/n2;L.globalAlpha=(.06+.5*(1-F/n2))*vn.debout,L.lineWidth=$,pu(L,S,-$/2,0),L.stroke()}for(let F=0;F<rC;F++)L.globalAlpha=vn.brume*.24*(a?r:1),pu(L,F_(n,i,t.image,F)),L.fill();T&&L.restore();const R=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,$)=>R.addColorStop($/Math.max(1,t.teintes.length-1),F)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=R,L.fillRect(f-Cn,d-Cn,h+2*Cn,p+2*Cn),e.globalAlpha=w,e.drawImage(Fr.c,0,0,(h+2*Cn)*A,(p+2*Cn)*A,m+f-Cn+i.s,g+d-Cn,h+2*Cn,p+2*Cn),e.globalAlpha=1}function q_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Vf()>0?1:Op();if(a<=0)return;const c=eC(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Hc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,x=Zk[p].l;e.moveTo(g,y),t.mode[p]===Tg?e.lineTo(g-t.dir[p]*x*.8,y):t.mode[p]===Pu?e.lineTo(g+.5,y):e.lineTo(g,y-x),h=!1}h||(e.strokeStyle=r(vn.encreGouttes*a*d/f),e.stroke())}}const U_=2026,O_=7e3,N_=2200,Td=1500,T5=10,Yc=.4,Q_=2,G_=8e6;function j_(e,t,n){return n*Yc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function z_(e,t,n){const o=e*2*t*(1+2*Yc),r=Math.min(Q_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(G_/o)):r}function*V_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Yc),i=z_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=Ei(U_),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Kt.fond,c.fillRect(0,0,r,s);const d=(M,b,w,A,k)=>{for(const E of[0,-s,s])if(!(E&&(b+E+w<=0||b+E-w>=s)))for(const L of[-r,0,r]){const T=c.createRadialGradient(M+L,b+E,0,M+L,b+E,w);T.addColorStop(0,`rgba(${A},${k})`),T.addColorStop(1,`rgba(${A},0)`),c.fillStyle=T,c.fillRect(M+L-w,b+E-w,2*w,2*w)}},h=M=>j_(M,r,n);for(let M=0;M<6;M++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Kt.nebuleuses[0]:Kt.nebuleuses[1],.12);yield;for(let M=0;M<90;M++){const b=l()*r;d(b,h(b)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Kt.lueurs[0]:Kt.lueurs[1],.07),M%T5===T5-1&&(yield)}for(let M=0;M<O_;M++){const b=l()*r,w=h(b)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Kt.etoiles[0]:Kt.etoiles[1]},${.25+l()*.6})`,c.fillRect(b,w,l()<.94?.8:1.5,l()<.94?.8:1.5),M%Td===Td-1&&(yield)}for(let M=0;M<40;M++){const b=l()*r;d(b,h(b)+f()*n*.04,(.04+l()*.08)*n,Kt.poussiere,.5)}yield;for(let M=0;M<N_;M++){c.fillStyle=`rgba(${Kt.etoiles[0]},${.2+l()*.55})`;const b=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,b,b),M%Td===Td-1&&(yield)}const p=r*.3,m=n*Yc+n*.22,g=n*.07;c.beginPath(),c.arc(p,m,g,0,Math.PI*2),c.fillStyle=Kt.planete,c.fill();const y=c.createRadialGradient(p+g*.5,m-g*.3,g*.2,p+g*.2,m,g*1.3);y.addColorStop(0,`rgba(${Kt.fondRgb.join(",")},0)`),y.addColorStop(1,`rgba(${Kt.fondRgb.join(",")},0.85)`),c.fillStyle=y,c.fill();const x=e.createPattern(a,"repeat");return x?{motif:x,periode:r,marge:n*Yc,densite:i}:null}const sC=Math.PI*2;function Sx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Ya(e){return Math.abs(Sx(e))}function Jf(e){if(Sx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Px(e){return Math.max(qe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Tx(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function J_(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),x=a(m,g);if(y>=0&&l.push(d,h),y>=0!=x>=0){const M=y/(y-x);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function iC(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Dx(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*sC;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function s1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function W_(e){return YR(qe.pas)*e}function aC(e,t){return{parts:Math.max(qe.partsMin.rond,Math.round(sC*e/t)),anneaux:Math.max(qe.anneauxMin,Math.round(e/t))}}function H_(e,t,n,o){const{parts:r}=aC(n,o);return Dx(e,t,n,Math.max(Px(n),3*r))}function cC(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*qe.bougeX*a:0,m=h%s?(i()-.5)*qe.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function lC(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function Y_(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const X_=1e-6;function K_(e,t){const n=t.length/2,o=Sx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<X_)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,x=r[2*y],M=r[2*y+1],b=f(m,g),w=f(x,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(x-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const Z_=1e-6,eq=64;function Dg(e,t,n,o){const[r,s,i,a]=iC(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of cC(r,s,i,a,c,l,o)){const h=K_(d,e);h.length&&Ya(h)>Z_&&f.push(h)}if(f.length>=n||c*l>=eq)return f;c++,l++}}function tq(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function D5(e,t,n,o){if(Y_(e))return Dg(e,t,n,o);const[r,s]=Tx(e),i=Math.max(n,Math.round(tq(e)/t)),a=Math.max(qe.anneauxMin,Math.round(Math.sqrt(Ya(e)/Math.PI)/t));return lC(r,s,e,i,a,o)}function B5(e,t,n,o,r){const{parts:s,anneaux:i}=aC(n,o);return lC(e,t,H_(e,t,n,o),s,i,r)}function Np(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function nq(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Np(e)&&!e.ar}function oq(e){return Np(e)&&!!e.ar||e.t==="heart"}const Bx=2;function i1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Wf(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Hf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function rq(e,t,n,o){return sq(e,t,W_(n),o).map(Jf)}function sq(e,t,n,o){const r=e.y??0,s=qe.partsMin;if(e.t==="dot"&&!e.ar)return B5(e.x,r,(e.s??0)*.5,n,o);if(Np(e)&&!e.ar)return D5(uC(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of ms(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...cC(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ge,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...Dg(f,n,s.forme,o),...Dg(d,n,s.forme,o)]}case"bomb":return B5(e.x,r,Wf(e),n,o);case"bombsq":{const i=Hf(e),a=s1(e.x-i,r-i,2*i,2*i,3,qe.pointsCoin);return D5(a,n,s.carre,o)}default:return[]}}function uC(e){return Jf(fC(e))}function fC(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Dx(e.x,t,n*.5,Px(n*.5));case"square":return s1(e.x-n/2,t-n/2,n,n,4,qe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return s1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,qe.pointsCoin)}default:return[]}}function iq(e,t){const n=e.y??0;if(Np(e))return[fC(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of ms(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=dC(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Wf(e);return[Dx(e.x,n,o,Px(o))]}case"bombsq":{const o=Hf(e);return[s1(e.x-o,n-o,2*o,2*o,3,qe.pointsCoin)]}default:return[]}}function dC(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const R5=Math.PI*2,Tu=(e,t,n)=>e+(t-e)*n,aq={obstacle:1,zephyr:Ge.course},cq=e=>e==="obstacle"||e==="zephyr",hC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function lq(e){return _t.voyage/z*(.75+.5*e())}function uq(e){return(e()<.5?-1:1)*_t.tourne*(.6+.8*e())}function or(e,t,n,o,r,s,i){const{sorte:a}=o;if(!cq(a))return fq(e,t,n,o,r,s,i);let c=lq(r)*aq[a],l=uq(r),f=(r()-.5)*6;const d=_t.desordre;c*=Tu(1,.5+1.3*r(),d),l*=Tu(1,.4+1.4*r(),d)*(r()<.18*d?-1:1),f*=Tu(1,.5+2.5*r(),d);const h=Tu(_t.aplati,.3+.7*r(),d),p=(r()-.5)*1.1*d,m={f:1+3*r(),ph:r()*R5,a:.22*d},g=r()*R5,y=_t.flotte*d*s,x=[Math.cos(g)*y,(Math.sin(g)-.6)*y],M=s*s,b=i===void 0?_t.aireDuBandeau/_t.aireBouchee:M>0?i/M/_t.aireBouchee:0;return{x:e,y:t,tb:n,T:c,tour:l,rot:f,plat:h,incl:p,ond:m,flotte:x,aire:i??1/0,poids:b}}function fq(e,t,n,o,r,s,i){const a=nc.duree/z*(.7+.6*r()),c=(r()-.5)*2*nc.ecart,l=nc.loin*s*(.4+.6*r()),f=(r()-.5)*2*nc.tourne,d=n*z/X.montee/nc.grandit,h=i===void 0?1:Tu(nc.petit,1,hC(d)),p={x:e,y:t,tb:n,T:a,tour:0,rot:f,plat:1,incl:0,ond:{f:0,ph:0,a:0},flotte:[0,0],eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function Rx(e){return!e.eclat&&e.aire>=_t.echoAire}function Fx(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1)||e.plat<=0)return null;if(e.eclat)return dq(e,e.eclat,s,n,o,r);const i=Math.cos(e.incl),a=Math.sin(e.incl),c=e.x-n,l=e.y-o,f=c*i+l*a,d=(-c*a+l*i)/e.plat,h=Math.hypot(f,d),p=Math.atan2(d,f),m=hC(s/.3),g=Math.sin(s*Math.PI*e.ond.f+e.ond.ph)*(1-s)*m,y=h*(1-s**1.6)*(1+e.ond.a*g),x=p+e.tour*s*s,M=Math.cos(x)*y,b=Math.sin(x)*y*e.plat,w=Math.sin(Math.PI*Math.min(1,s/.3))*(1-s),A=n+M*i-b*a+e.flotte[0]*w,k=o+M*a+b*i+e.flotte[1]*w,E=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return E.x=A,E.y=k,E.e=Math.max(.05,(1-s)**.6),E.rot=e.rot*s,E.u=s,E.vers=Math.atan2(o-k,n-A),E}function dq(e,t,n,o,r,s){const i=Math.atan2(e.y-r,e.x-o)+t.dev,a=t.loin*(1-(1-n)**3),c=s??{x:0,y:0,e:0,rot:0,u:0,vers:0};return c.x=e.x+Math.cos(i)*a,c.y=e.y+Math.sin(i)*a,c.e=t.e0*(1-n*n),c.rot=e.rot*n,c.u=0,c.vers=0,c}function pC(e,t){if(e.eclat)return 0;const n=e.tb+e.T;return n<=t&&n>t-_t.bouchee/z?e.poids:0}function a1(e,t){let n=0;for(const o of e)n+=pC(o,t);return Math.min(_t.poulsMax,n*_t.pouls)}function wo(e){return e/X.ecranRef}const ct=375,mC=(e,t,n)=>e+(t-e)*n,hq=(e,t)=>(e%t+t)%t,rn=de.depart.length;function gC(e){const t=Math.round(de.depart[e]*X.montee/z);return{debut:t,fin:t+Math.round(de.fenetre*X.montee/z)}}const pq=Array.from({length:rn},(e,t)=>gC(t));function Mn(e){return pq[e]??gC(e)}function mq(e,t){const{debut:n,fin:o}=Mn(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function gq(e,t){return t>=Mn(e).fin}function c1(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function qn(e,t,n,o,r){return r.vit[e]*(n.d0+c1(o,t))/n.s0}function ml(e,t,n){const o=e.cretes[t],r=hq(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return mC(o[s],o[s+1],r-s)}function Yf(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Dd(e,t,n){const o=de.pas[e];return[(t+(Ie(e,t,n,0)-.5)*de.bouge)*o,(n+(Ie(e,t,n,1)-.5)*de.bouge)*o]}function F5(e,t){let n=1/0,o=-1/0;for(let r=0;r<4;r++){const[s,i]=e[r],[a,c]=e[(r+1)%4];if(t<Math.min(s,a)||t>Math.max(s,a))continue;const l=a===s?Math.min(i,c):mC(i,c,(t-s)/(a-s)),f=a===s?Math.max(i,c):l;n=Math.min(n,l),o=Math.max(o,f)}return[n,o]}function $x(e,t,n){const o=de.pas[t],r=e.flou[t],s=Math.floor((Yf(e,t)-r)/o)-1,i=Math.ceil(ct/o)+1,a=[];for(let c=s;c<i;c++){const l=[Dd(t,n,c),Dd(t,n+1,c),Dd(t,n+1,c+1),Dd(t,n,c+1)];if(Math.min(l[0][1],l[1][1])>=ct)continue;const f=Math.min(l[0][0],l[3][0]),d=Math.max(l[1][0],l[2][0]);let h=1/0,p=-1/0;const m=x=>{const M=ml(e,t,x);h=Math.min(h,M),p=Math.max(p,M)};m(f),m(d);for(let x=Math.ceil(f/2)*2;x<d;x+=2)m(x);const g=Math.max(l[2][1],l[3][1]);if(h-r>=g)continue;const y=l.flat();p<=Math.min(l[0][1],l[1][1])?a.push($5(t,n,c,y,y)):a.push($5(t,n,c,h>=g?[]:yq(e,t,l),y))}return a}function yq(e,t,n){const o=Math.min(n[0][0],n[3][0]),r=Math.max(n[1][0],n[2][0]),s=[o,n[0][0],n[3][0],n[1][0],n[2][0],r];for(let h=Math.ceil(o/2)*2;h<r;h+=2)s.push(h);s.sort((h,p)=>h-p);const i=h=>{const[p,m]=F5(n,h),g=ml(e,t,h);return[g-p,g-m]};for(let h=s.length-1;h>0;h--){const p=s[h-1],m=s[h];if(m-p<1e-6)continue;const g=i(p),y=i(m);for(let x=0;x<2;x++)g[x]*y[x]<0&&s.push(p+(m-p)*g[x]/(g[x]-y[x]))}s.sort((h,p)=>h-p);const a=[],c=[],l=[];let f=!1;for(const h of s){if(l.length&&h-l[l.length-1]<1e-6)continue;const[p,m]=F5(n,h);if(!(m>=p))continue;const g=Math.min(m,Math.max(p,ml(e,t,h)));g<m-1e-6&&(f=!0),l.push(h),a.push(g),c.push(m)}if(!f)return[];const d=[];for(let h=0;h<l.length;h++)d.push(l[h],a[h]);for(let h=l.length-1;h>=0;h--)d.push(l[h],c[h]);return d}function bq(e,t){const n=e.length/2;if(n<=4)return[...e];const o=l=>e[2*(l%n)],r=l=>e[2*(l%n)+1];let s=0,i=-1;for(let l=1;l<n;l++){const f=Math.hypot(o(l)-o(0),r(l)-r(0));f>i&&(i=f,s=l)}const a=new Set([0,s]),c=(l,f)=>{const d=o(l),h=r(l),p=o(f)-d,m=r(f)-h,g=Math.hypot(p,m)||1;let y=-1,x=t;for(let M=l+1;M<f;M++){const b=Math.abs((o(M)-d)*m-(r(M)-h)*p)/g;b>x&&(x=b,y=M)}y<0||(a.add(y%n),c(l,y),c(y,f))};return c(0,s),c(s,n),[...a].sort((l,f)=>l-f).flatMap(l=>[o(l),r(l)])}class xq{constructor(t,n,o,r,s){this.plan=t,this.ix=n,this.iy=o;const i=r.length?r:s;let a=0,c=0;const l=i.length/2;for(let d=0;d<i.length;d+=2)a+=i[d],c+=i[d+1];a/=l,c/=l;const f=(d,h)=>h%2?d-c:d-a;this.v=a,this.y=c,this.trou=s.map(f),this.poly=r===s?this.trou:r.map(f),this.h=Ie(t,n,o,2),this.graine=Math.floor(Ie(t,n,o,3)*4294967296),this.r=lF(t,a,c)}v;y;poly;trou;h;graine;r;#e=null;get eclat(){return this.#e??=this.poly.length<=8?this.poly:bq(this.poly,de.pas[this.plan]*.08),this.#e}}function $5(e,t,n,o,r){return new xq(e,t,n,o,r)}function vq(e,t){const n=de.pas[t];return Math.ceil(ct/n)+1-(Math.floor((Yf(e,t)-e.flou[t])/n)-1)}function pa(e,t){return Math.floor(t/de.pas[e])}function Qp(e,t,n,o,r=t.l0){const{debut:s,fin:i}=Mn(e);let a=0;for(let l=1;l<=Math.min(s,n.length-1);l++)a=Math.max(a,n[l]-n[l-1]);const c=o.vit[e]*a*60/t.s0;return{debut:s,fin:i,cx:X.x*r,cy:X.y*ct,largeur:r,diag:Hl(r,ct,{x:X.x*r,y:X.y*ct}),hasard:(1-de.proche)*Math.min(1,de.hasardAllure/Math.max(1e-9,c))}}function yC(e,t,n,o,r,s,i){const a=e.v-qn(t,n,r,s,i),c=Math.hypot(a-o.cx,e.y-o.cy)/o.diag;return(n-o.debut)/(o.fin-o.debut)>=Gp(de.proche*Math.min(1,c)+o.hasard*e.h,e)}function Gp(e,t){return(e+B0*t.r)/(1+B0)}function Mq(e,t){const n=Math.min(1,Math.abs(e.y-t.cy)/t.diag);return t.debut+Math.floor(Gp(de.proche*n+t.hasard*e.h,e)*(t.fin-t.debut)-1e-6)}function bC(e,t,n,o,r,s,i,a=n.debut){const c=Math.min(Math.floor(i),n.fin);for(let l=Math.max(a,n.debut);l<=c;l++)if(yC(e,t,l,n,o,r,s))return l;return 1/0}function wq(e,t,n){return e.diag*((1+B0)*((t-e.debut)/(e.fin-e.debut))-B0*n.r)/de.proche}function Bg(e,t){return e.diag*(1+B0)*(t-e.debut)/((e.fin-e.debut)*de.proche)}const ma=Math.round(de.avant.des*X.montee/z);function xC(e,t){return Ie(t,e.ix,e.iy,6)<de.avant.part}function Ix(e,t){return e.poly.length>0&&xC(e,t)}function vC(e,t){return Ie(t,e.ix,e.iy,5)**(1/de.avant.densite)}function Aq(e,t,n,o,r,s){const{debut:i,fin:a}=Mn(t),c=e.v-qn(t,n,o,r,s),l=s.vit[t]*(c1(r,n)-c1(r,n-1))/o.s0,f=X.x*o.l0,d=e.y-X.y*ct,h=Hl(o.l0,ct,{x:f,y:X.y*ct}),p=(1-de.proche)*e.h;let m=n;for(let g=0;g<3;g++){const y=Math.hypot(c-l*Math.max(0,m-n)-f,d)/h;m=i+Gp(de.proche*Math.min(1,y)+p,e)*(a-i)}return m}function _x(e,t,n){const{debut:o,fin:r}=Mn(t),s=Math.min(1,Math.abs(e.y-X.y*ct)/Hl(n.l0,ct,{x:X.x*n.l0,y:X.y*ct})),i=o+Gp(de.proche*s+(1-de.proche)*e.h,e)*(r-o);return ma+Math.max(0,Math.floor(vC(e,t)*(i-ma)-1e-6))}function qx(e,t,n,o,r,s,i=ma){if(!xC(e,t))return 1/0;const a=vC(e,t),c=Math.min(Math.floor(s),Mn(t).fin);for(let l=Math.max(i,_x(e,t,n));l<=c;l++)if(l-ma>=a*(Aq(e,t,l,n,o,r)-ma))return l;return 1/0}function MC(e,t,n,o,r,s,i,a,c){const l=a??(h=>Qp(h,n,o,r)),f=s>=Mn(t).debut?bC(e,t,l(t),n,o,r,s):1/0;if(!Ix(e,t))return f;const d=qx(e,t,n,o,r,Math.min(s,f-1));return d<1/0&&Ux(e,t,d,n,o,r,i,a,c)?d:f}function kq(e,t,n,o,r,s,i){if(n<Mn(t).debut)return!0;const a=i?i(t):Qp(t,o,r,s);return!yC(e,t,n,a,o,r,s)}function Cq(e,t,n,o,r){let s=!1;for(let i=0,a=e.length-2;i<e.length;a=i,i+=2){const c=e[i]+t,l=e[i+1]+n,f=e[a]+t,d=e[a+1]+n;l>r!=d>r&&o<(f-c)*(r-l)/(d-l)+c&&(s=!s)}return s}function wC(e,t,n,o,r,s,i,a=(f,d)=>$x(i,f,d),c=f=>Qp(f,r,s,i),l=(f,d,h)=>MC(d,f,r,s,i,h,a,c)){if(o<ma)return!1;if(o>=Mn(e).fin)return!0;const f=pa(e,t);for(const d of[f,f-1,f+1])for(const h of a(e,d))if(Cq(h.trou,h.v,h.y,t,n))return l(e,h,o)<=o;return!0}function Ux(e,t,n,o,r,s,i,a,c){if(!e.poly.length)return!1;const l=e.v-qn(t,n,o,r,s);for(let f=t+1;f<s.vit.length;f++){const d=l+qn(f,n,o,r,s);if(!(e.y<ml(s,f,d)+de.vu)&&!wC(f,d,e.y,n,o,r,s,i,a,c))return!1}return!0}function Lq(e,t){const n=Pp(de.densite),o=de.part[t];return n>1?Ie(t,e.ix,e.iy,4)<Math.min(1,o*n):Ie(t,e.ix,e.iy,4)<o&&Ie(t,e.ix,e.iy,8)<n}function Eq(e,t){return Ie(t,e.ix,e.iy,7)<Math.min(1,de.avant.envol*Pp(de.densite))}function Sq(e,t,n,o,r,s,i,a,c){const l=Ix(e,t)&&kq(e,t,n,o,r,s,a);if(l?!Eq(e,t):!Lq(e,t))return!1;const f=e.v-qn(t,n,o,r,s),d=de.pas[t],h=a&&n>=Mn(t).debut?a(t).largeur:o.l0;return f<-d||f>h+d||e.y>ct+d?!1:l||Ux(e,t,n,o,r,s,i,a,c)}function Pq(e,t,n,o,r,s){return qn(e,n,o,r,s)-qn(e,t,o,r,s)}function I5(e,t,n,o,r,s,i){const a=(e.v-qn(t,n,o,r,s))*i;return or(a,e.y*i,n,{sorte:"montagne",couche:t},Ei(e.graine),i,Ya(e.eclat)*i*i)}function Kl(e){const t=e.y+e.h*G.horizon,n=e.y+e.h*G.bas,o=G.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-G.boule),zb:o}}function o2(e,t){const n=(t-e.za)/G.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Tq(e,t){const n=G.longueur,o=Math.floor((e+G.proche)/n-1)+1,r=Math.ceil((e+G.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:l}=t,f=e+G.profondeur,d=X6({avance:e}),h=H2(l,d),p=Oh(l,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-G.entree,y=b=>yr.courbe*(H2(l,g(b))-h),x=b=>yr.courbe*(Oh(l,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-x(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+x(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-x(b)*n}const a=t?t.fin+1:1/0,c=[];for(let l=r;l>=o;l--){if(l*n>a)continue;const f=l*n-e,d=Math.max(G.proche,f),h=Math.min(G.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/G.loin),1.2),m=l-o;c.push({k:l,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function Dq(e,t){const n=X6(e),o=-(H2(e.table,n)/(Math.PI/2)*t.w*yr.glisse),r=Oh(e.table,n)/(Math.PI/4)*t.h*yr.leve*yr.glisse,s=Yc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function jp(e){return e.sortie<0?0:Math.min(1,e.sortie*z/ve.blanc)}function AC(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*z:0,r=t8(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*G.boule/t.zb}}function Bq(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*z):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Ke=(e,t)=>`rgba(${e.join(",")},${t})`,_5=4,q5=.03,mu=3,Rq=.012,Rg=(e,t)=>(e%t+t)%t,as=10.5,Ox=1.6,kC=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Nx=kC(H),Wi=kC(Oe),Fq=Nx.map((e,t)=>Math.round(e+(Wi[t]-e)*.42)),$q=Nx.map((e,t)=>Math.round(e+(Wi[t]-e)*.21));function CC(e,t,n,o,r){const s=ae(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-zt.ecrase,1+zt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Ke(Fq,.85*zt.volume)),l.addColorStop(.45,Ke($q,.5*zt.volume)),l.addColorStop(1,Ke(Nx,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const x=y?xD(r.balle,r.w,z*zt.flou*y):r.balle,M=zt.couture.force*(y?.4:1)/(f>1?1.25:1);MD(x,o).forEach((b,w)=>{if(b.length){e.lineWidth=zt.couture.large*o*[.55,.8,1][w],e.strokeStyle=Ke(Wi,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Ke(G.sombre,0)),l.addColorStop(1,Ke(G.sombre,.85*zt.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Ke(G.lumiere,.55*zt.verre)),l.addColorStop(1,Ke(G.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Ke(Wi,.35*zt.reflet)),l.addColorStop(1,Ke(Wi,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Ke(Wi,.9*zt.reflet)),l.addColorStop(1,Ke(Wi,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Ox,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function Iq(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=q6(e.roulis),s=Y6(e)%1*G.longueur/e.vitesse,i=Math.max(0,1-9*s),a=zt.cahots*t*Math.sin(Math.PI*i),c=zt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function _q(e,t,n){return new DOMMatrix().translateSelf(t.x+Rg(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function qq(e,t,n,o=Oe){const r=jp(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function Fg(e,t,n,o){const r=Kl(n),{cx:s,cy:i,f:a}=r,c=G.cases,l=G.longueur,f=Math.PI*2/c,d=o?.rogne??n;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const h=(b,w,A,k=1)=>s+a*(k*Math.cos(b)+A)/w,p=(b,w,A,k=1)=>i-a*(k*Math.sin(b)+A)/w,m=[];for(const b of Tq(t.avance,t)){const{k:w,z0:A,z1:k,fondu:E}=b;if(o&&a/k>o.rayonMax)continue;const[L,T]=o2(b,A),[P,S]=o2(b,k),R=ua(t,w),F=ua(t,w-1),$=U=>!!R&&R.trous[Rg(U,c)]===1,I=U=>!!F&&F.trous[Rg(U,c)]===1,B=U=>{const N=U*f+t.tour,re=N+f;e.moveTo(h(N,A,L),p(N,A,T)),e.lineTo(h(re,A,L),p(re,A,T)),e.lineTo(h(re,k,P),p(re,k,S)),e.lineTo(h(N,k,P),p(N,k,S)),e.closePath()};for(const U of[0,1]){e.beginPath();for(let N=0;N<c;N++)!$(N)&&(N+w&1)===U&&B(N);e.fillStyle=Ke(G.verre,G.voile*(U?1:.55)*E),e.fill()}const q=w*l-t.avance,_=(A+k)/2;if(R?.givre&&q>G.proche&&_<G.givre){const U=Math.min(1,(G.givre-_)/2)*E,N=1/q,re=1/(q+l),ke=(b.xb-b.xa)/l,W=(b.yb-b.ya)/l,V=b.xa-ke*b.za,K=b.ya-W*b.za,Z=(oe,Mt)=>s+a*ke+a*(Math.cos(oe*f+t.tour)+V)*(N+(re-N)*Mt),he=(oe,Mt)=>i-a*W-a*(Math.sin(oe*f+t.tour)+K)*(N+(re-N)*Mt),{pointes:ie,cristaux:xe}=R.givre;e.beginPath();for(let oe=0;oe+5<ie.length;oe+=6)e.moveTo(Z(ie[oe],ie[oe+1]),he(ie[oe],ie[oe+1])),e.lineTo(Z(ie[oe+2],ie[oe+3]),he(ie[oe+2],ie[oe+3])),e.lineTo(Z(ie[oe+4],ie[oe+5]),he(ie[oe+4],ie[oe+5])),e.closePath();e.fillStyle=Ke(G.pointe,.18*U),e.fill(),e.lineWidth=.8,e.strokeStyle=Ke(G.pointeTrait,.6*U),e.stroke(),e.beginPath();for(let oe=0;oe+3<xe.length;oe+=4)e.moveTo(Z(xe[oe],xe[oe+1]),he(xe[oe],xe[oe+1])),e.lineTo(Z(xe[oe+2],xe[oe+3]),he(xe[oe+2],xe[oe+3]));if(e.strokeStyle=Ke(G.cristal,.85*U),e.stroke(),_>.5){const[oe,Mt]=o2(b,_);for(let Ce=0;Ce<c;Ce++)$(Ce)&&m.push([w,Ce,_,oe,Mt])}}e.beginPath();for(let U=0;U<c;U++){const N=U*f+t.tour;$(U)&&$(U-1)||(e.moveTo(h(N,A,L),p(N,A,T)),e.lineTo(h(N,k,P),p(N,k,S))),$(U)&&I(U)||(e.moveTo(h(N,A,L),p(N,A,T)),e.lineTo(h(N+f,A,L),p(N+f,A,T)))}const O=Math.max(.3,Math.min(2.4,1.4/A));e.lineWidth=O+1.4,e.strokeStyle=Ke(G.clair,G.lisere*E),e.stroke(),e.lineWidth=O,e.strokeStyle=Ke(G.sombre,.95*E),e.stroke()}if(m.length&&!ae()){const b=t.age*z,w=Array.from({length:_5*mu},()=>[]);let A=0,k=0;const E=(T,P,S,R)=>{const F=Math.max(G.proche,P);R.push(h(T,F,A,S),p(T,F,k,S))};for(const[T,P,S,R,F]of m){A=R,k=F;const $=(P+.5)*f+t.tour,I=Math.pow(Math.max(0,1-S/G.loin),1.2)*.45*G.brume;for(let B=0;B<G.filets;B++){const q=_r(T,P,20,B),_=_r(T,P,21,B),O=_r(T,P,22,B),U=(b*.42+B/G.filets+O)%1,N=.42*Math.sin(Math.PI*U)*I*Math.min(1,S/3);if(N<Rq)continue;const re=Math.max(.8,Math.min(3.5,5/S))*(.6+_),ke=[];for(const K of[Math.max(0,U-.05),U])if(K<.72){const Z=mt(K/.72);E($+(q-.5)*f*5*(1-Z),S+(_*1.6-.3)*l*5*(1-Z),.97,ke)}else{const Z=(K-.72)/.28;E($+(O-.5)*f*.8*Z,S+(O-.5)*l*Z,1+Z*.9,ke)}if(Math.hypot(ke[2]-ke[0],ke[3]-ke[1])<1)continue;const W=Math.min(_5-1,Math.floor(N/q5)),V=Math.min(mu-1,Math.floor(re/1.4));w[W*mu+V].push(...ke)}}e.lineCap="round",e.strokeStyle=Ke(G.brumeTeinte,1);const L=e.globalAlpha;w.forEach((T,P)=>{if(T.length){e.globalAlpha=L*(Math.floor(P/mu)+.5)*q5,e.lineWidth=(P%mu+.5)*1.4,e.beginPath();for(let S=0;S+3<T.length;S+=4)e.moveTo(T[S],T[S+1]),e.lineTo(T[S+2],T[S+3]);e.stroke()}}),e.globalAlpha=L,e.lineCap="butt"}const g=AC(t,r),y=Bq(t,ae()),x=e.globalAlpha;e.globalAlpha=x*y;const M=VD(t);if(t.chute<0&&y>0&&(o?.lueur??1)>0&&M>0){e.globalAlpha=x*y*(o?.lueur??1)*M;const b=-Math.PI/2+t.roulis,w=s+a*Math.cos(b)/r.zb,A=i-a*Math.sin(b)/r.zb,k=g.r*2.4,E=e.createRadialGradient(w,A,0,w,A,k);E.addColorStop(0,Ke(G.lumiere,G.eclaire)),E.addColorStop(1,Ke(G.lumiere,0)),e.fillStyle=E,e.beginPath(),e.ellipse(w,A,k,k*.35,-t.roulis,0,Math.PI*2),e.fill();const L=e.createRadialGradient(w,A,0,w,A,g.r*1.1);L.addColorStop(0,Ke(G.sombre,.75*zt.ombre)),L.addColorStop(1,Ke(G.sombre,0)),e.fillStyle=L,e.beginPath(),e.ellipse(w,A,g.r*1.1,g.r*.3,-t.roulis,0,Math.PI*2),e.fill()}if(e.globalAlpha=x*y,y>0&&(o?.zephyr??!0)){const b=ae(),w=Iq(t,g.r,b||t.chute>=0||t.sortie>=0),A=g.x+w.x,k=g.y+w.y,E=()=>CC(e,A,k,g.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:JD(t),contact:q6(t.roulis),lisere:t.eclair>0?bp:Oe});o?.balle?o.balle(e,A,k,g.r,E):E()}e.globalAlpha=x,e.restore()}const O0=Math.PI*2,LC=(e,t,n)=>Math.max(t,Math.min(n,e)),Uq=(e,t,n)=>e+(t-e)*n,oh=e=>{const t=LC(e,0,1);return t*t*(3-2*t)};function Oq(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function EC(e,t,n,o=!1){const r=Kl(n);return yF(o?Math.min(e,K8):e,t,{x:r.cx,y:r.cy})}function Nq(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Kl(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0}};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,l=c?Dq(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-gs)*z*G.derive;return{...a,couvre:!0,papier:c?jp(c):0,decal:{x:f+l.x,y:l.y}}}case"retour":return a;default:{const c=Tr(e.gcT),l=EC(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?Uq(.35,1,oh(c.montee*1.2))*(1-oh((l.r-.85*d)/(.25*d)))*Z8(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/Rf(t,i),couvre:f>=1||l.r>0&&Oq(l,t),fondu:f,anneau:Math.min(1,ta.anneau*h*(1+r)),largeur:Math.min(ta.anneauPart*l.r,ta.anneauLargeur*t.h/X.ecranRef)+1,fil:ta.fil*(1-oh(c.entree/.6))}}}}function Qq(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=ta.pluie;return oh((e.gcT*z-t)/(n-t))}case"retour":return n$(Math.max(0,e.gcRetour)*z);default:return 1}}function Qx(e=u){return e.gcPhase!=="none"}const gu=3;function Gq(e=u,t=null,n=null){const o=r=>Math.round(LC(r,0,1)*8)*gu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return n?[4*gu]:t??gq(rn-1,e.gcT)?[3*gu]:[];case"tube":case"choix":return[gu,o(e.gcTube?jp(e.gcTube):0)];case"retour":return[2*gu,o(fk(Math.max(0,e.gcRetour)*z))];default:return[]}}const SC=[1024,512,256,128,64];let xr=null,Du=null,l1="",gl=[],rh="",Mc=null;function Gx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(_q(e,{x:0,y:0},r)))}function*jq(e,t,n){const o=[];let r=null;for(const s of SC){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Gx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,O0),a.fill(),r=i,o.unshift(i),yield}PC(gl),gl=o}function PC(e){for(const t of e)t.width=0}function zq(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==l1&&(l1=r,rh="",Mc=null,Du=V_(e,t.w,t.h,o)),Du){const a=Du.next();a.done&&(xr=a.value,Du=null);return}if(!xr||!n.sphere)return;const s=Rf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==rh&&(rh=i,Mc=jq(xr,n.fond,s)),Mc&&Mc.next().done&&(Mc=null)}function Vq(){xr=null,Du=null,l1="",PC(gl),gl=[],rh="",Mc=null}function Jq(e,t,n,o,r=0){if(u.gcPhase==="none")return l1&&Vq(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=Nq(u,s,i,ae(),r);return a&&zq(e,s,a),a}function TC(e,t,n,o,r,s,i,a){xr?(Gx(xr,n,o,t.fond,t.decal),e.fillStyle=xr.motif):e.fillStyle=Kt.fond,e.fillRect(r,s,i,a)}function Wq(e,t,n){e.fillStyle=Kt.fond,e.fillRect(0,0,t,n)}function Hq(e,t,n,o){if(t.papier<1){const r=t.sphere;TC(e,t,r??t.fond,r?t.echelle:1,0,0,n,o)}DC(e,t,n,o)}function Yq(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=gl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=SC[0]&&!gl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,O0),xr&&!c?(Gx(xr,s,t.echelle,t.fond,t.decal),e.fillStyle=xr.motif):e.fillStyle=Kt.fond,e.fill()}if(t.anneau>.004&&Xq(e,s,t.anneau,t.largeur),t.fil>.004){e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r),0,O0),e.lineWidth=ta.filLargeur,e.strokeStyle=r;const c=e.globalAlpha;e.globalAlpha=c*t.fil,e.stroke(),e.globalAlpha=c}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,TC(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function Xq(e,t,n,o){const r=3*o,s=e.createRadialGradient(t.x,t.y,t.r,t.x,t.y,t.r+r),[i,a,c]=ta.lumiere;for(let l=0;l<=8;l++){const f=l/8,d=l===8?0:n*Math.exp(-((f*r/o)**2));s.addColorStop(f,`rgba(${i},${a},${c},${d.toFixed(4)})`)}e.beginPath(),e.arc(t.x,t.y,t.r+r,0,O0),e.arc(t.x,t.y,t.r,0,O0,!0),e.fillStyle=s,e.fill()}function DC(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Oe,e.fillRect(0,0,n,o),e.globalAlpha=r}const U5=Math.PI*2,sh=(e,t,n)=>Math.max(t,Math.min(n,e)),O5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],wc=(e,t=1)=>`rgba(${Math.round(sh(e[0],0,255))},${Math.round(sh(e[1],0,255))},${Math.round(sh(e[2],0,255))},${t})`,tn=4,r2=3;function Kq(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=U5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+U5*px(e,c,31,7))}),r*be.monts.ondulation*o}function Zq(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-tn;f<=t+tn;f+=tn){const d=f+o.dec;c.push(o.crete(d)+Kq(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-tn,n+20),c.forEach((h,p)=>e.lineTo(-tn+p*tn,h+f)),d&&(e.lineTo(t+tn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=be.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<r2;h++){const p=1-(h+1)/r2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(r2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=be.monts.perleLarg*s,d=be.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=wc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&be.monts.granulation>0&&(e.globalAlpha=be.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function eU(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=fk(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=wc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const l=n/375,f=Hh(o,n),d=be.ciel,h=d.perle*l,p=d.traine*l;if(f.y-(h+p+d.ondulation*l)>=n)return;const m=A=>{const k=[];for(let E=-tn;E<=t+tn;E+=tn)k.push(f.y+zF(E,l)+A);return k},g=(A,k)=>{if(e.beginPath(),A.forEach((E,L)=>e.lineTo(-tn+L*tn,E)),k)for(let E=k.length-1;E>=0;E--)e.lineTo(-tn+E*tn,k[E]);else e.lineTo(t+tn,n+2),e.lineTo(-tn,n+2);e.closePath()},y=O5(r,s,sh(f.y/n,0,1)),x=O5(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,wc(x,0)),b.addColorStop(1,wc(x,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=wc(x),g(M,w),e.fill(),e.fillStyle=wc(i),g(w,null),e.fill()}const N5=Math.PI*2,tU=(e,t,n)=>Math.max(t,Math.min(n,e)),ac=e=>{const t=tU(e,0,1);return t*t*(3-2*t)},Bd=X.montee+X.effondrement+X.entree;function nU(e,t=!1){const n=vt(e)*z,o=X.montee,r=Tr(e).montee,s=pF(e),i=n>=0&&n<Bd,a=1-ac((n-ic.b)/Math.max(.05,Bd-ic.b)),c=ac((n-o)/Math.max(.1,ic.milieu-o)),l=(.25*ac((r-.3)/.7)+.75*c)*a,f=i?ut.noircit*(1-Z8(e)):0,d=i?ut.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,ut.ondule/3),p=Bd-ut.tourDuree,m=(n-p)/ut.tourDuree,g=m>0&&m<1&&ut.tours>0,y=X.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:ut.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:ut.allonge*ac((n-(ic.milieu-y))/y)*(1-ac((n-ic.milieu)/Math.max(.1,Bd-ic.milieu))),angle:g?ut.tours*N5*ac(m):0,vit:g?ut.tours*N5*6*m*(1-m)/ut.tourDuree:0}}function oU(e,t,n,o,r=ut.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function rU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function sU(){return{x:0,y:0,w:J.largeur,h:J.hauteur}}function iU(){return{x:J.origine.x,y:J.origine.y,w:u.width,h:u.height}}function Xf(e=u.gcT,t=ae()){const n=J.origine,o=`${e}|${+t}|${J.largeur}|${J.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=yu.get(o);if(r)return r;const s=EC(e,sU(),iU(),t);return yu.size>=aU&&yu.delete(yu.keys().next().value),yu.set(o,s),s}const aU=8,yu=new Map;function yl(e=u.gcT,t=ae()){const n=Xf(e,t);return{x:n.x-J.origine.x,y:n.y-J.origine.y,r:n.r}}const cU=2;function zp(){return{x:-J.origine.x,y:-J.origine.y,w:J.largeur,h:J.hauteur}}function BC(){const e=Kl({x:0,y:0,w:u.width,h:u.height});return Rf(zp(),{x:e.cx,y:e.cy})}function jx(e=ae()){return{sphere:t=>yl(t,e),rFin:BC(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function lU(){const e=J.origine;return`${J.largeur}|${J.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const uU=Math.PI*2,cc=Kt.fondRgb.join(","),fU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function zx(e=u,t=ae()){if(!fU(e))return null;const n=nU(e.gcT,t),o=W8(),r=Math.max(0,Math.min(1,(n.t-X.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const u1={copie:0,pose:0,appels:0};function RC(e,t,n){u1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),u1.appels++}const Q5=new WeakMap;function dU(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=Q5.get(t);n||(n=document.createElement("canvas"),Q5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),u1.copie+=n.width*n.height,n):null}function FC(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const $C=()=>(J.hauteur||375)/X.ecranRef;function IC(e,t,n,o,r,s,i){const a=$C();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=dU(e);if(!c)return;const l=c.height/n,f=J.hauteur||n,d=s.ondule*a,h=oU(f,o.y+r,d,s.t,d<ut.onduleFine?ut.bandes/2:ut.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),FC(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const x=g*l,M=Math.min(c.height-x,(y-g)*l+1);M<=0||(e.drawImage(c,0,x,c.width,M,h[m],g,t,M/l),RC(e.canvas,c.width,M))}e.restore()}const G5=new WeakMap;function _C(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=G5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},G5.set(s,i));const a=Math.max(1,Math.round(s.width*ut.traineReduite)),c=Math.max(1,Math.round(s.height*ut.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),FC(l,o.x,o.y,-r.vit*.025,1+r.allonge/ut.echos),l.globalAlpha=.24*(1-1/(ut.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=ut.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),u1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),RC(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function j5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function hU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=$C();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${cc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${cc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${cc},0)`),e.fillStyle=a,j5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${cc},${i})`),c.addColorStop(.6,`rgba(${cc},${.6*i})`),c.addColorStop(1,`rgba(${cc},0)`),e.fillStyle=c,j5(e,t,n,o,a)}}function pU(e,t,n,o,r){!o||!r||o.r<=0||(IC(e,t,n,o,0,r,!1),_C(e,t,n,o,r))}function mU(e,t,n){const o=zx();if(!o||!W8().surLeVol)return;const r=Xf();if(r.r<=0)return;const s=J.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,IC(e,t,n,i,s.y,o,!0),_C(e,t,n,i,o),e.restore()}let Bu=!1;function gU(){return Bu}function yU(e=document.body){const t=zx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-uU*ut.tours)<1e-4){Bu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Bu=!1);return}const o=Xf(),r=J.largeur,s=J.hauteur,i=rU(n,o.x,o.y,r,s);Bu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Bu=!0}const Qr=1,$g=[1,1,.5,.5],bU=Math.max(...$g),xU=e=>Math.min(1.5,.35*de.pas[e]*Qr),vU=4096,MU=200,wU=4,Ig=30,AU=Math.ceil(6/z);let ih=null,ah=null,Re=[],qC=[],js=[],Ac=null,ch=null,_g=!1,qr=null,Nn=null,zs=null;const Xe={generees:0,office:0,evaluees:0,pas:0,avant:0,jugees:0,debris:0,polygones:0,fill:0,stroke:0},z5=[],f1={generees:0,evaluees:0};let bl=null;function e0(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function kU(){return{colonnes:new Map,etats:new WeakMap,avant:[],gauche:-1/0,trous:null,v0:0,y0:0,aDesTrous:!1,fini:!1,debris:[]}}const UC=e=>{e&&(e[0].width=0)};function qg(e){e.trous&&(e.trous.width=0),e.trous=null,e.colonnes.clear(),e.avant.length=0,e.fini=!0}function OC(){for(const e of Re)qg(e);if(qr)for(const e of qr.toiles)e.width=0;if(qr=null,Nn)for(const e of[...Nn.x,Nn.cov])UC(e);Nn=null,zs=null}function V5(){OC(),ih=null,ah=null,Re=[],qC=[],js=[],_g=!1,bl=null,Ac=null,ch=null,f1.generees=f1.evaluees=0}function NC(e,t,n,o){if(!qr||qr.H!==t){if(qr)for(const i of qr.toiles)i.width=0;qr={H:t,toiles:[]}}const r=t/ct,s=qr.toiles;for(;s.length<rn;){const i=s.length,a=e.periode[i],c=e0(a/n[i],t/n[i]);if(!c)return null;const[l,f]=c;f.scale(1/n[i],1/n[i]),f.fillStyle="#000";const d=e.cretes[i];for(const h of[-a,0,a]){f.beginPath(),f.moveTo(h,t+40);for(let p=0;p<d.length;p++)f.lineTo(h+2*p,d[p]*r);f.lineTo(h+2*(d.length-1),t+40),f.closePath(),f.fill()}if(s.push(l),!o)break}return s.length===rn?s:null}function CU(e,t){if(Nn&&Nn.w===e&&Nn.h===t)return Nn;if(Nn)for(const n of[...Nn.x,Nn.cov])UC(n);return Nn={w:e,h:t,x:Re.map(()=>null),cov:null},Nn}const J5=new WeakMap;function LU(e,t){let n=J5.get(e);return n||(n=Array.from({length:rn},(o,r)=>vq(e,r)),J5.set(e,n)),n[t]}function Vx(e,t,n,o=!0){const r=Re[t],s=$x(e,t,n);Xe.generees+=s.length,o&&(Xe.office+=s.length),f1.generees+=s.length;const i=Mn(t).debut-1;let a=1/0,c=-1/0;for(const f of s)a=Math.min(a,f.v),c=Math.max(c,f.v);const l={cs:s,attente:[],vu:i,vMin:a,vMax:c};if(!r.fini){for(const d of s){const h=Ix(d,t),p={c:d,vu:i,tb:1/0,des:NaN,col:l,avant:h,vuA:NaN,sorti:!1};r.etats.set(d,p),l.attente.push(p),h&&r.avant.push(p)}const f=X.y*ct;l.attente.sort((d,h)=>Math.abs(d.c.y-f)-Math.abs(h.c.y-f))}return r.colonnes.set(n,l),l}function EU(e,t,n){const o=Re[t];return n<o.gauche?$x(e,t,n):(o.colonnes.get(n)??Vx(e,t,n)).cs}function W5(e,t,n,o){const r=Re[t];for(let s=Math.max(r.gauche,pa(t,n));s<=pa(t,o);s++)r.colonnes.has(s)||Vx(e,t,s)}function SU(e,t,n,o,r,s){const i=Re[t],a=LU(e,t),c=Math.max(i.gauche,pa(t,n)),l=pa(t,o);if(c>l)return s;const f=Math.max(c,Math.min(l,pa(t,r))),d=h=>h<c||h>l||i.colonnes.has(h)?!0:s<a?!1:(s-=Vx(e,t,h,!1).cs.length,!0);for(let h=0;(f-h>=c||f+h<=l)&&!(!d(f+h)||h&&!d(f-h));h++);return s}function PU(e,t,n,o,r,s){const i=de.pas[n];if(e.trous&&e.v0<=o&&e.v0+e.trous.width/Qr>=r+i)return;const a=o-2*i,c=Yf(t,n)-t.flou[n]-2*i,l=Math.min(vU,Math.ceil((2*s+4*i)*Qr)),f=e0(l,(ct+2*i-c)*Qr);f&&(e.trous&&(f[1].drawImage(e.trous,(e.v0-a)*Qr,(e.y0-c)*Qr),e.trous.width=0),e.trous=f[0],e.v0=a,e.y0=c)}function TU(e,t,n){if(!e.trous||!n.length)return;const o=e.trous.getContext("2d");if(o){o.fillStyle="#000",o.strokeStyle="#000",o.lineWidth=xU(t),o.lineJoin="round",o.beginPath();for(const{c:r}of n){const s=r.v-e.v0,i=r.y-e.y0;for(let a=0;a<r.trou.length;a+=2){const c=(s+r.trou[a])*Qr,l=(i+r.trou[a+1])*Qr;a?o.lineTo(c,l):o.moveTo(c,l)}o.closePath()}o.fill(),o.stroke(),Xe.fill++,Xe.stroke++,e.aDesTrous=!0}}function DU(e){const t=n=>Math.round(n/4)*4;return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}const QC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function BU(e,t,n,o,r,s){const i=u.gcPhase;if(Xe.generees=Xe.office=Xe.evaluees=Xe.pas=Xe.avant=Xe.jugees=0,Xe.debris=Xe.polygones=Xe.fill=Xe.stroke=0,i!=="montee"&&i!=="effondrement"&&i!=="entree")return ah&&V5(),null;const a=u.gcDefile;ah!==a&&(V5(),ah=a);const c=u.gcT,l=o();if(!ih){const S=t/ct;ih={d0:n-c1(a,c),s0:S,l0:e/S}}const f=ih,d=t/ct,h=e/d;Re.length||(Re=Array.from({length:rn},kU));const p=(S,R)=>EU(l,S,R),m=S=>qC[S]??=Qp(S,f,a,l,h),g=(S,R,F)=>{const $=Re[S]?.etats.get(R);return $?y($,S,F):MC(R,S,f,a,l,F,p,m,g)},y=(S,R,F)=>{if(S.tb<1/0)return S.tb;let $=1/0;if(F>=Mn(R).debut){const I=m(R);S.des!==S.des&&(S.des=Mq(S.c,I));const B=Math.max(S.vu,S.col.vu,S.des-1);B<F&&(Xe.evaluees++,f1.evaluees++,$=bC(S.c,R,I,f,a,l,F,B+1),Xe.pas+=Math.min($,F)-B,$>F&&(S.vu=F))}if(S.avant){S.vuA!==S.vuA&&(S.vuA=_x(S.c,R,f)-1);const I=Math.min(F,$-1);if(S.vuA<I){const B=qx(S.c,R,f,a,l,I,S.vuA+1);if(Xe.avant+=Math.min(B,I)-S.vuA,B<1/0){if(S.avant=!1,Xe.jugees++,Ux(S.c,R,B,f,a,l,p,m,g))return S.tb=B}else S.vuA=I}}return $<=F&&(S.tb=$,S.avant=!1),$};bl={age:c,W:e,H:t,s:d,a:f,m:l,defile:a,voir:p,front:m,heure:g};const x=Re.map((S,R)=>qn(R,c,f,a,l)),M=x.map(S=>S*d),b=c>=Mn(rn-1).fin,w=Re.map(()=>b),A=Re.map((S,R)=>1-QC(mq(R,c))),k=Re.map((S,R)=>Math.max(0,(Yf(l,R)-l.flou[R]-de.pas[R])*d)),E=Re.map(()=>null);IU(c);const L=Ac===null?1:Math.max(0,Math.min(wU,c-Ac));Ac!==c&&(ch=Ac);const T=ch===null?c:Math.min(c,ch);if(Ac=c,s){for(const F of Re)F.debris.length=0;js.length=0,bl=null;const R=Re.some(F=>F.aDesTrous||F.fini)&&!b?Y5(e,t,l,r,M,x,k,c):E;return{dec:M,parti:w,trous:R,bandes:k,opacite:A,brume:A,pouls:0}}let P=c>=Ig?MU*L:0;for(let S=0;S<rn;S++){const R=Re[S];if(R.fini)continue;const F=de.pas[S],$=x[S]-F,I=x[S]+h+F,B=pa(S,qn(S,T,f,a,l)-3*F);if(B>R.gauche){if(B-R.gauche>R.colonnes.size)for(const O of R.colonnes.keys())O<B&&R.colonnes.delete(O);else for(let O=R.gauche;O<B;O++)R.colonnes.delete(O);R.gauche=B}const{debut:q,fin:_}=Mn(S);if(c>=q&&c<_){const O=m(S),U=Bg(O,c);if(U>=O.diag)W5(l,S,$,I);else{const N=x[S]+O.cx;W5(l,S,Math.max($,N-U-F),Math.min(I,N+U+F))}}P>0&&(P=SU(l,S,$,I,x[S]+X.x*h,P))}for(let S=0;S<rn;S++){const R=Re[S];if(R.fini)continue;const F=de.pas[S],$=x[S]-F,I=x[S]+h+F,{debut:B,fin:q}=Mn(S);if(c<ma)continue;if(c>=q+AU){qg(R);continue}const _=z5;if(_.length=0,c>=B){const O=m(S);for(const U of R.colonnes.values())RU(U,S,c,O,f,a,l,y,_)}FU(R,S,c,f,a,l,y,_),c<q&&(c>=B||R.trous||_.length)&&PU(R,l,S,$,I,h),c<q&&TU(R,S,_);for(const O of _){if(!Sq(O.c,S,O.tb,f,a,l,p,m,g))continue;const N=I5(O.c,S,O.tb,f,a,l,d);N.tb+N.T<=c||R.debris.push({c:O.c,tb:O.tb,p:N,s:d,couleur:"",fin:N.tb+N.T})}c>=q&&qg(R)}z5.length=0;for(let S=0;S<rn;S++)for(const R of Re[S].debris)R.s!==d&&(R.p=I5(R.c,S,R.tb,f,a,l,d),R.s=d);return b?(OC(),{dec:M,parti:w,trous:E,bandes:k,opacite:A,brume:A,pouls:a1(js,c)}):(c>=Ig&&NC(l,t,r,!1),{dec:M,parti:w,trous:Y5(e,t,l,r,M,x,k,c),bandes:k,opacite:Re.map(()=>1),brume:A,pouls:a1(js,c)})}function RU(e,t,n,o,r,s,i,a,c){const l=e.attente;if(e.vu>=n)return;if(!l.length){e.vu=n;return}let f=Math.max(e.vu+1,o.debut);for(;f<=n;f++){const M=Bg(o,f)+1e-6;if(M>=o.diag)break;const b=qn(t,f,r,s,i);if(Math.max(0,e.vMin-b-o.cx,o.cx-(e.vMax-b))<=M)break}if(f>n){e.vu=n;return}e.vu=f-1;const d=Bg(o,n)+1e-6;let h=1/0;const p=e.vMin-qn(t,n,r,s,i),m=e.vMax-qn(t,f,r,s,i),g=Math.max(0,p-o.cx,o.cx-m);d<o.diag&&(h=d*d-g*g);let y=0,x=0;for(;x<l.length;x++){const M=l[x];if(M.sorti)continue;const b=M.c.y-o.cy;if(b*b>h)break;{const A=Math.max(0,wq(o,n,M.c))+1e-6;if(A<o.diag&&g*g+b*b>A*A){M.vu=Math.max(M.vu,n),l[y++]=M;continue}}const w=a(M,t,n);w<=n?(M.sorti=!0,c.push({c:M.c,tb:w})):l[y++]=M}y<x&&(l.copyWithin(y,x),l.length-=x-y),e.vu=n}function FU(e,t,n,o,r,s,i,a){const c=e.avant;let l=0;for(const f of c){if(f.sorti||f.c.ix<e.gauche)continue;let d=f.tb;if(d>n&&f.avant&&(f.vuA!==f.vuA&&(f.vuA=_x(f.c,t,o)-1),f.vuA<n)){const h=qx(f.c,t,o,r,s,n,f.vuA+1);Xe.avant+=Math.min(h,n)-f.vuA,h<1/0?(f.vuA=h-1,d=i(f,t,n)):f.vuA=n}d<=n?(f.sorti=!0,a.push({c:f.c,tb:d})):f.avant&&(c[l++]=f)}c.length=l}function $U(){if(_g)return!0;const e=bl;if(!e||!Re.length)return null;const t=Math.min(ct,(e.H-1)/e.s);for(const n of[-32,0,32]){const o=(e.W/2+n)/e.s;for(let r=0;r<rn;r++){if(Re[r].fini)continue;const s=o+qn(r,e.age,e.a,e.defile,e.m);if(!wC(r,s,t,e.age,e.a,e.defile,e.m,e.voir,e.front,e.heure))return!1}}return _g=!0,!0}function IU(e){for(const o of Re){let r=0;for(const s of o.debris)s.fin>e?o.debris[r++]=s:js.push(s.p);o.debris.length=r}const t=_t.bouchee/z;let n=0;for(const o of js)o.tb+o.T>e-t&&(js[n++]=o);js.length=n}function H5(e,t,n,o,r,s,i){const a=(o%n+n)%n;for(let c=-a;c<r;c+=n)e.drawImage(t,c*i,0,n*i,s*i)}function _U(e,t,n,o,r){if(!t.trous)return;const s=o*r/Qr;e.drawImage(t.trous,(t.v0-n)*o*r,t.y0*o*r,t.trous.width*s,t.trous.height*s)}function Y5(e,t,n,o,r,s,i,a){const c=`${a},${e},${t}`;if(zs&&zs.cle===c)return zs.out;const l=Re.map(()=>null),f={cle:c,out:l,ciel:null};zs=f;const d=Re.map(L=>L.fini),h=Re.map(L=>L.fini||L.aDesTrous),p=h.indexOf(!0)<0?rn:h.indexOf(!0);if(p===rn&&a<Ig)return l;const m=NC(n,t,o,p<rn);if(!m)return l;const g=CU(e,t),y=t/ct,x=bU,M=Math.ceil(e*x),b=Math.ceil(t*x);let w=!1;for(let L=rn-1;L>=p;L--){const T=Re[L],P=$g[L],S=Math.ceil(e*P),R=Math.ceil(t*P),F=Math.min(R,Math.floor(i[L]*P)),$=R-F,I=F/P;if(h[L]){const O=g.x[L]??=e0(S,R);if(!O)return l;const[U,N]=O;N.globalCompositeOperation="source-over",N.clearRect(0,F,S,$),d[L]?(N.fillStyle="#000",N.fillRect(0,F,S,$)):_U(N,T,s[L],y,P),w&&g.cov&&(N.globalCompositeOperation="destination-out",N.drawImage(g.cov[0],0,I*x,e*x,(t-I)*x,0,F,e*P,(t-I)*P),N.globalCompositeOperation="source-over"),l[L]=U}if(L===p||d[L])continue;const B=g.cov??=e0(M,b);if(!B)return l;const q=B[1];w||(q.globalCompositeOperation="source-over",q.clearRect(0,0,M,b)),H5(q,m[L],n.periode[L]*y,r[L],e,t,x);const _=l[L];_&&(q.globalCompositeOperation="destination-out",q.drawImage(_,0,F,e*P,(t-I)*P,0,I*x,e*x,(t-I)*x),q.globalCompositeOperation="source-over"),w=!0}const A=g.cov??=e0(M,b);if(!A)return l;const k=A[1];w||(k.globalCompositeOperation="source-over",k.clearRect(0,0,M,b));let E=!w;for(let L=Math.min(p,rn-1);L>=0;L--){if(d[L])continue;H5(k,m[L],n.periode[L]*y,r[L],e,t,x),E=!1;const T=L===p?l[L]:null;if(T){const P=$g[L],S=Math.min(Math.ceil(t*P),Math.floor(i[L]*P)),R=S/P;k.globalCompositeOperation="destination-out",k.drawImage(T,0,S,e*P,(t-R)*P,0,R*x,e*x,(t-R)*x),k.globalCompositeOperation="source-over"}}return E||(f.ciel=A[0]),l}function qU(e,t){return!zs||zs.cle!==`${u.gcT},${e},${t}`?null:zs.ciel}function UU(e,t,n,o){const r=Re[t];!n||!bl||!r||!r.debris.length||OU(e,r,t,n,o)}const lc=new Map;function OU(e,t,n,o,r){Xe.debris+=t.debris.length;for(const a of lc.values())a.length=0;for(const a of t.debris){a.couleur||(a.couleur=DU(r(n,a.p.x,a.p.y)));let c=lc.get(a.couleur);c||(c=[],lc.set(a.couleur,c)),c.push(a)}for(const[a,c]of lc)c.length||lc.delete(a);const s=t.debris[t.debris.length>>1].couleur,i=e.globalAlpha;for(let a=0;a<K5.length;a++){const[c,l]=K5[a];if(e.globalAlpha=i*l,c){X5(e,t.debris,n,o,c)&&(e.fillStyle=s,e.fill(),Xe.fill++);continue}for(const[f,d]of lc)X5(e,d,n,o,0)&&(e.fillStyle=f,e.fill(),Xe.fill++)}e.globalAlpha=i}function X5(e,t,n,o,r){const s=bl;let i=0;for(const a of t){if(r&&(s.age-a.p.tb<de.echoDes*a.p.T||!Rx(a.p)))continue;const c=s.age-r*a.p.T,l=Fx(a.p,c,o.x,o.y,NU);if(!l)continue;i||e.beginPath();const f=Pq(n,a.tb,c,s.a,s.defile,s.m)*s.s*(1-QC(l.u/.3));GC(e,a.c.eclat,a.s,l,-f),i++,Xe.polygones++}return i>0}const NU={x:0,y:0,e:0,rot:0,u:0,vers:0},K5=[...de.echos,[0,1]];function GC(e,t,n,o,r){const s=o.e*(1+de.etire*o.u*o.u)*n,i=o.e*(1-de.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,x=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(x,M):e.moveTo(x,M)}e.closePath()}const QU="nom-juste",cs=1200,Fa=1e3,Vp=(e,t,n)=>Math.max(t,Math.min(n,e)),Hi=(e,t,n)=>e+(t-e)*n,N0=e=>{const t=Vp(e,0,1);return t*t*(3-2*t)},s2=Math.PI*2,GU=(e,t)=>(e%t+t)%t,$a=nr+Math.round(qe.zephyr.spirale*X.effondrement/z);function jC(e){return 1-(1-Vp((vt(e)-$a)/(vt(gs)-$a),0,1))**2}function jU(e){const t=Tr(e).effondrement,n=qe.zephyr;return N0((t-n.rouleDe)/n.rouleEn)}function i2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function zC(e){const t=Kl(e);return{...AC({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function zU(e,t){const n=t.sphere(e),o=zC(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/as,s:n}}function VU(e,t,n){const o=qe.zephyr,r=zC(n.cadre).r/as,s=N0((vt(e)-$a)*z/o.retrecit),i=n.sphere(nr).r,a=i>0&&n.rFin>i&&t.r>0?Vp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Hi(Hi(1,o.fond,s),r,N0((a-.25)/.75))}function VC(e,t){const n=qe.zephyr,o=t.sphere($a),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=GU(Math.PI/2-i,s2)+s2*n.tours,l=JU,f=Math.min(n.prise,l),[d,h]=JC(f,l,l);let p=2*s2*Ar.elan/Ar.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const JU=Math.max(.1,(vt(gs)-vt($a))*z);function JC(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function WU(e,t){const n=Vp((vt(t)-vt($a))*z,0,e.duree),[o,r]=JC(Math.min(qe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function Z5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function Jx(e,t,n,o=!1){const r=Tr(e);if(e<nr||r.entree>=1)return null;const s=qe.zephyr,i=jU(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:dg(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=jC(e),c=n.sphere(e),l=Math.max(N0((a-s.lisereDe)/s.lisereEn),dg(e));if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=VC(t,n),d=zU(e,n),h=Hi(s.plat,1,a),p=Hi(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+WU(f,e),g=Math.cos(m),y=Math.sin(m)*h,x=VU(e,c,n),M=N0(a/s.borneEn),b=s.marge*x+1,w=n.cadre,A=$=>Hi(Math.min(Math.max(0,$),b),b,M),k=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),T=w.y+w.h-A(w.y+w.h-t.y);let P=p;if(c.x>k&&c.x<E&&c.y>L&&c.y<T){const $=Z5(c,g,y,k,E,L,T),I=n.sphere($a),B=Math.min(Math.max(0,t.x-w.x),b),q=Math.min(Math.max(0,w.x+w.w-t.x),b),_=Math.min(Math.max(0,t.y-w.y),b),O=Math.min(Math.max(0,w.y+w.h-t.y),b),U=Z5(I,Math.cos(f.a0),Math.sin(f.a0),w.x+B,w.x+w.w-q,w.y+_,w.y+w.h-O),N=Hi(Math.max(1,f.d0/U),1,M);P=Math.max(0,i2(p,-1e9,$*N,s.borneDouce*M))}const S=i2(c.x+g*P,k,E,s.borneDouce*M),R=i2(c.y+y*P,L,T,s.borneDouce*M),F=Hi(1,s.regardTube,r.entree);return{x:S,y:R,echelle:x,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const e4=new WeakMap,WC=()=>({beta:ve.vue,el:ve.regard}),ls=(e,t,n)=>Math.max(t,Math.min(n,e));function HU(e){const t=e.traces.map(n=>Hb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(WC),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function YU(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*z-ve.parait)/ve.paraitEn;return t?n>=1?1:0:ls(n,0,1)}function XU(e){return e.sortie>=0&&e.sortie*z>=ve.parait+ve.paraitEn}function t4(e,t,n,o){return HC(o)(e,t,n)}function HC(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function n4(e,t,n,o){let r=0,s=0,i=0;const a=WC();for(const l of t){const f=e.pts[l],d=e.sols[l],h=t4(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=t4(p,m,d,a),y=g[0]-h[0],x=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-x),s=Math.max(s,x)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function KU(e,t){const n=(t.h-ve.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+ve.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function Wx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-ve.haut-6,a=n4(e,[t],n.w-40,i-ve.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+ve.haut+2,boite:{x:n.x,y:n.y+ve.haut+ve.caseH,w:n.w,h:i-ve.caseH},ax:n.x+n.w/2,ay:n.y+ve.haut+ve.caseH+a.ay,e:a.e*o}}const r=KU(t,n);let s=e4.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,l)=>l),a=n4(e,i,r.w-16,r.h-ve.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+ve.caseH},e4.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+ve.caseH,w:r.w-4,h:r.h-ve.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function YC(e,t,n){const o=e.pts[t],r=e.sols[t],s=HC(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function o4(e,t,n,o){if(o<t.y+ve.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-ve.haut-6)/2;return ls(Math.floor((o-t.y-ve.haut)/r),0,1)*3+ls(Math.floor((n-t.x)/t.w*3),0,2)}function ZU(e,t,n,o){if(e.grand>=0)return o<=t.y+ve.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-ve.haut-6)/2,s=ls(Math.floor((o-t.y-ve.haut)/r),0,1),i=t.y+ve.haut+s*r+2;return o>=i-8&&o<=i+24}const Zl=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function r4(e,t){Zl(e,t)&&(e.sel=t)}function Hx(e,t){Zl(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function XC(e){return e.verdict<0&&e.coche>=0}function KC(e){return XC(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function Jp(e){return e.choisi>=0&&e.choisi===e.iVrai}function eO(e,t,n,o){if(!Zl(e,t))return;const r=e.vues[t];r.beta=ls(r.beta+n*ve.tourParLargeur,-180,180),r.el=ls(r.el+o*ve.regardParHauteur,0,89)}function tO(e,t,n){Zl(e,t)&&(e.zooms[t]=ls(e.zooms[t]*n,ve.zoomMin,ve.zoomMax))}function nO(e,t,n){Zl(e,t)&&(e.zooms[t]=ls(n,ve.zoomMin,ve.zoomMax))}function ZC(e,t){Zl(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function oO(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:ls(e.sel+t,0,n-1)}function rO(e){e.verdict>=0||(e.coche>=0?KC(e):e.sel>=0&&Hx(e,e.sel))}function sO(e){e.verdict>=0&&e.verdict++}function iO(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*z/ve.encre)}function aO(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!Jp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Ro={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function cO(e,t,n){const o=e-t<Ro.memoire,r=e-n<Ro.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const lO=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Gr=[];let rr=null,s4=!1;function uO(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function fO(){rr||(rr=document.createElement("canvas"),rr.className="etincelles",rr.setAttribute("aria-hidden","true"),document.body.appendChild(rr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(rr.width!==Math.round(t*e)||rr.height!==Math.round(n*e))&&(rr.width=Math.round(t*e),rr.height=Math.round(n*e));const o=rr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function dO(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function en(e,t){return e+Math.random()*(t-e)}function xn(e,t){const[n,o,r]=eL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function eL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function hO(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Ro.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,xn(o,.85*r)),l.addColorStop(.35,xn(o,.35*r)),l.addColorStop(1,xn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Ro.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,xn(o,.45*r)),h.addColorStop(1,xn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,xn(o,.9*r)),p.addColorStop(1,xn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function pO(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+en(-.4,.4),n+en(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function i4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function mO(e,t,n,o){const r=n?1:-1,s=Math.floor(Ro.debit*o+Math.random());for(let i=0;i<s&&Gr.length<Ro.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?en(30,48):c==="gerbe"?en(16,26):en(Ro.vieMin,Ro.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Gr.push({x:e,y:t,vx:d?en(-.4,.9)*r:en(1.2,3.4)*r*f,vy:d?h*en(1.1,2.3)*f:en(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&Gr.length<Ro.max+8){const i=Math.round(en(34,56));Gr.push({x:e,y:t-1,vx:en(.15,.35)*r,vy:en(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function gO(e){e.lineCap="round";const t=[];for(let n=Gr.length-1;n>=0;n--){const o=Gr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=en(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Gr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=i4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(en(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+en(-.5,.5),vy:o.vy*.5+en(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=i4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Gr.length<Ro.max+12&&Gr.push(n);e.globalAlpha=1}function tL(e){requestAnimationFrame(tL);const t=fO();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of lO){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&dO(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Ro.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=cO(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;hO(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(pO(t,l,f,o.meche),mO(l,f,o.bout==="droite",o.meche))}gO(t)}function yO(){s4||uO()||typeof requestAnimationFrame!="function"||(s4=!0,requestAnimationFrame(tL))}function bO(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function nL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Yx(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function xO(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function oL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function vO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:nL(r,i).trim(),boite:c,st:i})}return t}function Wp(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:nL(n,i),boite:s,st:i}}function rL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=vO(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),x=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!x||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:R,st:F}of n){M.font=Yx(F),"letterSpacing"in M&&(M.letterSpacing=xO(F)),M.fillStyle=F.color;const $=M.measureText(S),I=parseFloat(F.fontSize)||16;M.fillText(S,R.left,oL($,I,R.top,R.height))}const b=M.getImageData(0,0,f,d).data,w=[],A=[];let k=1/0,E=-1/0,L=1/0,T=-1/0;for(let S=0;S<d;S++)for(let R=0;R<f;R++)(b[(S*f+R)*4+3]??0)<=8||(w.push(R),A.push(S),S<k&&(k=S),S>E&&(E=S),R<L&&(L=R),R>T&&(T=R));if(!w.length)return null;const P=bO(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:x,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:k,bas:E,gauche:L,droite:T,lignes:P}}function sL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const kt=ze.fil;function MO(e,t,n,o,r,s,i,a,c){const l=kt.points,f=[];for(let m=0;m<l;m++)f.push(t+(n-t)*m/(l-1),o);const d=Math.hypot(t-i.x,o-i.y),h=Math.hypot(n-i.x,o-i.y),p=Array.from({length:l},(m,g)=>h<d?l-1-g:g);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(l-1),repos:f,pts:[...f],prev:[...f],rang:p,manges:new Array(l).fill(!1)}}function wO(e){return e>kt.tous?kt.points:Math.round(Math.min(1,e/kt.libres)*kt.points*kt.part)}function AO(e,t,n){const o=t-1-e.tb;if(o<0)return;const r=kt.points,s=z,i=o*s,a=(t-1)*s,c=wO(i),l=(kt.tire[0]+kt.tire[1]*Math.min(1,i/kt.tireEn))*e.s,f=Math.max(kt.mangeMin*e.s,kt.mange*n.r),{pts:d,prev:h,repos:p,rang:m,manges:g}=e;for(let y=0;y<r;y++){if(g[y])continue;const x=2*y,M=x+1;if(m[y]>=c){d[x]=h[x]=p[x],d[M]=h[M]=p[M];continue}const b=n.x-d[x],w=n.y-d[M],A=Math.hypot(b,w)||1,k=(d[x]-h[x])*kt.amorti,E=(d[M]-h[M])*kt.amorti;h[x]=d[x],h[M]=d[M],d[x]=d[x]+k+(b/A*l+Math.sin(a*3+y*.7)*kt.ondule*e.s)*s*s,d[M]=d[M]+E+(w/A*l+kt.pesanteur*e.s)*s*s,A<f&&(g[y]=!0)}for(let y=0;y<kt.iterations;y++)for(let x=0;x<r-1;x++){if(g[x]||g[x+1])continue;const M=m[x]>=c?0:1,b=m[x+1]>=c?0:1;if(!M&&!b)continue;const w=2*x,A=w+2,k=d[A]-d[w],E=d[A+1]-d[w+1],L=Math.hypot(k,E)||1,T=(L-e.L0)/L,P=M/(M+b),S=b/(M+b);d[w]=d[w]+k*T*P,d[w+1]=d[w+1]+E*T*P,d[A]=d[A]-k*T*S,d[A+1]=d[A+1]-E*T*S}}function a4(e){return e.manges.every(Boolean)}function kO(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*z/kt.minceEn));return e.larg*(1+(kt.mince-1)*n)}const c4=24,CO=22,Ug=[12,21],iL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Ug.join(" ")}${iL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function aL(e,t,n,o){const r=o/c4,s=a=>t+(a[0]-c4/2)*r,i=a=>n+(a[1]-CO/2)*r;e.moveTo(s(Ug),i(Ug));for(const[a,c,l]of iL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const Xx=1.2;function Q0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Kf(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function cL(e,t,n,o,r,s,i=vp.lavis,a=ri.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Q0(r,i.centre)),f.addColorStop(.75,Q0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),aL(e,t,n,o),e.fill(),e.globalAlpha=l*s*ri.opacite,e.strokeStyle=Kf(r,ri.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const Vs=qe.obstacles;function ai(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function eu(e,t){if(e.t==="couloir")return ms(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function lL(e,t,n){return eu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function LO(e,t){let n=1/0;for(const[o,r,s,i]of eu(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function l4(e,t,n){let o=n?1/0:-1/0;for(const r of eu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function EO(e,t,n){return eu(e,n).every(o=>o[2]<=t)}function tu(){const e=yl(yt,!1),t=J.origine,n=J.largeur||u.width,o=J.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Hl(n,o,{x:e.x+t.x,y:e.y+t.y})}}function uL(e,t,n){return xl(e,t+e.ox,n+e.oy)}function xl(e,t,n){return wF(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Og=3;let Rd=null;function SO(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Rd&&Rd.cle===o)return Rd.t;let r=-1/0;const s=Math.max(1,Math.ceil(n/Og));for(let i=0;i<=s;i++)r=Math.max(r,uL(e,t-1,Math.min(n-1,n*i/s)));return Rd={cle:o,t:r},r}function u4(){return u.gcPhase!=="montee"||u.gcT<yt?!1:u.gcT>=SO(tu())}function PO(e,t,n){const o=[];for(const[r,s,i,a]of eu(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/Og)),p=Math.max(1,Math.ceil((d-l)/Og));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function TO(e,t){let n=1/0;for(const[r,s,i,a]of eu(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=dn.proche*cF(n,t.dmax);return yt+Math.floor(Math.min(1,o)*(Kr()-yt)-1e-6)}function DO(e,t,n=u.gcT,o=!1,r=0){const s=TO(e,t);if(s>n+r)return s;const i=PO(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=uL(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function Fc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:ai(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??ai(e):ai(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function fL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ae()?Fc(e,"palit",o,o,n):nq(e)?Fc(e,"fendu",o,-1,n):oq(e)&&!(e.t==="heart"&&e.rare)?Fc(e,"entier",o,-1,n):Fc(e,"palit",o,o,n)}function dL(e){if((e.t==="bomb"||e.t==="bombsq")&&i1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function BO(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||dL(o),!o.gc)){if(!lL(o,e,t)){o.dead=!0;continue}o.gc=fL(o,n,!1)}}function RO(e,t,n){dL(e),t.x0=e.x,t.y0=ai(e);for(const o of rq(e,u.height,wo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function hL(){return 1-(1-Fi())*xi()}function Ng(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function FO(e){return e.t==="gate"?(e.flash??0)>0?al:xt:H}function Qg(e,t){const n=yl(u.gcT,!1);return n.r>Vs.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Vs.margeSphere}function pL(e,t,n,o,r,s,i=0){const a=u.height,c=mL(t,-o,-r),l=i?c:J_(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=Tx(l),h=hL();return u.gcPremier.pieces.push({sorte:"eclat",p:or(f+J.origine.x,d+J.origine.y,n,{sorte:"obstacle"},s,wo(a),Ya(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:ze.elan*o,encre:Ng(FO(e),h),terne:Ng(xt,h),trait:i}),!0}function $O(e,t,n,o,r){const s=hL(),i=Ng(Jl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:or(n+J.origine.x,o+J.origine.y,t,{sorte:"obstacle"},r,wo(u.height)),rang:-1,larg:(e.s??0)*Xx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:ri.large})}function IO(e){const[t,n,o,r]=iC(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function mL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function _O(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=tu();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Fc(c,"palit",t,t);else if(lL(c,n,o)&&EO(c,n,o))c.gc=fL(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-ai(c);if(l.px=c.x,l.py=ai(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!kr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=DO(c,a,t,!m,m?qe.fleches/z:0);m?g-t<=qe.fleches/z&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(qe.fleches/z)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=l4(c,o,l.sorte==="entier");if(i&&(s&&LO(c,o)<Vs.pres||f>0&&h<Vs.bord)&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*z>=ze.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*z>=Vs.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&RO(c,l,e);const m=c.x-l.x0,g=ai(c)-l.y0;let y=0;for(const x of l.eclats){if(i&&x.cache<0&&x.avale<0){const b=mL(x.poly,m,g),[w,A]=Tx(b);if(x.tb===1/0&&t>=l.tb&&(x.tb=t),t<x.tb){(x.cache<0||x.cache>t)&&y++;continue}if(Qg(w,A))x.avale=t;else{const k=pL(c,b,t,f,d,e);x.cache=k?t+ze.relais:t}}!(x.avale>=0&&(t-x.avale)*z>=Vs.avale)&&(x.cache<0||x.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!qO(c,l,t,f,d,e)&&f>0&&l4(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||kr(c))&&(c.flash=(c.flash??0)-1)}function qO(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Xx/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(Qg(e.x,i)?t.avale=n:($O(e,n,e.x-o,i-r,s),t.cache=n+ze.relais),!0)}const a=uC(e);return IO(a)?(Qg(e.x,i)?t.avale=n:(pL(e,a,n,o,r,s,e.ar?Bx:0),t.cache=n+ze.relais),!0):!1}function UO(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=Fc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function OO(){for(const e of u.obs)e.gc&&(kr(e)?e.dead=!0:delete e.gc)}function NO(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function Kx(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*z/Vs.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*z/ze.palit)):1}function QO(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*z/Vs.avale))}function gL(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(qe.fleches/z,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const vl=(e,t,n)=>Math.max(t,Math.min(n,e)),$c=(e,t,n)=>e+(t-e)*n,Zx=e=>{const t=vl(e,0,1);return t*t*(3-2*t)},GO=Math.PI*2,lh=6,ci=.001,G0=.999,Gg=Math.round(Ge.de*nr),Js=vt(Di),ev=vt(gs)+Ge.reforme/z,jO=Math.ceil(gs+Ge.reforme/z);function j0(e,t=!1){if(t)return 0;const n=vt(e);return n<Js?vl((n-Gg)/(Js-Gg),0,1)**Ge.puissance:(1-vl((n-Js)/(ev-Js),0,1))**2}function f4(e,t=!1){return t?0:e>=Di?1:j0(e)}function yL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const tv=(()=>{const{x0:e,x1:t,y0:n,y1:o}=Ge.boite,r=Ge.pas,{queue:s,bec:i}=Ge.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=vl((d-s)/(i-s),0,1),m=vl(Ge.hasard*Ie(lh,l,f,0)+(1-Ge.hasard)*p,.001,.999),g=yL(Gg,Di,x=>j0(x)>=m),y=Js+(1-Math.sqrt(m))*(ev-Js);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=as,tr:y,an:GO*Ie(lh,l,f,1),loin:Ge.loin+Ge.plusLoin*Ie(lh,l,f,2)})}return a})(),zO=(()=>{const e=new Map;for(const t of tv){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function VO(e){return zO.get(e)??[]}const bL=[0,1].map(e=>{const t=Ge.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:Ge.oeilDe+Ge.oeilEn*Ie(lh,100+e,o,r)});return n}),Ws=2/Ge.oeil;function JO(e,t=0){const n=(m,g)=>m+(g-m)*e,o=as,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let x=1;x<=8;x++){const M=x/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function WO(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function HO(e,t=!1){if(t)return[];const n=vt(e),o=Ge.revient/z;if(n<Js-o||n>=ev)return[];const r=[];for(const s of tv){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function nv(e){const t=Tr(e).effondrement;return Zx((t-qe.zephyr.rouleDe-Ge.detacheApres)/Ge.detacheEn)}function YO(e){const t=Ge.rentre/z;return Zx((vt(e)-(Js-t))/t)}const jg=yL(nr,Di,e=>nv(e)>0);function XO(e,t){const n=Di-jg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Jx(jg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function KO(e,t){const n=vl(t-jg,0,e.long.length-1);return e.long[Math.floor(n)]}function ZO(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:$c(e.xs[r],e.xs[s],i),y:$c(e.ys[r],e.ys[s],i)}}const Hp=e=>3.5*(1+.75*e);function eN(e,t,n,o){const r=nv(e),s=YO(e);if(r<=.01||s>=G0)return null;const i=KO(o,e),a=as*t.echelle,c=Hp(t.peur)*t.echelle,l=Ge.chevauche,f=1-Zx(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=ZO(o,m),[y,x]=n[h];return{x:$c($c(g.x,y,f),t.x,s),y:$c($c(g.y,x,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}const tN=_t.bouchee/z;function nN(e=Math.random){u.gcPremier=Xb(),u.gcPremier.heuresEclats=YD(e),u.gcPremier.bandeau=XD(Mk(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,ex,e),oN(u.gcPremier)}function oN(e){const t=tu(),n=xs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=xl(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>X2?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=$f(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Wp(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Ff(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,xl(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>X2?1/0:l}}function xL(){u.gcPremier=Xb()}function rN(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?sN(t,n,e):u.gcPhase==="effondrement"&&gN(t,n,e),u.gcPhase==="montee"&&xN(t),uN(t,n),bN(t,n),fN(t,n,e),t.fils.length){const s=vL();for(const i of t.fils)AO(i,n,s);t.fils.some(a4)&&(t.fils=t.fils.filter(i=>!a4(i)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+tN>=n&&(o[r++]=i)}o.length=r}function sN(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=cN(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Ml(e,s)||zg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Ml(e,s)&&$f(s)&&zg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&d4(e,t,n,"tawFerveur")}else d4(e,t,n,"tawPauseBtn")}iN(e,t,n),aN(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&wL(e,t,o);for(const o of e.heuresEclats)o===t&&lN(e,t,n)}function iN(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=$f(i),f=l?Wp(l.n,l.i)?.boite:null,d=xs();c=f&&f.width>0?xl(tu(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Ml(e,i)&&zg(e,t,n,i)}}}function aN(e,t,n){if(e.heuresCoeurs.size)for(const o of o8(Math.max(0,u.lives),ov(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Ff(o)?.getBoundingClientRect(),i=xs();r=s&&s.width>0?xl(tu(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&ML(e,t,n,o)}}function d4(e,t,n,o){const r={sorte:"case",id:o};if(!Ml(e,r)){e.aCacher.push({piece:r,des:t});for(const s of kL(r,xs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:or(i,a,t,{sorte:"bandeau"},n,wo(u.height))})}}}function xs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function vL(){return Xf(u.gcT,!1)}function ov(e){const t=new Set(L$());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function cN(e,t,n){const o=o8(Math.max(0,u.lives),ov(e));return o.length?(ML(e,t,n,o[0]),!0):!1}function ML(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Ff(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=xs();e.pieces.push({sorte:"coeur",p:or(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,wo(u.height)),rang:o,larg:s.width,couleur:CL(getComputedStyle(r).color)??Jl})}function zg(e,t,n,o){const r=$f(o);e.aCacher.push({piece:o,des:t});const s=r?Wp(r.n,r.i):null;if(!s)return;const i=xs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:or(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,wo(u.height)),ch:s.ch,police:Yx(s.st),couleur:z0(Ia(s.st.color)??Qo(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function wL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<ze.fil.vide)return;const f=xs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(MO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,vL(),wo(J.hauteur),n==="bleue"?yi:Vl))}function h4(e,t){return kr(e)||!!e.gc&&t>=e.gc.tb}function lN(e,t,n){const o=ze.eclats,r=ge/o.mur,s=o.bout*r,i=wo(u.height),a=[],c=b=>b>o.marge&&b<u.width-o.marge;for(const b of u.obs)if(!(b.t!=="couloir"||b.dead||rs(b)||h4(b,t)))for(const w of ms(b,u.height)){const[A,k,E,L]=w.rect;(c(A)||c(E))&&L-k>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of u.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||rs(b)||b.bouncy||b.libre||h4(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[b,w,A,k]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(A))?b:A)-m,h=w+s+n()*Math.max(1,k-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*fl(f.x)-(f.vx0??0))*u.slowMul;const b=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Wf(f);d=f.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=Hf(f),A=Math.floor(n()*4),k=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:k),h=b+(A===2?-w:A===3?w:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Jf([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,x=(g[1]+g[3]+g[5])/3,M=Fi();e.pieces.push({sorte:"eclat",p:or(y+J.origine.x,x+J.origine.y,t,{sorte:"bordDeMur"},n,i,Ya(g)),poly:g.map((b,w)=>b-(w%2?x:y)),v:ze.elan*m,encre:Xc(Qo(H),M),terne:Xc(Qo(xt),M)})}function uN(e,t){const n=VO(t);if(!n.length||ae())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=Jx(t,{x:u.birdX,y:u.birdY},jx(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=ou(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=JO(a,c.queue),g=xi(),y=1-(1-Fi())*g,x=Xc(Qo(H),y),M=Xc(Qo(xt),y),b=Ia(ul(Cr(),g))??Qo(H),w=z0(Xc(b,y)),A=wo(u.height);for(const k of n){if(!WO(k.x,k.y,m))continue;const E=k.x*h,L=k.y*p,T=r+E*f-L*d+J.origine.x,P=s+E*d+L*f+J.origine.y,S=k.s*i/2,R=Jf([-S,-S,S,-S,S,S,-S,S]);let F=0;const $=()=>Ie(6,k.i,50,F++);e.pieces.push({sorte:"miette",p:or(T,P,t,{sorte:"zephyr"},$,A,Ya(R)),poly:R,encre:x,terne:M,lisere:w})}}function fN(e,t,n){const o=AL(t);if(!(!o||ae()))for(const r of o.segs)r.vole&&r.tb===t&&hN(e,t,n,r,o)}function AL(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Vc-1)return null;const n=u.gcCadre,o=J.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=dN(n,e)}function dN(e,t){const n=J.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:TF),c=e?.encre??(s&&Ia(s.borderTopColor))??Qo(H),l=Xc(Qo(xt),Fi()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=xs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=DF(m,Math.max(0,p-a/2),ze.cadre.pas),y=tu();d=RF(g,(x,M)=>xl(y,x,M),Vc,ik),e&&(d=FF(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function hN(e,t,n,o,r){const s=Jf($F(o,r.largeur));e.pieces.push({sorte:"eclat",p:or((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,wo(u.height),Ya(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function pN(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Ml(e,t){return C$(t)||e.aCacher.some(n=>pN(n.piece,t))}function p4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function m4(e,t,n){const o=Wp(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Yx(o.st),couleur:z0(Ia(o.st.color)??Qo(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function kL(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=$f(e),o=n?m4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Ff(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...p4(o,t),rang:e.rang,larg:o.width,couleur:CL(getComputedStyle(n).color)??Jl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=m4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...p4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:z0(Ia(r.borderTopColor)??Qo(H)),barres:z0(Ia(r.color)??Qo(H))}]}default:return[]}}function mN(e=Math.random){Bp();const t=u.gcPremier,n=xs(),o=[],r=d=>{if(Ml(t,d))return;const h=kL(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=Mk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=qe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:nr+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*X.effondrement/z),fait:!1}))}function gN(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||wL(e,t,r.cote);continue}if(!Ml(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:or(i,a,t,{sorte:"bandeau"},n,wo(u.height))})}}}}function yN(){for(const e of u.gcPremier.restes)e.fait=!0}function bN(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+ze.relais?!0:(Ag(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function xN(e){const t=Math.max(0,u.lives);for(const n of ov(e))n>=t&&vN(e,n,!1)}function vN(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):E$(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Ia(e){return eL(e)}function CL(e){const t=Ia(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Qo(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Xc(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function z0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const LL=["montee","effondrement","entree","tube","choix","retour"],ga=e=>LL.indexOf(e),MN=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function wN(){Wa()||(!u.gcGarde&&Gh(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&Xl()),u.flightFrames>=u.gcA&&!Kb(u)&&AN())}function AN(){Wa()||(u.gcA=1/0,u.gcGarde=!0,u.gcMort=-1,u.gcPhase="montee",u.gcT=0,u.gcTube=W6(Fh("tube"),!1,Ar.duree),u.gcTube.avance=PL(nr),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,nN(),Xl())}const kN={effondrement:nr,entree:K8,tube:gs};function CN(e){u.gcPhase=e;const t=kN[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{BO(),mN(),u.braise&&u.braise.trem===void 0&&Dp(),u.relic&&u.relic.trem===void 0&&Xl(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,ix(.4));break}case"entree":UO(),yN();for(const n of MN)Ag({sorte:"case",id:n});Ag({sorte:"nom"});break;case"tube":{xL(),NO();const n=u.gcTube??(u.gcTube=W6(Fh("tube"),!1,Ar.duree));if(Z6(n,0),n.peur=qe.zephyr.peurTube,!ae()){const o={x:u.birdX,y:u.birdY};GD(n,VC(o,jx(!1)).we)}break}case"choix":u.gcTube&&(u.gcChoix=HU(u.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Ap(),yx(),D("tawStick")?.classList.add("on");break}}function EL(e){D("taw")?.classList.toggle("cadre-casse",e)}function SL(){return D("taw")?.querySelector(".g-cadre")??null}let Ic=-1;function LN(e){const t=SL();if(e>=1){Ic>=0&&t?.style.removeProperty("border-color"),Ic=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Ic&&(Ic=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Vg(){const e=ae();u.gcPhase==="retour"&&LN(dk(ys(),e)),EL(s$(u,e))}function EN(){EL(!1),Ic>=0&&SL()?.style.removeProperty("border-color"),Ic=-1}function t0(e){for(;ga(u.gcPhase)<ga(e);)CN(LL[ga(u.gcPhase)+1])}function SN(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=(Jp(e)?Fa:cs)/1e3;return e.verdict*z>=ve.encre+t}function PN(){Yp();const e=L6*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const TN=nr;function PL(e){return(vt(e)+1-vt(gs))*G.vitesse*z}function DN(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>TN||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function BN(){if(!lx()){if(u.lives--,u.lives>0){u.coups++;return}u.gcMort=G.chute-1}}function RN(){u.gcMort=-1,u.lives=0,is(),Ri.onDeath()}function FN(){const e=u.gcChoix;if(!e||!Jp(e))return;const t=ve.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function $N(e){if(!Wa())return!1;u.gcT++,DN(),ga(u.gcPhase)<ga("tube")&&(t0(gF(u.gcT).phase),rN(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Z6(u.gcTube,PL(u.gcT)),u.gcTube.peur=$0(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=t.chutes;if(HD(t,e),t.chutes>n&&BN(),u.gcMort>=0)return u.gcMort--===0?(RN(),!0):!1;t.sortie>=0&&t0("choix"),u.gcChoix&&sO(u.gcChoix),SN()&&t0("retour")}if(u.gcPhase==="retour"){const n=xg();if(++u.gcRetour,!n&&xg()&&FN(),u.gcRetour>=NF)return PN(),!1}return Vg(),!1}function jre(e){if(!(!Wa()||ga(u.gcPhase)>=ga(e)||u.gcMort>=0)){if(e==="choix"){t0("tube"),Vg();const t=u.gcTube;t.avance=Math.max(t.avance,t.fin-G.profondeur-wp(t.allure,t.fin)*z/2);return}t0(e),AL(),Vg()}}function Yp(){OO(),u.gcPhase="none",u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcMort=-1,u.gcDefile=[],u.gcCadre=null,xL(),yx(),Ak(null),D("tawStick")?.style.removeProperty("opacity"),EN();for(const e of Jg)e()}const Jg=[];function Xp(e){Jg.includes(e)||Jg.push(e)}const IN=60,_N=2e3;let rv="",Wg=null,kc=null,fr=null,Qe=null,co=null,pn=null,sv=null,V0=null,iv="",wl=-1/0,Hg=-1/0,ya=null,n0=!1,g4=0,y4=0,b4=!1;const ho=[],Hs=[];function Yg(){Qe&&(Qe.width=0),Qe=null,DL(),sv=null,V0=null,iv="",fr=null,kc=null,rv="",Wg=null,wl=-1/0,Hg=-1/0,ya=null,ho.length=0,Hs.length=0}const qN=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function UN(){return qN()&&u.gcT>=yt-IN?!0:(rv&&Yg(),!1)}const ON=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function TL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function DL(){co&&(co.width=0),pn&&(pn.width=0),co=null,pn=null}function x4(e,t,n){Qe||(Qe=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);Qe.width=Math.max(1,Math.ceil(e*o)),Qe.height=Math.max(1,Math.ceil(t*o));const r=Qe.getContext("2d");if(!r){Qe=null;return}r.setTransform(o,0,0,o,0,0),sv=n.peindre(r),co||(co=document.createElement("canvas")),co.width=Qe.width,co.height=Qe.height,co.getContext("2d")?.drawImage(Qe,0,0),V0=n.teinte,iv=TL(V0(e/2,t/2)),fr&&SF(fr,n.astres),wl=yt-1,ho.length=0,Hs.length=0}const hn=new Float32Array(8),NN={};function QN(e,t){const n=fr,{i0:o,i1:r}=kF(n,wl,e);if(wl=e,r<=o||!Qe)return;const s=Qe.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=wo(t);for(let a=o;a<r;a++){const c=n.ordre[a];sk(n,c,hn),s.moveTo(hn[0],hn[1]);for(let y=2;y<8;y+=2)s.lineTo(hn[y],hn[y+1]);if(s.closePath(),!n.envol[c])continue;const l=(hn[0]+hn[2]+hn[4]+hn[6])/4,f=(hn[1]+hn[3]+hn[5]+hn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=hn[y]-l,h[y+1]=hn[y+1]-f;for(let y=0;y<8;y+=2){const x=(y+2)%8;p+=h[y]*h[x+1]-h[x]*h[y+1]}const m=or(l,f,d,{sorte:"ciel"},Ei(CF(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||ho.push({p:m,poly:h,couleur:TL(V0?V0(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function GN(e){let t=0;for(const r of ho)r.fin>e?ho[t++]=r:Hs.push(r.p);ho.length=t;const n=_t.bouchee/z;let o=0;for(const r of Hs)r.tb+r.T>e-n&&(Hs[o++]=r);Hs.length=o}function jN(e,t,n,o){b4||(Xp(Yg),b4=!0);const r=u.gcT;if((Wg!==u.gcDefile||e!==g4||t!==y4)&&(Yg(),Wg=u.gcDefile,g4=e,y4=t,rv=`${e}x${t}`),!fr){if(kc||(kc=AF(e,t,Xf(yt),NN,Pp(dn.envol*dn.densite),_N)),r>=yt){for(let i=kc.next();;i=kc.next())if(i.done){fr=i.value;break}}else if(r!==Hg){Hg=r;const i=kc.next();i.done&&(fr=i.value)}}return ya=r,n0=o,r<yt||!fr?{pouls:0,peint:!1}:r>Kr()&&!ho.length?(Qe&&(Qe.width=0),Qe=null,DL(),{pouls:a1(Hs,r),peint:!0}):((!Qe&&r<=Kr()||Qe&&r<wl)&&x4(e,t,n()),!o&&Qe&&r>wl&&QN(Math.min(r,Kr()),t),GN(r),{pouls:a1(Hs,r),peint:!0})}const zN=[...de.echos,[0,1]],VN={x:0,y:0,e:0,rot:0,u:0,vers:0},uc=new Map;function v4(e,t,n,o){const r=ya;let s=0;for(const i of t){if(o&&(r-i.p.tb<de.echoDes*i.p.T||!Rx(i.p)))continue;const a=Fx(i.p,r-o*i.p.T,n.x,n.y,VN);a&&(s||e.beginPath(),GC(e,i.poly,1,a,0),s++)}return s>0}function JN(e,t,n,o,r=null){const s=ya??u.gcT;if(Wq(e,t,n),Qe){const i=e.globalAlpha;n0&&(e.globalAlpha=i*(1-ON((s-yt)/(Kr()-yt)))),e.drawImage(Qe,0,0,Qe.width,Qe.height,0,0,t,n),e.globalAlpha=i}return o&&!n0&&ho.length&&HN(e,o),r&&!n0&&Qe&&WN(e,t,n,r),sv}function WN(e,t,n,o){if(!co)return;pn||(pn=document.createElement("canvas")),(pn.width!==o.width||pn.height!==o.height)&&(pn.width=o.width,pn.height=o.height);const r=pn.getContext("2d");r&&(r.globalCompositeOperation="copy",r.drawImage(o,0,0),r.globalCompositeOperation="source-in",r.drawImage(co,0,0,co.width,co.height,0,0,pn.width,pn.height),r.globalCompositeOperation="source-over",e.drawImage(pn,0,0,pn.width,pn.height,0,0,t,n))}function HN(e,t){for(const s of uc.values())s.length=0;for(const s of ho){let i=uc.get(s.couleur);i||(i=[],uc.set(s.couleur,i)),i.push(s)}for(const[s,i]of uc)i.length||uc.delete(s);const n=iv||ho[ho.length>>1].couleur,o=e.globalAlpha,r=XR();for(const[s,i]of zN)if(!(s&&!r)){if(e.globalAlpha=o*i,s){v4(e,ho,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of uc)v4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function YN(){return!fr||ya===null?null:n0?ya>=Kr():EF(fr,ya)}const M4={x:0,y:0,e:0,rot:0,u:0,vers:0},J0=[...de.echos,[0,1]],w4=new WeakMap;function XN(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(_t.poulsMax,e);const o=u.gcT;let r=0;for(let s=0;s<n.length;s++){const i=n[s];i.sorte==="texte"&&i.efface||(r+=pC(i.p,o))}return Math.min(_t.poulsMax,e+r*_t.pouls)}function KN(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)aQ(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*z/ze.palit;i<=0||(e.globalAlpha=i,a2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){eQ();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const a=1-Yt((r-s.p.tb)*z/ze.efface);if(a<=0)continue;e.globalAlpha=a,a2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}const i=Rx(s.p);for(let a=0;a<J0.length;a++){const[c,l]=J0[a];if(c&&(!i||r-s.p.tb<de.echoDes*s.p.T))continue;const f=Fx(s.p,r-c*s.p.T,t.x,t.y,M4);if(!f)continue;let d=0;if(s.sorte==="eclat"&&s.v){const h=s.p.x>t.x?Math.max(0,s.p.x-t.x-t.r):1/0;d=s.p.eclat?-s.v*(r-c*s.p.T-s.p.tb):-oQ(s.v,s.p.T,f.u,h),M4.vers=Math.atan2(t.y-f.y,t.x-(f.x+d))}if(s.sorte==="eclat"||s.sorte==="miette"){tQ(a,c>0,s,f,d);continue}e.globalAlpha=l,a2(e,s,f,d)}}nQ(e)}e.restore()}function ZN(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<Vc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Yt((o-Vc)/(ik-Vc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const av=J0.map(()=>[new Map,new Map,new Map]),BL=new WeakMap;function eQ(){for(const e of av)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function tQ(e,t,n,o,r){const s=sQ(n),i=iQ(n,s,o.u),a=t?s.encre:i,c=av[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&BL.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+de.etire*o.u*o.u),d=o.e*(1-de.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let x=0;x<y.length;x+=2){const M=(y[x]*h-y[x+1]*p)*f,b=(y[x]*p+y[x+1]*h)*d;l.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function nQ(e){for(let t=0;t<J0.length;t++){const n=J0[t][1],o=av[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=Bx,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?BL.get(s):void 0;l&&(e.globalAlpha=n*Ge.lisereA,e.lineWidth=Ge.lisere,e.strokeStyle=l,e.stroke())}}}}function oQ(e,t,n,o=1/0){if(!e)return 0;const r=Math.min(1,n/.3),s=n<.3?n-.3*(r**3-r**4/2):.15;return Math.min(e*t*s,o)*(1-n**1.6)}function a2(e,t,n,o){const r=n.e*(1+de.etire*n.u*n.u),s=n.e*(1-de.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=w4.get(t);i===void 0&&(i=oL(e.measureText(t.ch),t.corps,-t.h/2,t.h),w4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":cL(e,0,0,t.larg,t.couleur,1,vp.cueilli,t.bord??ze.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const c2=8,A4=new WeakMap,Fd=new Map,rQ=512;function sQ(e){let t=A4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},A4.set(e,t)),t}function iQ(e,t,n){const o=Math.max(0,Math.min(c2-1,Math.floor(n*c2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Fd.get(s),r===void 0){const i=o/(c2-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Fd.size>=rQ&&Fd.clear(),Fd.set(s,r)}t.crans[o]=r}return r}function aQ(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*z/ze.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=kO(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const wt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],ce=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],St=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Go(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Mi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Kc=1-Qt.part,k4=Math.min(Qt.passage,Qt.part/2),d1={midi:Kc/2,crepuscule:Kc,minuit:Kc+Qt.part/2},$d=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:d1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:d1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:wt(e.haut),bas:wt(e.bas),encre:wt(e.encre),soleil:wt(e.soleil)}));function RL(e){let t=0;for(;t<$d.length-2&&e>$d[t+1].h;)t++;const n=$d[t],o=$d[t+1],r=Go((e-n.h)/(o.h-n.h));return{haut:ce(n.haut,o.haut,r),bas:ce(n.bas,o.bas,r),encre:ce(n.encre,o.encre,r),soleil:ce(n.soleil,o.soleil,r)}}function nu(e){return e<=Kc?0:Math.min(Go((e-Kc)/k4),Go((1-e)/k4))}const FL=wt("#EEF1F5"),$L=wt("#1E2947"),cQ=ce(FL,$L,Qt.haut),lQ=ce(FL,$L,Qt.horizon),IL=wt("#141A33");function Al(e,t,n,o=0){const r=dQ(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Xg(r.haut,uQ,Dt.fonceHaut*o,Dt.encreCiel),bas:Xg(r.bas,fQ,Dt.fonceBas*o,Dt.encreCiel),contraste:r.contraste*(1+.15*o)}}const uQ=wt("#0F1426"),fQ=wt("#232B45"),C4=wt(H);function Xg(e,t,n,o){if(L4(C4,ce(e,t,n))>=o)return ce(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;L4(C4,ce(e,t,a))>=o?r=a:s=a}return ce(e,t,r)}function _L(e){return Xg(e,IL,Dt.nuee,Dt.encreMin)}function qL(e,t){return t<=0||e.nuit<=0?e:{...e,haut:ce(e.haut,_L(e.haut),WB(t))}}function dQ(e,t,n){const o=RL(e),{trou:r}=t;let s=ce(o.haut,wt("#F2D6CC"),n*Xr.force),i=ce(o.bas,wt("#F7E4DC"),n*Xr.force*.8),a=ce(o.encre,wt("#5C1A10"),n*Xr.encre);s=ce(s,wt("#D9D7CF"),r*.9),i=ce(i,wt("#E6E4DD"),r*.7),a=ce(a,wt("#0B0B07"),r);const c=nu(e),l=At.contraste*(1+.6*r)*(1-cv(t))*(1+(Qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=ce(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,cQ),bas:f(o.bas,i,lQ),encre:f(o.encre,a,IL),soleil:o.soleil,contraste:l,hautJour:s}}function h1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function L4(e,t){const n=h1(e),o=h1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const hQ=RL(d1.midi).haut;function Kg(e,t){const n=(h1(e.haut)+.05)/(h1(hQ)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Qt.suit*(1-E4(o)/E4(t))}function E4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const UL=.28,pQ=.163;function OL(e){return 1-Qt.teinte*Math.min(1,Math.max(0,e))}function Cr(){const e=Df(),t=qL(Al(J.heure,{trou:0,defi:J.etats.defi},0,e),e),n=Kg(t,UL)/OL(t.nuit);return wt(Oe).map(o=>Math.min(255,Math.round(o*n)))}function mQ(e,t){const n=((e+t)/Qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const wn=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function gQ(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function cv(e){const{paliDefi:t,paliDedale:n}=At;return e.defi*(t+(n-t)*(e.dedale??0))}const lv=667,Zf=375,NL=16,ra=Math.ceil(Math.max(NL,pe.trait.long)*pe.rouge.couchee*1.3)+4,QL=4,yQ=Math.max(NL,pe.trait.long*1.5)+4;function bQ(e){return 1+pe.profondeur*(e-.5)}const xQ=Math.ceil(pe.gouttes*2*(1+pe.rideaux.part)),Zg=10,p1=31,so=(()=>{const e=Mi(p1),t=Mi(p1+2);return Array.from({length:xQ},()=>{const n=pe.trait.court+e()*(pe.trait.long-pe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(pe.plans-1,Math.floor(s*pe.plans)),kz:bQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function vQ(){const e=so.length,t=Mi(p1+1),n=Mi(p1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:GL(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function GL(e){return pe.coups.tous*60*(.5+e())}const J={defile:0,image:0,heure:At.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Mi(At.graine+1),allure:At.allureCalme,largeur:lv,hauteur:Zf,pouvoirs:{bleu:0,rouge:0},pluie:vQ(),couloirs:E_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function ey(e=Date.now()){const t=e/1e3/At.duree;ty=ny!==void 0?ny:MQ()?d1.minuit:null,J.heure=ty??t%1,J.jours=Math.floor(t)%Qt.lunaison}let ty=null,ny;function zre(e,t=Date.now()){ny=e,ey(t)}function MQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function jL(e){const{monte:t,tient:n,retombe:o}=Xr;return e<0?0:e<t?Go(e/t):e<t+n?1:1-Go((e-t-n)/o)}function wQ(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:Y.active||Y.injecting||u.injecting||C5()?1:0,dedale:C5()?1:0}}function AQ(){const e=J.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});J.vols.push({x:J.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function kQ(e,t){const n=J.hauteur,o=wn[e],r=fv(n)[e].pts,s=KL(t+J.defile*o.vit,pv(e,n))/(n/Zf);return r[Math.min(r.length-1,Math.round(s/2))].y}function CQ(){const e=J,t=Mi(At.graine+2+u.defisGagnes),n=gn.plan,o=[.7,1,1.4][n],r=e.largeur*gn.depuis,s=Math.ceil((gn.oiseaux-1)/2)*12*o,i=Array.from({length:gn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:kQ(n+1,r-m*gn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(lv*(1-gn.depuis)+40+s),l=Math.round(gn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*gn.cime,duree:l,oiseaux:i}}function LQ(e,t,n){const o=n-t.rang*gn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Go(r*3),c=gn.serre+(1-gn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(gn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:Go(o/14)*Go((e.duree-o)/10)}}function EQ(){const e=J;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!ae()&&(e.feteAttente=gn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Qx()?CQ():e.fete&&++e.fete.age>gn.etale+e.fete.duree&&(e.fete=null)}function SQ(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:At.allureCalme}function PQ(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function zL(e,t){return{lx:e+2*ra,ly:t+QL+yQ}}function VL(){const e=Math.min(2,J.largeur*J.hauteur/(lv*Zf));return Math.min(so.length,Math.round(pe.gouttes*e*(1+jB())))}function TQ(e){const t=e/pe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return pe.penche+pe.sautes*n}function oy(e,t){return Go((e-t*pe.tour)/(1-pe.tour))}function DQ(){const e=J.pluie,t=pe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:J.largeur+ra+t*.5,w:t,a:pe.coups.force*(.6+.4*e.alea()),v:pe.coups.vitesse*(.8+.4*e.alea())})}function JL(e){let t=0;for(const n of J.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function WL(e){const t=pe.rideaux.largeur,n=(e+J.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+J.image*7e-4)}function BQ(e,t){let o=0;for(let r=0;r<48;r++)o+=WL(e+(r+.5)/48*t);return o/48}function l2(e){const t=(e+.5)/pe.plans,n=pe.profondeur;return{encre:Math.min(.95,pe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function HL(){return Math.min(so.length,Math.ceil(VL()*(1+pe.rideaux.part))+Zg)}function RQ(e){const t=J,n=t.pluie,o=1/(pe.fondu*60),r=PQ();for(const x of["bleu","rouge"])t.pouvoirs[x]+=Math.max(-o,Math.min(o,r[x]-t.pouvoirs[x]));const s=TQ(t.image),i=.55+.45*b8(),a=(rx()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=pe.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=zL(t.largeur,t.hauteur),d=ae();!d&&--n.prochainCoup<=0&&(DQ(),n.prochainCoup=GL(n.alea));for(const x of n.coups)x.x-=x.v;n.coups.length&&(n.coups=n.coups.filter(x=>x.x+2.5*x.w>-ra)),d&&(n.coups=[]),n.rideau+=s*1.7+pe.emport*e;const h=VL(),p=BQ(-ra,l),m=d?0:pe.flotte.ampleur*.55,g=Math.PI*2/(pe.flotte.rythme*60),y=HL();for(let x=0;x<y;x++){const M=so[x],b=oy(t.pouvoirs.bleu,M.tour),w=oy(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,k=n.x[x]*l-ra,E=n.coups.length?JL(k):0,L=1.7*(1+2*pe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+pe.ecartPente*.3*M.dp+.9*E,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,R=A*L+w*i*S,F=A*(P-T*L)-w*i*c*S,$=A*(1+pe.profondeur*(1.2*M.z-.6))+w,I=F+(b*pe.bleu.remonte-$*pe.emport)*e,B=n.x[x]+I/l,q=n.y[x]+R/f;n.x[x]=B-Math.floor(B),n.y[x]=q-Math.floor(q),n.bleu[x]=b,n.rouge[x]=w,n.couche[x]=R>.01?F/R:0;const _=pe.rideaux.part*(WL(n.x[x]*l-ra)-p);n.vis[x]=Math.max(0,Math.min(1,(h*(1+_)+Zg/2-x)/Zg))}}function FQ(){const e=J;e.image++;const t=1/(At.passage*60),n=wQ();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Xr.monte+Xr.tient+Xr.retombe&&(e.coupAge=-1)),e.allure+=(SQ()-e.allure)*At.lissage;const o=e.allure*(1-At.freinDefi*e.etats.defi);e.defile+=o,e.heure=ty??e.heure+1/(At.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Qt.lunaison);const r=Qx();GB(nu(e.heure),e.largeur,e.defile,r),!ae()&&e.alea()<At.vols/3600&&!r&&AQ();for(const s of e.vols)s.x-=.35+o*wn[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),EQ(),RQ(o),T_(e.couloirs)}let Br=null;function uv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function S4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Id=null;function fv(e){if(Id&&Id.H===e)return Id.plans;const t=Mi(At.graine),n=wn.map((o,r)=>{const s=gQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Id={H:e,plans:n},n}const uh=14,YL=e=>(30+150*(1-At.brume))*(e/375),XL=()=>.06+.3*(1-At.brume);function dv(e){return 1+At.flou*e.flouMul*.5}function $Q(e,t,n){const o=dv(e),r=uv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])S4(i,a,h,0,n),i.fill();const c=uh,l=YL(n),f=XL(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])S4(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const x=i.createLinearGradient(p,0,p+m,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,`rgba(0,0,0,${g})`),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function IQ(e,t){if(Br&&Br.W===e&&Br.H===t)return Br;const n=uv(e,t);if(!n)return null;let o=Br&&Br.H===t?Br.masques:null;if(!o){const r=fv(t);o=[];for(let s=0;s<wn.length;s++){const i=$Q(wn[s],r[s],t);if(!i)return null;o.push(i)}}return Br={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Br}let _d=null;function hv(e){if(_d&&_d.H===e)return _d.m;const t=e/Zf,n=fv(e),o={vit:wn.map(r=>r.vit),periode:wn.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t)),flou:wn.map(r=>dv(r)/t+1)};return _d={H:e,m:o},o}function pv(e,t){return wn[e].periode*(t/Zf)}const KL=(e,t)=>(e%t+t)%t;function Zc(e,t,n,o,r,s=0,i=null,a=1,c=0,l=null){const{W:f,H:d,bx:h}=t,p=pv(n,d),m=t.masques[n];h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over",h.clearRect(0,0,f,d),s&&h.setTransform(1,0,0,-1,0,s);for(let g=-KL(o,p);g<f;g+=p)h.drawImage(m,g,0,p,d);if(h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=St(r),h.fillRect(0,0,f,d),i){const g=Math.min(d-1,Math.floor(c)),y=i.height/d;h.globalCompositeOperation="destination-out",h.drawImage(i,0,g*y,i.width,(d-g)*y,0,g,f,d-g)}if(l&&l(h),h.globalCompositeOperation="source-over",a<1){const g=e.globalAlpha;e.globalAlpha=g*a,e.drawImage(t.brouillon,0,0,f,d),e.globalAlpha=g}else e.drawImage(t.brouillon,0,0,f,d)}let u2=null;const f2=new WeakMap;function ZL(e){if(!f2.has(e)){if(!u2){const t=uv(160,160);if(!t)return null;const n=Mi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);u2=t[0]}f2.set(e,e.createPattern(u2,"repeat"))}return f2.get(e)??null}const _Q=wt(yi),qQ=wt(Vl);function UQ(e,t,n,o){const r=J.pluie,s=HL(),{lx:i,ly:a}=zL(t,n),c=A=>r.x[A]*i-ra,l=A=>r.y[A]*a-QL,f=(A,k,E=1)=>{const L=c(A),T=l(A);e.moveTo(L,T),e.lineTo(L-r.couche[A]*k*E,T-k)},d=k_(),{x:h,y:p}=J.origine,m=A=>!!d?.dedans(c(A)-h,l(A)-p,so[A].l*so[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=Qq();if(y>=1)return;const x=y>0?A=>r.vis[A]*(1-oy(y,so[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<pe.plans;A++){const{encre:k,epaisseur:E}=l2(A);e.lineWidth=E,e.strokeStyle=St(o,k),e.beginPath();for(let L=0;L<s;L++){const T=so[L];T.plan===A&&x(L)===1&&g(L)&&!m(L)&&f(L,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=St(o,k*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const T=so[L];T.plan===A&&x(L)===1&&g(L)&&m(L)&&f(L,T.l*T.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const k=x(A);if(k<=0||k>=1||!g(A))continue;const E=so[A],{encre:L,epaisseur:T}=l2(E.plan),P=m(A)?1-(d?.k??0):1;P<=0||(e.lineWidth=T,e.strokeStyle=St(o,L*k*P),e.beginPath(),f(A,E.l*E.kz,P),e.stroke())}if(J.pouvoirs.bleu<=0&&J.pouvoirs.rouge<=0)return;const M=ce(o,_Q,pe.pigment),b=ce(o,qQ,pe.pigment),w=pe.bleu.point;e.strokeStyle=St(b,pe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&x(A)===1&&f(A,so[A].l);e.stroke(),e.fillStyle=St(M,pe.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||x(A)!==1)continue;const k=c(A),E=l(A);e.moveTo(k+w,E),e.arc(k,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const k=r.bleu[A],E=r.rouge[A],L=x(A);if(L<=0||k===0&&E===0||(k===1||E===1)&&L===1)continue;const T=so[A],P=l2(T.plan),S=1-k-E,R=ce(ce(o,M,k),b,k<1?E/(1-k):0),F=L*(S*P.encre+k*pe.bleu.encre+E*pe.rouge.encre),$=T.l*(S*T.kz+E);$>.3&&(e.strokeStyle=St(R,F),e.lineWidth=S*P.epaisseur+k*.7+E*.9,e.beginPath(),f(A,$),e.stroke()),k>0&&(e.fillStyle=St(R,F),e.beginPath(),e.arc(c(A),l(A),Math.max(.35,w*k),0,7),e.fill())}}function OQ(e,t,n,o){const r=t.k;e.strokeStyle=St(o),e.lineWidth=1.2*r,e.lineCap="round";const s=J.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function NQ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=LQ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=St(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function mv(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Kc));return{sx:e*.72,sy:t*(.42-.22*o+.3*nu(n)),mx:e*.2,my:t*.2}}function QQ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function GQ(){return!!u.dlLab||Qx()}function jQ(){const e=ae()?0:jL(J.coupAge),t=Al(J.heure,J.etats,e,Df());return[...t.bas,...t.encre,255*cv(J.etats),...Gq(u,$U(),YN())]}function eE(e){return e<.7?Go(e/.7):Go((1-e)/.3)}function zQ(e,t){return e<0?0:Math.pow(XL(),Math.min(uh,Math.floor(uh*e/YL(t)))/uh)}function tE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function o0(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=tE(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,St(r,.55*At.brume*eE(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function VQ(e,t,n,o,r,s,i){const a=hv(t),c=t/ct;return(l,f,d)=>{let h=ce(n,o,Math.max(0,Math.min(1,d/t)));i.force>0&&Math.hypot(f-i.x,d-i.y)<i.r&&(h=ce(h,i.teinte,i.force));for(let p=0;p<=l;p++){const m=wn[p],g=ml(a,p,(f+e.dec[p])/c)*c;h=ce(h,ce(o,r,Math.min(1,s*m.prof)),zQ(d-g,t));const y=tE(m,t),x=(d-y.y)/y.h;x>=0&&x<=1&&(h=ce(h,o,.55*At.brume*eE(x)*e.brume[p]))}return h}}function JQ(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=wn[n],d=J.defile*f.vit,h=ce(r,s,Math.min(1,i*f.prof));if(a){const w=JF(n,o);if(w<=0)return;Zc(e,t,n,d,h,0,null,w),o0(e,f,c,l,r,w);return}const p=hv(l),m=l/ct,g=VF(n,o,c,l,Yf(p,n)*m);if(!g)return;if(g.sec){Zc(e,t,n,d,h),o0(e,f,c,l,r);return}const y=be.monts,x=ce(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=ce(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:pv(n,l),crete:w=>ml(p,n,w/m)*m,perle:M,grain:null};Zc(e,t,n,d,x,0,null,1,0,w=>Zq(w,c,l,{...b,grain:ZL(w)},g)),o0(e,f,c,l,r,g.brume)}function nE(e,t,n,o,r,s,i,a){const c=J,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:x,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,St(g)),w.addColorStop(1,St(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=nu(c.heure),{sx:k,sy:E,mx:L,my:T}=mv(n,o,c.heure);if(A<.99&&(e.fillStyle=St(ce(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Qt.lueur>0){const S=Qt.lueurPortee*p,R=e.createRadialGradient(L,T,6*p,L,T,S);for(let F=0;F<=8;F++)R.addColorStop(F/8,St(W0,.55*Qt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=R,e.fillRect(L-S,T-S,S*2,S*2)}const P=ce(y,x,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=St(ce(P,W0,m)),QQ(e,L,T,16*p,mQ(c.jours,c.heure)),e.fill(),og(e,n,o,l,p,1),Zc(e,t,1,c.defile*.04,ce(y,x,Math.min(1,b*.35)),o*.7),nR(e,n,o,l,_L(g),a,c.defile,c.image),L8(e,l,p,0,y,c.defile,f),w}const d2=8;function WQ(e,t,n,o,r,s,i){const a=J,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=nu(a.heure),{sx:y,sy:x,mx:M,my:b}=mv(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,k=ce(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=ce(ce(f,d,Math.min(1,p*1.7)*(1-r*.7)),W0,c),T=Qt.lueurPortee*m;return{peindre:P=>nE(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,S)=>{const R=(Math.min(d2-1,Math.floor(Math.max(0,S/n)*d2))+.5)/d2;let F=ce(l,f,R);w>0&&Math.hypot(P-y,S-x)<w&&(F=ce(F,k,E));const $=Math.hypot(P-M,S-b);return c>.01&&Qt.lueur>0&&$<T&&(F=ce(F,W0,.55*Qt.lueur*c*Math.pow(1-$/T,2))),$<16*m&&(F=L),F},astres:{sx:y,sy:x,rs:w,mx:M,my:b,rl:A}}}function HQ(e,t,n){if(t<1||n<1)return;const o=IQ(t,n);if(!o)return;const r=J,s=ae(),{trou:i}=r.etats,a=cv(r.etats),c=a/At.paliDedale,l=s?0:jL(r.coupAge),f=Df(),d=Al(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,soleil:y,contraste:x}=d,M=BU(t,n,r.defile,()=>hv(n),wn.map(dv),s),b=UN()?jN(t,n,()=>WQ(o,t,n,l?Al(r.heure,r.etats,0,f):d,c,i,f),s):null,w=Jq(e,t,n,r.origine,XN((M?.pouls??0)+(b?.pouls??0),s));if(w?.couvre){e.save(),Hq(e,w,t,n),e.restore();return}e.save();const A=n/375,k=h*(1-Dt.defi*r.etats.defi),E=VB(k,A),L=b?.peint?JN(e,t,n,w?.sphere??null,M&&!s?qU(t,n):null)??e.createLinearGradient(0,0,0,n):nE(e,o,t,n,d,{lueurs:E,attenue:k},{ef:c,et:i},f),T=nu(r.heure),{sx:P,sy:S}=mv(t,n,r.heure),R=M?VQ(M,n,p,m,g,x,{x:P,y:S,r:46*A,teinte:ce(m,y,(1-c*.7)*(1-i*.6)),force:T<.99?.7*(1-T):0}):null,F=u.gcPhase==="retour"?ys():null;for(let B=0;B<wn.length;B++){const q=wn[B];if(F!==null)JQ(e,o,B,F,m,g,x,s);else if(!M)Zc(e,o,B,r.defile*q.vit,ce(m,g,Math.min(1,x*q.prof))),o0(e,q,t,n,m);else if(!M.parti[B]){const O=ce(m,g,Math.min(1,x*q.prof)),{dec:U,trous:N,opacite:re,bandes:ke}=M;Zc(e,o,B,U[B],O,0,N[B],re[B],ke[B]),o0(e,q,t,n,m,M.brume[B])}R&&UU(e,B,w?.sphere??null,R);const _=ce(m,g,Math.min(1,x*(q.prof+.25)));for(const O of r.vols)O.plan===B&&OQ(e,O,n,_);r.fete&&r.fete.plan===B&&NQ(e,r.fete,ce(m,g,Math.min(1,x*(q.prof+.25)*gn.encre))),B===0?(og(e,t,n,E,A,.35),L8(e,E,A,1,m,r.defile,k)):B===1&&og(e,t,n,E,A,.12)}const $=x/(1-a)*vn.encre;if(__(e,{ox:r.origine.x,oy:r.origine.y,ciel:L,teintes:wn.map(B=>St(ce(m,g,Math.min(1,$*B.prof)))),image:r.image}),!s){UQ(e,t,n,ce(ce(m,g,Math.min(1,x*1.8)),Wh,.5*JB(E)));const B=ce(m,g,Math.min(1,x/(1-a)*1.8));q_(e,r.couloirs,r.origine.x,r.origine.y,q=>St(B,q))}const I=ZL(e);if(I&&(e.fillStyle=I,e.fillRect(0,0,t,n)),w){ZN(e,s),KN(e,w.sphere,s);const B=zx(u,s);hU(e,t,n,w.sphere,B),Yq(e,w,t,n,St(g)),pU(e,t,n,w.sphere,B)}if(i>.01){const B=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);B.addColorStop(0,"rgba(0,0,0,0)"),B.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=B,e.fillRect(0,0,t,n)}if(l*Xr.bords>.005){const B=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);B.addColorStop(0,"rgba(150,30,20,0)"),B.addColorStop(1,`rgba(150,30,20,${(.18*l*Xr.bords).toFixed(3)})`),e.fillStyle=B,e.fillRect(0,0,t,n)}F!==null?eU(e,t,n,F,p,m,W0,s):w&&DC(e,w,t,n),e.restore()}const W0=wt(Oe),Te={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function ou(){return uB(u.smokeTimer,u.agite,u.penche)}function YQ(e){const t=Math.abs(e),{min:n}=Te.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function XQ(e){const[t,n]=yB(e);return[t+Te.recul,n*(1-Te.recul/4)]}function KQ(e){const t=ou(),[n,o]=e==="queue"?XQ(t.queue):bB[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function P4(e,t,n,o,r){const[s,i]=KQ(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function ZQ(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),P4("queue",o.queue,Te.vie,Te.eventail,n);const r=YQ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Te.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Te.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);P4(r.de,o.filPointe,i,a,n)}function kl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function gv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function oE(e){const t=Te.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function rE(e){return 1-gv((kl(e)-oE(e))/Te.bascule.fondu)}function sE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function eG(e){return gv(sE(e))}function tG(){const e=Te.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=oE(n);if(kl(n)<o)continue;n.defait=!0;const r=n.large??Te.eventail,s=e.chance*(r/Te.eventail)*(n.dePointe?Te.pointe.bouffees:1);if(Math.random()>=s)continue;const i=iE(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Te.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Te.eventail)*Math.max(e.col,aE(n))-i),a:kp*(n.life/n.maxLife)*e.densite,fondu:Te.bascule.fondu*n.maxLife,avance:(kl(n)-o)/Te.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function nG(e){return Math.min(1,(e.debut??Te.bascule.debut)+(e.avance??0)*Te.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function oG(e){return J.pluie.coups.length?JL(e+(J.largeur-u.width)/2):0}function rG(){if(ae())return;const e=Te.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?nG(n):kl(n),e.depart),r=oG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Te.coup.agite*r)*i*o,n.x-=Te.coup.etire*r*o,n.bulle){const a=gv(sE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function iE(e){const t=e.large??Te.eventail,n=e.dePointe?Te.pointe.trait:Te.trait;return(n+(t-n)*Math.pow(kl(e),Te.courbe))*aE(e)*(1-Te.bascule.amincit*(1-rE(e)))}function sG(e,t){const n=Te.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function aE(e){const t=Te.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(kl(e),t.depart)*(2*r-1)}function iG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let x=y.x-g.x,M=y.y-g.y;const b=Math.hypot(x,M);b<1e-6?(x=-1,M=0):(x/=b,M/=b);const w=r[m],A=iE(w)/2;s.push([w.x-M*A,w.y+x*A]),i.push([w.x+M*A,w.y-x*A])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=Pt;function cE(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function ir(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=tx(e),s=nx(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=Bt;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,Bt=h/n;const p=t();return u.birdX=f,u.birdY=d,Bt=h,p}function lE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return jh(u.birdX,u.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return jh(u.birdX,u.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function uE(){const{birdX:e,birdY:t}=u,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function yv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of uE())if(Z2(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Z2(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function aG(e){const t=a8(e);for(const[n,o]of uE())if(Z2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function bv(e){return Pf(e,u.height).some(([t,n,o,r])=>jh(u.birdX,u.birdY,Bt,t,n,o-t,r-n))}function T4(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function cG(e,t){return jh(u.birdX,u.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function fE(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ge;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Fe()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+Fe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function lG(){Si("ramassable");const e=u.width+22;u.relic={x:e,y:fE(e,13),s:13,bob:0,rot:0}}function uG(){Si("ramassable");const e=u.width+22;u.braise={x:e,y:fE(e,11),s:11,bob:0,rot:0}}const ry={taille:15,pousse:2.4};function fG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<ry.taille}function dG(e){if(!ir(e,()=>lE(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Pt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ss(e),e.vx0=r*ry.pousse,e.vy0=s*ry.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function hG(){if(u.svPhase==="none"){Zb(u)||(u.svTimer--,u.svTimer<=0&&pG());return}u.svT++,u.svPhase==="salve"&&u.svT>=yn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=yn.repit&&(u.svPhase="none",u.svT=0,Ef(u,"sv"))}function pG(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,Xl(),Dp()}function mG(){return u.svPhase==="repit"}function gG(e){return Math.max(yn.intervalleMin,Math.round(e/yn.cadence))}function yG(){return Math.max(yn.mecheMin,O8(Zn(yn.pres,yn.loin)))}function bG(e){const t=e<yn.carrees,n=t?e/yn.carrees:(e-yn.carrees)/(1-yn.carrees),o=n<yn.gigognes?"gigogne":n<yn.gigognes+yn.muettes?"muette":"simple";return{carree:t,variante:o}}function xG(e,t,n,o,r=yn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function vG(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const D4={meche:yG,hauteur:(e,t)=>xG(e,vG(),t,u.height-t)};function MG(){Si("decor");const{carree:e,variante:t}=bG(Fe());e?eh(t,D4):Zd(t,D4)}function wG(){u.bouOn=!1,u.bouT=0,u.bouPh=0,BB()}function AG(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ee.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function dE(){Mx()&&AG()}function sy(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function kG(e){return cE(ee.r,()=>ir(e,()=>e.t==="gate"?yv(e):bv(e)))}function hE(e){const t=e.w??ge,n=j(u.birdX,e.x,e.x+t),o=e.t==="couloir"?Pf(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=j(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function xv(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:aD})}function CG(e){const[t,n]=hE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},ox(Math.atan2(n-u.birdY,t-u.birdX),.75),T0(t,n,Math.sign(t-u.birdX)||1,0,.35)}function LG(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(hk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function pE(e,t){const[n,o]=hE(e),r=t.length;e.t==="couloir"?vg(e,t):LG(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),v3(a.x,a.y??0),v3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;T0(n,o,s,0,1),ox(Math.atan2(o-u.birdY,n-u.birdX),1),sx(n,o,ee.trophMur),xv(ee.ptsMur,n,o)}function EG(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ss(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ee.r,s=u.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;ox(Math.atan2(n,t),i?.6:.25),T0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,sx(r,s,ee.trophObjet),xv(ee.ptsObjet,r,s))}function SG(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||rs(t)||kr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&kG(t)&&CG(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ee.r+sy(t);r>=s||EG(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function PG(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function TG(){const e=PB().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||rs(o)||kr(o)||!PG(o))continue;if(o.t==="couloir"||o.t==="gate"){cE(t,()=>ir(o,()=>o.t==="gate"?yv(o):bv(o)))&&pE(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+sy(o))continue;if(i<t*ee.popDetruit){o.dead=!0,T0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(sx(o.x,o.y??0,ee.trophObjet),xv(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ss(o),o.tnTouche=1;const a=1-i/(t+sy(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ee.popRepit),ix(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;T0(u.birdX+Math.cos(r)*ee.r,u.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function DG(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,ix(.4)):(u.bouPh+=ee.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ee.dur),SG(),u.bouT<=0&&(u.bouOn=!1,TG())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&pE(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));DB()}function BG(){u.slowWave=Nt.dur,u.slowGraine=Math.random()}function Cl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function m1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Nt,a=u.height,c=Cl(e/i)*Cl((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function mE(e){const{veines:t,veineL:n}=Nt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function gE(){return Nt.dur-u.slowWave}const RG=new Set(["mote","dislo","bcercle","betoile","batt"]);function yE(e,t,n,o){return Cl((u.width-e)/n)*Cl(t/o)}function FG(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||RG.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of ms(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=yE(o.x,i,Nt.ecluseAmont,Nt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=B4(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=fa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:B4(r,i,c)})}return{ecluses:t,cailloux:n}}function B4(e,t,n){const o=n+Nt.caillouPad;return yE(e,t,o*Nt.caillouAmont,o*Nt.caillouAval)}function iy(e,t,n,o,r){return e<t?Cl(1-(t-e)/o):e>n?Cl(1-(e-n)/r):1}function ay(e,t,n){const o=Nt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*iy(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*iy(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:vv(t,r,n)}}function $G(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Nt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function vv(e,t,n){const o=Nt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-iy(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function bE(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Nt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function IG(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Nt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function _G(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Nt,r=IG(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=gE();let p=f;for(let x=0;x<3;x++)p=f-m1(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+m1(p,l,h),y=ay(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:bE(mE(p),m,h)*vv(l,f+y.y-g,e)})}}function qG(e,t){const{caillouPousse:n,caillouPousseR:o}=Nt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function UG(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Nt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=gE();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=mE(g.ligne),x=ay(g.ligne+m1(g.ligne,g.hx,m),g.hx,t),M=$G(h*(l+(f-l)*y)*x.vite,p,x.serre),b=M.u;let w=g.hx+b,A=g.x+b;const k=w>u.width;k&&(w-=u.width,A-=u.width);const L=ay(g.ligne+m1(g.ligne,w,m),w,t).y-g.hy,T=k?L:Math.max(-2,Math.min(Nt.glisse,L));g.y+=T,g.x=A,g.hx=w,g.hy+=T,g.lum=bE(y,g.ph,m)/M.tasse;const P=g.x-u.birdX,S=g.y-u.birdY,R=P*P+S*S;if(e&&R<d&&R>.01){const F=Math.sqrt(R),$=(1-F/r)*s;g.vx+=P/F*$,g.vy+=S/F*$}e&&qG(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=vv(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function OG(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=FG();e&&(_G(t),u.slowWave--),UG(e,t)}function R4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const xE=2*Se.aller+Se.tenue,NG=Math.max(xE,Se.retard+1);function QG(e){return e<0||e>=xE?0:e<Se.aller?R4(e/Se.aller):e<Se.aller+Se.tenue?1:1-R4((e-Se.aller-Se.tenue)/Se.aller)}function GG(e){const t=Math.hypot(1,Se.haut);return[e*Se.portee/t,-.35*Se.portee/t]}function g1(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=QG(s),[a,c]=GG(r);return[e+(a-e)*i,t+(c-t)*i]}function jG(e){return e<0?yi:Vl}const zG=9;function VG(e){u.smoke.push({x:u.birdX+e*zG,y:u.birdY-2,vx:e*Se.elan,vy:-1.6*Se.monte,life:Se.vie,maxLife:Se.vie,r0:Se.taille,a:Se.encre,derive:Se.emporte,gonfle:Se.taille*Se.gonfle,pouvoir:e})}function F4(e,t){return e<0?-1:(e===Se.retard&&VG(t),e+1>=NG?-1:e+1)}function JG(){if(u.apercu)return;const e=vx()||Zh(u.pretBleu,u.slowGauge,u.slowActive),t=Mx()||Zh(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:F4(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:F4(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}const vE=Math.PI/180;function qo(e,t=0,n=1){return e<t?t:e>n?n:e}function $4(e){const t=qo(e);return t*t*(3-2*t)}function Kp(e=He.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=Ht(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return qo(1-(o-n)/Math.max(1,r-n))*t.fade}function WG(e){return He.loin*Math.pow(He.pres/He.loin,qo(e))}function ME(){if(u.apercu)return 0;if(u.tnPhase==="warn")return He.pressent*Math.min(1,u.tnWarn/Yd);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(He.pressent+(1-He.pressent)*Kp())}function wE(e=!1){return e?ME():u.peur.effroi}function HG(e,t,n=!1){const o=wE(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+Ht()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return AE(e,t,a/l,c/l,o)}function AE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const r0=["Non","!"],y1=.3,kE=5,CE=3.5,LE=jb,dr=3,I4=56,_4=20;function cy(e,t,n,o){return e*(t+n+o*y1)+Math.max(0,e-1)*2*o*y1}function YG(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*y1,i:1}),s+=t+n+3*o*y1;return r}function EE(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function q4(e){if(Math.cos(e)<-.9)return!1;const t=LE+EE(e,I4,_4)+He.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=dr+I4/2,s=dr+_4/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function XG(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*He.eventail*vE;let c=a;if(!q4(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&q4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function KG(e=Math.random){const{peur:t}=u;t.effroi+=(ME()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Kp();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/WG(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<He.maxi&&XG(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<He.duree)}}function ZG(e,t,n,o){const r=qo(e.age/He.duree),s=1+He.grossit*e.p,i=He.corps*s,a=t*s+2*kE,c=i+2*CE,l=1-Math.pow(1-r,3),f=$4(e.age/5),d=LE+EE(e.a,a,c)*f+He.elan*e.loin*l;return{x:qo(e.x+Math.cos(e.a)*d,dr+a/2,n-dr-a/2),y:qo(e.y+Math.sin(e.a)*d,dr+c/2,o-dr-c/2),l:a,h:c,corps:i,echelle:f*(1+He.rebond*Math.sin(Math.PI*qo(e.age/11))),rot:e.penche*He.penche*vE*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-$4((r-.6)/.4))}}function ej(e){return e<=0?0:e<.34?1:e<.67?2:3}function SE(e,t,n,o){const r=He.corps+2*CE,s=t-18-r<dr,i=e+12+n>o-dr;return{x:qo(i?e-12-n/2:e+12+n/2,dr+n/2,o-dr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const tj=kE;function nj(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=qo(r-c-5,0,7);if(l<1.5)return null;const f=a?qo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:qo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function H0(e,t=0,n=1){return e<t?t:e>n?n:e}function h2(e){const t=H0(e);return t*t*(3-2*t)}function oj(){return u.injecting||u.dlLock?0:Kp(qt.portee)}function rj(e){return qt.videLoin*Math.pow(qt.videPres/qt.videLoin,H0(e))}function sj(e){return qt.cadLoin*Math.pow(qt.cadPres/qt.cadLoin,H0(e))}function ij(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Ht()*1.5,r-jb),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function aj(){return Math.floor(qt.plafond*u.avale.entree)}function cj(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=oj();o>0&&n.entree===0&&(n.entree=u.souffle);const r=aj(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/rj(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=qt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/sj(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<qt.maxi&&(n.charge=Math.max(0,n.charge-1),ij(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<qt.chute)}function lj(e){const t=H0(e.age/qt.chute),n=Ht()*an.dessin*.7,o=qt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+qt.tours*2*Math.PI*Math.pow(r,1.2),a=h2(e.age/5)*(1+.3*Math.sin(Math.PI*H0(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=jb+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:qt.corps*(1+qt.grossit*e.q),echelle:a*(1-.85*h2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-h2((t-.82)/.18)}}function PE(e){return`−${e}`}function uj(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-qt.corps,o),texte:PE(t.perdu)}}function Mv(e,t=0,n=1){return e<t?t:e>n?n:e}function TE(){return Ht()*an.dessin*1.3}function fj(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=TE()+Jn.plein,o=Math.max(n+1,Jn.portee*Ht());return Math.pow(Mv(1-(t-n)/(o-n)),Jn.monte)*e.fade}function dj(e){const t=u.happe;t.age++;const n=fj(),o=n>t.e,r=o?Jn.tension:Jn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Jn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Mv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const hj=-3;function pj(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-hj,g=h,y=Math.hypot(m,g)||.001,x=p*Math.pow(Math.max(0,(m*t+g*n)/y),Jn.partie)*Math.min(1,y/8);let M=o*Jn.longueur*x;if(M>0){const A=Math.max(0,r-s-Jn.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*l)*Jn.pince*f*x*(.4+.6*Mv(M/10));return w-=Jn.courbe*M*M/28,a||(w+=Jn.onde*f*x*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+l*w]}}function mj(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return pj({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:TE(),age:o.age,reduit:t})}const gj=9;function yj(){u.serieAge=0,T$()}function bj(){u.smoke.push({x:u.birdX-gj,y:u.birdY,vx:-1.6,vy:0,life:Se.vie,maxLife:Se.vie,r0:Se.taille,a:Se.encre,derive:Se.emporte,gonfle:Se.taille*Se.gonfle,porte:!0})}function xj(){const e=u.serieAge;e<0||(e%_m.ecart===0&&bj(),u.serieAge=e+1>(_m.bouffees-1)*_m.ecart?-1:e+1)}function vj(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Mj(e){const t=(e%on.cadence+on.cadence)%on.cadence/on.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function wj(e){return 1+on.ampleur*Mj(e)}const U4=8;function Aj(e){const t=[];for(const n of[0,on.anneau*on.second]){const o=(e-n)/on.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:U4+(on.rayon-U4)*r,encre:on.encre*(1-vj(o)),trait:on.trait*(1-.6*o)})}return t}const kj=Math.ceil(on.anneau*(1+on.second));function DE(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const O4=8;function Cj(e){const t=e/Yn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:O4+(Yn.rayon-O4)*n,encre:Yn.encre*(1-DE(t)),trait:Yn.trait*(1-.6*t)}}function Lj(e){return e<0||e>=Yn.rentre?null:DE(e/Yn.rentre)}function Ej(e){return e>=Yn.yeuxApres&&e<Yn.yeuxApres+Yn.yeux}const Sj=Math.max(Yn.anneau,kj,Yn.rentre,Yn.yeuxApres+Yn.yeux);function p2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function BE(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=qh;if(e<t){const g=p2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*p2(h),a:f*(h<d?1:1-p2((h-d)/(1-d)))}}function Pj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Tj(){if(Pj())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Cc=[];function Dj(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function RE(){const e=u.coeursPerdus;for(;Cc.length>e.length;)Cc.shift()?.remove();for(;Cc.length<e.length;)Cc.push(Dj());e.forEach((t,n)=>{const o=BE(t.age),r=Cc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Bj(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>qh.elan&&(t.glisse+=qh.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>BE(t.age)!==null)}(Cc.length||u.coeursPerdus.length)&&RE()}function wv(){u.coeursPerdus=[],RE(),wR()}const Rj=8;function FE(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>Rj,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,x=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let k=Math.max(0,Math.floor(m-b));k<=Math.min(t-1,Math.ceil(m+b));k++){const E=A*t+k;(k-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,x.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),k=g-Math.floor(w/2);for(let E=Math.max(0,k);E<Math.min(n,k+w);E++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const T=E*t+L;c(T)&&(a[T]=y,x.push(T))}}l.push(x),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,x=1/0,M=-1/0,b=-1/0;for(const L of h){const T=L%t,P=Math.floor(L/t);m+=T,g+=P,T<y&&(y=T),P<x&&(x=P),T>M&&(M=T),P>b&&(b=P)}const w=h.length||1,A=m/w+.5,k=g/w+.5;let E=0;for(const L of h){const T=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-k);T>E&&(E=T)}return{pixels:h,cx:A,cy:k,rayon:E+.5,x0:y,y0:x,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Fj(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const $j=2;function $E(e,t=1024){const n=$j,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function Ij(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function ly(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(Ij(e,t,n,o,r)),i.putImageData(a,0,0),s}function IE(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const fh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function _j(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ve.lancer*(1-Math.exp(-r/Ve.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=fh(1-o/Ve.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(fh(o/.14),fh((1-o)/.45))}}function _E(e){return e*Ve.ecart}function qj(e){return _E(Math.max(0,e-1))+Ve.effrite+Ve.vie[1]}const Uj={cote:40,haut:220,bas:20};function m2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const b1=new Set;function Oj(){for(const e of b1)e.boucle.stop(),e.cv.remove();b1.clear()}function Nj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qE(e,t,n){if(Nj())return!1;const o=rL(e,Uj);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let P=0;P<c.length;P++)f.push(l[P]*i+c[P]);const{morceaux:d}=FE(a,i,o.ch,f,{forme:"rond",petite:Ve.petite*s,grande:Ve.grande*s},Math.random),h=IE(a,i,f,o);if(!h||!d.length)return!1;const p=$E(d),m=ly(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,S)=>{const R=P.cx/s,F=P.cy/s,$=Fj(P.cy,o.lignes),I=o.lignes[$],B=I?(I.haut+I.bas)/2/s:F,q=(o.gauche+o.droite)/2/s,_=Math.atan2(F-B,R-q)+(Math.random()-.5)*.8,O=Ve.eclat[0]+Math.random()*(Ve.eclat[1]-Ve.eclat[0]),U=Math.max(1.2,2*P.rayon/s),N=fh((U-Ve.petite)/Math.max(.5,Ve.grande-Ve.petite));g.push({b:{x:R,y:F,d:U,depart:_E($)+Math.random()*Ve.effrite,vie:Ve.vie[0]+Math.random()*(Ve.vie[1]-Ve.vie[0]),ex:Math.cos(_)*O,ey:Math.sin(_)*O,vitesse:Ve.montee*(.7+.6*N)*(.85+.3*Math.random()),balance:Ve.balance*(.5+.5*N)*(.7+.6*Math.random()),rythme:Ve.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,x=xn(m2("--muted"),Ve.cerne.gris),M=xn(m2("--bad"),Ve.cerne.faux),b=m2("--surface"),w=xn(b,Ve.reflet),A=xn(b,0),k=qj(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:S,place:R,faux:F}of g){const $=_j(P,E);if(!$)continue;const I=P.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const O=S.x1-S.x0+1,U=S.y1-S.y0+1,N=O/s*$.s,re=U/s*$.s;r.drawImage(m,R.x,R.y,O,U,$.x+(S.x0/s-P.x)*$.s,$.y+(S.y0/s-P.y)*$.s,N,re)}if(y(S)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const B=$.x-.36*I,q=$.y-.4*I,_=r.createRadialGradient(B,q,0,B,q,I*.6);_.addColorStop(0,w),_.addColorStop(.6,w),_.addColorStop(1,A),r.fillStyle=_,r.beginPath(),r.arc($.x,$.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:x,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=Ti({step(){E+=1e3/tr;for(const P of g)P.parti||E<P.b.depart||(P.parti=!0,h.retirer(P.m));return E<k?!0:(T.boucle.stop(),T.cv.remove(),b1.delete(T),!1)},draw:L}),sL(o,n),L(),b1.add(T),T.boucle.start(),!0}let we=null,UE=null,Zp=0,qs=0,em=!1,x1=1,uy=[],dh=0;const OE=560,NE=320,Qj=OE+NE,QE=1e3;function Y0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function Gj(e,t){JE(),Zp=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();UE=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=dl(t),s.style.setProperty("--mult-l",`${Vj(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),Ih.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;Y0(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function jj(){return we}function GE(e,t){we&&(we.classList.add("en-paire"),Y0(we,e,t))}function zj(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&GE(t.left+t.width/2,t.top)}function Vj(e){return Math.max(dl(Math.max(1,e)).length,...bk.map(t=>dl(t).length))}function Jj(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,Y0(we,n.left+n.width/2,n.top)}function Wj(){return UE}function Hj(){we?.classList.add("withmult")}function jE(e){if(em){x1=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=dl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!tm()&&(n.offsetWidth,n.classList.add("saut"))}const zE=840;function tm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Yj(e){Av(),we&&(em=!0,uy=[setTimeout(()=>kv(e,!0),Ih.descente+Ih.lecture)])}function Av(){for(const e of uy)clearTimeout(e);uy=[],em=!1,x1=1}function Xj(e){VE(e),Av();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(kv(e),!0)}function kv(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++dh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==dh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),em=!1;const f=x1;x1=1,f>1&&jE(f)};if(tm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(we!==n||r!==dh)return;const f=Math.min(1,(performance.now()-c)/zE),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function Kj(){we?.classList.add("acquis")}function VE(e){Zp=Math.max(0,Math.floor(e))}const Zj=620;function ez(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=v6(Zp,e),r=parseInt(n.textContent??"",10)||0;if(qs&&cancelAnimationFrame(qs),qs=0,tm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),N4(n,{nombre:5,retard:80,teinte:"faux"}),N4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/Zj),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),qs=a<1?requestAnimationFrame(i):0};qs=requestAnimationFrame(i)}function tz(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const On={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function N4(e,t={}){if(tm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??On.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=On.min+Math.pow(Math.random(),1.6)*(On.max-On.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=On.eclatMin+Math.random()*(On.eclatMax-On.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(On.monteeMin+Math.random()*(On.monteeMax-On.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*On.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*On.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+On.etalement+50)}}function nz(){if(!we)return;const e=we;we=null,qE(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},QE)}function JE(){qs&&cancelAnimationFrame(qs),qs=0,Av(),dh++,Zp=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function oz(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Y0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Y0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},NE)},OE)}const it={setMult:jE,start:Gj,toEl:Jj,origine:Wj,showMult:Hj,porterFerveur:Yj,valider:Xj,fondre:kv,miser:VE,entamer:ez,acquire:Kj,setValue:tz,bloc:jj,placer:GE,suivre:zj,evaporate:nz,kill:JE,home:oz};function WE(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function Q4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const HE=e=>Math.min(5,Math.max(1,e));function YE(e){return Cf(Math.round(HE(e.p)))}function XE(e){return e.mode==="ressort"?e.cible:YE(e)}function rz(e,t,n){e.v=t,e.cible=Cf(Math.round(HE(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function sz(e,t){e.v=0,e.cible=t,e.mode="ressort"}function nm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const G4=4;function iz(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/G4;for(let i=0;i<G4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(nm(e,e.cible),!1):!0}function az(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const cz=1/60;let Ne=WE(),fy=null,s0=!1,X0=!1,dy=1,om=0,hy=[],KE=()=>{},_c=null,g2=0,j4=0,fc=1,ks=[],hr=0;function Cv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Lv=()=>om*nt.repere,i0=()=>nt.ecart;function lz(e){ne(e),hy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),hy.push({el:n,u:t})}}function uz(){const e=D("tiLuCorps");e&&!Cv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(nt.vibre)}catch{}}function ZE(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=Ku(e)),n&&(n.textContent=dl(I0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${Ku(e)}, mise ${dl(I0(e))}`)}function K0(){const e=Lv();for(const n of hy){const o=az(n.u,Ne.p,nt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/nt.fondu),i=e-o.y*i0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=YE(Ne);t!==dy&&(dy=t,ZE(t),uz(),KE(t))}function hh(){fy??=Ti({step:()=>iz(Ne,cz,nt.raideur,nt.amorti),draw:K0}),fy.start()}function py(e){if(rz(Ne,e,nt.elan),Cv()){nm(Ne,Ne.cible),K0();return}hh()}function fz(e,t){const n=e-t.getBoundingClientRect().top,o=nt.rayon,r=Math.max(-1,Math.min(1,(Lv()-n)/(o*i0())));return Cf(Math.round(Math.min(5,Math.max(1,Ne.p+o*Math.asin(r)))))}function dz(e){e.addEventListener("pointerdown",n=>{if(!(!s0||X0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}_c=n.pointerId,Ne.mode="tire",Ne.v=0,fc=Ne.p,g2=j4=n.clientY,ks=[{t:n.timeStamp,y:n.clientY}],hh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==_c||Ne.mode!=="tire")return;const o=n.clientY-g2;for(g2=n.clientY,fc+=o*nt.sensibilite/i0(),Ne.p=Q4(fc,nt.elastique),ks.push({t:n.timeStamp,y:n.clientY});ks.length>2&&n.timeStamp-(ks[0]?.t??0)>100;)ks.shift()});const t=n=>{if(n.pointerId!==_c||(_c=null,Ne.mode!=="tire"))return;if(Math.abs(n.clientY-j4)<4){sz(Ne,fz(n.clientY,e)),Cv()?(nm(Ne,Ne.cible),K0()):hh();return}const o=ks[0],r=ks[ks.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),py(s*nt.sensibilite/i0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{s0&&(om=e.clientHeight,e9(),K0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!s0||X0)return;Ne.mode!=="tire"&&(fc=Ne.p),Ne.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;fc-=o*nt.molette/i0(),Ne.p=Q4(fc,nt.elastique),hh(),hr&&clearTimeout(hr),hr=setTimeout(()=>{hr=0,py(0)},130)},{passive:!1})}let z4=!1;function e9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${nt.largeur}px`),t("--repere",`${Lv()}px`),t("--lu-echelle",String(nt.badge)),t("--cran-echelle",String(nt.cranEchelle)),t("--cran-ms",`${nt.cranMs}ms`),t("--jouer-d",`${nt.bouton}px`),t("--jouer-y",`${om*nt.boutonHaut}px`),t("--jouer-bord",`${nt.boutonBord}px`)}function hz(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(z4||(z4=!0,dz(t)),KE=e,om=t.clientHeight,e9(),lz(n),Ne=WE(1),dy=1,X0=!1,s0=!0,ZE(1),K0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function pz(){hr&&(clearTimeout(hr),hr=0),Ne.mode==="tire"&&py(0),X0=!0,_c=null;const e=XE(Ne);return D("tiRoulette")?.classList.add("valide"),e}function mz(){return XE(Ne)}function gz(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function t9(){s0=!1,X0=!1,_c=null,hr&&clearTimeout(hr),hr=0,fy?.stop(),nm(Ne,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ue=Kn.vitrail,$e=pD,wi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),So=(e,[t,n])=>wi((e-t)/(n-t)),jo=e=>{const t=wi(e);return t*t*(3-2*t)},v1=e=>{const t=wi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},my=e=>1-(1-wi(e))**3;function y2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function yz(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=wi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const sa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function bz(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const V4=(1+Math.sqrt(5))/2,xz=(()=>{const e=[];for(const t of[-1,1])for(const n of[-V4,V4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),li=e=>xz[e],Ev=(()=>{const e=(r,s)=>{const i=li(r),a=li(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function n9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Lc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Bo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],jr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],M1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],o9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],a0=e=>jr(e,1/(Math.hypot(...e)||1));function J4(e,t,n,o){const r=Lc(e,t),s=Math.cos(o),i=Math.sin(o);return Bo(t,Bo(Bo(jr(r,s),jr(o9(n,r),i)),jr(n,M1(n,r)*(1-s))))}function gy(e,t){const[n,o,r]=Ev[e],s=[li(n),li(o),li(r)].map(c=>n9(c,t.a)),i=a0(Bo(Bo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function vz(e,t,n,o,r,s){const i=$e.petale,[a,c,l]=Ev[e],[f,d,h]=[li(a),li(c),li(l)].map(_=>n9(_,t.a)),p=(_,O)=>{const U=jr(Bo(_,O),.5);return jr(U,1+(1/Math.hypot(...U)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),x=_=>[t.cx+_[0]*t.r*t.sx,t.cy+_[1]*t.r*t.sy],M=(_,O,U)=>{const N=a0(o9(Lc(O,_),Lc(U,_)));return M1(N,Bo(Bo(_,O),U))<0?jr(N,-1):N},b=Math.floor(sa(e+.5)*3)%3,[w,A,k]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=a0(Lc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*sa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*sa(e+.8)));let T=i.angle*o+L;Math.hypot(...J4(k,w,E,.1))<Math.hypot(...k)&&(T=-T);const P=_=>{const O=Lc(_,w),U=Lc(O,jr(E,M1(O,E)));return J4(Bo(_,jr(U,i.pointe*s+i.effile*o)),w,E,T)},[S,R,F,$,I,B]=[f,d,h,m,g,y].map(P),q=(_,O,U)=>({pts:[x(_),x(O),x(U)],n:M(_,O,U)});return{faces:[q(S,$,B),q($,R,I),q(B,I,F),q($,I,B)],bord:[S,$,R,I,F,B].map(x),bord0:[f,m,d,g,h,y].map(x),n:a0(Bo(Bo(f,d),h))}}function r9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function W4(e){return 1-(1-jo(So(Math.min(e,ue.monte[1]),ue.monte)))**1.65}function ru(e,t){const n=W4(t),o=1-n,r=Math.min(t,ue.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ue.rayonLache+(e.rayon-ue.rayonLache)*v1(So(t,ue.serre)),sx:1,sy:1,a:.03*r+2.4*W4(r)}}function H4(e,t){if(t<0||t>=ue.casse)return null;const n=ru(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Y4(e,t){const n=ru(e,t);return[n.cx,n.cy]}const rm=e=>e-ue.pose[0];function yy(e){const t=rm(e);if(t<=0)return 0;const n=e-(ue.casse-2*$e.souffle.periode);return jo(t/$e.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/$e.souffle.periode))}function Mz(e,t){const n=rm(t),o=n<=0?0:jo(n/$e.murmure.entree);let r=0,s=0,i=0;for(const a of $e.murmure.vagues){const c=a.tour*n+a.ph,l=a0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=M1(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=$e.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function wz(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function Az(e,t){const n=_h,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function kz(e,t){const n=ue.escortes,[o,r]=e.p0,s=Az(n,t),i={...ru(e,ue.pose[1]),cx:o,cy:r,r:ue.rayonLache},a=c=>{const l=gy(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Ev.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:ue.pose[0]+(ue.pose[1]-ue.pose[0])*l/(n-1),col:s[l]}))}function s9(e,t,n,o){const r=rm(o),s=jo((o-t.arrivee)/12),i=.42+.58*v1(So(o,ue.ferme)),a=my((o-t.arrivee)/$e.nait),c=($e.petale.min+(1-$e.petale.min)*yy(o))*s,l=vz(t.f,n,s,c,r,s),f=l.bord0.reduce((y,x)=>[y[0]+x[0]/6,y[1]+x[1]/6],[0,0]),[d,h,p]=Mz(l.n,o),m=1+($e.souffle.ampl*yy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*$e.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*$e.retrait*i*a+p*s*n.r*n.sy];if(e){const y=jo(r/$e.chaos.entree)*s;l.faces.forEach((x,M)=>{const b=x.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*sa(w))+6.28*sa(w+.3))+.4*Math.sin(r*(.11+.05*sa(w+.7))+6.28*sa(w+.9)),k=Math.max(0,A-$e.chaos.seuil)/(1-$e.chaos.seuil)*y*$e.chaos.ecart,E=[(x.pts[0][0]+x.pts[1][0]+x.pts[2][0])/3,(x.pts[0][1]+x.pts[1][1]+x.pts[2][1])/3];let L=E[0]-f[0],T=E[1]-f[1];(M===3||Math.hypot(L,T)<.5)&&(L=f[0]-n.cx,T=f[1]-n.cy);const P=Math.hypot(L,T)||1,S=L/P*k,R=T/P*k;(b?e.dos:e.devant).push({pts:x.pts.flatMap(F=>{const $=g(F);return[$[0]+S,$[1]+R]}),col:t.col,a:wi(2*a),dos:b})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function Cz(e,t,n){const o={dos:[],devant:[]};if(n>=ue.casse||!e.escortes.length)return o;const r=ru(t,n);for(const s of e.escortes)n>=s.arrivee&&s9(o,s,r,n);return o}function Lz(e,t,n){const o=ue.casse-1,r=ru(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=s9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function Ez(e){const t=$e.feuille;e.t++;const n=jo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=$e.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function i9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function Sz(e,t){const n=$e.rond;e.touche&&(e.x-=e.vent*jo(e.t/45));const o=i9(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],k=o[(w+1)%r];o.push([(A[0]+k[0])/2,(A[1]+k[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,x=i[1]-e.y,M=d*c+g*h,b=d*l+g*p;e.spin+=n.rotation*n.spin*(y*b-x*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function Pz(e,t,n,o){const r=rm(n);if(n>=ue.casse||r<=10)return;const s=$e.miette,i=n-(ue.casse-2*$e.souffle.periode);let a=r%s.cadence===0?1:0;if(i%$e.souffle.periode===$e.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=ru(t,n),l=1+$e.souffle.ampl*yy(n),f=e.escortes.filter(d=>n>=d.arrivee&&gy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=gy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function Tz(e,t,n,o,r){Number.isFinite(o)&&Pz(e,n,o,r),o===ue.casse&&e.escortes.length&&Lz(e,n,r);for(const i of e.feuilles)Ez(i),e.rond&&Sz(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=$e.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function Dz(e,t){const n=[];for(const o of e.feuilles){const r=i9(o).flat(),s=yz(o.teinte,o.col,jo(o.t/20));n.push({pts:r,col:s,a:wi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:bz(o.x,o.y,o.s,o.rot),col:o.col,a:wi((t.hauteur-6-o.y)/40)});return n}function Bz(e,t,n,o){const r=r9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ue.casse){if([s.cx,s.cy]=Y4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ue.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ue.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ue.monte[0]?.35*So(t,[0,ue.ferme[1]]):0,t>=ue.monte[0]&&t<ue.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*So(t,[ue.monte[0],ue.arret[0]]))),t>=ue.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ue.elan[0]){const x=v1(So(t,ue.elan));s.th=n.th+y2(n.th,r.thTouche)*x,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*x-b*6*x,w[1]-b*4*x+M*6*x];let k=A;if(t>=ue.touche[0]){const E=my(So(t+1,ue.touche));k=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ue.touche[1]&&(s.peur=.6*jo(So(t,[ue.touche[1],ue.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=Y4(r,ue.casse),f=ue.lance[1]-ue.casse,d=ue.casse+f,h=[l[0],l[1]+$e.pese/2*f*f],p=x=>r.thTouche+y2(r.thTouche,Math.PI/2)*(1-.88**x),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const x=t-ue.casse;m.cx=l[0],m.cy=l[1]+$e.pese/2*x*x,m.th=p(x),m.sx=1,m.sy=1}else{const x=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*x)*Math.exp(-x/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-x/14);let E=c+k*((A-c)*Math.cos(.24*x)+.22*Math.sin(.24*x));const L=v1(So(t,ue.raccord));E+=(c-E)*L;const T=a+w*(1-L);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const P=Math.PI/2-E;m.th=P+y2(P,p(f))*.65**x;const S=w*(1-L)/b;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<ue.lance[1]){const x=my(So(t+1,ue.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*x,r.touche[1]+(i[1]-r.touche[1])*x],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=jo(So(t,ue.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-jo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Z0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),st=(e,t,n)=>e+(t-e)*n,ht=e=>{const t=Z0(e);return t*t*(3-2*t)},Lt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),qc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(ht(e/n),ht((t-e)/n)),X4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,Rz=e=>Math.min(X4((e%197+197)%197),X4((e%431+431)%431-14)),sm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function a9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function c9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function K4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const bu=3,xu=20,w1=3.5,Fz=Kn.debut,$z=Kn.arrivee,us=Kn.vitrail.debut,ef=us+Kn.vitrail.duree,Iz=128,l9=e=>e>=ef?e-(ef-Iz):e,Sv=e=>e>=us&&e<ef;function im(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Do(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:w1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Ts(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function tf(e,t){if(Sv(t))return Bz(e,t-us,tf(e,us-1),tf(e,ef));const n=l9(t),o=im(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Lt(f,0,10);return Ts(o,s,d,st(24,i,ht(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Do(s,{tours:2.5,R:2.6-.5*Lt(f,0,12)}),o.peur=.3*(1-ht(f/30)),o.reg=sm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=qc(f,20,6);return Ts(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-ht(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Do(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=ht(f/14);return Ts(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Do(s,{tours:st(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*ht((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=ht((f-9)/5);return o.q={...Do([st(h[0],s[0],p),st(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Ts(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Do(s,{tours:1.5,extTours:ht(f/6),R:2.4}),o.peur=st(.9,.2,ht(f/22)),o.reg=[0,-1],o.oG=1-.95*Lt(f,26,33),o.oD=1-.95*Lt(f,29,36),o}if(n<266+bu*xu){const f=n-266,d=Math.floor(f/xu),h=f%xu/xu,p=d%2?1:-1,m=c-4,g=(m-i)/bu,y=(w1-1.5)/bu,x=ht(h/.6),M=m-g*(d+x);Ts(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=Lt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=Do(s,{tours:1.5+y*(d+x),R:st(2.4,2.1,(d+x)/bu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+bu*xu);return Ts(o,s,0,i),o.sx=1+.04*Lt(l,0,6)-.05*Lt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Lt(l,1,14),o.q=Do(s),o.reg=[0,0],o}function _z(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=K4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:Fz,v:0,pose:im(),fumee:[],rnd:o,vitrail:wz(),chemin:null,rndVerre:K4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Uc(r),r}function qz(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Kn.suitGeste?e.geste:e.geo.centre}function Uz(e){let t=0;for(const n of e.inclins)t+=n.a*qc(e.v-n.v0,n.d,10);return t}function u9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function Oz(e){const t=im(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=Rz(n),t.reg=e.regard,e.reduit)return Ts(t,r,0,o.tige),t.q=Do(r,{tours:w1}),t.rieur=e.content||e.reactions.some(g=>Nz(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=Uz(e),c=o.tige,l=2.1,f=w1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Lt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const x=ht(y/6);c+=2.5*x,t.sx*=1+.06*x}else if(y<28){const x=(y-6)/22;c+=-12*Math.sin(Math.PI*x)+2.5*(1-ht(x*4)),t.sx*=1+.07*Math.sin(Math.PI*x)}else if(y<38){const x=Lt(y,28,38);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const x=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*x,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Z0(y/2)),c+=2*Lt(y,0,8),t.peur=Math.max(t.peur,.75*Z0(y/2)*(1-ht((y-4)/18))),l-=.3*Lt(y,2,22);const x=qc(y-22,66,14);a-=.26*x,t.oD=Math.min(t.oD,st(1,.58,x));const M=y-26;M>=0&&M<50&&(t.doute=.55*qc(M,50,8),t.douteY=2*ht(M/12))}else if(g.type==="penche"&&y<80){const x=qc(y,76,16);a+=.22*x;const M=Lt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const x=Lt(y,34,42)+Lt(y,68,76);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*qc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const x=Lt(y,0,26);c+=2*x,t.sy*=1-.04*x,t.oG=Math.min(t.oG,1-.35*x),t.oD=Math.min(t.oD,1-.35*x),a+=.12*(Lt(y,34,52)+Lt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=ht(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=st(l,1.8,m),f+=.8*m,t.sx=st(t.sx,.965,m),t.sy=st(t.sy,1.02,m),t.oG=st(t.oG,.72,m),t.oD=st(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<u9(g.type))&&(t.rieur=1),Ts(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Do(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function Nz(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function Qz(e){const t=im(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=ht(n/8);return t.cx=st(r.cx,i[0],a),t.cy=st(r.cy,i[1],a),t.th=st(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Do(s)),t.reg=sm(o[0]-t.cx,o[1]-t.cy),t}if(n<Kn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=ht((n-8)/48),f=a9(i,a,c,o,l),d=c9(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=st(st(Math.PI/2,h,ht((n-8)/10)),0,ht((l-.75)/.25));const p=Lt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-ht((n-10)/16);return s&&m>0&&(t.q=Do(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Uc(e){if(e.mode==="arrivee"){const t=tf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?Qz(e):Oz(e)}function ui(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const by=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function ba(e,t=.3){return(e.rnd()-.5)*2*t}function ph(e,t,n,o){ui(e,[t.cx+ba(e,3),t.cy+12],n+ba(e),o+ba(e),{vie:20,r0:2.2,a:.32})}function Z4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();ui(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function Gz(e,t){if(e.t<us&&e.t%3===0){const o=by(t);ui(e,[o[0],o[1]+ba(e,1.5)],-.5,0)}if(Sv(e.t))return;const n=l9(e.t);n===150&&ui(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&ph(e,t,0,1.3),(n===328||n===332||n===336)&&ui(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function jz(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?ph(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Z4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?ph(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&ph(e,t,.2,1),o===76&&Z4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&ui(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function zz(e,t){const n=e.retourU;if(n>=9&&n<13&&ui(e,by(t),-1.3*Math.cos(t.th)+ba(e),-1.3*Math.sin(t.th)+ba(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=by(t);ui(e,[o[0],o[1]+ba(e,1.5)],-.6,0)}}function ew(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-us:1/0;if(t===0&&!e.vitrail.choisi){const n=tf(e.geo,us-1),o=tf(e.geo,ef);e.chemin=r9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=kz(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||Tz(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function Vz(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<u9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=qz(e),o=e.pose,r=n==="joueur"?[0,0]:sm(n[0]-o.cx,n[1]-o.cy);e.regard=[st(e.regard[0],r[0],.3),st(e.regard[1],r[1],.3)]}function Jz(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-us;if(t<Kn.vitrail.ferme[1])return null;const n=H4(e.chemin,t);if(!n)return null;const o=H4(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function Wz(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&ew(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=$z?(e.mode="vie",e.regard=[0,0],e.pose=Uc(e)):(e.pose=Uc(e),Gz(e,e.pose)),ew(e)):e.mode==="vie"?(Vz(e),e.pose=Uc(e),jz(e,e.pose)):(e.retourU++,e.retourU>=Kn.retour&&(e.mode="fini"),e.pose=Uc(e),e.mode==="retour"&&zz(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,f9(e)):e.attente--))}function f9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Uc(e)}function Hz(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function d9(e,t){e.geste=t,e.gesteDepuis=e.v}function Yz(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Kn.retour-1;o<0?f9(e):e.attente=o}function Xz(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Oe,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Oe,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Oe,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function Kz(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Cp(e,t.queue),e.fill(),Xz(e,t),e.restore()}function Zz(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=a9(i,l,f,a,b),A=c9(i,l,f,a,Math.min(.999,Math.max(.001,b))),k=sm(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:w[0]+k[0]*E,y:w[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Z0(1-(c-13)/60,.55,1),y=M=>d[M].helice?st(1.3,2.4,Z0((m-1-M)/10)):st(3,2.4,M/h)*st(1,g,Math.sin(Math.PI*M/h)),x=(M,b,w)=>{const A=d[M-1],k=d[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||x(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${Cr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&x(w,y(w)+1,b);for(let w=h+1;w<p;w++)d[w].devant&&x(w,y(w),H)}}function eV(e,t){e.fillStyle=xt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function tV(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function b2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=xx(t.col),e.fill(),e.globalAlpha=1}}function nV(e,t){const n=t.pose;eV(e,t);const o=t.mode==="arrivee"&&Sv(t.t)&&t.chemin?Cz(t.vitrail,t.chemin,t.t-us):null;if(o)for(const r of o.dos)b2(e,r);if(Zz(e,n,t.geo.K0[1]),Kz(e,n),tV(e,n),o)for(const r of o.devant)b2(e,r,P6.devant);for(const r of Dz(t.vitrail,t.geo))b2(e,r)}const Ys=16,oV=30,h9=e=>Math.max(Ys,Math.min(oV,Math.floor(e)));let Xt=null,Ct=null,Xs=null,xy=null,vy=[0,0];function rV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ed(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function p9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function sV(){const e=ed();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function m9(e,t){const n=ed();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function g9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?m9(t.left+t.width/2,t.top+t.height/2):null}function A1(e){if(!Xt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=m9(e.clientX,e.clientY);t&&d9(Xt,t)}function y9(){if(!Xt)return;const e=g9(document.activeElement);e&&d9(Xt,e)}function iV(e){Xt&&Hz(Xt,e.signal,g9(e.cible))}function aV(e){if(!Ct||!Xs)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=h9(e.top),o=Math.round(e.width+2*Ys),r=Math.round(e.height+Ys+n),s=`${e.left-Ys}px`,i=`${e.top-n}px`;Ct.style.left!==s&&(Ct.style.left=s),Ct.style.top!==i&&(Ct.style.top=i),(Ct.width!==Math.round(o*t)||Ct.height!==Math.round(r*t))&&(Ct.width=Math.round(o*t),Ct.height=Math.round(r*t),Ct.style.width=`${o}px`,Ct.style.height=`${r}px`),Xs.setTransform(t,0,0,t,t*Ys,t*n)}function cV(){const e=Xt;if(!e)return;const t=ed();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){su();return}if(Xs&&Ct){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};aV(n);const o=h9(n.top);Xs.clearRect(-Ys,-o,n.width+2*Ys,n.height+Ys+o),nV(Xs,e),bx(Xs)}}function lV(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=ed(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const b9=Ti({step(){Xt&&(Xt.vitrail.rond=Xt.vitrail.feuilles.length?lV():null,Wz(Xt))},draw:cV});function uV(){const e=Xt?Jz(Xt):null;return e?{...e,x:e.x-vy[0],y:e.y-vy[1]}:null}function fV(e,t){su();const[n,o]=p9();vy=[n,o];const{w:r,h:s}=sV(),i=Wl()?Kn.coinTel:Kn.coin,a=ed()?.r.top??125;Xt=_z({F:[e+n,t+o],K0:[i,.75],tige:Kn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:rV()}),u.spectateur=!0,Ct=document.createElement("canvas"),Ct.className="zspectateur",Ct.setAttribute("aria-hidden","true"),document.body.appendChild(Ct),Xs=Ct.getContext("2d"),xy=Y.ecouter(iV),document.addEventListener("pointerdown",A1,{capture:!0,passive:!0}),document.addEventListener("pointermove",A1,{capture:!0,passive:!0}),document.addEventListener("keydown",y9,{capture:!0}),b9.start()}function dV(e,t,n){if(!Xt)return;if(!(n>0)){su();return}const[o,r]=p9();Yz(Xt,[e+o,t+r],n/1e3*60)}function su(){b9.stop(),xy?.(),xy=null,document.removeEventListener("pointerdown",A1,{capture:!0}),document.removeEventListener("pointermove",A1,{capture:!0}),document.removeEventListener("keydown",y9,{capture:!0}),Ct?.remove(),Ct=null,Xs=null,Xt=null,u.spectateur=!1}const nn=hD;function tw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const x2=e=>Math.abs(e)<.001?0:e;function v2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=x2(t.bx*nn.amorti),t.by=x2(t.by*nn.amorti),t.bs=x2(t.bs*nn.amorti))}function hV(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=nn.amorti,n.by*=nn.amorti,n.bs*=nn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function pV(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*nn.biais*Math.abs(m)*i,f+=h*g*nn.biais*Math.abs(m)*i,[l,f]}function mV(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<nn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+nn.epaisseur+o.s*.5;if(a>=c+nn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=pV(d,h,l,f,a,c),g=tw(o);g.bx+=p*nn.prise,g.by+=m*nn.prise,g.bs+=j((p*-f+m*l)*nn.prise*nn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(nn.sortieMax,c-a);if(r!==null){const m=tw(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const nf=e=>{const t=j(e,0,1);return t*t*(3-2*t)},My=e=>1-(1-j(e,0,1))**3;function gV(e,t){const n=j(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const x9=2.5*un.depassement;function yV(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(un.etalement*j(o,0,1))}function bV(e){const t=un.elan*un.trajet/(3+x9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function xV(e,t,n){const o=e.arc;if(!o)return;const r=j(t/un.trajet,0,1),s=gV(r,x9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*My(r);const l=o.r0+(e.spin??.08)*un.trajet*.6*My(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*nf((r-.6)/.4)}function v9(e){return 1-nf(e/un.trajet)}function wy(e){const t=(e+3)/un.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:un.tache*My(t),pigment:un.pigment*.32*(1-nf(t*.9-.1)),eclat:1-nf(t*1.5)}}const M9=e=>e+un.diffusion;function vV(e,t){const n=un.diffusion*.35;return nf((e-(t-n))/n)}function MV(e){const t=e/un.bondPas;return t<=0||t>=1?1:1+un.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Sn=[],Yi=null,c0=null;function wV(){const e=new URLSearchParams(location.search).get("defi");return il.find(t=>t===e)??null}function Vre(e){c0=e}function w9(){Sn=[],Yi=null,c0=wV()}function AV(){Si("sac"),Sn=Jt(il);const e=Sn[Sn.length-1];if(Sn.length>1&&e===Yi){const t=Fe()*(Sn.length-1)|0;Sn[Sn.length-1]=Sn[t],Sn[t]=e}}function kV(){return Sn.length||AV(),c0?(Yi=c0,c0=null,Sn=Sn.filter(e=>e!==Yi),Yi):(Yi=Sn.pop(),Yi)}const Ay={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let oo=null,Rn=null,zn=null,Qn=null,Fo=null,Zt=null;const A9=1.2,k9=1.4;let k1=2.4,ky=0,C9=0,Cy=!1,L9={x:0,y:0};function CV(){Rn=null}function LV(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function mh(e,t){return`${T6} ${e}px ${t}`}function Ly(e){try{e.letterSpacing=D6}catch{}}function EV(e,t,n,o){try{const r=LV(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,sD));Ly(i),i.font=mh(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*iD);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=mh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Ly(i),i.font=mh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const x=[];for(let b=1;b<d;b+=y)for(let w=1;w<f;w+=y)h[(b*f+w)*4+3]>120&&x.push([w-f/2,b-d/2]);if(!x.length)continue;const M=Math.abs(x.length-o);M<g&&(g=M,p=x,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function E9(){return _h[Math.random()*_h.length|0]}function SV(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,L9={x:e.x,y:e.y},u.shards=[])}function PV(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Pf(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:E9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function TV(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:j(m,c,n-c),y:j(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??E9()})}}function DV(){if(!oo)return;const e=j(u.shards.length,170,460),t=EV(u.injName,oo.w,oo.h,e);if(!t||!t.points.length){u.shards=[];return}k1=Math.max(1.6,t.step*.68),Rn={cx:oo.cx,cy:oo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{zn=document.createElement("canvas"),zn.width=Math.round(t.pw*A9*n),zn.height=Math.round(t.ph*k9*n),Qn=zn.getContext("2d"),Fo=document.createElement("canvas"),Fo.width=zn.width,Fo.height=zn.height,Zt=Fo.getContext("2d")}catch{zn=null,Qn=null,Fo=null,Zt=null}TV(u.shards,t.points.length,u.width,u.height,L9);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=oo.cx+m[0],p.ty=oo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=yV(m[0],c,Math.random()),p.pose=p.depart+un.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-oo.cy,d.x-oo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}ky=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Cy=B9(),C9=M9(ky)+(Cy?0:un.bondPas)}const M2=new Map;function nw(e,t){const n=`${e}${t?"+":""}`;if(M2.has(n))return M2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return M2.set(n,o),o}function S9(e,t,n,o){Ly(e),e.font=mh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function BV(e){if(Rn){if(u.injPhase==="mot"){RV(e,Rn);return}u.injPhase==="tirage"&&(e.save(),S9(e,Rn,Rn.cx,Rn.cy),e.restore())}}function RV(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=wy(n-h.pose);if(p.pigment<=.005)continue;const m=nw(h.cf??H,!1);if(!m)continue;const g=k1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=nw("#000000",!0);if(!Zt||!Fo||!Qn||!zn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*A9,i=t.ph*k9,a=t.cx-s/2,c=t.cy-i/2,l=M9(ky);Qn.setTransform(1,0,0,1,0,0),Qn.clearRect(0,0,zn.width,zn.height),Qn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=k1*wy(n-h.pose).rayon;p<=0||Qn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=vV(n,l);f>0&&(Qn.globalAlpha=f,Qn.fillStyle="#000",Qn.fillRect(0,0,s,i),Qn.globalAlpha=1),Zt.setTransform(1,0,0,1,0,0),Zt.globalCompositeOperation="source-over",Zt.clearRect(0,0,Fo.width,Fo.height),Zt.setTransform(r,0,0,r,0,0);const d=Cy?1:MV(n-l);Zt.translate(s/2,i/2),Zt.scale(d,d),S9(Zt,t,0,0),Zt.globalCompositeOperation="destination-in",Zt.setTransform(1,0,0,1,0,0),Zt.drawImage(zn,0,0),Zt.globalCompositeOperation="source-over",e.drawImage(Fo,a,c,s,i)}function P9(){D("tiScoreSlot")?.classList.remove("on"),t9(),u.tapArm=!1}function FV(){D("tawInject")?.classList.add("on")}function $V(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function IV(){P9();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}oo={cx:r,cy:s,w:n,h:o}}let xa=0,el=0,of=!1;const _V=Ih.attente;function T9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function qV(e,t,n){return Math.floor(T9(e,t)*I0(n))}function D9(){xa&&clearTimeout(xa),el&&clearTimeout(el),xa=0,el=0}function B9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function R9(){xa&&clearTimeout(xa),xa=0,!(of||!u.injecting)&&(of=!0,D("tiScoreSlot")?.classList.add("on"),Ri.onStake(Math.floor(u.souffle),Math.max(1,u.mult),I0(mz())))}function UV(e){of&&it.setMult(I0(e))}function OV(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(hz(UV),D9(),of=!1,u.tapArm=!0,xa=setTimeout(R9,_V))}function ow(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function NV(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=j((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function rw(e){const t=uV();t&&mV(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?v9(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function QV(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/oD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=nD&&(u.relic=null,PV(),fV(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)ow(n,.994,e,t),v2(n);if(rw(null),u.injT>=rD){IV();const n=kV();u.chosenKey=n,u.injName=Ay[n].toUpperCase(),DV(),P9(),FV(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){NV(o,n),v2(o);continue}const r=o.depart??0;if(n<r){ow(o,.95,e,t),v2(o);continue}o.arc||bV(o),xV(o,n-r,k1),hV(o,v9(n-r)),o.a=wy(n-(o.pose??0)).eclat}rw(n),n>=C9&&(u.shards=[],zn=null,Qn=null,Fo=null,Zt=null,oo=null,OV())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<S6),u.injPhase!=="tirage"}function GV(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=pz();R9(),u.mise=qV(u.souffle,u.mult,e);const t=it.valider(u.mise),n=u.chosenKey,o=()=>{if(el=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){el=setTimeout(o,400);return}Ri.onLaunch(n,e)}},r=B9()?0:nt.lancer+(t?zE:0);return r>0?el=setTimeout(o,r):o(),!0}function F9(){D9(),t9(),of=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,oo=null,Rn=null,zn=null,Qn=null,Fo=null,Zt=null}function jV(){const e=D("tawCanvas");if(!Rn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Rn.txt,fs:Rn.fs,fam:Rn.fam,weight:T6,track:D6,x:t.left+Rn.cx,y:t.top+Rn.cy}}catch{return null}}const Je={active:!1,dx:0,dy:0,cote:0},rf=Math.PI/180;function $9(e,t){const n=e*rf,o=t*rf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function I9(e,t){const n=t*rf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function _9(e){return{pitch:Math.atan2(e.y,e.z)/rf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/rf}}function Ey(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Sy(e){const t=(Math.abs(e)-ea.mort)/ea.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ea.courbe)}function zV(e,t){let n=Sy(Ey(e.roll,t.roll)),o=Sy(Ey(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function q9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function U9(){return(Math.round(q9())%360+360)%360}const Ll=new Map;let sw=null,Xi=[],iw=0;function O9(){Ll.clear(),Xi=[],Je.dx=0,Je.dy=0,Je.cote=0}function VV(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function gh(e){D("taw")?.classList.toggle("prise",e)}function JV(e,t,n=performance.now()){if(e===null||t===null)return;const o=U9(),r=_9(I9($9(e,t),o));o!==sw&&(sw=o,Xi=[],Je.dx=0,Je.dy=0,Je.cote=0,gh(!1));let s=Ll.get(o);if(!s){if(Xi.length||(iw=n,gh(!0)),Xi.push(r),n-iw<ea.prise){aw();return}s=VV(Xi),Ll.set(o,s),Xi=[],gh(!1)}const i=zV(r,s);Je.dx+=(i.dx-Je.dx)*ea.lissage,Je.dy+=(i.dy-Je.dy)*ea.lissage,Je.cote+=(Sy(Ey(r.roll,s.roll))-Je.cote)*ea.lissage,Math.abs(Je.dx)<.02&&(Je.dx=0),Math.abs(Je.dy)<.02&&(Je.dy=0),Math.abs(Je.cote)<.02&&(Je.cote=0),aw()}function aw(){Je.active||(Je.active=!0,D("taw")?.classList.add("tilt"))}let cw=!1,lw=!1,qi=null;const C1=new Set;function uw(){lw||(lw=!0,window.addEventListener("deviceorientation",WV))}function WV(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(C1.size){const n=_9(I9($9(e.beta,e.gamma),q9()));for(const o of C1)o(n,t)}JV(e.beta,e.gamma,t)}function L1(){if(qi)return qi;if(typeof matchMedia!="function"||!matchMedia(Sf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(uw(),qi=Promise.resolve(!0),qi):(qi=t.call(e).then(n=>(n==="granted"&&uw(),n==="granted")).catch(()=>(qi=null,!1)),qi)}function N9(e){return C1.add(e),()=>C1.delete(e)}function HV(e){Ll.clear(),Ll.set(U9(),{...e}),Xi=[],gh(!1)}function Q9(){return Ll.size>0}function YV(){if(cw||(cw=!0,!matchMedia(Sf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){L1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||L1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Tn={u:!1,d:!1,l:!1,r:!1},Dn={active:!1,dx:0,dy:0};function XV(){let e=0,t=0,n=0;const o=Tn.l||Tn.r||Tn.u||Tn.d;return Dn.active?(e=Dn.dx,t=Dn.dy,n=e):o||!Je.active?(Tn.l&&(e-=1),Tn.r&&(e+=1),Tn.u&&(t-=1),Tn.d&&(t+=1),n=e):(e=Je.dx,t=Je.dy,n=Je.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function am(){Tn.u=!1,Tn.d=!1,Tn.l=!1,Tn.r=!1,Dn.active=!1,Dn.dx=0,Dn.dy=0}function fw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let dw=!1;function KV(e){dw||(dw=!0,er(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return dE(),t.preventDefault(),!0;const n=fw(t);return n?(Tn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=fw(t);n&&(Tn[n]=!1)}),Nb(am),YV(),eJ(),ZV(e),tJ(e))}function ZV(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function eJ(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Dn.dx=0,Dn.dy=0):(Dn.dx=l/d,Dn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Dn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Dn.active=!1,Dn.dx=0,Dn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function tJ(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():dE()})}function dc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:lx()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(Tj(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,If(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:bp})),u.lives<=0?(Ri.onDeath(),!0):!1)}function nJ(){const e=Math.floor(u.souffle);u.souffle=0,Su(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:bp}),u.mult>1&&(u.mult=1,If(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,Ri.onDeath()}function oJ(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*sB(P0())*r8(u.width)*r$(),u.targetGap=j(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function rJ(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*fl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function sJ(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*fl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<sn+s?(a=2*(sn+s)-a,r<0&&(r=-r)):a>t-sn-s&&(a=2*(t-sn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||rs(l)||kr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ge;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=j(i,d[0],d[2]),p=j(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let x,M;if(y>1e-4){const w=Math.sqrt(y);x=m/w,M=g/w;const A=s-w;i+=x*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,k=a-d[1],E=d[3]-a,L=Math.min(w,A,k,E);L===w?(x=-1,M=0,i=d[0]-s):L===A?(x=1,M=0,i=d[2]+s):L===k?(x=0,M=-1,a=d[1]-s):(x=0,M=1,a=d[3]+s)}const b=o*x+r*M;b<0&&(o-=2*b*x,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&Q8(e)}const Ds={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function iJ(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*Ds.ecart+0,y:u.birdY+t*Ds.ecart+o,vx:e*Ds.elan,vy:t*Ds.elan,life:Ds.vie,maxLife:Ds.vie,r0:2,a:.26,glycine:n})}function hw(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=XV();h_(e,t,n);const r=!u.apercu&&!u.dlLock&&(!na()||xg())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=oi*(u.injecting?.45:1)*Math.min(1,n),k=b<0?oB(u.currentSpeed*u.slowMul):1,E=u.birdX,L=u.birdY;u.birdX=j(u.birdX+b*A*k,Pe,u.width-Pe),u.birdY=j(u.birdY+w*A,sn+Pe,u.height-sn-Pe),s=(u.birdX-E)/(oi*k),i=(u.birdY-L)/oi}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=fB(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=hB();r&&u.smokeTimer%Ds.tous===0&&s<-.35&&iJ(1,0,c),rG(),tG();for(const b of u.smoke)b.vx===void 0?b.x-=Te.derive:(b.x+=b.vx-(b.derive??Ds.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;u.smoke=u.smoke.filter(b=>b.life>0),ZQ(r,i,c),OG(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/zb),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!ll("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/fD)),!u.injecting&&!u.dlLock&&!ll("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/dD)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?Wu.relique:u.slowActive?Wu.ralenti:1;if(u.frein=cB(u.frein,l),u.slowMul=u.frein*u.bouVit,oJ(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting&&(d$(),h$(nJ)||(hG(),wN(),$N(o))))return!1;Bp(),kk();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const b=j((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(jT-1)*b*u.tn.fade}const d=f*u.bouVit*tB(u.width,u.height)*(u.apercu?ZT:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),g$();const h=u.progress+nB(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*KT),g=!u.injecting&&!Kb(u),y=g||!u.injecting&&u.gcPhase==="montee"&&!u4();g&&!Gh(u)&&yk.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=tD&&(lG(),u.relicTimer=E6)),y&&u.mult<V2&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(uG(),u.braiseTimer=HT)),u.spawnTimer<=0&&(!u.injecting&&QR()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!mG()&&!na()&&!u4()&&(u.svPhase==="salve"?MG():zR()),u.spawnTimer=u.svPhase==="salve"?gG(m):m));for(const b of u.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)rJ(b);else if(b.bouncy)sJ(b);else if(b.libre){const w=(b.plaqT??0)>0?u.tnScroll:fl(b.x);b.x+=((b.vx0??0)-u.currentSpeed*w)*u.slowMul,b.y=(b.y??0)+(b.vy0??0)*u.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*u.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*u.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*u.slowMul)}else{let w=-u.currentSpeed*(b.t==="couloir"?u.tnScroll:fl(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*u.slowMul,b.y=(b.y??0)+A*u.slowMul}if(FR(),m$(),p$(),DG(),o$()&&_O(),u.obs=u.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<u.width+80),!u.injecting&&!na()){for(const b of u.obs)if(!(b.dead||b.inerte||rs(b)||kr(b))){if(b.t==="gate"){if(ir(b,()=>yv(b))&&dc())return!1;const w=b.cy??0,A=b.gap??0,k=b.w??ge;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+k/2<=u.birdX)if(b.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>w-A/2&&u.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;u.progress+=E,u.souffle+=E,b.flash=16,u.floats.push({x:b.x+k/2,y:w,t:`+${E}`,life:42,col:al}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:b.x+k/2,y:w-22,t:"+50",life:60,col:al}),yj()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(ir(b,()=>aG(b))&&dc())return!1}else if(b.t==="couloir"){if(ir(b,()=>bv(b))&&dc())return!1;!b.passe&&b.x+(b.w??ge)<=u.birdX&&(b.passe=!0,u.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,ir(b,()=>T4(b,7))&&dc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];tg(b).map((k,E)=>[(w[E]??4)*Math.cos(k),(w[E]??4)*Math.sin(k)]).forEach((k,E)=>{b.nested&&E===1?u.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:_3(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...Vh("bomb")}):u.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,ir(b,()=>cG(b,8))&&dc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];tg(b).map((k,E)=>[(w[E]??8.5)*Math.cos(k),(w[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(b.nested&&E===1){u.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:_3(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...Vh("bombsq")});return}u.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),ir(b,()=>T4(b,(b.s??0)*.5))){b.dead=!0;const w=u.lives<(b.rare?ex:uo);w&&u.lives++,u.apercu||(u.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&P$())}}else if(fG(b))dG(b);else if(ir(b,()=>lE(b))&&dc())return!1}}for(const b of u.floats)b.y-=.6,b.life--;u.floats=u.floats.filter(b=>b.life>0),Bj(),MR(),u.cueillette&&++u.cueillette.age>=Sj&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!na()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:x}=u;if(x&&!u.injecting)if(x.x-=u.currentSpeed*u.slowMul*u.tnScroll,x.bob+=.11,x.rot+=.03,x.x<-30)u.braise=null;else if(ug(x))x.trem=(x.trem??0)+1,x.rot+=gr.vrille*x.trem/Math.max(1,gr.tremble),x.trem>=gr.tremble&&pk();else{const b=u.birdX-x.x,w=u.birdY-x.y,A=Pt+x.s*.7;b*b+w*w<A*A&&(u.braise=null,u.mult=Math.min(V2,u.mult+1),If(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:La}))}else x&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(ug(M))M.trem=(M.trem??0)+1,M.trem>=Pr.tremble&&mk();else{const b=u.birdX-M.x,w=u.birdY-M.y,A=Pt+M.s*.7;b*b+w*w<A*A&&u.dlPhase==="none"&&!Wa()&&!Gh(u)&&Ri.onRelicCaptured()}return WR(),I$(),JG(),xj(),KG(),cj(ae()),dj(ae()),K$(),RI(),QV()}let pw=null,Ki=null,mw=!1;function gw(e,t){t!==mw&&(mw=t,e?.classList.toggle("plie",t))}function aJ(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==pw&&(pw=e,Ki=e.getContext("2d")),!Ki)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return Ki.setTransform(s,0,0,s,0,0),Ki.clearRect(0,0,o.width,o.height),Ki.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Bs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Pv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function yw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Py(e,t,n,o){if(o<=n||e.length<2)return[];const r=[yw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(yw(e,t,o)),r}function ar(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function cJ(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Pv(e);return Py(e,r,0,r[r.length-1]*t)}function bw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function xw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:ar([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function lJ(e,t,n,o,r,s,i){const a=Math.min(o+je,t.boite.x1+r),c=Nf(e),l=[];for(let k=s;k<a;k+=3)l.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&l.push(k+r);l.push(a),l.sort((k,E)=>k-E);const f=e.xBouche+r,d=j(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,x=-1;for(const k of l){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,x=g.length,m.push(...xw(h,r,d),...bw(h,r,a).slice(1)),g.push(...xw(p,r,d),...bw(p,r,a).slice(1));break}k>f-d||(m.push([k,Uf(e,n,E)]),g.push([k,Of(e,n,E)]))}const M=e.xPente-c+r,b=k=>k>=_p?k:0,w=b(j(M-s,0,i)),A=b(j(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:x<0?g.length:x}}function uJ(e,t,n,o,r,s,i){const a=l=>qk(t,l[0]-r,l[1]),c=t.grille?void 0:l=>JI(t,l[0]-r,l[1]);return $I(fJ(lJ(e,t,n,o,r,s,i)),_p,!0,void 0,a,c)}function fJ(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...ar(i,[0,-1],[1,0],o),...s(t,e.nH),...ar(a,[1,0],[0,1],r),...ar(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...ar(c,[-1,0],[0,-1],o),ar(i,[0,-1],[1,0],o)[0]]}function dJ(e,t,n){const o=-je,r=e+je,s=-je,i=t+je,a=Math.max(0,n-je),c=[[o,t/2],...ar([o,s],[0,-1],[1,0],a),...ar([r,s],[1,0],[0,1],a),[r,t/2]],l=Pv(c),f=l[l.length-1];return c.push(...ar([r,i],[0,1],[-1,0],a),...ar([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+je-a+Math.PI*a/2}}function hJ(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=dJ(t,n,o),c=Pv(s),l=c[c.length-1],f=(1-r)*a,d=[Py(s,c,f,i-f),Py(s,c,i+f,l-f)];for(const h of d)Bs(e,h)}function pJ(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),gw(t,!1);return}e.style.display="block";const r=aJ(e,t);if(!r||!Ki)return;gw(t,!0);const s=Ki,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Qf(),h=o.ploie,p=Math.max(0,r.rayon-je);if(c==="arrivee"){const m=ae(),g=Math.min(u.dlXG,n.xBouche+u.dlS);Bs(s,uJ(n,o,a,i,u.dlS,g,p));const y=m?1:Gf(n);for(const x of o.murs){const M=jk(y,x.rang);M<=.001||(s.globalAlpha=m?M:1,Bs(s,cJ(x.base,m?1:M).map(([b,w])=>[b+u.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of r1(o,d,f))Bs(s,m);for(const m of o.murs)Bs(s,Ra(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)Bs(s,$k(g));const m=te.sortie;vw(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...r1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ra(g.base,g.graine,d,f,h,10),g.graine])];if(l-te.effondre<mJ)for(const[g,y]of m)Bs(s,G9(g,y));u.lives>0&&l>=lr.recadre&&vw(s,i,a,r.rayon,(l-lr.recadre)/(lr.recadreFin-lr.recadre));return}}const mJ=120;function vw(e,t,n,o,r){const s=Yo(r/.45),i=Yo((r-.4)/.45),a=Math.max(0,o-je);if(i<=0&&s>0){const c=(t/2+je-a)*s;for(const l of[-je,n+je])Bs(e,[[t/2-c,l],[t/2+c,l]])}i>0&&hJ(e,t,n,o,i)}function G9(e,t){const n=Math.max(0,u.dlT-te.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function gJ(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){xJ(e,t);return}let[o,r]=Ba(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=ae()||!m?1:j(Gf(m)*1.5,0,1)}else n==="porte"?i=Yo((u.dlT/te.porte-.35)/.65):n==="effondre"&&([o,r]=G9([[o,r]],.5)[0]);if(s<=.01)return;const a=ha(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:Oe,p=h===H?Oe:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Oe,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const yJ=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function bJ(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=xt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function xJ(e,t){const n=u.dlT,o=te.sortie,r=ae(),s=Qk(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Yo(n/30):.7;bJ(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...vJ(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:ha(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=j(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=ha(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=ha(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=xt;for(const d of yJ){const h=f+2+d.v*(1-(1-j(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=xt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function vJ(e){const[t,n]=Ba(e,e.sortie);return{x:t,y:n}}const MJ=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function wJ(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=xt;const i=a=>r[a];for(const[a,c,l]of MJ){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Ty=lr,Dy=Gs,Ln=(e,t)=>e[t];function AJ(e,t){return ri.large*(1-t*(1-j((1-e)/.2,.35,1)))}const qd=new Float32Array(Eo),Ud=new Float32Array(Eo);function kJ(e,t,n){const o=t.t;if(o>=Dy.retraitFin)return;const r=Ln(t.qx,0),s=Ln(t.qy,0),i=Ln(t.qx,Eo-1),a=Ln(t.qy,Eo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Ty.accroche?1:mt((o-Dy.lache)/8);for(let p=0;p<Eo;p++){const m=p/(Eo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);qd[p]=Ln(t.qx,p)+l*g,Ud[p]=Ln(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Eo-1,p+1),x=Ln(qd,y)-Ln(qd,g),M=Ln(Ud,y)-Ln(Ud,g),b=Math.hypot(x,M)||1,w=m*AJ(p/(Eo-1),d)/2;return[Ln(qd,p)-M/b*w,Ln(Ud,p)+x/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Eo;p++)e.lineTo(...h(p,1));for(let p=Eo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function CJ(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function j9(e,t,n,o){if(t.t<Ty.accroche||t.t>=Dy.mue+Ty.efface)return;e.save(),e.globalAlpha*=1-cR(t.t);const r=Ln(t.qx,0)-t.vuX,s=Ln(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])CJ(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,ri.large,o);e.restore()}function LJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,kJ(e,t,n),j9(e,t,!1,n),e.restore())}function EJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,j9(e,t,!0,n),e.restore())}const Mw=Math.PI*2;function ww(e,t,n,o,r,s,i,a=1,c=1,l=1){const f=t.pts[n],d=t.sols[n],h=YC(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=H,e.beginPath(),f.forEach((w,A)=>{const[k,E]=h(w,d);A?e.lineTo(k,E):e.moveTo(k,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[k,E]=h(A,d),[L,T]=h(A,A.z);e.moveTo(k,E),e.lineTo(L,T)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,k]=h(f[w],f[w].z);w?e.lineTo(A,k):e.moveTo(A,k)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*l,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,Mw),e.fillStyle=Oe,e.fill(),e.lineWidth=1.3,e.stroke();const x=f[p-1],[M,b]=h(x,x.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,Mw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function SJ(e,t,n){const o=e.pts[t],r=o[o.length-1];return YC(e,t,n)(r,r.z)}function By(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,l)=>l),a=e.globalAlpha;for(const c of i){const l=Wx(t,c,n),f=aO(t,c),d=s?s(c,l):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(be.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(l.boite.x,l.boite.y,l.boite.w,l.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,ww(e,t,c,f.faux?bp:H,f.tenu?2.4:2,1,l,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,ww(e,t,c,B6,3,iO(t,r),l,h,p,m)),e.restore()}e.globalAlpha=a}const PJ=8,TJ=350,DJ=.0015,BJ=16,Aw="Quel tunnel as-tu parcouru ?",kw="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",RJ="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",FJ="Juste, c’était celui-là.",$J="Non : c’était celui en vert.";function Cs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function IJ(e){const t=Cs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Cs("div","tc-tete"),o=Cs("button","btn btn-retour tc-retour","Retour");o.type="button";const r=Cs("div","tc-textes"),s=Cs("p","tc-question",Aw),i=Cs("p","tc-aide",kw);r.append(s,i);const a=Cs("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=Cs("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let l=null;c.forEach((p,m)=>p.addEventListener("click",()=>{l&&Hx(l,m)})),a.addEventListener("click",()=>{l&&KC(l)}),o.addEventListener("click",()=>{l&&l.grand>=0&&ZC(l,l.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,x=""){l=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=Jp(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?FJ:$J:Aw,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?x:p.grand>=0?RJ:kw;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const k=XC(p);d(a,`${M},${k}`,()=>{h(a,!M),a.disabled=!k}),c.forEach((E,L)=>{const P=L<p.pts.length&&(p.grand<0||p.grand===L)?Wx(p,L,m):null,S=P?P.cx-m.x-BJ/2:0,R=P?P.caseY-m.y:0,F=p.coche===L,$=M&&L===p.choisi&&!b,I=M&&L!==p.choisi;d(E,`${!!P},${S},${R},${F},${M},${$},${I}`,()=>{h(E,!!P),P&&(E.style.transform=`translate(${S}px, ${R}px)`),E.setAttribute("aria-checked",String(F)),E.disabled=M,E.classList.toggle("faux",$),E.classList.toggle("pale",I)})})},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ne(t),t.remove()}}}function _J(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},l=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[x,M]=a(p),b=o4(m,g,x,M),w=b>=0&&ZU(m,g,x,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&r4(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){nO(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>PJ&&(s.glisse=!0),s.glisse&&(eO(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){Hx(g,m.i);return}const x=performance.now();i&&x-i.t<TJ&&i.i===m.i?(ZC(g,m.i),i=null):i={t:x,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[x,M]=a(p),b=o4(m,g,x,M);b<0||(r4(m,b),tO(m,b,Math.exp(-p.deltaY*DJ)))};return e.addEventListener("pointerdown",l),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",l),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const z9=.05;function E1(e,t,n=0,o=0,r=1){e.beginPath();for(const s of tv){if(s.h<=t)continue;const i=s.s/2+z9;e.rect(n+(s.x-i)*r,o+(s.y-i)*r,2*i*r,2*i*r)}e.clip()}function Tv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}function V9(e,t,n,o,r=z9){e.beginPath();for(let s=0;s<2;s++){const[i,a]=n[s];for(const c of bL[s])c.h<=t||e.rect(i+(c.u-Ws/2)*o-r,a+(c.v-Ws/2)*o-r,Ws*o+2*r,Ws*o+2*r)}e.clip()}function qJ(e,t,n,o,r){if(t.echelle<=.01)return;const s=Hp(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ci){e.beginPath();for(const c of bL[n])c.h<=r||e.rect(t.x+(c.u-Ws/2)*s-.1,t.y+(c.v-Ws/2)*s-.1,Ws*s+.2,Ws*s+.2);e.clip()}e.fillStyle=Oe,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function J9(e,t,n,o,r,s,i,a=!1){const c=HO(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=Ge.lisereA,e.lineWidth=Ge.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let yh=null;function UJ(e,t,n){const o=`${e.x}|${e.y}|${n}`;return yh?.cle!==o&&(yh={cle:o,ch:XO(e,t)}),yh.ch}Xp(()=>{yh=null});let $o=null,Ry=null,l0=null;const _a=(e,t)=>({x:0,y:0,w:e,h:t});function W9(){const e={rogne:zp(),rayonMax:1/0,zephyr:!0,lueur:1};return u.gcT<jO&&!ae()?{...e,balle:OJ}:e}function OJ(e,t,n,o,r){const s=u.gcT,i=o/as;J9(e,s,t,n,i,u.height,Oe);const a=j0(s);if(!(a>=G0)){if(a<=ci){r();return}e.save(),E1(e,a,t,n,i),r(),e.restore()}}let En=null;function NJ(){const e=D("cassureFond"),t=J.largeur,n=J.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!En||En.canvas!==e){const s=e.getContext("2d");if(!s)return null;En={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(En.l!==t||En.h!==n||En.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),En.l=t,En.h=n,En.dpr=o);const{ctx:r}=En;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function H9(){En&&(En.canvas.width=0,En.canvas.height=0,En=null)}function QJ(e,t){const n=u.gcTube,o=u.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&jp(n)<1;if(!n||!r){H9();return}const s=NJ();if(s){if(s.translate(J.origine.x,J.origine.y),o==="effondrement"||o==="entree"){jJ(s,e,t);return}Fg(s,n,_a(e,t),W9()),GJ(s,()=>qq(s,n,zp()))}}Xp(H9);function GJ(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function jJ(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=_a(t,n),i=e.globalAlpha;if(ae()){const S=Tr(r).entree;if(S<=0)return;e.globalAlpha=i*S,Fg(e,o,s,W9()),e.globalAlpha=i;return}const a=ek(r);if(a<zJ)return;const c=yl(r,!1),l=yl(Math.max(nr,r-cU),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=Kl(s),d=c.r/BC(),h=zp(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const x=(S,R)=>[f.cx+(S-c.x)/d,f.cy+(R-c.y)/d],[M,b]=x(p,m),[w,A]=x(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Fg(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:l.r/d*(1+VJ),zephyr:!1,lueur:jC(r)}),e.restore();const k=h.x-l.x,E=h.x+h.w-l.x,L=h.y-l.y,T=h.y+h.h-l.y;Math.max(Math.hypot(k,L),Math.hypot(E,L),Math.hypot(k,T),Math.hypot(E,T))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const zJ=.01,VJ=.05;function JJ(e){const t=D("lavisFond")?.clientHeight||u.height;return Hh(e,t).y-J.origine.y}function WJ(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=ys();if(ae()){By(e,o,_a(t,n),bg(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=J.origine.y;By(e,o,_a(t,n),1,!1,(c,l)=>WF(r,a+l.caseY,i,o.verdict>=0&&c===o.iVrai))}function HJ(e,t){const n=u.gcChoix;if(!n)return null;const o=Wx(n,n.iVrai,_a(e,t)),[r,s]=SJ(n,n.iVrai,o);return{x:r,y:s}}let Ni={masque:"",stick:"",bandeau:""};function YJ(e,t,n){if(u.gcPhase!=="retour")return;const o=ys(),r=ae(),s=u.gcChoix,i=D("tawCanvas");if($o&&s&&i){const l=JJ(o),f=be.page.masque,d=r?bg(o)<=0:l-f>=n;$o.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(bg(o)*100)/100:1,!1);const h=r||d||l<=0?"":`linear-gradient(to bottom, transparent ${(l-f).toFixed(1)}px, #000 ${l.toFixed(1)}px)`;h!==Ni.masque&&(Ni.masque=h,$o.racine.style.maskImage=h,$o.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ni.bandeau&&(Ni.bandeau=a,Ak((l,f)=>ZF(l,f,o,r)));const c=(r?o>=lk.main?1:0:e$(o)).toFixed(2);if(c!==Ni.stick){Ni.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function XJ(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=_a(t,n),s=u.gcChoix;if(!s)return!0;const i=ae(),a=YU(o,i);By(e,s,r,a,i);const c=D("tawCanvas");return c&&KJ(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,bh()),!0}function KJ(e){return $o||($o=IJ(e.parentElement??document.body),Ry=_J(e,()=>({ch:u.gcChoix,b:_a(u.width,u.height),ouvert:bh()})),l0=t=>{const n=u.gcChoix;if(!(!n||!bh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")oO(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||rO(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",l0,!0),$o.racine.addEventListener("click",t=>{bh()||(t.preventDefault(),t.stopPropagation())},!0),$o)}function bh(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&XU(u.gcTube)}function ZJ(){$o?.retirer(),$o=null,Ry?.(),Ry=null,l0&&window.removeEventListener("keydown",l0,!0),l0=null}function eW(){ZJ(),Ni={masque:"",stick:"",bandeau:""}}Xp(eW);let v,xh=null;function Co(e){return xh??e}function tW(e){v=e}let Cw=!1,Lw=!1;function nW(e,t){if(e===Cw&&t===Lw)return;Cw=e,Lw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function S1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function oW(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;S1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;S1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function Y9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function X9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);Y9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function K9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);Y9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Fy(e,t){v.fillStyle=e;for(let n=0;n<4;n++)X9(t,n);v.fillStyle=Kf(e,.35);for(let n=0;n<4;n++)K9(t,n)}function rW(e,t,n){v.fillStyle=e,X9(t,n),v.fillStyle=Kf(e,.35),K9(t,n)}function Z9(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function sW(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function $y(e,t){if(e.muet)return;const n=tg(e),o=(.3+.7*j((e.life??0)/Math.max(1,e.fuse??1),0,1))*tl;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*sW(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Od(e){return e==="mote"?Ea:La}function iW(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-xp/2)}function eS(e,t,n,o,r,s=vp.lavis){cL(v,e,t,n,o,r,s)}function tS(e){const{couleur:t,alpha:n}=th(e*Pr.terniT,Jl);return{couleur:t,alpha:n,queue:Kf(t,ri.encre),alphaQueue:n*ri.opacite}}function aW(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=tS(e.terni);LJ(v,e,t,n)}function cW(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=tS(e.terni);EJ(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,eS(0,0,e.largeur,t,e.a*n),v.restore())}function Iy(e){const t=e.y??0;if(e.t==="bomb"){const o=Wf(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Hf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function lW(e){const t=e.gc,n=Kx(e),o=u.gcT,r=e.x-t.x0,s=ai(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?al:Co(xt):Co(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&Ew(a.poly,r,s);v.fill();for(let a=i?va:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||nS(QO(l))!==a||(c||v.beginPath(),Ew(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/va,v.fill())}v.globalAlpha=n,tl=n*gL(e),(e.t==="bomb"||e.t==="bombsq")&&tl>0&&$y(e,Iy(e)),tl=1,v.globalAlpha=1}const va=8;function nS(e){return Math.max(0,Math.min(va,Math.round(e*va)))}function Ew(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let tl=1,Ru=1;function _y(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?al:Co(xt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Fy(bn(Od("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:th(e.terni,bn(La),gr),o=n?n.couleur:bn(Od("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:th(e.terni,bn(La),gr),o=n?n.couleur:bn(Od("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?rW(o,s,e.branche):Fy(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:bn(Od("mote")),alpha:1}:th(e.terni,bn(Ea)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=xp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Co(xt);const n=a8(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Co(H);for(const{cote:n,rect:o}of ms(e,u.height)){const[r,s,i,a]=o,c=dC(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Co(H),v.strokeStyle=Co(H),v.lineWidth=2;const n=Wf(e);v.beginPath(),v.arc(e.x,t,n,0,7),i1(e)?v.stroke():v.fill(),$y(e,Iy(e));return}if(e.t==="bombsq"){v.fillStyle=Co(H),v.strokeStyle=Co(H),v.lineWidth=2;const n=Hf(e);S1(e.x-n,t-n,n*2,n*2,3),i1(e)?v.stroke():v.fill(),$y(e,Iy(e));return}if(e.t==="heart"){const n=e.rare?Ea:Jl,o=e.rare&&!ae()?wj(e.battu??0):1,r=(e.s??0)*Xx*o;eS(e.x,t,r,n,1,vp.cueilli),e.rare&&(v.globalAlpha=.75*Ru,v.strokeStyle=Kf(n,.35),v.lineWidth=.8,v.beginPath(),aL(v,e.x,t,r+on.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Co(H),v.strokeStyle=Co(H),v.lineWidth=2,oW(e)}function uW(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function Sw(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*uW(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const Pw=new WeakMap;function fW(e){const t=Ht()*an.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*an.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*JT+mx()*an.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(Pw.get(e)??0)+1;Pw.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,Sw(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,Sw(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function Tw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Oe,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function oS(e,t,n=1){Tw(2,-5,e,t,n),Tw(2,5,e,t,n)}function dW(){v.strokeStyle=Oe,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function Dw(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Q0(Oe,He.papier),S1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=nj(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Oe,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=Dv(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const x=v.measureText(r0[0]).width,M=v.measureText(r0[1]).width,b=-cy(s,x,M,r)/2;for(const w of YG(s,x,M,r))v.fillText(r0[w.i],b+w.x,.5);v.restore()}function Dv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function hW(){if(u.apercu)return;const{bulles:e}=u.peur,t=ae(),n=t?ej(Kp()):0;if(t?n===0:e.length===0)return;v.save(),v.font=Dv(He.corps);const o=v.measureText(r0[0]).width,r=v.measureText(r0[1]).width;if(t){const s=cy(n,o,r,He.corps)+2*tj,i=SE(u.birdX,u.birdY,s,u.width);Dw(i.x,i.y,s,i.h,He.corps,n,0,1,1,i.tx,i.ty)}else{const s=cy(1,o,r,He.corps);for(const i of e){const a=ZG(i,s,u.width,u.height);Dw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function Bw(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=Dv(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Oe,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function pW(){if(!u.apercu){if(ae()){const e=uj(SE(u.birdX,u.birdY,0,u.width).h);e&&Bw(e.texte,e.x,e.y,qt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=lj(e);Bw(PE(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function mW(){const e=u.cueillette;if(!e||ae())return;const t=Lj(e.age);t!==null&&_y({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ea:Jl,o=Cj(e.age);for(const r of e.rare?Aj(e.age):o?[o]:[])v.strokeStyle=Q0(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const hc=[2,80,87],vh=[40,171,186],gW=[74,145,159],sf=()=>Rp(gW),qy=[1,99,111],Rw=[24,102,113],rS=[15,109,122],yW=[171,211,235],bW=[3,79,88],An=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,xW=18;function cn(e,t){const n=1/(Fi()||1),o=Math.min(255,(hc[0]+(vh[0]-hc[0])*e)*n),r=Math.min(255,(hc[1]+(vh[1]-hc[1])*e)*n),s=Math.min(255,(hc[2]+(vh[2]-hc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Bv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Ks(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?CB(l,r,s):[0,0],h=e*(1+t*(.5+.5*Bv(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function P1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Zs(e,t=!0){const n=e.length,o=P1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=P1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function Fw(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=j((.5+.5*Bv(l-n*1.7,t*1.4))*o,0,1),d=P1(e,a===0?i-1:a-1,a),h=P1(e,a,c),p=e[a];v.strokeStyle=cn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let w2=null;function vW(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function MW(){if(u.bouOn){const e=u.bouPh,t=ee.r,n=ee.dur-u.bouT-(ae()?0:ee.ondeImplo),o=j(n/xW,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ee.endWin){const b=u.bouT/ee.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(u.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,An(sf(),0)),h.addColorStop(.66,An(sf(),(.06*r).toFixed(3))),h.addColorStop(.88,An(qy,(.18*r).toFixed(3))),h.addColorStop(1,An(qy,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=Ks(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=cn(.06,.2*r),Zs(y),Zs(Ks(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const x=Ks(t*p,.3+a,e*.85+.6,m,g,f),M=Ks(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=cn(.22,.42*r),Zs(x),Zs(M,!1),v.fill("evenodd"),Fw(x,e*.85,m,i,r,1.1),Fw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*Bv(w,e*.7+b*.13),k=(.86+.04*Math.sin(e*.9+b))*t,E=k+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),T=j(A*i,0,1);v.strokeStyle=cn(T,(.1+.3*T)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*k,Math.sin(w)*k);const P=w+L,S=(k+E)/2;v.quadraticCurveTo(Math.cos(P)*S,Math.sin(P)*S,Math.cos(w+L*.4)*E,Math.sin(w+L*.4)*E),v.stroke()}w2??=vW();for(const b of w2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=j((w-.76)/.4,0,1)*i;v.fillStyle=cn(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),v.fill()}v.restore()}else w2=null;TW(),BW(),RW(),$W()}function wW(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!ae()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=An(sf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,An(Rw,0)),r.addColorStop(1,An(Rw,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const AW={bleue:yi,rouge:Vl};function kW(){if(!ae())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Q0(bn(AW[e.cote]),Number((rt.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function CW(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ee.r*.8,u.birdX,u.birdY,ee.chaleurR);return e.addColorStop(0,An(vh,.95)),e.addColorStop(.25,An(sf(),.8)),e.addColorStop(.6,An(qy,.35)),e.addColorStop(1,An(rS,0)),e}function LW(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function EW(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(j(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function SW(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function PW(e){const t=e.bouFis;if(!t)return;const n=j((t.t+1)/ee.fisDur,0,1),o=e.w??ge,r=SW(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of ms(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=j(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=cn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function TW(){if(u.bouOnde<0||!u.bouOn||ae())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ee.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ee.ondeImplo){const a=u.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Zs(Ks(f,.08,s*.9,s*.3)),v.strokeStyle=cn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,An(yW,(.85*d).toFixed(3))),h.addColorStop(.5,An(sf(),(.45*d).toFixed(3))),h.addColorStop(1,An(rS,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;Zs(Ks(l,.1,s*.9,s*.3)),v.fillStyle=cn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=cn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Zs(Ks(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=cn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function DW(e,t){if(e===0){Z9(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function BW(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?j(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),DW(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=cn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function RW(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=j(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=cn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=xt):(v.globalAlpha=1,v.fillStyle=cn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function FW(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?An(bW,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function $W(){if(u.bouPop<0)return;const e=u.bouPop/g8,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(u.bouPopR*1.05-ee.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=cn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Zs(Ks(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=cn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function IW(){const{braise:e}=u;if(!e)return;v.save();const t=bn(La);v.fillStyle=t;for(const o of fx(e,gr))v.globalAlpha=o.a,v.beginPath(),v.arc(o.x,o.y,o.d,0,7),v.fill();v.globalAlpha=1;const n=e.trem!==void 0&&!ae()?z8(e.trem,gr):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy),v.rotate(e.rot),Fy(t,e.s),v.restore()}function _W(){const{relic:e}=u;if(!e)return;v.save();const t=bn(Ea);if(!u.injecting){v.fillStyle=t;for(const r of fx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!ae()?z8(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=iW(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=xp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function qW(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=bn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=bn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function UW(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function OW(){if(u.shards.length){v.save();for(const e of u.shards){let t=j(e.s/6,.25,1);if(e.a!==void 0&&(t*=j(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of UW(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?xx(e.col):H,v.fill(),v.restore()}}v.restore()}}function NW(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/S6;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function QW(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=j(j(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let A2=!1;function GW(){v.globalAlpha=1;for(const e of iG(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>d8(i.glycine??0,i.life/i.maxLife*rE(i)*h8(kp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function jW(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=LF(u.gcT);if(t<=.01)return;const n=ul(Cr(),xi()),o=dn.lisere.largeur;for(let r=va;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||rs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?nS(Kx(a)):va)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&i1(a))!==s)){for(const l of iq(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=dn.lisere.force*t*r/va,v.lineWidth=s?Bx+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function sS(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(zW()||JW()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!A2){A2=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),sS(e),v.restore(),A2=!1;return}const n=n_();if(u.dlBoule>0||n>0){tH(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const h=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/h)%2===1}const r=u.rebuildT>0?1-u.rebuildT/C6:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let h=0;h<11;h++){const p=h*.5712+r*.9,m=(1-r)*(30+h*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const g=2.2+h*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(p)*m,u.birdY+Math.sin(p)*m),v.rotate(p+r*3),Z9(0,0,g),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=ou();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const h=r-1,m=.55+.45*(1+2.70158*h*h*h+1.70158*h*h);v.scale(m,m),v.globalAlpha*=Math.min(1,r*1.9)}const i=ae(),a=u.gcPhase==="montee"?iS(u.gcT,i):0,c=u.gcPhase==="montee"?Rv(u.gcT,i):0;a>ci&&(v.save(),E1(v,a));const l=mj(s.rot,i);l?(v.beginPath(),xB(s.queue).forEach((h,p)=>{const[m,g]=l(h);p?v.lineTo(m,g):v.moveTo(m,g)}),v.closePath()):Cp(v,s.queue),o?v.stroke():v.fill();const f=u.gcPhase==="montee"?dg(u.gcT):0;if(f>.004&&!o){const h=v.globalAlpha;v.globalAlpha=h*f,v.lineWidth=Ox,v.strokeStyle=ul(Cr(),xi()),v.stroke(),v.globalAlpha=h,v.strokeStyle=H,v.lineWidth=1.5}a>ci&&v.restore();const d=c>ci;if(d){v.save();const h=u.gcPhase==="montee"?$0(u.gcT):0;V9(v,c,Tv(h),Hp(h))}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const h=u.cueillette!==null&&Ej(u.cueillette.age),p=u.gcPhase==="montee",m=p?$0(u.gcT):wE(i);if(h)dW();else if(m>.01){const g=p?aS(yl(u.gcT,i),u.birdX,u.birdY,1,m):HG(...g1(u.lookX,u.lookY),i),y=l?(x,M)=>{const[b,w]=l([x,M],Jn.yeux);return[b-x,w-M]}:void 0;Tf(v,Math.max(s.ouv,Math.min(1,m*3)),m*(p?1:He.yeux),g,y)}else{const[g,y]=g1(u.lookX,u.lookY);oS(g,y,s.ouv)}}d&&v.restore(),v.restore(),v.globalAlpha=1}function iS(e,t){return e<Di?j0(Math.max(0,e-ze.relais),t):j0(e,t)}function Rv(e,t){return e<Di?f4(Math.max(0,e-ze.relais),t):f4(e,t)}function zW(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=ae(),t={x:u.birdX,y:u.birdY},n=jx(e),o=Jx(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&k2(o,0,o.alpha*(1-o.roule)),o.roule>0&&k2(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=ul(Cr(),xi());J9(v,r,o.x,o.y,o.echelle,u.height,s);const i=nv(r)>.01;return k2(o,o.roule,o.alpha,iS(r,!1),i),i&&VW(o,t,n),!0}function VW(e,t,n){const o=u.gcT,r=$0(o),s=ou(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Tv(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=UJ(t,n,lU()),p=eN(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=Rv(o,!1);m>=G0||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>qJ(v,g,y,r,m)),v.restore())}function JW(){if(u.gcPhase!=="retour")return!1;const e=ys(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=ae()?KF(e,t,n):XF(e,HJ(u.width,u.height)??t,t,n);return o&&WW(o),!0}function WW(e){const t=ou();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),Cp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,ux(v,e.roule,as,t.queue)}v.fillStyle=H,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*be.reserve.filLarg)/n,v.strokeStyle=H,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Cr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=g1(u.lookX,u.lookY);oS(r,s,t.ouv)}else Tf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function k2(e,t,n,o=0,r=!1){if(o>=G0)return;const s=ou(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>ci;a&&(v.save(),E1(v,o)),v.fillStyle=H,ux(v,t,as,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Ox/e.echelle,v.strokeStyle=ul(Cr(),xi()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:Tr(u.gcT).entree,l=$0(u.gcT),f=e.croise?0:Rv(u.gcT,!1);c<1&&!r&&f<G0&&(v.globalAlpha=n*(1-c),f>ci&&(v.save(),V9(v,f,Tv(l),Hp(l))),Tf(v,Math.max(s.ouv,Math.min(1,l*3)),l,aS({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>ci&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&E1(v,o,e.x,e.y,e.echelle),CC(v,e.x,e.y,as*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:ul(Cr(),xi()),liseA:e.lisere}),v.restore())}function aS(e,t,n,o,r){const[s,i]=g1(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return AE(s,i,a/l*o,c/l*o,r)}function Nd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const HW=[-2.05,-1.35,-.7,-.05,.6,1.25],YW=[-1.75,-.85,.25],XW=10,KW=8,ZW=60;function eH(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,HW.forEach((s,i)=>{if((Math.floor(o/KW)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,YW.forEach((s,i)=>{const a=ZW,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Oe,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function tH(e,t){const n=te.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=rR(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Nd(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Nd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/XW),x=Nd(y)*Math.PI*2,M=.55+.45*Nd(y+71),b=[u.lookX+(Math.cos(x)*M-u.lookX)*h,u.lookY+(Math.sin(x)*M-u.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),k=d*(1-.18*w);if(sR(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,k),v.rotate(l),v.fillStyle=H,ux(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Tf(v,1-o,h,b),v.restore()}v.restore(),eH(m,g,h),a>0&&wJ(v,u.birdX,u.birdY,n*(1+.1*w),u.dlRot,a)}function cm(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),QJ(e,t),XJ(v,e,t)){i5();return}WJ(v,e,t),wW(e,t),FW(),kW(),hW();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),jW();const o=CW();for(const r of u.obs){if(r.dead||rs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){lW(r);continue}r.gc&&(Ru=Kx(r),tl=Ru*gL(r),v.globalAlpha=Ru);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=tx(r),c=nx(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}_y(r);const i=r.bouChaud??0;if(i>0||o&&LW(r)&&EW(r)){const a=v.globalAlpha;i>0?(xh=cn(i,1),v.globalAlpha=a*i):(xh=o,v.globalAlpha=a*u.bouFond),_y(r),xh=null,v.globalAlpha=a}r.bouFis&&PW(r),s&&v.restore(),r.gc&&(Ru=1,tl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=j(r.life/Ze.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&fW(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=bn(yi),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),nW(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),qW(),IW(),_W(),BV(v),OW(),NW(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=j(r.life/42,0,1),v.fillStyle=r.col||B6,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",GW();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?al:r.pouvoir===void 0?gB(i):bn(jG(r.pouvoir));const a=r.bulle?eG(r):1,c=r.life/r.maxLife*a*h8(r.a??kp,i);if(r.bulle){const l=sG(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,d8(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}QW(u.slowMotes,bn(yi)),gJ(v),aW(),mW(),pW(),mU(v,e,t),sS(n),cW(),MW(),i5(),pJ(),bx(v,xi()),YJ(v,e,t)}const $w=24,Iw=8;function nH(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Pe+$w,c=n-Pe-$w;for(let l=t*.2;l<=t*.4;l+=Iw)for(let f=a;f<=c;f+=Iw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,oH(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function oH(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of ms({...e,x:t},r))a=Math.min(a,rH(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Pe,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/oi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Pe}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Pe}function rH(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Pe}let Ui=null,_w=null;function cS(){if(Ui)return Ui;const e=C("tawCanvas");return Ui=Ob(e,(t,n)=>{u.width=t,u.height=n,u.birdX=j(u.birdX,Pe,t-Pe),u.birdY=j(u.birdY,sn+Pe,n-sn-Pe)}),tW(Ui.ctx),u.width=Ui.width,u.height=Ui.height,Ui}const lS=QT(()=>uS());function sH(){const e=A6(),t=e?performance.now():0;cm(),e?.("vol",performance.now()-t)}function Mo(){return _w??=Ti({step:lS.pas,draw:sH}),_w}const qw=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function uS(){if(!u.apercu)return hw();const e=qw.map(n=>u[n]),t=hw();return qw.forEach((n,o)=>{u[n]=e[o]}),t}const iH=40;function aH(e){_v({garderTenue:!0},!0),lm(),u.apercu=!0,e&&cH(e(u.width,u.height)),Mo().start()}function cH({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+iH)/t),cm()}function lH(e){if(!u.apercu)return;const t=nH(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function uH({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,yS(),(ni.actif||$v!==null)&&(Ef(u,null),w9()),(!e||!Q9())&&O9(),Iv(),Bp())}function Fv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function fS(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Mo().stop(),am(),D("tawPauseOverlay")?.classList.add("on"),Fv(!0))}function dS(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Fv(!1),Mo().start())}function Uy(){u.injecting||u.apercu||(u.phase==="play"?fS():u.phase==="paused"&&dS())}function Jre(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Mo().stop(),am(),!0)}function Wre(){u.phase==="paused"&&(u.phase="play",Mo().start())}function Hre(){return u.phase!=="paused"||(u.phase="play",uS(),cm(),u.phase!=="play")?!1:u.injecting?(Mo().start(),!1):(u.phase="paused",!0)}function Yre(e){lS.regler(e)}let $v=null;function Xre(e){$v=e}function fH(){u.apercu||vx()&&(u.slowActive=!0,u.slowTimer=zb,BG())}let Mh=0;const dH=["left","top","width","height"];function hS(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function pS(e){for(const t of dH)e.style.removeProperty(t)}function T1(){Mh&&window.clearTimeout(Mh),Mh=0;const e=C("tawStage");e.classList.remove("part","revient"),pS(e)}function hH(){T1();const e=C("tawStage"),t=()=>{T1(),e.classList.remove("show"),lm()};if(!hS(e))return t();e.classList.add("part");const n=Ub(e);if(!(n>1))return t();Mh=window.setTimeout(t,n)}let wh=0;function u0(){wh&&window.clearTimeout(wh),wh=0;const e=C("tawResult");e.classList.remove("part"),pS(e)}function pH(){u0();const e=C("tawResult"),t=e.classList.contains("show")&&hS(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Ub(e);return n>1?(wh=window.setTimeout(u0,n),!0):(u0(),!1)}const mS="distance",gS="duree",Uw={libre:"Vol terminé",jour:"Vol du jour"};function mH(){u.phase="over",u.live=!1,Mo().stop(),wv(),Yp(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,ni.actif){const n=ni.finir(e);Wo("#tawResult .g-over-title").textContent=Uw.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ni.resultat().meilleur}`)}else{const n=Rm("zephyr",e);Rm(mS,u.progress);const o=Math.floor(u.dureePas/tr);Rm(gS,o),bt.noterVol({duree:o,score:e,distance:u.progress}),Wo("#tawResult .g-over-title").textContent=Uw.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Ju("zephyr")}`)}hH(),u0(),C("tawResult").classList.add("show")}function lm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function Iv(){D("tawStick")?.classList.add("on")}function gH(){Mo().stop(),su(),wv(),Yp(),qb(null),Y.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,am(),T1(),u0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),lm()}function yS(){const e=ni.commencer();qb(e??$v),Y.jour(e!==null),$T()}function yH(){qb(null)}function _v({garderTenue:e=!1}={},t=!1){const n=pH();T1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=cS();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),su(),wv(),Yp(),t?yH():yS(),rB(),wG(),k$(),F9(),w9(),u.phase="play",u.live=!0,(!e||!Q9())&&O9(),br("tawScore",0),br("tawSouffle",0),If(!1),is(),kk(),Iv(),D("tawPauseOverlay")?.classList.remove("on"),Fv(!1)}function bS(){Mo().start()}function xS(e={}){_v(e),bS()}function bH(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function xH(){CV(),cm()}function vH(){Mo().stop(),u.phase="suspended"}function MH(e,t=0,n=0,o=e){$V(),D("tiScoreSlot")?.classList.remove("on"),F9();const r=o?v6(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,is(),u.relicTimer=E6,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Ap(),dV(u.birdX,u.birdY,t);const i=Math.round(L6*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),Iv(),Mo().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Mo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,If(!1)),!o){Su(0),br("tawScore",Math.floor(u.score)),is(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");Su(r),m&&it.suivre(m);const g=t>0?Math.max(200,t-Qj):1500,y=performance.now(),x=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);br("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(it.setValue(A),Su(A),m&&it.suivre(m),b<1){requestAnimationFrame(x);return}br("tawScore",p),it.setValue(0),Su(0),it.home(()=>{d=!0,h()})};requestAnimationFrame(x)}let Ow=!1;function wH(){if(Ow)return;Ow=!0,cS(),gk({onDeath:mH,onRelicCaptured:SV,onStake:(t,n,o)=>{lm(),it.start(t,n),requestAnimationFrame(()=>it.toEl("tiScoreSlot")),n>1?it.porterFerveur(T9(t,n)):it.setMult(o)}}),KV({togglePause:Uy,activateSlow:fH,fireTirage:GV}),C("tawAgainBtn").addEventListener("click",()=>xS());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Uy()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),dS())}),Nb(()=>{u.phase==="play"&&fS()}),Bp()}function AH(e){u.gaugesHeld=e}const Gt={install:wH,start:xS,preparer:_v,envol:bS,placeDeDepart:bH,apercu:aH,choisirDepart:lH,finApercu:uH,stop:gH,suspend:vH,togglePause:Uy,resumeFromInjection:MH,arreterSpectateur:su,holdGauges:AH,nameInfo:jV,hideName:xH,features:yk};function $n(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Oy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function kH(e,t,n){return n?!!($n(e)===n||t.some(o=>$n(o)===n)||n.length>=4&&(Oy(n,$n(e))<=2||t.some(o=>{const r=$n(o);return r.length>=4&&Oy(n,r)<=2}))):!1}function CH(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function vS(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const LH=5,EH=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function $i(e){return Math.max(1,Math.min(LH,e|0))}function SH(e,t){e&&(t!=null&&(e.textContent=String(t)),Ca(e,"juice-pop"))}function PH(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function qv(e){return e?.querySelector(":scope > .juice-combo")??null}function td(e,t,n=!1){if(!e)return;let o=qv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=$i(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ca(o,"bump"),n&&Ca(o,"shake")}function MS(e,t){qv(e)?.classList.toggle("warn",t)}function Xa(e){const t=qv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function TH(e){if(Y.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ka(e){const t=e.combo??0,n=$i(t);if(e.scoreEl&&e.scoreValue!=null&&SH(e.scoreEl,e.scoreValue),e.host&&td(e.host,t,e.perfect??!1),Y.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&PH(o,r,s);const i=EH.find(a=>a.at===t);i&&TH(i.label)}let C2=null;function wS(){return C2??=_b(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw C2=null,e}),C2}const DH=`[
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
]`,BH=`{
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
}`,RH=`{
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
`,cr=JSON.parse(DH),FH=JSON.parse(BH),$H=JSON.parse(RH);function AS(e){return FH[e]??null}function IH(e){return $H[e]??null}function Fu(e){return e!==""&&e!=="—"}function _H(e){return Fu(e)?e.split(" et "):[]}const Nw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function qH(e,t){return Nw[e.kind]===Nw[t.kind]}function Qw(e,t){return $n(e.title)===t||e.accepted.some(n=>$n(n)===t)}function UH(e,t,n){return kH(e.title,e.accepted,t)?Qw(e,t)?!0:!n.some(o=>o!==e&&Qw(o,t)):!1}function Za(e,t){C(e).addEventListener("click",()=>{Y.active||t()})}const D1=new Set;function kS(e){return D1.add(e),()=>D1.delete(e)}function Kre(e){for(const t of D1)e?t.figer():t.rendre()}function Zre(){for(const e of[...D1])e.ecouler()}function nd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}Y.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return kS({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const L2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],OH=["1","2","3","4","5","6","7","8","9","0"],NH=["W","X","C","V","B","N","'","-"],Uv="⌫",Gw="123",QH="ABC";function GH(e,t){return t===Uv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function pc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===Uv&&n.setAttribute("aria-label","Effacer"),n}function Qd(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function CS(e,t){const n=Qd(L2[0].map(c=>pc(c))),o=pc(Gw,"large");e.append(n,Qd(L2[1].map(c=>pc(c))),Qd([...NH.map(c=>pc(c)),pc(Uv,"large")]),Qd([o,pc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?OH:L2[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?QH:Gw};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=GH(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Sf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const jH="(orientation: landscape) and (max-height: 500px)",vr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},LS=42,zH=24,nl=e=>Math.min(1,Math.max(0,e)),Ny=e=>e*e*(3-2*e),ES=e=>1-(1-e)**3;function ia(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function SS(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function PS(){return matchMedia(jH).matches}function VH(e,t,n,o=vr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return nl((e-t*s)/r)}function JH(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,LS-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function TS(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function DS(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function Ov(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function WH(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function BS(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/vr.duree):Math.max(n,t-c/vr.retour)},i=Ti({step(){return s(1e3/tr),t!==n},draw:r}),a=c=>{n=c,SS()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){PS()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*vr.retour):0,pas(c){s(c),r()}}}function HH(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ia(e,s,1)*t,y:ia(e,s,2)*n,rayon:n*.5+ia(e,s,4)*n*.45,retard:ia(e,s,3)*.32}))}function YH(e,t){const{style:n}=e.el;if(t<=0){RS(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-Ny(nl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(vr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),Ov(n);return}n.filter=`blur(${(Ny(nl(t*1.7))*vr.flou).toFixed(2)}px)`,DS(n,TS(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*ES(nl((t-o.retard)/.62))}))))}function RS(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),Ov(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function FS(e,t){let n=[];return BS({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=JH(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:HH(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>YH(r,VH(o,s,n.length)))},rendre(){for(const o of n)RS(o),o.eau.remove();n=[]}})}function XH(e,t,n=zH){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ia(f,d,7)*.4)*a,p=r+(f+.3+ia(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function KH(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function ZH(e,t){let n=null,o=[];return BS({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=XH(r,KH(s)).map(x=>({...x,px:(x.x-a)*d,py:(x.y-c)*d})),m=p.map(x=>Math.hypot(f-x.px,LS-x.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((x,M)=>({x:x.px,y:x.py,rayon:h*(.9+ia(x.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-vr.ecart);n.style.opacity=(1-Ny(nl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(vr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),DS(n.style,TS(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*ES(nl((r-i.d*vr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),Ov(n.style),delete n.dataset.eau),n=null,o=[]}})}const B1=new WeakMap;function $S(e){const t=B1.get(e);t!==void 0&&clearTimeout(t),B1.delete(e)}function IS(e){$S(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function um(e,t=!1){$S(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!PS()||SS()){e.classList.remove("part"),ne(e);return}e.classList.add("part"),B1.set(e,setTimeout(()=>{B1.delete(e),e.classList.remove("part"),ne(e)},vr.listePart))}const eY={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function tY(e,t,n,o=Math.random){const r=eY,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const x=c(g,y,l);x>d&&(d=x,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let x=r.marge;x<=n-l.h-r.marge;x+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,x,l.w,l.h,r.ecartMin)){f={x:M,y:x};break e}const b=a(M,x,l.w,l.h);b<y&&(y=b,f={x:M,y:x})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const Gd=2e4,_S=45e3,jw=4e3,zw=.45,nY=2400,oY=2600,rY=3800,sY=2e3,iY=2400,aY=[0,.2,.4,.55,.7];let fm=!1,Qi=[],Xo=null,f0=0,Yr=0,eo=!1,d0=0,$r=0,h0=3,R1=0,Uo=!1,pr=0,F1=!0,Nv=0,We=!1,ei=[],$1=0,Rs=0,Qy=[],dm=[],af=0,Fs=[];const I1=new Set,qa=FS(()=>C("stage"),()=>Fs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function cY(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function lY(){const e=We?aY[Math.min(4,Math.max(0,Y.level-1))]:Math.min(1,Nv/8);return{cap:zw-(zw-.2)*e,start:jw+(8e3-jw)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function uY(){if(We){const t=cr.filter(n=>n.tier===Y.level);return $h("pixele",t.length?t:cr,n=>n.title)}Qi.length||(Qi=Jt(cr.map((t,n)=>n)));let e=Qi.pop();return Xo&&cr[e].title===Xo.title&&Qi.length&&(Qi.unshift(e),e=Qi.pop()),cr[e]}function fY(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=tY(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const dY=/[a-z0-9\u00c0-\u024f]/i;function qS(e){return dY.test(e)}function hY(e){const t=[...e].map(qS),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Jt(n.filter(i=>!o(i)));return r.concat(s)}function pY(e,t){return t>0&&e>=t?1:0}function mY(e){Qy=[...e].map(n=>({ch:n,letter:qS(n)})),dm=hY(e),af=0;const t=C("amask");t.style.setProperty("--mask-n",String(Qy.length)),t.classList.remove("rate")}function Gy(){const e=new Set(dm.slice(0,af)),t=C("amask");ne(t),Qy.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function gY(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),I1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);I1.add(a)})}function US(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function Qv(){for(const e of I1)clearInterval(e);I1.clear()}function yY(e){const t=document.createElement("span");t.className="flag";const n=IH(e);return n?(t.innerHTML=n,t):(wS().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function bY(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=AS(e.val)??"";else if(e.kind==="pays")t.append(..._H(e.val).map(yY),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?vS(n):n}return t}function p0(){Xo=uY();const e=Xo;cancelAnimationFrame(Yr),eo=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",Ua(),qa.oublier(),t.focus(),mY(e.title),Gy();const n=CH(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Fu),r=[];n.forEach((y,x)=>{const M=n.length>1?nY*Math.pow(x/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:oY}),Fu(e.year)&&r.push({kind:"year",val:e.year,at:rY}),Fu(e.studio)&&r.push({kind:"studio",val:e.studio,at:sY}),AS(e.title)&&r.push({kind:"motif",val:e.title,at:iY}),Fu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Gd-6e3,a=Jt(r);a.forEach((y,x)=>{y.at=Math.round(s+(i-s)*(a.length>1?x/(a.length-1):0))}),Qv();const c=C("stage");ne(c),Fs=[{kind:"categorie",val:vS(e.kind),at:0},...a].map(y=>{const x=bY(y);return c.appendChild(x),{...y,shown:!1,gone:!1,hideAt:0,el:x}}),fY(Fs);const f=lY(),d=We?0:Math.floor(dm.length*f.cap);let h=!1;f0=performance.now();let p=0,m=f0;const g=y=>{if(Rs){m=y,Yr=requestAnimationFrame(g);return}const x=y-f0,M=Math.min(1,x/Gd),b=qa.enCours();b||(p+=y-m),m=y;let w=0;We?w=OS(y):C("timebar").style.width=`${100-M*100}%`;const A=C("score").parentElement;if(MS(A,eo&&(We?w:M)>.82&&$r>=2),!b)if(x>=Gd-f.finalWin){if(!h){h=!0;for(const L of Fs)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&US(L.el,L.val)}}else for(const L of Fs)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+cY(L.kind)*f.flashMul,L.kind==="year"&&gY(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const k=p-f.start,E=We?pY(Fs.filter(L=>L.shown).length,Fs.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(Gd-f.start))));if(E>af&&(af=E,Gy()),We?w>=1:M>=1){El(!1);return}eo&&(Yr=requestAnimationFrame(g))};Yr=requestAnimationFrame(g)}function OS(e){const t=Math.min(1,(e-$1)/_S);return C("timebar").style.width=`${100-t*100}%`,Y.showTime(1-t),t}function NS(e){!Rs&&OS(e)>=1||(Yr=requestAnimationFrame(NS))}function Vw(){if(pr=0,We&&Y.ecoule){Uo=!0,C("go").disabled=!0,Vy();return}p0()}function El(e){if(!Xo)return;const t=Xo;eo=!1,cancelAnimationFrame(Yr);const n=e&&qa.enCours();Ua(e);const o=e?0:qa.retourRestant();Y.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(bt.reconnaitre("pixele",t.title),bt.mesurer("pixele",Math.round(performance.now()-f0)));const r=C("score").parentElement;MS(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||We,e||(C("go").textContent="Suivant"),Qv();for(const a of n?[]:Fs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&US(a.el,a.val);if(af=dm.length,Gy(),C("amask").classList.toggle("rate",!e),We||(C("timebar").style.width="0%"),e){$r++;const c=100*(We?1:$i($r));d0+=c,Nv++,$r>R1&&(R1=$r),Ka({scoreEl:C("score"),scoreValue:d0,gain:c,host:r,combo:$r,perfect:!0}),C("result").className="result bad",ne(C("result")),We&&(ei.push(!0),zy(),ns(ei)&&(Uo=!0,C("go").disabled=!0,Vy())),Uo||(pr=setTimeout(Vw,o+Fa))}else $r=0,Xa(r),h0--,bs("aLives",h0,We?It:3),C("result").className="result bad",ne(C("result")),We?(ei.push(!1),zy(),s=ns(ei)||Y.ecoule,s||(pr=setTimeout(Vw,o+cs))):s=h0<=0;C("score").textContent=String(d0),C("streak").textContent=String($r),We&&!Uo&&!s&&(Yr=requestAnimationFrame(NS)),s&&(Uo=!0,C("go").disabled=!0,pr=setTimeout(()=>{pr=0,Vy()},o+cs))}function jy(e){if(!eo||!Xo)return;const t=$n(e);if(t){if(UH(Xo,t,cr)){El(!0);return}El(!1)}}let fi=[],Po=-1;function Ua(e=!1){um(C("sug")),fi=[],Po=-1,e||qa.fermer()}function QS(){const e=C("sug");ne(e),fi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Po&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function xY(){const e=$n(C("answer").value),t=Xo;if(!eo||!t||e.length<1){Ua();return}if(fi=cr.filter(n=>qH(n,t)&&$n(n.title).includes(e)).slice(0,6),!fi.length){Ua();return}Po=-1,QS(),IS(C("sug")),qa.ouvrir()}function Jw(e){const t=fi[e];t&&(C("answer").value=t.title,Ua(!0),jy(t.title))}function zy(){const e=D("aRemain");if(!e)return;if(!We){e.style.display="none";return}const t=Va(ei);e.textContent=Ja(t),e.style.display="",Y.showDiamonds(t)}function Vy(){Uo=!0,eo=!1,cancelAnimationFrame(Yr),C("go").disabled=!0,C("answer").disabled=!0;const e=We&&!Y.ecoule&&zl(ei);Ha("aOver",e);const t=C("aOverSub");ne(t),We?(Y.report(e),C("aOverScore").textContent=`${ei.filter(Boolean).length} / ${Pi}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${d0}`,t.style.display="",t.append(`Série max ${R1}`)),We||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function GS(){pr&&clearTimeout(pr),pr=0}function jS(){GS(),We=Y.active,ei=[],d0=0,$r=0,Nv=0,h0=We?It:3,R1=0,Uo=!1,C("score").textContent="0",C("streak").textContent="0",td(C("score").parentElement,0),bs("aLives",h0,We?It:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,Qi=[],eo=!1,C("result").textContent="",C("result").className="result",zy()}function Jy(){fm=!0,jS(),F1=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",$1=performance.now(),p0()}function vY(){fm=!0,F1=!0,jS(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function MY(){GS(),fm=!1,eo=!1,cancelAnimationFrame(Yr),Qv(),Ua(),um(C("sug"),!0),qa.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let Ww=!1;function wY(){if(Ww)return;Ww=!0;const e=C("answer");e.addEventListener("input",xY),CS(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&Jw(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{Uo||F1||pr||(eo?e.value.trim()?jy(e.value):El(!1):p0())}),C("aGoBtn").addEventListener("click",Jy),Za("aOverAgain",Jy),er(t=>{if(!fm)return!1;if(pr)return t.key==="Enter";if(Uo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(F1)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Po+=t.key==="ArrowDown"?1:-1,Po<0&&(Po=fi.length-1),Po>=fi.length&&(Po=0),e.value=fi[Po].title,QS(),!0):t.key==="Escape"?(Ua(),!0):t.key!=="Enter"?!1:n&&Po>=0?(t.preventDefault(),Jw(Po),!0):eo?(e.value.trim()?jy(e.value):p0(),!0):(p0(),!0)},{section:"game",allowWhileTyping:!0})}function AY(){Uo||!eo||!Xo||El(!1)}function kY(){Uo||!eo||!Xo||El(!0)}kS({figer(){We&&!Rs&&(Rs=performance.now())},rendre(){if(!Rs)return;const e=performance.now()-Rs;Rs=0,f0+=e,$1+=e},ecouler(){if(!We)return;Rs=0,$1=performance.now()-_S-1}});const CY={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:vY,stop:MY,begin:Jy,passer:AY,reussir:kY},od=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],LY=od.length,Gv=3,zS=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Wy=zS.length,EY=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],Hw={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},SY=4e4;let $u=0,aa=1,_1=Gv,Zi=0,at=!1,ti=[],zo=2,Us=2,Ma=[],fs=[],Oo=0,lt="idle",VS=0;const q1=new Set;function jv(e,t){const n=setTimeout(()=>{q1.delete(n),e()},t);q1.add(n)}function iu(){for(const e of q1)clearTimeout(e);q1.clear()}const hm=nd({fillId:"mtimeFill",duration:SY,onExpire:()=>{!at||lt==="over"||Xy(!1)}}),JS=e=>zS[Math.min(e,Wy)-1];function PY(e){const t=JS(e)[2];return e<=Wy?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Wy)))}const Yw=e=>25*e;function TY(e){const t=Y.level,n=EY[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function DY(e){return Mp([...Array(od.length).keys()]).slice(0,e)}const E2=e=>`var(${od[e].jeton})`;function Hy(){const e=C("mhud");ne(e);const t=Va(ti);if(at){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ja(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),bs("mLives",_1,at?It:Gv),at&&Y.showDiamonds(t)}function BY(){const e=C("mgrid");ne(e),e.style.gridTemplateColumns=`repeat(${Us},1fr)`,e.style.width=Hw[Us]??Hw[4];for(let t=0;t<zo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{lt==="recall"&&(Oo=t,Ai())}),e.appendChild(n)}}function Ai(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),lt==="observe"){t.style.backgroundColor=E2(Ma[n]);return}if(lt==="reveal"){t.style.backgroundColor=E2(Ma[n]),fs[n]===Ma[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=fs[n];t.style.backgroundColor=r>=0?E2(r):"transparent",lt==="recall"&&n===Oo&&t.classList.add("m-cur")})}function RY(){const e=C("mswatches");ne(e),od.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>YS(n)),e.appendChild(o)})}function WS(e){for(const t of vo("#mswatches button"))t.disabled=e}function Yy(){iu();const e=at?TY(Math.min(ti.length,2)):JS(aa);zo=Math.min(e[0],LY),Us=e[1],Ma=DY(zo),fs=new Array(zo).fill(-1),Oo=0,lt="idle",BY(),Hy(),Ai(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),ne(C("mbanner")),jv(HS,950)}function HS(){if(C("mstartBtn").classList.add("hidden"),lt="observe",VS=performance.now(),Ai(),ne(C("mbanner")),at){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}jv(pm,PY(aa))}function Xw(){lt==="observe"&&(C("mstartBtn").classList.add("hidden"),pm())}function pm(){lt="recall",fs=new Array(zo).fill(-1),Oo=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,WS(!1),ne(C("mbanner")),Ai()}function YS(e){lt==="recall"&&(fs[Oo]=e,Oo=Math.min(zo-1,Oo+1),Ai())}function U1(){if(lt!=="recall")return;lt="reveal",C("mvalidBtn").disabled=!0,WS(!0);let e=0;for(let r=0;r<zo;r++)fs[r]===Ma[r]&&e++;Ai();const t=e===zo;t&&bt.mesurer("memoire",Math.round(performance.now()-VS));const n=Ma.findIndex((r,s)=>fs[s]!==r);Y.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){$u++;const r=Yw(aa)*e*(at?1:$i($u));Zi+=r,C("mtotal").textContent=String(Zi),Ka({scoreEl:C("mtotal"),scoreValue:Zi,gain:r,host:o,combo:$u,perfect:!0})}else $u=0,Zi+=Yw(aa)*e,C("mtotal").textContent=String(Zi),Xa(o),_1--,Hy();if(at&&(ti.push(t),Hy()),!t){const r=C("mbanner");ne(r);const s=document.createElement("b");s.textContent=`${e}/${zo}`,r.append(s," cases")}at&&ns(ti)&&hm.pause(),jv(()=>{if(at){if(ns(ti)){Xy(zl(ti));return}aa++,Yy();return}if(_1<=0){Xy(!1);return}t&&aa++,Yy()},t?Fa:cs)}function Xy(e){iu(),hm.stop(),lt="over",at||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),ne(C("mbanner"))),Ha("mresult",e),at?(Y.report(e),C("mgain").textContent=`${ti.filter(Boolean).length} / ${Pi}`):C("mgain").textContent=`Total ${Zi} points`,C("mroundName").textContent="",at||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function XS(){iu(),at=Y.active,ti=[],aa=at?5:1,_1=at?It:Gv,Zi=0,$u=0,td(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",at),C("mresult").classList.remove("show"),RY(),C("mswatches").classList.remove("hidden"),Yy(),hm.start(at)}function FY(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function $Y(){iu(),hm.stop(),lt="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),ne(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function KS(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",XS()}let Kw=!1;function IY(){Kw||(Kw=!0,C("mstartBtn").addEventListener("click",()=>{at?Xw():HS()}),C("mvalidBtn").addEventListener("click",U1),Za("mnextBtn",XS),C("mGoBtn").addEventListener("click",KS),er(e=>{if(at&&lt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),Xw(),!0;if(lt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(zo/Us);let o=Math.floor(Oo/Us),r=Oo%Us;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Us-1,r+1));const s=o*Us+r;return s<zo&&(Oo=s),Ai(),!0}if(t==="Enter")return e.preventDefault(),U1(),!0;if(t==="Backspace")return e.preventDefault(),fs[Oo]=-1,Ai(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=od.length&&(e.preventDefault(),YS(n-1)),!0}return!1},{section:"memoire"}))}function _Y(){!at||lt==="over"||lt==="reveal"||(iu(),C("mstartBtn").classList.add("hidden"),lt!=="recall"&&pm(),U1())}function qY(){!at||lt==="over"||lt==="reveal"||(iu(),C("mstartBtn").classList.add("hidden"),lt!=="recall"&&pm(),fs=[...Ma],U1())}const UY={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:FY,stop:$Y,begin:KS,passer:_Y,reussir:qY};let S2=null;function ZS(){return S2??=_b(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw S2=null,e}),S2}function OY(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const NY=1.5,QY=1.04;function GY(e){const[t,n,o,r]=e,s=zv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function zv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*NY,Math.max(t,n)*QY)}const jY=.1,zY=.1,Zw=new WeakMap;function e7(e){let t=Zw.get(e);return t||(t=VY(e.d),Zw.set(e,t)),t}function VY(e){const t=JY(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*jY),r=eA(o.map(c=>c.boite)),s=YY(r),i=zv(r)*zY,a=t.filter(c=>o.includes(c)||XY(c.boite,s)||KY(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:eA(a.map(c=>c.boite))}}function JY(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:HY(f),aire:WY(f)})}return t}function WY(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function HY(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function eA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function YY(e){const[t,n,o,r]=e,s=zv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function XY(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function KY(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const t7=["contour","drapeau","capitale"],n7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),ZY=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function eX(e){return t7.filter(t=>!(t==="capitale"&&n7.has(e.fr))&&!(t==="drapeau"&&ZY.has(e.fr)))}function tX(){const e=new URLSearchParams(location.search).get("forme");return t7.find(t=>t===e)??null}function nX(e,t=Fe){const n=eX(e),o=tX();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function oX(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return n7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const tA=2,rX=4;function sX(e,t,n){const o=$n(e);if(!o)return null;const r=t.find(c=>$n(c.fr)===o);if(r)return r;if(o.length<rX)return null;const s=c=>Oy(o,$n(c.fr));if(n&&s(n)<=tA)return n;let i=null,a=tA+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const Vv=[1e3,750,500,300,150],iX=45e3,nA="http://www.w3.org/2000/svg";let Iu=0,ln=null,Zr=0,fn=!1,Sl=0,m0=0,Jv=[],oA=null,Pl=3,ca=0,bo=!1,Be=!1,Oa=[],Lr=!1,o7=0,po=[],O1=new Map,r7={},Ky=0;const N1=new Set;function Q1(e,t){const n=setTimeout(()=>{N1.delete(n),e()},t);N1.add(n)}function s7(){for(const e of N1)clearTimeout(e);N1.clear()}const Wv=nd({fillId:"ctimeFill",duration:iX,onExpire:()=>aX()});function aX(){!Be||bo||!ln||(fn=!0,bo=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,ki(),Hv(ln.fr,!0,!0),Xa(Wo("#carte .g-hud")),Q1(()=>{Lr||gm()},cs))}function Zy(){return Wo("#carte .g-hud")}function mm(){C("cHudTotal").textContent=String(Sl),C("ctotal").textContent=String(Sl),bs("cLives",Pl,Be?It:3)}function i7(){const e=D("cRemain");if(!e)return;if(!Be){e.style.display="none",e.textContent="";return}const t=Va(Oa);e.textContent=Ja(t),e.style.display="block",Y.showDiamonds(t)}function cX(e){return sX(e,po,ln)}function Hv(e,t,n=!1){const o=C("cmask");ne(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let zr=[],To=-1,a7=null;const rd=ZH(()=>C("cshape").querySelector("svg"),()=>a7),sd=FS(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function ki(e=!1){um(C("csug")),zr=[],To=-1,!e&&(rd.fermer(),sd.fermer())}function c7(){const e=C("csug");ne(e),zr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===To&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function lX(){const e=$n(C("canswer").value);if(!Be||fn||e.length<1){ki();return}if(zr=po.filter(t=>$n(t.fr).includes(e)).slice(0,6),!zr.length){ki();return}To=-1,c7(),IS(C("csug")),rd.ouvrir(),sd.ouvrir()}function vu(e){if(!Be||fn)return;const t=cX(e);t&&Yv(t===ln)}function Yv(e){ki(e),fn=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?j1(!0,Vv[Zr]):(Pl--,mm(),j1(!1,0))}function uX(){const e=O1.get(Y.level)??[];return $h("carte",e.length?e:po,t=>t.fr)}function l7(){const e=C("cstages");ne(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Zr&&(r.className="on"),e.appendChild(r)}const t=C("chint");ne(t);const n=document.createElement("b");n.textContent=String(Vv[Zr]),t.append(n," pts en jeu")}function fX(e){const t=Jv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function rA(e){const t=C("cchoices");ne(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>yX(n,o)),t.appendChild(o)}}function dX(){if(!ln)return;const e=ln;if(Be){const o=O1.get(e.tier)??[];let r=Jt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Jt(po.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}rA(Jt([e,...r]));return}const t=ca<=6?4:ca<=9?5:6;let n;if(ca<=3)n=Jt((O1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Jt(po.filter(r=>r!==e&&r.cont===e.cont));if(ca>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Jt(po.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Jt(po.filter(o=>o!==e&&!n.includes(o))))),rA(Jt([e,...n.slice(0,t-1)]))}function hX(e){const t=e7(e),[n,o,r,s]=t.vb;a7=t.vb;let i;if(Be)i=GY(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");ne(a);const c=document.createElementNS(nA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(nA,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function pX(e){const t=C("cshape");ne(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r7[e.fr]??"")}`,t.appendChild(n)}function mX(e){const t=C("cshape");ne(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function gX(e,t){rd.oublier(),sd.oublier(),t==="drapeau"?pX(e):t==="capitale"?mX(e):hX(e)}function u7(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=m0<Jv.length?"":"hidden")}function G1(){if(fn=!1,Zr=0,m0=0,ca++,Be)ln=uX();else do ln=gD(po);while(po.length>1&&ln.fr===oA);const e=ln;oA=e.fr;const t=nX(e);if(Jv=oX(e,t),gX(e,t),o7=performance.now(),ne(C("cclues")),l7(),Be){Hv(e.fr,!1),ki(),ne(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,Q1(()=>{!Lr&&Be&&!fn&&o.focus()},60)}else dX();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),u7(),C("cnextBtn").textContent="Suivant",mm()}function f7(){if(!(Zr>=4)){for(Zr++,l7();m0<Zr;)fX(m0),m0++;u7()}}function yX(e,t){if(!fn){if(e===ln){fn=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;j1(!0,Vv[Zr]);return}t.classList.add("wrong"),t.disabled=!0,Pl--,mm(),Pl<=0||Zr>=4?(fn=!0,j1(!1,0)):f7()}}function j1(e,t){if(!ln)return;const n=ln,o=e?0:Math.max(rd.retourRestant(),sd.retourRestant());if(Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&(bt.reconnaitre("carte",n.fr),bt.mesurer("carte",Math.round(performance.now()-o7))),!Be&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Be&&Hv(n.fr,!0,!e),!e&&!Be)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Be||(Iu++,r=t*$i(Iu)):Iu=0,Sl+=r,mm(),e?Ka({scoreEl:C("cHudTotal"),scoreValue:Sl,gain:r,host:Zy(),combo:Be?0:Iu,perfect:!0}):Xa(Zy()),Be){Oa.push(e),i7(),bo=ns(Oa),Q1(()=>{Lr||(bo?gm():G1())},o+(e?Fa:cs));return}if(e){Q1(()=>{Lr||G1()},o+Fa);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(QU);const s=C("cgain");ne(s),s.className="pts",Pl<=0&&(bo=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function gm(){Wv.stop(),s7(),Be||C("cresult").classList.remove("show");const e=Be&&!Y.ecoule&&zl(Oa);Ha("cOver",e),Be?(Y.report(e),C("cOverScore").textContent=`${Oa.filter(Boolean).length} / ${Pi}`,ne(C("cOverSub"))):(C("cOverScore").textContent=`Total ${Sl} points`,C("cOverSub").textContent=`${ca} pays affrontés`),C("cOver").classList.add("show")}function eb(){Be=Y.active,Oa=[],Lr=!1,Pl=Be?It:3,Sl=0,ca=0,bo=!1,Iu=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Be),C("cTotalWrap").style.display=Be?"none":"",ki();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,ne(C("cmask")),i7(),td(Zy(),0),G1(),Wv.start(Be)}function d7(){return Promise.all([ZS(),wS()]).then(([e,t])=>{po.length||(po=e,O1=OY(e),r7=t)})}function h7(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",po.length){eb();return}const e=++Ky;Be=Y.active,Oa=[],ln=null,bo=!1,Lr=!1,fn=!0,d7().then(()=>{e===Ky&&!Lr&&!bo&&eb()},()=>{})}function bX(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function xX(){fn=!0,Lr=!0,Ky++,ki(),um(C("csug"),!0),rd.oublier(),sd.oublier(),Wv.stop(),s7(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let sA=!1;function vX(){if(sA)return;sA=!0;const e=C("canswer");e.addEventListener("input",lX),CS(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),To+=t.key==="ArrowDown"?1:-1,To<0&&(To=zr.length-1),To>=zr.length&&(To=0),e.value=zr[To].fr,c7();return}if(t.key==="Escape"){ki(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Be||Lr||fn))){if(o&&To>=0){const r=zr[To];e.value=r.fr,vu(r.fr);return}vu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=zr[Number(n.dataset.i)];o&&(e.value=o.fr,vu(o.fr))}),C("cgo").addEventListener("click",()=>{Be&&vu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{fn||f7()}),C("cnextBtn").addEventListener("click",()=>{bo?gm():G1()}),Za("cOverAgain",eb),C("cGoBtn").addEventListener("click",h7),er(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Be||Lr||fn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),vu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function MX(){if(!(!Be||bo)){if(!ln){bo=!0,gm();return}fn||Yv(!1)}}function wX(){!Be||bo||!ln||fn||Yv(!0)}const AX={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:bX,stop:xX,begin:h7,passer:MX,reussir:wX},g0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],p7=e=>`var(${e.jeton})`,m7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];m7.map(e=>e.tries);const g7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],kX=75e3;let _u=0,z1=0,V1=0,Ft=3,Ci=5,wa=6,tb=!1,J1=[],No=[],Xn=[],Un=!1,Tl=0,ym=!1,Fn=0,W1=3,ds=!1,Rt=!1,Aa=!1;const iA=e=>Fe()*e|0,bm=nd({fillId:"ktimeFill",duration:kX,onExpire:()=>{!Rt||ds||(Un=!0,Aa=!1,ds=!0,Xa(Wo("#code .g-hud")),Xv(),Zv())}});function Xv(){const e=D("kRemain");if(!e)return;if(!Rt){e.style.display="none",e.textContent="";return}const t=Va(ds?[Aa]:[],1);e.textContent=Ja(t),e.style.display="",Y.showDiamonds(t)}function nb(){C("kHudTotal").textContent=String(Tl),C("ktotal").textContent=String(Tl);const e=D("kHudTotalWrap"),t=D("kLives");if(Rt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),bs("kLives",W1,3)}function CX(){if(tb)return Array.from({length:Ft},()=>iA(Ci));const e=Array.from({length:Ci},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=iA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ft)}function LX(e){let t=0;const n=new Array(g0.length).fill(0),o=new Array(g0.length).fill(0);for(let s=0;s<Ft;s++)e[s]===J1[s]?t++:(n[J1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<g0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function cf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=g0[e];n.style.backgroundColor=p7(o),n.setAttribute("aria-label",o.name)}return n}function EX(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ft;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function SX(){return Ft<=3?38:Ft===4?36:Ft===5?34:30}function PX(){return Ft<=4?10:9}function aA(e){for(let t=0;t<Ft;t++){const n=Xn[t],o=n!=null?cf(n):cf(-1,"slot");t===Fn&&o.classList.add("sel"),o.addEventListener("click",()=>{Un||(Fn=t,id())}),e.appendChild(o)}}function id(){const e=C("kboard");ne(e),Rt?(e.style.setProperty("--kpeg",`${SX()}px`),e.style.setProperty("--kgap",`${PX()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(wa)),t.style.setProperty("--k-long",String(Ft)),t.style.setProperty("--k-couleurs",String(Ci));for(let o=0;o<wa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<No.length){const a=No[o];r.classList.add("done");for(const c of a.g)i.appendChild(cf(c));r.appendChild(i),r.appendChild(EX(a.fb.ex,a.fb.co))}else if(o===No.length&&!Un)r.classList.add("active"),aA(i),r.appendChild(i);else{for(let a=0;a<Ft;a++)i.appendChild(cf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(ne(n),!Un&&No.length<wa){const o=document.createElement("div");o.className="k-pegs",aA(o),n.appendChild(o)}C("kokBtn").disabled=Un||Xn.includes(null)||Xn.length!==Ft}function TX(){const e=C("kpalette");ne(e);for(let t=0;t<Ci;t++){const n=g0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=p7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>y7(t)),e.appendChild(o)}}function cA(){for(let e=0;e<Ft;e++)if(Xn[e]==null)return e;return-1}function y7(e){if(Un||e>=Ci||((Fn<0||Fn>=Ft)&&(Fn=cA()),Fn<0))return;Xn[Fn]=e;const t=cA();t>=0&&(Fn=t),id()}function lA(){if(!Un){if(Xn[Fn]!=null)Xn[Fn]=null;else for(let e=Fn-1;e>=0;e--)if(Xn[e]!=null){Xn[e]=null,Fn=e;break}id()}}function uA(){if(Un||Xn.includes(null))return;const e=Xn.map(o=>o),t=LX(e);No.push({g:e,fb:t});const n=t.ex===Ft;Xn=new Array(Ft).fill(null),Fn=0,(n||No.length>=wa)&&Kv(n),id()}function b7(){const e=Rt?m7[Math.min(4,Math.max(0,Y.level-1))]:g7[z1];Ft=e.len,Ci=e.colors,wa=e.tries,tb=e.repeats,!Rt&&V1>0&&(wa=Math.max(7,wa-V1)),J1=CX(),No=[],Xn=new Array(Ft).fill(null),Fn=0,Un=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(ne(t),!Rt){const n=document.createElement("b");n.textContent=String(Ft);const o=document.createElement("b");o.textContent=String(Ci),t.append(n," cases · ",o,tb?" couleurs · répétitions":" couleurs · sans répétition")}TX(),id(),bm.start(Rt)}function Kv(e){bm.stop(),Un=!0,Y.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&bt.mesurer("code",No.length),Rt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(No.length-1)*120):0;e?(_u++,t*=Rt?1:$i(_u)):_u=0,Tl+=t,nb();const n=Wo("#code .g-hud");if(e?Ka({scoreEl:C("kHudTotal"),scoreValue:Tl,gain:t,host:n,combo:Rt?0:_u,perfect:!0}):Xa(n),Rt){Aa=e,ds=!0,Xv(),Zv();return}C("kverdict").textContent=e?`résolu en ${No.length} essai${No.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");ne(o);for(const s of J1)o.appendChild(cf(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(W1--,nb()),e&&(z1<g7.length-1?z1++:V1++),W1<=0&&(ds=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function Zv(){bm.stop(),Rt||C("kresult").classList.remove("show"),Ha("kOver",Aa),Rt?(Y.report(Aa),C("kOverScore").textContent=`${Aa?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${Tl} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function x7(){Rt=Y.active,Aa=!1,z1=0,V1=0,Tl=0,W1=3,ds=!1,ym=!0,_u=0,C("kPlayArea").classList.toggle("kdefi",Rt),C("kOver").classList.remove("show"),td(Wo("#code .g-hud"),0),Xv(),nb(),b7()}function v7(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",x7(),C("kTotalWrap").style.display=Rt?"none":""}function DX(){ym=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function BX(){ym=!1,Un=!0,bm.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let fA=!1;function RX(){fA||(fA=!0,C("keraseBtn").addEventListener("click",lA),C("kokBtn").addEventListener("click",uA),C("knextBtn").addEventListener("click",()=>{ds?Zv():b7()}),Za("kOverAgain",x7),C("kGoBtn").addEventListener("click",v7),er(e=>!ym||Un?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Ci?(y7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),lA(),!0):e.key==="Enter"?(uA(),!0):!1,{section:"code"}))}function FX(){!Rt||Un||ds||Kv(!1)}function $X(){!Rt||Un||ds||Kv(!0)}const IX={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:DX,stop:BX,begin:v7,passer:FX,reussir:$X},_X=["+","−","×","÷"],qX=3,P2=["calcul","voles","symboles"],eM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],UX=eM.length;function xm(e){return eM[M7(e)-1]}function M7(e){return Math.min(UX,Math.max(1,Math.floor(e)||1))}function OX(e,t="calcul"){const n=xm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function NX(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const w7=Math.max(...eM.map(e=>String(NX(e)).length));function Ls(e,t){return Lo(Math.min(e,t),Math.max(e,t))}function ob(e,t){const n=xm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Ls(o,n.addMax-o),s=Ls(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Ls(Math.min(2*o,n.addMax),n.addMax),s=Ls(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Ls(n.tableMin,n.tableMax),s=Ls(n.multMin,n.multMax);return Lo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Ls(n.tableMin,n.tableMax),s=Ls(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function A7(){let e=[];return()=>(e.length===0&&(e=Jt(_X)),e.pop())}function QX(e){return`${e.a} ${e.op} ${e.b}`}const GX=400,jX=200;function k7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const T2=e=>String(e).split("").map(Number);function zX(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(k7(l,t,f)===d&&++o>1)return o}return o}function dA(e,t){const n=t.map((o,r)=>[e,r]);return Jt(n).slice(0,Math.max(1,t.length-1))}function hA(e,t){const n=[T2(e.a),T2(e.b),T2(e.answer)],o=[dA(0,n[0]),dA(1,n[1])],r=Jt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),zX(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function VX(e,t){const n=xm(e).trous;for(let o=0;o<GX;o++){const r=o<jX?n:Lo(1,n),s=hA(ob(e,t),r);if(s)return s}for(;;){const o=hA(ob(e,t),1);if(o)return o}}function JX(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const C7=["rond","triangle","carre","etoile"],pA=["+","−","×"],mA=999,WX=400;function gA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=k7(n,o,t[e.symboles[r+1]])}),n}function HX(e,t,n){const o=Array.from({length:e},()=>Lo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Lo(0,2)]];for(let x=1;x<e;x++){const M=Lo(0,x-1),b=pA[Lo(0,2)],w=Lo(0,1)?[x,M]:[M,x],A=gA({symboles:w,ops:[b]},o);if(!(A>=1)||A>mA)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(x,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(x)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),c=[];for(let x=0;x<e;x++)for(let M=x+1;M<e;M++)(e===2||!a(x,M))&&c.push([x,M]);const l=c.filter(x=>x.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Lo(0,f.length-1)],p=pA.filter(x=>!a(d,h,x)),m=p[Lo(0,p.length-1)],g={symboles:Lo(0,1)?[d,h]:[h,d],ops:[m]},y=gA(g,o);return!(y>=0)||y>mA?null:{valeurs:o,formes:Jt(C7).slice(0,e),indices:i,question:g,reponse:y}}function YX(e){const t=xm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,C7.length);r>=2;r--)for(let s=0;s<WX;s++){const i=HX(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const XX={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function KX(e){const t=o=>o.symboles.map((r,s)=>XX[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function ZX(e,t,n){switch(e){case"calcul":{const o=ob(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=VX(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=YX(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function eK(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function tM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function tK(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function nK(e){switch(e.epreuve){case"calcul":return QX(e.calcul);case"voles":return JX(e.voles);case"symboles":return KX(e.symboles)}}const oK=" ";function Mr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function lf(e,t,n=!1){const o=Mr(e||oK,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function L7(e,t,n){const o=n?lf(e.reponse,n,!0):lf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(E7)),o}const E7=w7,Mu="http://www.w3.org/2000/svg";function S7(e){const t=document.createElementNS(Mu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Mu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Mu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Mu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Mu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function P7(e){const t=Mr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function rK(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=P7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(lf(String(a),n));else{const f=t[l];r.append(lf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Mr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Mr(" = ","co-op"))}),r}function yA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(S7(e.formes[o]));const s=t.ops[r];s&&n.append(Mr(s,"co-op"))}),n}function sK(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(yA(o,a),Mr("=","co-op"),Mr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(L7(e,t,n)),r.append(yA(o,o.question),Mr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(S7(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function iK(e,t,n,o){switch(ne(e),t.epreuve){case"calcul":{const r=t.calcul,s=P7(`${r.a}${r.b}`.length+6+E7);s.append(String(r.a),Mr(` ${r.op} `,"co-op"),String(r.b),Mr(" = ","co-op"),L7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(rK(t.voles,n,o));return;case"symboles":e.appendChild(sK(t,n,o))}}function aK(e,t,n){if(ne(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(lf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const cK=120,bA=700,lK=75e3;let qu=0,jt=!1,Na=1,vm=0,uf=3,Ut=!1,Qa=[],rb=0,tt=null,Ko=!1,Mm=null,sb=0,T7=A7(),mr="",ib=0,nM=0;const H1=new Set;function wm(e,t){const n=setTimeout(()=>{H1.delete(n),e()},t);return H1.add(n),n}function ad(){for(const e of H1)clearTimeout(e);H1.clear(),di=null,Uu=null}const Am=nd({duration:lK,onExpire:()=>{jt&&cd(!1)}});function ff(){return C("co_frame")}function D7(){ff().classList.remove("on")}function oM(){if(!tt)return;const e=ff();iK(e,tt,mr,Mm),e.setAttribute("aria-label",nK(tt)),e.classList.add("on")}function B7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function R7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let di=null,Uu=null,F7=0,$7=0,rM=0;function I7(e,t=e){Ut||(R7(e,!1,t>0?e/t:1),di&&clearTimeout(di),F7=t,$7=Date.now()+e,di=wm(()=>{jt&&cd(!1)},e))}function uK(){di&&(clearTimeout(di),rM=Math.max(0,$7-Date.now())),di=null}const fK=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function dK(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");ne(e);for(const t of fK){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>ab(t)),e.appendChild(n)}Y1("")}function Y1(e){mr=e,aK(C("co_entry"),jt?tt:null,e),tt&&ff().classList.contains("on")&&oM()}function ab(e){if(!(!jt||Ko||!tt)){if(nM=performance.now(),e==="⏎"){tM(tt,mr)&&sM();return}if(e==="⌫")Y1(mr.slice(0,-1));else if(mr.length<eK(tt,w7))Y1(mr+e);else return;hK()}}function hK(){if(Uu&&clearTimeout(Uu),Uu=null,!tt||!tM(tt,mr)){!di&&!Ut&&jt&&!Ko&&I7(Math.max(rM,1),F7);return}uK(),R7(bA,!0),Uu=wm(sM,bA)}function sM(){!jt||Ko||!tt||cd(tK(tt,mr))}function iM(e){C("co_ask").textContent=e}function pK(){const e=D("co_remain");if(!e)return;if(!Ut){e.style.display="none";return}const t=Va(Qa);e.textContent=Ja(t),e.style.display="",Y.showDiamonds(t)}function aM(){bs("co_lives",uf,Ut?It:3),pK()}function _7(){if(!jt)return;ad();const e=P2[Ut?Math.min(Qa.length,P2.length-1):sb%P2.length];sb++;const t=ZX(e??"calcul",Na,T7);tt=null,Ko=!1,Mm=null,D7(),iM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),Ut||B7(),wm(()=>mK(t),cK)}function mK(e){jt&&(tt=e,ib=performance.now(),nM=ib,rM=0,dK(),oM(),I7(OX(Na,e.epreuve)))}function gK(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&tt&&(t.textContent=`${mr||"—"} → ${tt.reponse}`)}function cd(e){if(!(!jt||Ko)){Ko=!0,ad(),B7(),Y.signaler(e?"manche-gagnee":"manche-ratee"),e&&bt.mesurer("compte",Math.round(nM-ib)),tt&&(Mm=e?"juste":"faux",gK(e),oM());for(const t of vo("#co_keys .co-key"))t.style.pointerEvents="none";if(iM(""),e){qu++;const t=Na*(Ut?1:$i(qu));vm+=t,Ut||rb++,Ka({gain:t,anchor:C("co_stage"),combo:qu,perfect:!0})}else qu=0,uf--;Ut&&Qa.push(e),aM(),Ut||(Na=M7(1+Math.floor(rb/qX))),wm(()=>{if(!jt)return;(Ut?ns(Qa)||Y.ecoule:uf<=0)?yK():_7()},e?Fa:cs)}}function yK(){jt=!1,Am.stop(),ad(),Ut||C("co_zone").classList.remove("show");const e=Ut&&!Y.ecoule&&zl(Qa);Ha("co_result",e),Ut?(Y.report(e),C("co_finalScore").textContent=`${Qa.filter(Boolean).length} / ${Pi}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${vm}`,C("co_finalLevel").textContent=`Niveau ${Na}`),C("co_result").classList.add("show")}function q7(){D7(),ne(ff()),ff().removeAttribute("aria-label"),iM(""),Y1(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),ne(C("co_keys"))}function cb(){Ut=Y.active,Qa=[],rb=0,Na=Ut?Y.level:1,vm=0,uf=Ut?It:3,jt=!0,qu=0,tt=null,Ko=!1,Mm=null,sb=0,T7=A7(),q7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),aM(),Am.start(Ut),_7()}function bK(){jt=!1,Am.stop(),ad(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),q7(),Na=1,vm=0,uf=3,aM()}function xK(){jt=!1,Am.stop(),ad(),C("co_result").classList.remove("show")}let xA=!1;function vK(){xA||(xA=!0,C("co_goBtn").addEventListener("click",cb),Za("co_againBtn",cb),er(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):jt&&!Ko&&tt&&tM(tt,mr)?(e.preventDefault(),sM(),!0):!1:!jt||Ko||!tt?!1:e.key==="Backspace"?(e.preventDefault(),ab("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),ab(e.key),!0):!1,{section:"compte"}))}function MK(){!jt||Ko||!tt||cd(!1)}function wK(){!jt||Ko||!tt||cd(!0)}const AK={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:bK,stop:xK,begin:cb,passer:MK,reussir:wK},kK=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,CK=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,LK=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,EK=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,SK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",PK=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,TK=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,DK=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,BK=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,RK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",FK=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,$K="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",IK=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,_K=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,qK=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,UK=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,OK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",NK=""+new URL("ori-rvMasorS.svg",import.meta.url).href,QK=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,GK=""+new URL("per-C3XGuirF.svg",import.meta.url).href,jK=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,zK=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,VK=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,JK=""+new URL("uma-CazFfclM.svg",import.meta.url).href,WK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",HK=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,YK=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,XK=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,KK=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,ZK=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,eZ=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,tZ=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,nZ=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,oZ=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,rZ=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,sZ=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,iZ=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,aZ=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,cZ=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,lZ=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,uZ=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,fZ=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,dZ=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,hZ=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,pZ=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,mZ=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,gZ=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,yZ=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,bZ=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,xZ=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,vZ=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,MZ=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,wZ=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,AZ=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,kZ=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,CZ=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,LZ=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,EZ=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,SZ=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,PZ=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,TZ=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,DZ=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,BZ=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,RZ=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,FZ=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,$Z=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,IZ=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,_Z=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,qZ=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,UZ=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,OZ=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,NZ=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,QZ=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,GZ=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,jZ=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,zZ=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,VZ=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,JZ=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,WZ=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,HZ=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,YZ=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,XZ=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,KZ=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,ZZ=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,eee=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,tee=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,nee=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,oee=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,ree=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,see=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,iee=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,aee=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,cee=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,lee=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,uee=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,fee=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,dee=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,hee=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,pee=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,mee=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,gee=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,yee=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,bee=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,xee=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,vee=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Mee=Object.assign({"../assets/constellations/and.svg":kK,"../assets/constellations/aql.svg":CK,"../assets/constellations/aur.svg":LK,"../assets/constellations/boo.svg":EK,"../assets/constellations/cas.svg":SK,"../assets/constellations/cep.svg":PK,"../assets/constellations/cma.svg":TK,"../assets/constellations/crb.svg":DK,"../assets/constellations/cru.svg":BK,"../assets/constellations/crv.svg":RK,"../assets/constellations/cyg.svg":FK,"../assets/constellations/del.svg":$K,"../assets/constellations/dra.svg":IK,"../assets/constellations/gem.svg":_K,"../assets/constellations/her.svg":qK,"../assets/constellations/leo.svg":UK,"../assets/constellations/lyr.svg":OK,"../assets/constellations/ori.svg":NK,"../assets/constellations/peg.svg":QK,"../assets/constellations/per.svg":GK,"../assets/constellations/sco.svg":jK,"../assets/constellations/sgr.svg":zK,"../assets/constellations/tau.svg":VK,"../assets/constellations/uma.svg":JK,"../assets/constellations/umi.svg":WK,"../assets/monuments/aboussimbel.webp":HK,"../assets/monuments/alhambra.webp":YK,"../assets/monuments/angkor.webp":XK,"../assets/monuments/arc.webp":KK,"../assets/monuments/basile.webp":ZK,"../assets/monuments/bigben.webp":eZ,"../assets/monuments/borobudur.webp":tZ,"../assets/monuments/brandebourg.webp":nZ,"../assets/monuments/carcassonne.webp":oZ,"../assets/monuments/chambord.webp":rZ,"../assets/monuments/chichen.webp":sZ,"../assets/monuments/citeinterdite.webp":iZ,"../assets/monuments/colisee.webp":aZ,"../assets/monuments/djenne.webp":cZ,"../assets/monuments/eiffel.webp":lZ,"../assets/monuments/gizeh.webp":uZ,"../assets/monuments/goldengate.webp":fZ,"../assets/monuments/himeji.webp":dZ,"../assets/monuments/liberte.webp":hZ,"../assets/monuments/machupicchu.webp":pZ,"../assets/monuments/moais.webp":mZ,"../assets/monuments/msm.webp":gZ,"../assets/monuments/muraille.webp":yZ,"../assets/monuments/neuschwanstein.webp":bZ,"../assets/monuments/notredame.webp":xZ,"../assets/monuments/pantheon.webp":vZ,"../assets/monuments/parthenon.webp":MZ,"../assets/monuments/persepolis.webp":wZ,"../assets/monuments/petra.webp":AZ,"../assets/monuments/pise.webp":kZ,"../assets/monuments/pontcharles.webp":CZ,"../assets/monuments/pontdugard.webp":LZ,"../assets/monuments/potala.webp":EZ,"../assets/monuments/sagrada.webp":SZ,"../assets/monuments/saintesophie.webp":PZ,"../assets/monuments/shwedagon.webp":TZ,"../assets/monuments/stonehenge.webp":DZ,"../assets/monuments/tajmahal.webp":BZ,"../assets/monuments/templeduciel.webp":RZ,"../assets/monuments/towerbridge.webp":FZ,"../assets/portraits/bach.webp":$Z,"../assets/portraits/balzac.webp":IZ,"../assets/portraits/baudelaire.webp":_Z,"../assets/portraits/beethoven.webp":qZ,"../assets/portraits/berlioz.webp":UZ,"../assets/portraits/bernhardt.webp":OZ,"../assets/portraits/catherine2.webp":NZ,"../assets/portraits/chopin.webp":QZ,"../assets/portraits/curie.webp":GZ,"../assets/portraits/darwin.webp":jZ,"../assets/portraits/dumas.webp":zZ,"../assets/portraits/eiffel.webp":VZ,"../assets/portraits/einstein.webp":JZ,"../assets/portraits/elisabeth1.webp":WZ,"../assets/portraits/freud.webp":HZ,"../assets/portraits/galilee.webp":YZ,"../assets/portraits/hugo.webp":XZ,"../assets/portraits/lavoisier.webp":KZ,"../assets/portraits/lincoln.webp":ZZ,"../assets/portraits/liszt.webp":eee,"../assets/portraits/louis14.webp":tee,"../assets/portraits/lovelace.webp":nee,"../assets/portraits/marie-antoinette.webp":oee,"../assets/portraits/marx.webp":ree,"../assets/portraits/mendeleiev.webp":see,"../assets/portraits/mozart.webp":iee,"../assets/portraits/napoleon.webp":aee,"../assets/portraits/newton.webp":cee,"../assets/portraits/nightingale.webp":lee,"../assets/portraits/pasteur.webp":uee,"../assets/portraits/rembrandt.webp":fee,"../assets/portraits/rousseau.webp":dee,"../assets/portraits/sand.webp":hee,"../assets/portraits/shakespeare.webp":pee,"../assets/portraits/sissi.webp":mee,"../assets/portraits/tesla.webp":gee,"../assets/portraits/tolstoi.webp":yee,"../assets/portraits/van-gogh.webp":bee,"../assets/portraits/verne.webp":xee,"../assets/portraits/voltaire.webp":vee}),wee={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Aee=(()=>{const e={};for(const[t,n]of Object.entries(Mee)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function kee(e){const t=wee[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Cee(e){const t=kee(e);return t?Aee[t]??null:null}function Lee(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const U7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Eee(e,t,n=U7){const o=See(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return $h("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return $h("pansophie",a.length?a:i,c=>c.id)}function See(){const e=new URLSearchParams(location.search).get("famille");return U7.find(t=>t.famille===e)?.famille??null}function Pee(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Fe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Tee=3,Dee=5,Bee=45e3;let vs=!1,In=!1,Dl=1,ld=3,cM=0,Ou=0,Bl=[],lb=0,Rl=null,Ga=!1,ub=null,O7=0;const X1=new Set;function Ree(e,t){const n=setTimeout(()=>{X1.delete(n),e()},t);X1.add(n)}function ud(){for(const e of X1)clearTimeout(e);X1.clear()}const au=nd({duration:Bee,onExpire:()=>{vs&&!Ga&&fd(null)}});function Fee(){const e=C("pa_remain");if(!In){e.style.display="none";return}const t=Va(Bl);e.textContent=Ja(t),e.style.display="",Y.showDiamonds(t)}function lM(){bs("pa_lives",ld,In?It:3),Fee()}function uM(){return vo("#pa_props .pa-prop")}function N7(e){const t=e?Cee(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Lee(e.famille)}function Q7(){if(!vs)return;ud();const e=Eee(Dl,ub);Rl=e,ub=e.famille,Ga=!1,C("pa_question").textContent=e.question,N7(e);const t=C("pa_props");ne(t),Pee(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>fd(r)),t.append(r)}),O7=performance.now(),au.resume()}function fd(e){if(!vs||Ga||!Rl)return;Ga=!0,au.pause();const t=Rl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of uM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(Y.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&bt.mesurer("pansophie",Math.round(performance.now()-O7)),n){Ou++;const r=Dl*(In?1:$i(Ou));cM+=r,In||lb++,Ka({gain:r,anchor:C("pa_lecture"),combo:Ou,perfect:!0})}else Ou=0,ld--;In&&Bl.push(n),lM(),In||(Dl=Math.min(Dee,1+Math.floor(lb/Tee))),Ree($ee,n?Fa:cs)}function $ee(){if(!vs||!Ga)return;(In?ns(Bl)||Y.ecoule:ld<=0)?Iee():Q7()}function Iee(){vs=!1,au.stop(),ud();const e=In&&!Y.ecoule&&zl(Bl);Ha("pa_result",e),In?(Y.report(e),C("pa_finalScore").textContent=`${Bl.filter(Boolean).length} / ${Pi}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${cM}`,C("pa_finalLevel").textContent=`Niveau ${Dl}`),C("pa_result").classList.add("show")}function G7(){C("pa_question").textContent="",ne(C("pa_props")),N7(null)}function fb(){ud(),In=Y.active,Dl=In?Y.level:1,ld=In?It:3,cM=0,Ou=0,Bl=[],lb=0,Rl=null,Ga=!1,ub=null,vs=!0,G7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),lM(),au.start(In),Q7()}function _ee(){vs=!1,au.stop(),ud(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),G7(),Dl=1,ld=3,In=!1,lM()}function qee(){vs=!1,au.stop(),ud(),C("pa_result").classList.remove("show")}function Uee(){fd(null)}function Oee(){if(!Rl)return;const e=uM().find(t=>t.textContent===Rl?.bonne)??null;e&&fd(e)}let vA=!1;function Nee(){vA||(vA=!0,C("pa_goBtn").addEventListener("click",fb),Za("pa_againBtn",fb),er(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!vs||Ga||!/^[1-4]$/.test(e.key))return!1;const t=uM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),fd(t),!0):!1},{section:"pansophie"}))}const Qee={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:_ee,stop:qee,begin:fb,passer:Uee,reussir:Oee},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Gee=-Math.SQRT1_2,jee=-Math.SQRT1_2,Nu=Ae.vitesse*Ae.duree+1;function zee(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Nu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const x=s-e.cx,M=i-e.cy,b=x*a+M*c,w=x*x+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const k=-b-Math.sqrt(A);k>1e-6&&k<g&&(g=k,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=Nu){g=Nu-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(Nu);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const A=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*A+c*k;a-=2*E*A,c-=2*E*k,l.coups.push({s:f,ang:Math.atan2(k,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function j7(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=zee(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Vee(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function z7(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function V7(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function J7(e,t){const n=z7(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of V7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Nu)continue;const l=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function Jee(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of J7(e,t)){for(let m=0;m<r;m++)c[m]=Vee(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],x=a[g],M=Math.hypot(x.x-y.x,x.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,x.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*Gee+y.uy*jee;if(b*=1-Ae.reflets*.5*w,w>.15){const A=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,x.x-x.ux*A,x.y-x.uy*A)}n(!1,d,b,y.x,y.y,x.x,x.y)}}}function Wee(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of J7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,x=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[x]=i[x]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function Hee(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Yee(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ae.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,k,E,L,T)=>{h[A]=k-t/2,p[A]=E-t/2,m[A]=L,g[A]=T},x=(A,k,E,L)=>y(A,k+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let k=A*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(A,s+k,0,0,1):E===1?x(A,o-s,s,-Math.PI/2+k/s):E===2?y(A,o,s+k,-1,0):E===3?x(A,o-s,r-s,k/s):E===4?y(A,o-s-k,r,0,-1):E===5?x(A,s,r-s,Math.PI/2+k/s):E===6?y(A,0,r-s-k,1,0):x(A,s,s,Math.PI+k/s)}const b=(A,k,E)=>A<s?-c*(s-A)/s:A>k-s?E+c*(A-(k-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const k=A.x+t/2,E=A.y+t/2,L=A.cote===0?b(k,o,i):A.cote===1?i+c+b(E,r,a):A.cote===2?i+a+2*c+b(o-k,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(L/l*f)%f+f)%f}}}const wu=1e3/240;function Xee(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/wu),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let A=-l;A<=l;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of V7(e))if(Number.isFinite(A.delai))for(let k=0;k<A.nb;k++){const E=A.amp0*Math.pow(Ae.decroit,k),L=A.delai+k*A.ecart;for(const T of e.rais)for(const P of T.bords){const S=L+P.s/Ae.vitesse;if(S>=Ae.duree)break;const R=Math.round(S/wu)*o,F=t.indice(P),$=E*z7(S)*Math.pow(a,P.b);for(let I=-l;I<=l;I++){const B=R+(F+I+o)%o;i[B]=i[B]+$*f[I+l]}}}const d=wu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),x=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let P=0;P<o;P++){const S=y[P],R=(y[(P+o-1)%o]-2*S+y[(P+1)%o])/(r*r);x[P]=(2*S-g[P]*(1-m)+d*d*(h*R-p*p*S))/(1+m)+i[(A-1)*o+P]*d}const k=Math.min(1,Math.max(0,(Ae.duree-A*wu)/n.fin)),E=k*k*(3-2*k),L=A%2===0;for(let P=0;P<o;P++){const S=x[P]*E;Math.abs(S)>w&&(w=Math.abs(S)),L&&(b[A/2*o+P]=S)}const T=g;g=y,y=x,x=T}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:wu*2,lignes:M,table:b}}function Kee(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let y0=0,Ah=!1;function W7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function fM(){Ah=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function H7(){y0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(y0),y0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),fM()}function Y7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let jd=null;function X7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(jd?.cle===i)return jd;const a=Yee(e,r,s);return jd={cle:i,contour:a,ondulation:Xee(n??j7(e),a)},jd}function Zee(){if(W7())return;const e=Y7();e&&X7(e.scene,e.cadre)}function ete(){if(H7(),W7())return!1;const e=Y7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=j7(e.scene),{contour:p,ondulation:m}=X7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),x=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Ah=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let F=0;F<p.n;F++){const $=g[F],I=p.x[F]+p.nx[F]*$,B=p.y[F]+p.ny[F]*$;F===0?d.moveTo(I,B):d.lineTo(I,B)}d.closePath()},T=new Map,P=(F,$,I,B,q,_,O)=>{if(I<.004)return;const U=Math.min(1,Math.round(I*48)/48);if(U<=0)return;const N=`${F?1:0}|${$.toFixed(2)}|${U}`;let re=T.get(N);re||(re={papier:F,w:$,a:U,pts:[]},T.set(N,re)),re.pts.push(B,q,_,O)},S=performance.now(),R=()=>{const F=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ae.duree){y0=0,n.classList.remove("sur-echo"),fM();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),Ah&&(Kee(m,F,g),L(),d.clip()),T.clear(),Jee(h,F,P),d.lineCap="butt",d.lineJoin="round";for(const N of T.values()){d.strokeStyle=N.papier?xn(k,N.a):xn(x,N.a),d.lineWidth=N.w,d.beginPath();const re=N.pts;let ke=NaN,W=NaN;for(let V=0;V<re.length;V+=4)(re[V]!==ke||re[V+1]!==W)&&d.moveTo(re[V],re[V+1]),ke=re[V+2],W=re[V+3],d.lineTo(ke,W);d.stroke()}d.restore(),Ah&&(L(),d.strokeStyle=xn(w,1),d.lineWidth=A,d.stroke());const $=n.getBoundingClientRect(),I=$.width/s.width||1,B=($.left+$.width/2-r.left)*c-l,q=($.top+$.height/2-r.top)*c-f,_=($.width-M*I)/2*c,O=Wee(h,F),U=Ae.contour;d.beginPath();for(let N=0;N<=U;N++){const re=-Math.PI+2*Math.PI*N/U,ke=_-Hee(O,re)*I;N===0?d.moveTo(B+ke*Math.cos(re),q+ke*Math.sin(re)):d.lineTo(B+ke*Math.cos(re),q+ke*Math.sin(re))}d.closePath(),d.strokeStyle=xn(x,1),d.lineWidth=M*I*c,d.stroke(),y0=requestAnimationFrame(R)};return R(),!0}const tte=[[2e3,3200],[3400,5e3],[5200,6800]],MA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let K1="A",hs=0,wr="idle";function Er(e){wr=e,C("pstage").dataset.phase=e}let wA=0,Fl=3,es=0,Ot=!1,Qu=1,Gi=0,kh=0,ja=[],db=[];const Z1=new Set;function dM(e,t){const n=setTimeout(()=>{Z1.delete(n),e()},t);Z1.add(n)}let Ch=null;function K7(e,t){hM(),Ch=setInterval(e,t)}function hM(){Ch!==null&&(clearInterval(Ch),Ch=null)}function Ms(){for(const e of Z1)clearTimeout(e);Z1.clear(),hM()}function nte(){if(Ot){const e=MA[Y.level-1]??MA[0],t=db[Math.min(db.length-1,es)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return es<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:es<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function ote(){const e=D("pRemain");if(!e)return;if(!Ot){e.style.display="none",e.textContent="";return}const t=Va(ja);e.textContent=Ja(t),e.style.display="",Y.showDiamonds(t)}function pM(){C("pHudRounds").textContent=String(es);const e=D("pHudRoundsWrap");e&&(e.style.display=Ot?"none":""),bs("pLives",Fl,Ot?It:3),ote()}function Z7(){ete()||Ca(C("pwave"),"go")}function rte(){Ca(C("psquare"),"pulse")}function ol(e){return(e/1e3).toFixed(2).replace(".",",")}function mM(){Ms(),Er("countdown");const e=nte();K1=e.blind?"B":"A",Qu=e.mul,Gi=e.tol,hs=e.lo+Math.floor(Fe()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Ot?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),K7(()=>{t--,t>=1?(C("pnum").textContent=String(t),Zee()):(hM(),ste())},Ot?1e3:760)}function ste(){Er("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=K1==="A"?ol(0):"",Z7();const e=Date.now();K1==="A"&&K7(()=>{const t=Date.now()-e;t<hs&&(C("pnum").textContent=ol(t))},40),dM(ite,hs)}function ite(){Ms(),Er("wait"),K1==="A"&&(C("pnum").textContent=ol(hs)),rte(),dM(()=>{C("pnum").textContent="",Er("ready")},600)}function AA(){if(wr==="ready")Er("running"),C("pnum").textContent="",Z7(),wA=Date.now();else if(wr==="running")Er("result"),gM(Date.now()-wA);else return!1;return!0}function ate(e,t){const n=C("prows");ne(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function cte(e,t,n,o){const r=C("prows");ne(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${ol(hs)} s · toi ${ol(n)} s · écart ${i}${ol(Math.abs(o))} s${a}`,r.append(s,c)}function gM(e){Ms();const t=e-hs,n=Math.abs(t)/hs;let o,r="";if(Gi>0){const i=Math.abs(t);i<=Gi*.2?(o="Parfait",r="good"):i<=Gi*.4?(o="Excellent",r="good"):i<=Gi*.7?o="Bien":i<=Gi?o="Presque":o="Loin"}else n<=.04*Qu?(o="Parfait",r="good"):n<=.08*Qu?(o="Excellent",r="good"):n<=.15*Qu?o="Bien":n<=.25*Qu?o="Presque":o="Loin";es++;const s=o!=="Loin";if(Y.signaler(s?"manche-gagnee":"manche-ratee"),s&&bt.mesurer("parfait",Math.abs(t)),s?(kh++,Ka({scoreEl:C("pHudRounds"),scoreValue:es,host:C("pHud"),combo:Ot?0:kh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(kh=0,Fl--,Xa(C("pHud"))),Ot&&ja.push(s),pM(),Ot){const i=Gi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));ate(s,a)}else cte(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Ot){dM(()=>{ns(ja)?eP():mM()},cs);return}C("pnextBtn").textContent=Fl<=0?"Voir le score":"Suivant"}function eP(){Ms(),fM(),Ot||C("presult").classList.remove("show");const e=Ot&&zl(ja);Ha("pOver",e),Ot?(Y.report(e),C("pOverScore").textContent=`${ja.filter(Boolean).length} / ${Pi}`):C("pOverScore").textContent=`${es} instants saisis`,C("pOver").classList.add("show")}function lte(){Ms(),Er("idle"),Fl=3,es=0,ja=[],pM(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function ute(){Ms(),H7(),Er("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function hb(){Ot=Y.active,ja=[],Fl=Ot?It:3,es=0,kh=0,db=Jt(tte),C("parfait").classList.toggle("pdefi",Ot),pM(),mM()}let kA=!1;function fte(){kA||(kA=!0,C("pgoBtn").addEventListener("click",hb),C("pnextBtn").addEventListener("click",()=>{Fl<=0?eP():mM()}),Za("pOverAgain",()=>{C("pOver").classList.remove("show"),hb()}),Wo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||AA()&&e.preventDefault()}),er(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||wr!=="ready"&&wr!=="running"?!1:(e.preventDefault(),AA(),!0),{section:"parfait",allowWhileTyping:!0}),Nb(()=>{wr!=="idle"&&Ms()}))}function dte(){!Ot||wr==="idle"||wr==="result"||(Ms(),Er("result"),gM(hs*3))}function hte(){!Ot||wr==="idle"||wr==="result"||(Ms(),Er("result"),gM(hs))}const pte={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:lte,stop:ute,begin:hb,passer:dte,reussir:hte},mte=.995,pb=e=>parseFloat(e)||0;function ep(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){ep(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&ep(n,t))}return t}function gte(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+pb(t.borderTopWidth),{bas:o}=ep(e,{haut:1/0,bas:n});return o>n?o-n+pb(t.paddingBottom):0}function yte(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?pb(getComputedStyle(n).paddingBottom):0)}function bte(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=ep(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function xte(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=yte(e),o=gte(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=mte)return;const s=Math.round(bte(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let CA=!1;function vte(){if(CA)return;CA=!0;const e=vo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=xte(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||WH(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Bn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Oi=1/240,LA=.25,Mte=12;class tP{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Bn.longueur*o/Bn.segments;this.reprendre(Array.from({length:Bn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>LA&&(this.t=t-LA);this.t+Oi<=t;)this.t+=Oi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Bn.segments,i=Bn.longueur*n/s,a=Math.max(0,1-Bn.air*Oi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Bn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Oi*Oi,f.y+=h+Bn.poids*n*Oi*Oi}for(let l=0;l<Mte;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Es=e=>Math.round(e*100)/100;function nP(e){if(e.length<2)return"";const t=e;let n=`M${Es(t[0].x)} ${Es(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Es(t[r].x)} ${Es(t[r].y)} ${Es(s.x)} ${Es(s.y)}`}const o=t[t.length-1];return`${n}L${Es(o.x)} ${Es(o.y)}`}function wte(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Bn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(nP(t))),e.beginPath(),e.arc(r.x,r.y,Bn.epais*Bn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Oc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Lh={tenu:0,souplesse:.5,suit:1.4},Gu=[12,18.5],Ate=12-2.6,io={trait:1,tranche:.7,ecrit:.6},tp=new WeakSet,mb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return tp.add(n),n},zd=([e,t])=>[24-e,t],yM=e=>{const t=[zd(e[0]),zd(e[1]),zd(e[2]),zd(e[3])];return tp.has(e)&&tp.add(t),t},kte=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],EA=[kte,mb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],mb([12,20.8],[12,16.2])],SA=[mb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],np=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],PA=[yM(np[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Cte=[[12,20.8],[12,22.4]],Lte=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],oP=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Ete=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},rP=e=>e*e*(3-2*e),TA=e=>Math.max(0,Math.min(1,e));function D2(e,t){const n=[];for(const o of e){const r=tp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(oP(o,s/r))}return t&&n.pop(),n}function sP(e){const t=TA(Math.abs(e-Gu[0])/Ate);return rP(TA((t-Lh.tenu)/(1-Lh.tenu)))**Lh.souplesse}function iP([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-Gu[0],s=t-Gu[1],i=Math.cos(o),a=Math.sin(o);return[Gu[0]+r*i-s*a,Gu[1]+r*a+s*i]}const B2=(e,t)=>iP(e,t*sP(e[0]));function Ste(){const e=np[0],t=e[3],n=Ete(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Oc.descente];return[r,[r[0],r[1]+Oc.galbeCol],[t[0]+n[0]/o*Oc.galbeEcrit,t[1]+n[1]/o*Oc.galbeEcrit],t]}const aP=Ste(),Pte=yM(aP);function DA(e,t){const n=t*sP(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(iP(oP(e,s),n*s**Lh.suit))}return o}function cP(e,t){const n=(c,l,f=!1)=>({pts:D2(c,f).map(d=>B2(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:D2(c.map(yM),f).map(d=>B2(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:D2([c],!1).map(f=>B2(f,-t)),k:l,ferme:!1}),s=[n(EA,io.trait,!0),o(EA,io.trait,!0),...SA.map(c=>n([c],io.tranche)),...SA.map(c=>o([c],io.tranche)),...np.slice(1).map(c=>n([c],io.ecrit)),...PA.slice(1).map(c=>r(c,io.ecrit))],i=DA(aP,e),a=DA(Pte,-t);return{pages:s,ecrits:[n([np[0]],io.ecrit),r(PA[0],io.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function lP(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*rP(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const BA=e=>Math.round(e*1e3)/1e3;function Vr(e,t=!1){return"M"+e.map(n=>`${BA(n[0])} ${BA(n[1])}`).join("L")+(t?"Z":"")}const Ir={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},RA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],FA=1.5*24/Ir.taille,$A=[12,22.4],Tte=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Dte=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function IA(e,t=!1){const n={dy:0,aile:0,reflets:RA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Ir.soufflePeriode)*Dte(0,.8,e);n.dy=-3*o,n.aile=Ir.pages*o;const r=e-Ir.premierReflet;if(r>=0){const s=r%Ir.periode;RA.forEach((i,a)=>{const c=(s-a*Ir.refletEcart)/Ir.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Tte(c)*(i.a-i.de),long:Ir.refletLong*i.l})})}return n}let gb=!1,_A=0,Vd=!1;const Jd=new tP;let Eh=null;function Bte(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Ir.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Rte(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let qA=0;function Rte(e,t){if(t===qA)return;qA=t;const n=cP(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Vr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Vr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Vr(lP(i,FA,FA*io.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Vr(n.gomme,!0))}function Fte(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:$A[0]+a.x*o,y:$A[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",nP(r)),s?.setAttribute("stroke-width",String(Bn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Bn.epais*Bn.noeud*o))}function $te(e){Eh=e}function Ite(e,t){if(e&&!gb&&(_A=t,Vd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Eh&&!Vd?Jd.reprendre(Eh,{x:0,y:0},0):Jd.pendre({x:0,y:0},0),Eh=null),gb=e,!e)return;const n=(t-_A)/1e3;Bte(IA(n,Vd)),Vd||Jd.avancer(n,o=>({x:0,y:IA(o).dy})),Fte(Jd.points())}function _te(){gb=!1}const Vo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},uP="http://www.w3.org/2000/svg",qte="retour",Au="RETOUR",za=11,UA=1.3,Ute=.2*11,Ote=[3.7,13,22.1,32.1,42.5,52.5],Nte=56.2,fP=e=>e*e*(3-2*e),OA=e=>1-(1-e)**3,Nc=e=>Math.max(0,Math.min(1,e)),yb=e=>e*Math.PI/180;function Qte(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Gte(){return Math.min(Vo.largeur,Vo.largeur*(1-Math.cos(yb(Vo.ouverture))))}function NA(e,t){const n=Vo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=za+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Gte(),vy:a+n.fuiteY*n.hauteur}}function jte(e,t){const n=Vo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:za};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:za};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function zte(e,t,n,o){const r=Vo;if(o<0)return{x:e.lettres[t],y:za,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Nc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-fP(Nc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function ju(e){return{angle:Vo.ouverture,lettres:e.lettres.map(t=>({x:t,y:za,sx:1,sy:1,opacite:1,dedans:!1}))}}function dP(e){return Math.max(...e.map((t,n)=>n*Vo.decalage+t.duree))}function Vte(e){const t=Vo;return dP(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Jte(e,t,n){const o=Vo,r=dP(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return ju(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>zte(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:za,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Nc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Nc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=Nc((n-a)/o.reouverture);return{angle:o.ouverture*OA(l),lettres:e.lettres.map(f=>({x:f,y:za-o.revient*(1-OA(l)),sx:1,sy:1,opacite:fP(Nc(l*1.4-.25)),dedans:!1}))}}function ko(e,t){const n=document.createElementNS(uP,e);return n.setAttribute("class",t),n}function Ss(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Wte=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Hte(e){const t=Vo;ne(e),e.setAttribute("aria-label",qte);const n=document.createElementNS(uP,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=ko("clipPath",""),r="porteRetourCoupe";o.id=r;const s=ko("rect","");o.append(s);const i=ko("rect","porte-embrasure"),a=ko("g","porte-lettres"),c=ko("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...Au].map(T=>{const P=ko("text","porte-lettre");return P.textContent=T,P}),f=ko("path","porte-trait"),d=ko("path","porte-trait"),h=ko("circle","porte-poignee"),p=ko("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Ote,g=Nte;function y(){const T=ko("text","porte-lettre porte-mesure");n.append(T);const P=R=>(T.textContent=R,T.getComputedTextLength?.()??0),S=P(Au);if(S>0){const R=Number.parseFloat(getComputedStyle(T).letterSpacing),F=Number.isFinite(R)?R:Ute;g=S-F,m=[...Au].map(($,I)=>P(Au.slice(0,I))+(P(Au[I])-F)/2)}T.remove()}let x=NA(g,m),M=[],b=0;function w(){x=NA(g,m),M=x.lettres.map((S,R)=>jte(x,R)),b=Vte(M);const T=t.perspective*t.largeur*Math.sin(yb(t.ouverture)),P=x.yB+T+t.trait;Ss(n,{viewBox:`0 0 ${x.large} ${P}`,width:x.large*UA,height:P*UA})}function A(T){const{x0:P,xR:S,yT:R,yB:F}=x,$=yb(T.angle),I=S-t.largeur*Math.cos($),B=t.perspective*t.largeur*Math.sin($),q=Math.max(0,Math.min(I,S)-P);Ss(i,{x:P,y:R,width:q,height:t.hauteur}),Ss(s,{x:P-30,y:R-3,width:q+30,height:t.hauteur+6}),Ss(d,{d:`M${S} ${R}L${S} ${F}L${I} ${F+B}L${I} ${R-B}Z`}),Ss(f,{d:Qte(P,S,I,R,F)});const _=Math.abs(S-I)/t.largeur,O=.2,U=I+(S-I)*O,N=R-B*(1-O),re=N+(F+B*(1-O)-N)*t.poigneeY,ke=_>=.2;Ss(h,{cx:U,cy:re,r:t.poigneeEpais*.75,opacity:ke?1:0}),Ss(p,{x1:U,y1:re,x2:U+(Math.sign(S-I)||1)*t.poignee*_,y2:re,"stroke-width":t.poigneeEpais,opacity:ke?1:0}),l.forEach((W,V)=>{const K=T.lettres[V],Z=K.dedans?c:a;W.parentNode!==Z&&Z.append(W),Ss(W,{transform:`translate(${K.x} ${K.y}) scale(${K.sx} ${K.sy})`,opacity:K.opacite})})}let k=0,E=!1;const L=Ti({step(){k+=1},draw(){const T=k*1e3/tr-t.premier,P=T<0?-1:T%t.periode,S=P<0||P>=b;S&&E||(E=S,A(S?ju(x):Jte(x,M,P)))}});return w(),A(ju(x)),{demarrer(){y(),w(),A(ju(x)),k=0,E=!0,!Wte()&&!L.running&&L.start()},arreter(){L.stop(),A(ju(x))}}}const op="http://www.w3.org/2000/svg",df=" ",ts={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Yte={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},zu={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let hi=!1,hf=null,$l="pixele",$s=null,la="",bM=null,hP=()=>{};function le(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function ku(e,t,n){const o=document.createElementNS(op,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const _n=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Li=(e,t,n)=>`${_n(e)} ${e>1?n:t}`;function rp(e,t,n){const o=le("p","carnet-legende");return o.append(le("b","",t),n),e.append(o),o}const Xte=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Kte(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),le("small","","min")),e.append(o,le("small","","s"))}const Zte=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function ene(){const e=le("div","carnet-vol"),t={duree:Ju(gS),score:Ju("zephyr"),distance:Ju(mS)},n=bt.dernierVol;for(const[o,r]of Xte){const s=t[o],i=le("div","carnet-vol-case");i.append(le("div","carnet-etq",r));const a=le("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Kte(a,s):o==="distance"?a.append(_n(s),le("small","","m")):a.textContent=_n(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=le("div",l?"carnet-suite battu":"carnet-suite"),d=le("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=le("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Zte(c):o==="distance"?`${_n(c)} m`:_n(c);f.append(d,le("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${df}: ${p}`)),i.append(f)}e.append(i)}return e}function tne(){const{n:e,nuls:t}=bt.vols;if(e===0)return null;const n=`sur${df}${_n(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${_n(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return le("div","carnet-nuls",o)}function pP(e,t,n=!1){const o=le("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=le("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(le("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&la&&(la="",sp()),xM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function mP(){const e=new Map(cr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:bt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function nne(e){if(e==="pixele"){const t=mP().titres.length;return["films",t>0?Li(t,"titre","titres"):"titres"]}if(e==="carte"){const t=bt.reconnus("carte").length;return["pays",t>0?Li(t,"pays","pays"):"pays"]}return null}const one=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function rne(){const e=le("div","carnet-liste");for(const t of il){const n=bt.niveaux(t),o=le("div",t===$l?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=le("button","carnet-jeu-nom",Ay[t]);r.type="button",r.setAttribute("aria-pressed",String(t===$l));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${Ay[t]}, ${Li(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=le("span","carnet-jeu-tete");i.append(r);const a=nne(t);a&&i.append(pP(a[0],a[1]));const c=le("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(le("i",one(l)));o.append(i,c),o.addEventListener("click",()=>ane(t)),e.append(o)}return e}function sne(e,t){const{haut:n,rayon:o,bord:r}=zu,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*zu.pas],c=document.createElementNS(op,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,x=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(ku("line",x?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(ku("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/zu.grains-.1}`}));else{const m=l.gagnes>0;c.append(ku("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(ku("circle","carnet-coeur",{cx:d,cy:h,r:zu.coeur}))}const p=ku("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function gP(){const e=D("carnetMontee");e&&(ne(e),e.append(sne(bt.niveaux($l),e.clientWidth||zu.largeur)))}const Cu=e=>`moy. ${_n(e/1e3,1)}${df}s`,ine={pixele:Cu,memoire:Cu,carte:Cu,compte:Cu,pansophie:Cu,code:e=>`${_n(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${df}${_n(e/1e3,2)}${df}s`};function yP(){const e=C("carnetDetail");ne(e);const t=le("div","carnet-anneaux");t.id="carnetMontee";const n=le("div","carnet-chiffres");for(const o of bt.niveaux($l)){const r=le("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(le("span","",Li(o.joues,"joué","joués")),le("span","",Li(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(le("b","",ine[$l](o.moyenne)))),n.append(r)}e.append(t,n),gP()}function ane(e){$l=e;for(const t of vo(".carnet-jeu",C(ts.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}yP()}function cne(){const e=C(ts.stats);ne(e);const t=le("div","carnet-sous-vol"),n=tne();n&&t.append(n),t.append(pP("jour","vol du jour",!0));const o=le("div","carnet-tete-vol");o.append(ene(),t);const r=le("div","carnet-jeux"),s=le("div","carnet-detail");s.id="carnetDetail",r.append(rne(),s),e.append(o,r),yP()}function lne(){const e=C(ts.films);ne(e);const{titres:t,annees:n}=mP();if(t.length===0){rp(e,"Aucun titre",` reconnu sur ${_n(cr.length)}`),e.append(le("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}rp(e,Li(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${_n(cr.length)}`);const o=le("div","carnet-films");for(const r of t.slice().reverse()){const s=le("div","carnet-film");s.append(le("span","carnet-titre",r),le("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function une(e){const t=e7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(op,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(op,"path");return c.setAttribute("d",t.d),a.append(c),a}function sp(){const e=C(ts.pays);ne(e);const t=new Set(bt.reconnus("carte")),n=$s?$s.filter(i=>t.has(i.fr)).length:t.size,o=$s?` sur ${_n($s.length)}`:"",r=n>0?rp(e,Li(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):rp(e,"Aucun pays",` reconnu${o}`);if(la&&t.has(la)&&r.append(` · ${la}`),!$s)return;const s=le("div","carnet-pays carnet-corps");for(const i of $s){if(!t.has(i.fr)){const c=le("div","carnet-case");c.append(le("span","carnet-point")),s.append(c);continue}const a=le("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(une(i)),a.addEventListener("click",()=>{la=i.fr;const c=e.scrollTop;sp(),e.scrollTop=c}),s.append(a)}e.append(s)}function fne(){const e=C(ts.jour);ne(e);const t=le("div","carnet-jour"),n=ni.resultat(),o=le("div","carnet-ligne");n.essais===0?o.append(le("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${_n(n.meilleur)}`:"Aucun vol fini",le("span","",` · ${Li(n.essais,"essai","essais")}`));const r=le("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{ip(),ni.armer(),hP()}),t.append(le("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function xM(e,t=!0){const n=ts[e??"stats"],o=ts[hf??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ts)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,hf=e,C("carnetTitre").textContent=Yte[e??"stats"]}}function QA(){const e=hf;e&&(xM(null),C(ts.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function dne(){return hi}function vM(e){Ite(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function hne(){const e=D("carnet");hi||!e||(hi=!0,la="",cne(),lne(),sp(),fne(),$s||ZS().then(t=>{$s=t,hi&&sp()},()=>{}),xM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),bM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function ip(e=!1){if(!hi)return;hi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),bM?.arreter(),_te(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function pne(e){hP=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&hne()}),bM=Hte(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{hf?QA():ip(!0)}),window.addEventListener("resize",()=>{hi&&gP()}),er(n=>!hi||n.key!=="Escape"?!1:(hf?QA():ip(!0),!0),{section:"home",priority:1})}const Wd={fenetre:450,appui:120,lent:400};function GA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class mne{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Wd.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Wd.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Wd.fenetre&&r.t<=t-Wd.appui);return o.length?GA(o):n.length?GA(n):null}}const Sh=3e3,bP=1.2,bb=60,Ps=20,Ur=.75,pf=42*Ur,xP=23*Ur;function gne(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const yne=(()=>{const e=gne(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Sh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=pf/Ur;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Ur});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Ur});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Ur});else{const c=(25+e()*33)*Ur,l=(9+e()*9)*Ur;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function bne(e,t){return((e.x-t)%Sh+Sh)%Sh-bb}function vP(e,t){const n=[];for(const o of yne){const r=bne(o,e);r<-bb||r>t+bb||n.push({...o,x:r})}return n}function jA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function zA(e,t,n,o){for(const r of vP(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+xP;e.fillStyle=xt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+pf,i+c*a),e.lineTo(s+pf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")jA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Ur);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&jA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const mc=.5;class xne{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ps)*mc),l=Math.ceil((n+2*Ps)*mc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(mc,0,0,mc,Ps*mc,Ps*mc),a.globalAlpha=1,a.clearRect(-Ps,-Ps,t+2*Ps,n+2*Ps),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),zA(a,n,t,o)):zA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const _e=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Il=e=>1-(1-Math.max(0,Math.min(1,e)))**3,_l=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},vne=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function MP(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const mo={descente:56,remontee:38,pose:40},dd=(()=>{let e=0;const t={};for(const n of Object.keys(mo))t[n]=e,e+=mo[n];return t.fin=e,t})(),Mne=dd.fin,VA=440,JA=22,wne=.82;function wP(e,t){const n=dd,o=-t*wne;if(e<n.remontee){const r=e/mo.descente;return VA+(o-VA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/mo.remontee;return o+(JA-o)*_l(r)}if(e<n.fin){const r=(e-n.pose)/mo.pose;return JA*(1-_l(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Ane(e,t){const n=MP(),o=dd;if(n.saut=wP(e,t),e<o.remontee){const r=e/mo.descente,s=_e((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/mo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*_e(r),n.sy=.96+.04*_e(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/mo.pose,s=1-_e(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function kne(e,t){const n=dd,o=[],r=wP(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?_e(e/mo.descente*1.6):1-_e((e-n.remontee)/mo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(mo.remontee+mo.pose);o.push([0,1/(1+Math.max(0,r)/70),_e((s-.4)/.6)])}return o}const gc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Cne(e){const t=(e%400+400)%400;let n=0;for(;n+1<gc.length&&gc[n+1][0]<=t;)n++;const o=gc[(n+gc.length-1)%gc.length][1],[r,s]=gc[n],i=_e((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function WA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const xb=170,AP=300,Ph=34;function Lne(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(WA(e%197),WA(e%431-14)),peur:0,regard:Cne(e),rieur:!1};if(t&&e>=xb){const r=(e-xb)%AP;if(r<10){const s=_e(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Ph){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Ph+10){const s=Math.sin(Math.PI*(r-Ph)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Pn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},MM=Math.PI/2;function Ene(e){return-MM*vne((e-Pn.rotation)/Pn.rotationDuree)}const Sne=!1;function kP(e,t){return 0}function Pne(e){const t=(n,o)=>({k:Il(n/Pn.flecheTrace),alpha:1-_e((n-o)/14)});if(e>=Pn.fleche&&e<Pn.flecheFin+14)return t(e-Pn.fleche,Pn.flecheFin-Pn.fleche);if(e>=Pn.rappel){const n=(e-Pn.rappel)%Pn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function CP(e){return e===270||e===-90?1:-1}const ji={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function LP(e,t=Math.random){const n=()=>({tours:Math.min(ji.toursMax,Math.floor(t()*(ji.toursMax+1)))+.25,duree:Math.round(ji.dureeMin+t()*(ji.dureeMax-ji.dureeMin))});return{oiseau:{...n(),tours:ji.oiseau},lettres:Array.from({length:e},n)}}function Tne(e){return 1-(1-Math.max(0,Math.min(1,e)))**ji.freinage}function EP(e,t,n=.25){return t*n*4*MM*(1-Tne(e))}const SP={ecart:5};function Dne(e){return Math.max(0,...e.lettres.map((t,n)=>n*SP.ecart+t.duree))}function Bne(e,t,n,o){return EP((t-e*SP.ecart)/o.duree,n,o.tours)}const vb=34;function Rne(e,t,n){return(e+t*MM)*(1-_l(n/vb))}const Fne=34;function $ne(e,t,n){if(!(n||!(t>=0&&t<Fne))){if(t<7){const o=Il(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const ap=60;function Ine(e){return e===null||e<=0?1:1-2*_e((e-10)/35)}function wM(e,t){return t.h>0?e.h/t.h:1}function _ne(e,t,n,o){const r=wM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of vP(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+pf):d.x;f.push({t:"gate",x:i(p),w:pf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+xP)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function qne(e,t){return bP/wM(e,t)}function Une(e,t,n){const o=wM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function One(e){return _l(e/ap)}function Nne(e){return _e((e-ap*.4)/(ap*.6))}const Tt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function PP(){const e=Tt.touche-Tt.entre,t=Tt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Tt.entre,plane:Tt.entre+e*.38,freine:Tt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const TP=(22.4-12)/24,to=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function R2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Hd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function HA(e){const t=Tt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Tt.ecart+n:e.oiseau.gauche-Tt.ecart-n,a={x:e.cible.x+8*Tt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Qne(e){return[[e.entre,Tt.battements],[e.plane-.06,Tt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Gne(e){return[[e.entre,Tt.ailes],[e.plane-.06,Tt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Tt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function jne(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const yc=1/240;class zne{constructor(t){this.scene=t}horaire=PP();signature="";phases=[];parcours=[];longueurs=[];ficelle=new tP;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+TP*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Qne(n),r=Math.ceil((n.fin-n.entre)/yc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*yc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let x=0;g<n.plane?x=1+.55*y:g<n.freine?x=1-.25*to(n.plane,n.freine,g):g<n.touche&&(x=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=x*yc,a+=2*Math.PI*R2(o,g)*yc}const l=i[Math.round((n.touche-n.entre)/yc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=HA(this.scene),d=[0];let h=Hd(f,0);for(let m=1;m<=400;m++){const g=Hd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/yc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=HA(o),i=Tt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Hd(r,c);const d=Hd(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=R2(Gne(n),t);t>n.freine+.08&&t<n.touche&&(p=Tt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=R2(jne(n),t)+p*Math.sin(h);const g=i*26*to(n.touche-.02,n.touche+.06,t)*(1-to(n.saut-.14,n.saut-.02,t));let y=m+g,x=0,M=1,b=1;if(a<1){const w=.18-.1*to(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),x=Math.max(-8,Math.min(8,d*2))*(1-to(n.freine-.1,n.freine+.1,t)),x+=-13*to(n.freine-.06,n.freine+.2,t)*(1-to(n.touche-.1,n.touche,t));const A=to(n.plane-.05,n.plane+.15,t)*(1-to(n.freine-.15,n.freine,t))*to(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;l+=Tt.balance*Math.sin(k)*A,x+=7*Math.cos(k)*A,y+=5*Math.cos(k)*A,m-=5*Math.cos(k)*A}else{const w=(L,T)=>t>=L?T*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const k=(L,T,P)=>t>=L?T*Math.exp(-(t-L)/.28)*Math.sin((t-L)*P):0;if(x=k(n.touche,-11*i,13)+k(n.reTouche,Tt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else l=o.cible.x,f=o.cible.y;const E=to(n.repos,n.fin,t);x*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=to(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:l,y:f,rot:x,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let YA=null;function Vne(){return typeof Path2D>"u"?null:(YA??=Lte.map(e=>new Path2D(e)),YA)}let bc=null;function Jne(e){return bc??=document.createElement("canvas"),(bc.width!==e.width||bc.height!==e.height)&&(bc.width=e.width,bc.height=e.height),bc.getContext("2d")}function Wne(e,t,n,o,r){const s=Vne();if(!s||t.fini)return;const i=Jne(e.canvas);if(!i)return;const a=n/24,c=o/a,l=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+TP*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,x=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||x<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,x),i.setTransform(f),i.save(),l(i);const M=cP(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(Vr(w.pts,w.ferme)));i.lineWidth=c*io.tranche,i.stroke(new Path2D(Vr(Cte))),i.globalCompositeOperation="destination-out";const b=new Path2D(Vr(M.gomme,!0));i.lineWidth=c+2*Oc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,x,m,g,y,x),e.restore(),e.save(),l(e),e.lineWidth=c*io.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Vr(w.pts)));for(const w of M.bords)e.fill(new Path2D(Vr(lP(w,c,c*io.ecrit),!0)));e.translate(0,Oc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const lo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Hne='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Yne=44,DP=30,BP=34,RP=9;(lo.texte.length-1)*RP+DP+BP;function Xne(e,t){return`${e.poids} ${t}px ${Hne}`}function FP(e,t,n){e.font=Xne(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function XA(e,t,n,o,r){const s=FP(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function KA(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=FP(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*RP,p=Math.max(0,Math.min(1,h/Yne)),m=Math.max(0,Math.min(1,(h-DP)/BP)),g=m*m*(3-2*m),y=e.measureText(d).width,x=a?.(f)??0,M=l,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),x!==0){const w=r*.36;e.translate(l+y/2,n-w),e.rotate(x),e.translate(-(l+y/2),-(n-w))}b(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const Jr=3,mf=20,ZA=mf+dd.remontee,ql=mf+Mne,F2=PP().fin*60,$P=ql-30,Kne=12,Zne=72,IP=60,eoe=40,toe=90,Ue={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let pi=null,Sr=null,Mb=null,_P=0,se=0,Me="repos",De=!1,cp=0;const $t=1/0;let Ul=$t,Ol=$t,Zo=$t,b0=-1,lp=0,qP=Math.random,ka=LP([...lo.texte].length,qP),gf=0,up=0,$2=null,Jo=$t,km=$t,hd=$t,pd=$t,fp=$t,Cm=!1,dp=null,Vn=null,mi=null,go=null,Io={x:0,y:0},yf=!1,bf=!1,Wn=null,x0=!1,yo=!1,AM=$t,Lm=0,Th=1,wb=0,v0=null,xf=!1,gi=null,vf=!1;function ps(){return typeof matchMedia=="function"&&matchMedia(Sf).matches}function noe(){if(!yo)return null;if(gi)return gi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const ooe=56;function kn(){const e=Sr?.width??0,t=Sr?.height??0,n=t>e,o=t/2,r=noe();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+ooe:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function UP(e){return e.h/2-11*Jr-(e.port?56:22)}function OP(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Sr||!t)return null;const n=Sr.ctx,o=lo.taille*e.titreEch,r=XA(n,e.cx,lo,o,0),s=XA(n,e.cx,lo,o,[...lo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*Jr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function e6(e,t){if(!De&&e<mf)return null;let n=t.cx,o=t.cy,r=Jr,s;De?s=MP():e<ql?s=Ane(e-mf,UP(t)):s=Lne(e-ql,Me==="repos"),n+=s.dx,De||$ne(s,e-Ul,ps());let i=0;if(e>=Ol&&e<Zo){const h=e-Ol;i=kP();const p=(h-Pn.rotation)/Pn.rotationDuree;!De&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Zo;if(a>=0&&!De&&Sne){i=Rne(lp,b0,a);const h=Math.abs(lp+b0*(Math.PI/2));if(h>.1&&a<vb){const p=a/vb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-_e(p*1.4)))}}else if(a>=0&&!De&&a<ka.oiseau.duree){const h=a/ka.oiseau.duree;i=EP(h,b0,ka.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*_e((h-.75)/.25))}Me==="calibre"&&e>=Jo&&(n+=Io.x,o+=Io.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Io.x,Io.y)/12)));const c=e-hd;!De&&c>=0&&c<IP&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-pd;if(f>=0&&Vn)if(f<Ue.elan){const h=_e(f/Ue.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ue.elan)/(Ue.pose-Ue.elan)),p=_l(h);n=Vn.de.x+(Vn.vers.x-Vn.de.x)*p,o=Vn.de.y+(Vn.vers.y-Vn.de.y)*p,r=Jr+(1-Jr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-_e(h*2)}let d=o+s.dy*(r/Jr)-s.saut*(r/Jr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const x=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-x/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function roe(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Cp(e,t.o.queue),e.fill(),t.o.rieur?vB(e):Tf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function soe(e,t,n){if(t.ombre<=0)return;const o=se-mf;if(!De&&o>=0&&se<ql){for(const[i,a,c]of kne(o,UP(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Jr),3.6*s*(t.s/Jr),0,0,7),e.fill(),e.restore()}function ioe(){const e=[],t=Math.min(Ul,se);for(let n=ql+xb+Ph;n<t;n+=AP)e.push([n,.45]);return ps()||e.push([Ul+24,.35]),e}function aoe(e,t){const n=t.base+11*t.s+3;for(const[o,r]of ioe()){const s=se-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=xt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*Il(i)*(.6+l*.3)),n-2-6*Il(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function coe(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function loe(e,t){if(se<Ol)return;const n=(1-gf)*(1-Math.min(1,Math.max(0,se-Zo)/10));if(n<=0)return;const o=se-Ol,r=De?-Math.PI/2:Ene(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=De?1:Math.min(1,o/Pn.trace);if(e.setLineDash([a*640,9999]),coe(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(De?1:_e((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),se>=Zo)return;const c=De?{k:1,alpha:1}:Pne(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*_e((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function uoe(e,t){if(Me==="calibre"&&se>=Jo){const r=se-Jo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Il(a),0,7),e.stroke(),e.restore()}return}const o=se-hd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-_e(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Il(r),0,7),e.stroke(),e.restore()}}function foe(e,t){const n=Vn?.cadre;if(!n)return;const o=_e(t/.5),r=_e((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let Qc=0,t6=-1;function NP(e){Math.abs(e-t6)<.004||(t6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function n6(e,t,n){Qc=1-(1-Qc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function kM(){if(!Sr)return;const e=Sr.ctx,t=kn();e.clearRect(0,0,t.w,t.h),Qc=0;const n=se-pd;let o=n>=0?1-_e((n-Ue.voile[0])/(Ue.voile[1]-Ue.voile[0])):1;if(yo){o=Math.min(o,1-_e((se-km)/toe));const i=1-_e((se-AM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Qc=1-(1-Qc)*(1-i*o),e.fillStyle=Oe,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&n6(e,t,o),Mb?.cacher()}else{const i=De?1:_e(se/50);xf=t.port&&ps(),Mb?.dessiner(t.w,t.h,Lm,i*.85,o,xf?"couche":"droit"),o>0&&n6(e,t,o)}n>=0&&!yo&&foe(e,(n-Ue.cadre[0])/(Ue.cadre[1]-Ue.cadre[0]));const r=Wn&&n<0?Wn.etat(se/60):null;if(De||se>=ZA){const i=lo.taille*t.titreEch;if(n<Ue.titre[0]||!Vn?.titre)n<Ue.titre[0]&&KA(e,t.cx,t.titreY,lo,i,De?1/0:se-ZA,x0?0:1,doe());else{const a=_l((n-Ue.titre[0])/(Ue.titre[1]-Ue.titre[0])),c=Vn.titre,l={...lo,esp:lo.esp+(c.esp-lo.esp)*a};KA(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,x0?0:1-_e((a-.7)/.3))}}const s=e6(se,t);if(s&&yf===!1){if(soe(e,s,t),n<0&&aoe(e,s),loe(e,t),uoe(e,t),n>=Ue.elan&&n<Ue.pose+12){e.save(),e.fillStyle=xt;for(let i=1;i<=5;i++){const a=e6(se-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-_e((n-Ue.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}roe(e,s)}r&&Wn&&!r.fini&&!x0&&(wte(e,Wn.ficelle.points(),Wn.scene.taille/48,H),Wne(e,r,Wn.scene.taille,1.5,H)),NP(Qc)}function doe(){const e=se-Zo;if(!(De||!(e>=0)||e>Dne(ka)))return t=>Bne(t,e,b0,ka.lettres[t])}let Ab="";function QP(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&se>=Jo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!De&&se-Jo<eoe);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Ab)return;Ab=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function hoe(){if(kn().port&&ps()){GP();return}jP()}function GP(){Me="tourne",Ol=se,km=$t,Zo=$t,gf=up=0,$2=null,v0=null,go?.(),go=Cm?N9(e=>{if(Me!=="tourne")return;$2??=e.roll,v0=e.roll-$2;const t=Math.abs(v0);up=Math.max(0,Math.min(1,(t-12)/30))}):null}function jP(){if(!Cm||vf){Lb(r6());return}Me="calibre",Jo=se+r6(),km=Jo,mi=new mne,fp=$t,go?.(),go=N9((e,t)=>{Me!=="calibre"||!mi||se<Jo||(mi.ajouter(e,t),fp=se)})}function zP(e){if(!pi||!Sr||Me==="depart"||Me==="parti")return;const t=!De&&ps()&&!e.port;if(t&&!yo){const n=xf;xf=!1;const o=CP(XP());pi.ouvrirApercu(n?(r,s)=>poe(e,o,r,s):void 0),yo=!0,AM=n?-$t:se,D("taw")?.classList.add("apercu","entree-titre"),JP()}else!t&&yo&&(Em(),D("taw")?.classList.remove("apercu","entree-titre"),pi.fermerApercu(),yo=!1)}function o6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function poe(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=o6("#tawCanvas",s,i),l=o6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return gi={t:se,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:_ne(Lm,a,f,t),allure:qne(a,f)}}const CM=()=>document.querySelector("#taw .g-cadre"),VP=()=>document.querySelector("#taw .g-bande");function JP(){if(!gi)return;const e=se-gi.t,t=CM(),n=VP();if(e>=ap||!t){Em();return}const{canevas:o,ecran:r,origine:s}=gi,i=One(e),a=Une(i,r,o),c=Nne(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Em(){gi=null,D("taw")?.classList.remove("liaison");const e=CM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=VP();t&&(t.style.opacity="")}function moe(e){const t=CM();if(!gi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function goe(){const e=Math.max(0,se-wb);if(wb=se,De)return;const t=Me==="tourne"&&Cm?Ine(v0):1;Th+=(t-Th)*.3,Lm+=bP*Th*e}let kb=!1;function WP(e){const t=kb&&!e.port;kb=e.port,!(!t||!ps())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&HP()}function HP(){lp=Me==="tourne"?kP():0,Zo=se,b0=CP(XP()),ka=LP([...lo.texte].length,qP)}function r6(){return Zo===$t?0:Math.max(0,Zo+ka.oiseau.duree+Kne-se)}function YP(e){x0=ps()&&!e.port&&Me!=="repos"&&Me!=="demande"}function Cb(){goe(),WP(kn()),zP(kn()),JP(),bf&&Me==="repos"&&se>=$P&&hp();const e=kn();if(Me==="demande")dp!==null&&(De||ps()||se-Ul>=24)&&hoe();else if(Me==="tourne")gf+=(up-gf)*.3,e.port||(Zo===$t&&HP(),go?.(),go=null,jP());else if(Me==="calibre"&&mi){if(e.port&&ps()){GP();return}const t=mi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Io={x:Io.x+(n.x-Io.x)*.3,y:Io.y+(n.y-Io.y)*.3},se-Jo>Zne&&fp===$t&&(go?.(),go=null,Lb())}else if(Me==="note")se-hd>=(De?20:IP)&&Lb();else if(Me==="depart"){const t=se-pd,n=D("taw");yo&&t>=Ue.voile[0]&&n?.classList.remove("apercu"),t>=Ue.titreReel&&n?.classList.remove("entree-titre"),t>=Ue.bande&&n?.classList.remove("entree-bande"),t>=Ue.pose&&!yf&&(yf=!0,yo?Gt.finApercu({garderTenue:vf}):Gt.envol()),t>=Ue.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ue.fin&&KP()}}function XP(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function yoe(){if(Me!=="calibre"||!mi||se<Jo)return;const e=mi.reference(performance.now());e&&HV(e),vf=!0,go?.(),go=null,Me="note",hd=se,Io={x:0,y:0}}function Lb(e=0){if(!pi)return;if(Me="depart",pd=se+e,yo){Gt.choisirDepart(Ue.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Vn=moe(s6);return}if(De){pi.ouvrirVol(vf),Gt.envol(),yf=!0,KP();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),pi.ouvrirVol(vf),Vn=s6()}function s6(){const e=kn(),t=Gt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function KP(){Me="parti",NP(0),Em(),yo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(cp),go?.(),go=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),pi?.fermerAccueil()}function ZP(e){if(Me==="parti"||(se=De?se+1:(e-_P)/1e3*60,Cb(),Me==="parti"))return;if(YP(kn()),Wn&&se<F2&&(Wn.scene=OP(kn())??Wn.scene),Wn?.avancerFicelle(se/60),Wn&&se>=F2){const n=Wn.relaisFicelle();n&&$te(n)}kM(),QP(kn());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),vM(Me==="repos"&&!bf&&(De||se>=Math.max(ql,F2))),cp=requestAnimationFrame(ZP)}function hp(){if(!(Me!=="repos"||dne())){if(vM(!1),!De&&se<$P){bf=!0,L1();return}bf=!1,Ul=se,Me="demande",dp=null,L1().then(e=>{Cm=e,dp=e,De&&Cb()}),De&&Cb()}}function boe(){if(!Sr)return;Sr.measure(),kb=kn().port,cancelAnimationFrame(cp),De=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,_P=performance.now(),se=0,Me="repos",Ul=Ol=Zo=Jo=km=hd=pd=$t,gf=up=0,lp=0,x0=!1,fp=$t,dp=null,Vn=null,mi=null,yf=!1,bf=!1,yo=!1,AM=$t,Em(),Lm=0,Th=1,wb=0,v0=null,xf=!1,D("taw")?.classList.remove("apercu"),Io={x:0,y:0},Ab="",D("accueilMot")?.classList.remove("on"),ni.quitter(),ip();const e=De?null:OP(kn());Wn=e?new zne(e):null,vM(De),kM(),cp=requestAnimationFrame(ZP)}function xoe(e){pi=e,Mb=new xne(C("accueilFond")),Sr=Ob(C("accueilCanvas"),()=>{Me!=="parti"&&(zP(kn()),YP(kn()),WP(kn()),kM(),QP(kn()))}),C("home").addEventListener("click",hp),C("home").addEventListener("pointerdown",yoe),er(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(hp(),!0),{section:"home"})}const voe=new Set(["parfait"]),Moe=8e3;let Nl=null,M0=0,no=null;function eT(){return Nl?D(Nl.section):null}function tT(){return!!eT()?.querySelector(".g-over.show")}function woe(){no?.classList.remove("on")}function Aoe(){if(M0=0,!Nl||tT())return;const e=eT()?.querySelector(".g-cadre");e&&(no||(no=document.createElement("button"),no.type="button",no.className="link g-passe",no.textContent="Je passe",no.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),koe()})),no.parentElement!==e&&e.appendChild(no),no.offsetWidth,no.classList.add("on"))}function koe(){const e=Nl;!e||tT()||e.passer()}function Coe(e){LM(),!voe.has(e.key)&&(Nl=e,M0=setTimeout(Aoe,Moe))}function LM(){M0&&clearTimeout(M0),M0=0,woe(),no?.remove(),Nl=null}const pp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Loe(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=ft.vie[0]+(ft.vie[1]-ft.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ft.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,x=Math.sin(g)*m-(ft.monte[0]+(ft.monte[1]-ft.monte[0])*a),M=ft.frein,b=ft.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*ft.flotte*pp(f*2),k=t/l;return{x:e.x+y*w/M+A,y:e.y+b*f+(x-b)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const Eoe=ft.effrite+ft.vie[1],Soe={cote:150,haut:140,bas:260};let Dh=null;function Eb(){Dh?.boucle.stop(),Dh?.cv.remove(),Dh=null}function Poe(){return _h.map(e=>xx(e,1))}function Toe(e,t){return ft.effrite*pp(e+(t-.5)*.25)}function Doe(e,t){const n=pp(e/(t*ft.vert));return{vire:n*n*(3-2*n),installe:pp(e/ft.installe)}}const Boe=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Roe(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Foe(e){if(Eb(),Roe())return!1;const t=rL(e,Soe);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=FE(s,r,t.ch,m,{forme:"papier",petite:ft.petit*o,grande:ft.grand*o,long:ft.long},Math.random),y=IE(s,r,m,t);if(!y||!g.length)return!1;let x=1;for(const P of g)x=Math.max(x,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=$E(g),b=Poe(),w=g.map((P,S)=>{const R=P.cx/o,F=P.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),I=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:R,y:F,ox:h,oy:p,h:$},m:P,place:M.places[S]??{x:0,y:0},depart:Toe(Math.hypot(R-h,(F-p)*2)/x,Math.random()),teinte:I,papier:P.pixels.length>=o*o,parti:!1}}),A=ly(s,r,g,M),k=ly(s,r,g,M,P=>Boe(w[P]?.teinte??"#16160F"));if(!A||!k)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of w){const S=Loe(P.p,E-P.depart);if(!S)continue;const R=ft.vie[0]+(ft.vie[1]-ft.vie[0])*P.p.h[2],{vire:F,installe:$}=Doe(E-P.depart,R),I=P.m,B=I.x1-I.x0+1,q=I.y1-I.y0+1,_=B/o,O=q/o,U=I.x0/o-P.p.x,N=I.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*$),F<1&&(n.globalAlpha=S.alpha*(1-F),n.drawImage(A,P.place.x,P.place.y,B,q,U,N,_,O)),!(F<=0))if(P.papier){n.globalAlpha=S.alpha*F*(1-F),n.drawImage(k,P.place.x,P.place.y,B,q,U,N,_,O),n.globalAlpha=S.alpha*F,n.fillStyle=P.teinte;const re=I.long?2:3,ke=I.long?4.5:3,W=_+(re-_)*F,V=O+(ke-O)*F;n.fillRect(-W/2,-V/2,W,V)}else n.globalAlpha=S.alpha*F,n.drawImage(k,P.place.x,P.place.y,B,q,U,N,_,O)}n.globalAlpha=1},T=Ti({step(){E+=1e3/tr;for(const P of w)P.parti||E<P.depart||(P.parti=!0,y.retirer(P.m));return E<Eoe?!0:(Eb(),!1)},draw:L});return sL(t,"zconfettis"),L(),Dh={boucle:T,cv:t.cv},T.start(),!0}const $oe=420,i6=280,Ioe=50,Sm=380,EM=160,xc=560,nT=180,oT=EM+20+Sm,I2=oT+nT,Is=EM+20+Sm,Sb=$oe,_oe=380,_2=170,Lu=1900,rT="rgba(22,22,15,0.08)",sT="var(--slow)",iT="var(--bouclier)",ec=new Map,Pb=new Map;let xo=null,aT=null;function qoe(e,t){for(const n of e)ec.set(n.key,n);aT=t}function Tb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function SM(){D("defiBanner")?.classList.remove("on")}let Os=null,Ql=!1,w0=null,_s=null,PM="0%",mp="0%",Db=0;function Uoe(){Ql&&Pm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),w0=e.parentElement,!w0))return;_s=document.createElement("div"),_s.dataset.zspacer="1",_s.style.height=`${o.bottom-n.top}px`,_s.style.width="100%",_s.style.pointerEvents="none",w0.insertBefore(_s,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=rT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Db=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";PM=a(s),mp=a(i),s&&(s.style.height="100%",s.style.background=sT),i&&(i.style.height="100%",i.style.background=iT,i.style.marginLeft="auto"),document.body.append(e,t),Os=e,Ql=!0,Gt.holdGauges(!0)}function Pm(){if(Ql){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",PM],["tawWipeFill",mp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??w0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}_s?.remove()}D("zTimebar")?.remove(),Gt.holdGauges(!1),Os=null,Ql=!1,w0=null,_s=null}let pt=null,Hn=null,Vu=null,rl=null;function Ooe(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Tm(),pt=document.createElement("div"),pt.id="zHud",pt.style.left=`${o.left}px`,pt.style.top=`${o.top}px`,pt.style.width=`${o.width}px`,pt.style.height=`${o.height}px`,Hn=t.cloneNode(!0),Hn.removeAttribute("id"),Hn.removeAttribute("aria-live"),Hn.style.left=`${r.left+r.width/2-o.left}px`,Vu=n.cloneNode(!0),Vu.removeAttribute("id"),Vu.style.left=`${s.left+s.width/2-o.left}px`,pt.append(Hn,Vu),document.body.appendChild(pt),document.body.classList.add("zhud"),rl=e,e.style.visibility="hidden")}let TM=!1,A0=null;function Noe(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Mf(){if(!TM||!pt||!Hn)return;const e=parseFloat(pt.style.left)||0,t=parseFloat(pt.style.top)||0,n=e+(parseFloat(pt.style.width)||0)/2,o=Hn.getBoundingClientRect().width,r=it.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Noe():0,a=s+i+o;Hn.style.left=`${n+a/2-o/2-e}px`,r&&it.placer(n-a/2+s/2,t)}function Qoe(){if(DM(),!(!pt||!Hn)){if(TM=!0,typeof ResizeObserver=="function"){A0=new ResizeObserver(()=>Mf()),A0.observe(Hn);const e=it.bloc();e&&A0.observe(e)}Mf()}}function DM(){A0?.disconnect(),A0=null,TM=!1}function Goe(){const e=rl,t=pt;Zoe(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${_2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${_2}ms ease`,t.style.opacity="0"),rl=null,window.setTimeout(()=>{Tm(),e&&(e.style.transition="",e.style.opacity="")},_2)}function Tm(){DM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),rl&&(rl.style.visibility=""),rl=null,pt=null,Hn=null,Vu=null}function BM(){return xo?ec.get(xo)??null:null}function RM(){const e=BM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Bb(e){if(!Os||!xo||RM())return;const t=BM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Os.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Os.offsetWidth):Os.style.transition="none",Os.style.top=`${r.top}px`)}function Rb(e){if(!pt||!xo||RM())return;const t=BM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(pt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",pt.offsetWidth):pt.style.transition="none",pt.style.top=`${o.top}px`,Mf())}function a6(){Bb(!1),Rb(!1)}function c6(e){return e.filter(t=>t==="plein").length}function l6(e,t){ne(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function joe(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function zoe(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Voe={diamonds(e){if(!Hn)return;const t=Hn;if(t.classList.contains("dia")){const n=c6(joe(t));l6(t,e),c6(e)>n&&zoe(t),Mf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),l6(t,e),t.style.opacity="1",Mf()},170)},entame(e){it.entamer(e)},time(e){const t=Os?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||Y.miseGardee)&&it.acquire(),ure()}};function Joe(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Woe(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Hoe(){const e=Gt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Gt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${xc}ms ${s}`,`top ${xc}ms ${s}`,`font-size ${xc}ms ${s}`,`letter-spacing ${xc}ms ${s}`,`text-indent ${xc}ms ${s}`,`font-weight ${xc}ms ${s}`].join(", "),r.style.left=`${Woe(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Yoe(){const e=D("tawLives");e&&vo(".heart",e).forEach((t,n)=>{const o=90+n*Ioe;t.style.transition=[`transform ${i6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${i6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Xoe(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=EM+20+Sm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Koe(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Db>0?Db:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Is}ms ease`,f.style.backgroundColor=rT;n.style.transition=`background-color ${Is}ms ease, width ${Is}ms ${r}`,n.style.backgroundColor=sT,n.style.width=PM,o.style.transition=[`background-color ${Is*.6}ms ease`,`width ${Is}ms ${r}`,`margin-left ${Is}ms ${r}`].join(", "),o.style.backgroundColor=iT,o.style.width=mp,o.style.marginLeft=`calc(100% - ${mp})`}function Zoe(){const e=D("tawLives");if(e)for(const t of vo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function ere(){const e=D("tawLives");if(e)for(const t of vo(".heart",e))t.style.transition=[`transform ${Sb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Sb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function tre(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Sm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function nre(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Is}ms ease`,t.style.opacity="1")}}function Gl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of vo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Ql&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of vo(".zmorph-title"))o.remove()}let Fb=null;function cT(e="taw"){wf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Fb=o}function wf(){Fb?.remove(),Fb=null}let $b=null;function ore(e,t,n){if(FM(),!e||!t||!(t.width>0))return;const o=rre(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),$b=o,n?Foe(o):qE(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${_oe}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function rre(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of vo("[id]",t))n.removeAttribute("id");for(const n of vo("button",t))n.remove();return t.className="zover",A$(t),t}function FM(){$b?.remove(),$b=null}function sre(){Pm(),Tm(),wf(),FM(),Gl(),document.body.classList.remove("zdefi")}let Gc=null;const ire="(orientation: landscape) and (max-height: 500px)";function are(e){const t=ec.get(e);if(!t)return;if($M(),pt){Qoe();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Gc=document.createElement("div"),Gc.className="zscore-slot",n.insertAdjacentElement("afterend",Gc);const o=Gc,r=it.origine();window.matchMedia(ire).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>it.toEl(o))}function $M(){DM(),Gc?.remove(),Gc=null}function cre(e){if(Pb.has(e.key))return;const t=D(e.againButtonId);Pb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function lT(e){const t=ec.get(e),n=Pb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function lre(e,t=1){const n=ec.get(e),o=aT;if(!n||!o)return;xo=n.key,cre(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),_M()},r.style.display="none"),Si("defi"),Y.begin(n.key,t),bt.ramasser(n.key,t),Y.setPresenter(Voe),document.body.classList.add("zdefi"),SM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),Y.setInjecting(!0),o(n.key),Y.setInjecting(!1),n.begin(),Coe(n);const l=D(n.section);l&&!Tb()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),are(n.key),requestAnimationFrame(()=>{Bb(!0),Rb(!0)}),setTimeout(()=>{Bb(!1),Rb(!1)},430)};if(Tb()){i();return}Af(!0),setTimeout(()=>Af(!1),I2+480),Uoe(),cT(),gz(),Joe();const a=Hoe();Yoe(),n.key==="parfait"?tre():Xoe();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Ooe(),s&&(s.style.transition=`opacity ${nT}ms ease`,s.style.opacity="0")},oT),setTimeout(wf,I2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Gl,320)):setTimeout(Gl,120)},I2)}let k0=0;function IM(){k0&&window.clearTimeout(k0),k0=0}function ure(){IM(),k0=window.setTimeout(()=>{k0=0,_M()},v$)}function Af(e){document.body.classList.toggle("zbascule",e)}let gp=!1,Ib=[];function fre(){for(const e of Ib)clearTimeout(e);Ib=[],gp=!1}function _M(){if(IM(),!xo||gp)return;const e=xo,t=ec.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;LM(),t?.stop(),lT(e);const r=Y.erreurs,s=Y.miseGardee,i=Y.end();if(bt.clore(i&&r===0),Y.setPresenter(null),SM(),Tb()||!Ql){wf(),u6(e,i,0,r,s),Pm(),Tm(),Gl();return}gp=!0,Af(!0),cT(t?.section),ore(n,o,i),u6(e,i,Lu,r,s),Gl(),Goe(),Ib=[window.setTimeout(()=>{e==="parfait"?nre():Koe()},Lu-Is),window.setTimeout(ere,Lu-Sb),window.setTimeout(()=>dre(),Lu),window.setTimeout(wf,Lu+380)]}function u6(e,t,n,o=0,r=t){const s=ec.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-QE):0;a>0?window.setTimeout(()=>it.evaporate(),a):it.evaporate()}$M(),xo=null,Gt.resumeFromInjection(t,n,o,r)}function dre(){gp=!1,Af(!1),Pm(),FM(),Gl()}function hre(){fre(),Oj(),Eb(),Gt.arreterSpectateur(),IM(),Af(!1),LM(),sre(),it.kill(),$M(),xo&&(lT(xo),xo=null),Y.end(),bt.clore(!1),Y.setPresenter(null),SM()}let f6=!1;function pre(){f6||(f6=!0,yO(),window.addEventListener("resize",a6),window.addEventListener("scroll",a6,{passive:!0}),er(e=>e.key!=="Enter"||!xo||!RM()?!1:(e.preventDefault(),e.stopPropagation(),_M(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Dm=[CY,UY,AX,IX,AK,pte,Qee],qM=["home","taw",...Dm.map(e=>e.section)],uT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function mre(){for(const e of qM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Bm(){gre();for(const e of Dm)e.stop();Y.injecting?Gt.suspend():(Gt.stop(),it.kill())}function fT(e){mre(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=uT[e]??"Déclic"}function Bh(){hre(),Bm(),fT("home"),boe()}let C0=0;function gre(){C0&&window.clearTimeout(C0),C0=0,Wo("main").classList.remove("cede")}function yre(){if(C0)return;const e=Wo("main");if(Y.injecting||document.body.classList.contains("zbascule"))return Bh();e.classList.remove("monte"),e.classList.add("cede");const t=Ub(e);if(!(t>1))return Bh();C0=window.setTimeout(()=>{Bh(),e.classList.add("monte")},t)}function bre(e){Bm();for(const t of qM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Gt.preparer({garderTenue:e})}function xre(e){Bm();for(const t of qM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Gt.apercu(e)}function vre(){Gt.stop(),C("taw").classList.remove("show")}function Mre(){C("home").style.display="none",document.title=uT.taw??"Déclic"}function wre(e){const t=Dm.find(n=>n.key===e);t&&(Bm(),fT(t.section),t.begin())}function Are(){xoe({ouvrirVol:bre,ouvrirApercu:xre,fermerApercu:vre,fermerAccueil:Mre}),qoe(Dm,wre);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",yre);const e=Wo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Or=null,q2=null;function kre(e){if(!GQ()||gU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();J.origine.x=n.left+t.clientLeft-o.left,J.origine.y=n.top+t.clientTop-o.top}function Cre(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Lre(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const dT=30,Ere=3;let d6=dT,h6="",p6=null;function Sre(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Ere)}function Pre(e){if(++d6<dT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...jQ(),n,t.width,t.height];if(!Sre(p6,o)||zB())return;d6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Lre(t.height,n,i);r=Cre(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(p6=o,r!==h6&&(h6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function U2(){if(Or){kre(Or.ctx.canvas);const e=A6(),t=e?performance.now():0;HQ(Or.ctx,Or.width,Or.height),e?.("lavis",performance.now()-t),yU(),Pre(Or.ctx)}R$()}function Tre(){if(q2)return;const e=C("lavisFond");Or=Ob(e,(t,n)=>{J.largeur=t,J.hauteur=n,U2()}),J.largeur=Or.width,J.hauteur=Or.height,ey(),document.addEventListener("visibilitychange",()=>{document.hidden||ey()}),q2=Ti({step:FQ,draw:U2}),q2.start(),U2()}const Dre=8,Bre=90;function Rre(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Dre&&n<=Bre?n:0}function Fre(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function m6(e=Fre()){document.documentElement.classList.toggle("ampute",Rre(e)>0)}let g6=!1;function $re(){g6||(g6=!0,m6(),window.addEventListener("resize",()=>m6()))}function Ire(){yT(),Gt.install(),wY(),IY(),vX(),RX(),vK(),Nee(),fte(),gk({onLaunch:lre}),Gt.features.relics=!0,pre(),vte(),Tre(),$re(),Are(),pne(hp),Bh(),document.documentElement.classList.add("pret"),d7().catch(()=>{})}Ire();_b(()=>import("./essai-DynzfOHt.js"),[],import.meta.url).then(e=>e.installEssai());export{N3 as A,lG as B,dn as C,uG as D,KR as E,_re as F,il as G,d1 as H,dc as I,is as J,Ri as K,Zb as L,Kb as M,Ay as N,xS as O,qre as P,Hre as Q,Vre as R,tr as S,Gre as T,uo as V,Nre as a,Qre as b,HR as c,E8 as d,Y as e,Jre as f,Kre as g,Wre as h,zre as i,ne as j,jre as k,Ure as l,XR as m,W8 as n,Dm as o,Ore as p,Ba as q,Yre as r,Xre as s,hp as t,D as u,Zre as v,u as w,_M as x,q3 as y,AN as z};
